/*
 * Warstwa bazy danych oparta o Supabase.
 * Udostępnia aplikacji ten sam interfejs, który wcześniej dawała lokalna baza:
 * doc(), collection(), get, set, update, delete, where, limit, onSnapshot.
 * Dodatkowo: window.FLM_AUTH (rejestracja i logowanie salonów przez Supabase Auth).
 */
(function () {
  var cfg = window.FLM_CONFIG || {};
  if (!window.FLM_CONFIG) { window.FLM_STATUS = "no-config"; return; }       // brak pliku config.js
  if (!cfg.url || !cfg.key || /WKLEJ/.test(cfg.key) || /WKLEJ/.test(cfg.url)) { window.FLM_STATUS = "placeholder"; return; } // brak klucza
  if (!(window.supabase && window.supabase.createClient)) { window.FLM_STATUS = "no-lib"; return; }  // biblioteka się nie wczytała
  window.FLM_STATUS = "ok";
  var CITY = cfg.city || "radomsko", HOME = CITY === "radomsko";
  /* keepalive: zapis (np. profilu) dokończy się także wtedy, gdy użytkownik zamknie aplikację w trakcie wysyłania */
  function keepFetch(input, init) {
    init = init || {};
    var m = String(init.method || "GET").toUpperCase(), b = init.body;
    if (m !== "GET" && m !== "HEAD" && typeof b === "string" && b.length < 60000 && !init.keepalive) init = Object.assign({}, init, { keepalive: true });
    return fetch(input, init);
  }
  var sb = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true }, global: { fetch: keepFetch } });

  var MAP = {
    salons: { table: "salons", cols: { name: "name", nameKey: "name_key", address: "address", phone: "phone", desc: "description", mapUrl: "map_url", placeKey: "place_key", lat: "lat", lng: "lng", hours: "hours", services: "services", approved: "approved", category: "category", logoUrl: "logo_url", closedDays: "closed_days", photos: "photos", hidden: "hidden", hideAllowed: "hide_allowed", slug: "slug", createdAt: "created_at", booking: "booking", walkin: "walkin", city: "city" } },
    slots:  { table: "slots",  cols: { salonId: "salon_id", date: "date", time: "time", dur: "dur", service: "service", price: "price", promo: "promo", taken: "taken", priceMode: "price_mode", promoPct: "promo_pct" } }
  };
  function toRow(m, obj) { var r = {}; Object.keys(obj).forEach(function (k) { if (m.cols[k]) r[m.cols[k]] = obj[k]; }); return r; }
  function fromRow(m, row) { var o = {}; Object.keys(m.cols).forEach(function (k) { o[k] = row[m.cols[k]]; }); return o; }
  function newId() { return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); }
  function check(res) {
    if (res && res.error) {
      var e = new Error(res.error.message || "Błąd bazy danych");
      e.code = res.error.code === "23505" ? "name_taken" : (res.error.code === "42501" ? "forbidden" : (res.error.code || "db_error"));
      throw e;
    }
    return res;
  }
  function mkDoc(m, row) { var data = fromRow(m, row), id = row.id; return { id: id, exists: true, data: function () { return Object.assign({}, data); } }; }

  var reloaders = [];   // po zalogowaniu/wylogowaniu odświeżamy dane (inne uprawnienia = inne widoczne rekordy)
  /* odświeżamy tylko przy prawdziwym zalogowaniu/wylogowaniu; sesja startowa i cogodzinne odnowienie tokenu
   * nie zmieniają uprawnień, a pierwsze pobranie danych i tak idzie już z sesją */
  sb.auth.onAuthStateChange(function (ev) {
    if (ev === "INITIAL_SESSION" || ev === "TOKEN_REFRESHED") return;
    reloaders.slice().forEach(function (f) { f(); });
    if (window.FLM_ON_AUTH) { try { window.FLM_ON_AUTH(ev); } catch (e) {} }
  });

  /* dzisiejsza data (RRRR-MM-DD) według zegara urządzenia, tak samo jak liczy ją aplikacja */
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  function Query(m) { this.m = m; this.filters = []; this.max = null; }
  Query.prototype.where = function (f, op, v) { if (op !== "==") throw new Error("Obsługiwane jest tylko =="); this.filters.push([f, v]); return this; };
  Query.prototype.limit = function (n) { this.max = n; return this; };
  Query.prototype.get = async function () {
    var q = sb.from(this.m.table).select("*"), m = this.m;
    this.filters.forEach(function (f) { q = q.eq(m.cols[f[0]] || f[0], f[1]); });
    /* terminy: tylko od dziś (minione nie są potrzebne i tylko zwiększają transfer),
     * posortowane, żeby limit ewentualnie uciął najdalsze terminy, a nie losowe */
    if (m.table === "slots") q = q.gte("date", today()).order("date", { ascending: true }).order("time", { ascending: true });
    if (m.table === "salons" && !this.filters.length) q = q.eq("city", CITY);
    q = q.limit(this.max || 1000);
    var res = check(await q), docs = (res.data || []).map(function (r) { return mkDoc(m, r); });
    return { docs: docs, empty: docs.length === 0, size: docs.length };
  };
  var POLL_LIVE = 180000;   // gdy połączenie na żywo działa: zapasowe odświeżenie co 3 min
  var POLL_OFF  = 30000;    // gdy połączenie na żywo nie działa: co 30 s
  Query.prototype.onSnapshot = function (cb, err) {
    var self = this, timer = null, dead = false, ch = null, live = false, last = 0, busy = false;
    function load() {
      if (dead || busy) return;
      busy = true; last = Date.now();
      self.get().then(function (snap) { busy = false; if (!dead) cb(snap); }, function (e) { busy = false; if (!dead && err) err(e); });
    }
    /* zmiana w bazie: odświeżamy z małym losowym opóźnieniem, żeby wszystkie telefony nie pytały w tej samej chwili */
    function soon() { clearTimeout(timer); timer = setTimeout(load, 300 + Math.floor(Math.random() * 1200)); }
    load();
    reloaders.push(soon);
    try {
      ch = sb.channel("flm_" + self.m.table + "_" + newId().slice(0, 8))
        .on("postgres_changes", { event: "*", schema: "public", table: self.m.table }, soon)
        .subscribe(function (status) {
          var was = live;
          live = status === "SUBSCRIBED";
          if (live && !was && last && Date.now() - last > 5000) soon();          // po ponownym połączeniu nadrabiamy ewentualne zmiany
        });
    } catch (e) {}
    /* zapas, gdyby połączenie na żywo zawiodło; nie odpytujemy, gdy aplikacja jest w tle */
    var poll = setInterval(function () {
      if (document.hidden) return;
      if (Date.now() - last >= (live ? POLL_LIVE : POLL_OFF) - 1000) load();
    }, 15000);
    function onVis() { if (!document.hidden && Date.now() - last > 20000) load(); }
    document.addEventListener("visibilitychange", onVis);
    return function () { reloaders = reloaders.filter(function (f) { return f !== soon; }); dead = true; clearInterval(poll); clearTimeout(timer); document.removeEventListener("visibilitychange", onVis); try { if (ch) sb.removeChannel(ch); } catch (e) {} };
  };

  function Coll(name) { this.name = name; this.m = MAP[name]; if (!this.m) throw new Error("Nieznana kolekcja: " + name); }
  Coll.prototype.doc = function (id) { return new Doc(this.name, id || newId()); };
  Coll.prototype.where = function (f, op, v) { return new Query(this.m).where(f, op, v); };
  Coll.prototype.get = function () { return new Query(this.m).get(); };
  Coll.prototype.onSnapshot = function (cb, err) { return new Query(this.m).onSnapshot(cb, err); };

  function Doc(name, id) { this.name = name; this.m = MAP[name]; this.id = id; }
  Doc.prototype.get = async function () {
    var res = check(await sb.from(this.m.table).select("*").eq("id", this.id).limit(1));
    var row = (res.data || [])[0];
    return row ? mkDoc(this.m, row) : { id: this.id, exists: false, data: function () { return undefined; } };
  };
  Doc.prototype.set = async function (obj) {
    var row = toRow(this.m, obj); row.id = this.id;
    check(await sb.from(this.m.table).upsert(row, { onConflict: "id" }));
  };
  Doc.prototype.update = async function (obj) {
    var res = check(await sb.from(this.m.table).update(toRow(this.m, obj)).eq("id", this.id).select("id"));
    if (!res.data || !res.data.length) { var e = new Error("Brak uprawnień lub rekord nie istnieje"); e.code = "forbidden"; throw e; }
  };
  Doc.prototype.delete = async function () {
    var res = check(await sb.from(this.m.table).delete().eq("id", this.id).select("id"));
    if (!res.data || !res.data.length) { var e = new Error("Brak uprawnień lub rekord nie istnieje"); e.code = "forbidden"; throw e; }
  };

  var DB = {
    collection: function (n) { return new Coll(n); },
    doc: function (path) { var p = String(path).split("/"); return new Doc(p[0], p[1]); },
    /* usuwa minione terminy salonu bezpośrednio w bazie (aplikacja ich już nie pobiera);
     * zabezpieczenia bazy pozwalają salonowi usunąć tylko własne terminy */
    pruneOldSlots: async function (salonId) {
      check(await sb.from("slots").delete().eq("salon_id", salonId).lt("date", today()));
    }
  };

  window.claude = { use: function (name) { return Promise.resolve(name === "db" ? DB : null); } };

  /* urządzenie wyłączone z liczenia w panelu administratora (to samo ciasteczko co w licznik.js) */
  function nieLicz() { return /(^|; )lm_nie_licz=1/.test(document.cookie); }
  /* anonimowe statystyki: tylko sumy dzienne zliczane w bazie (funkcje track_view / track_call) */
  window.FLM_STATS = {
    view: function () { if (nieLicz()) return; try { sb.rpc("track_view").then(function () {}, function () {}); } catch (e) {} },
    submitRequest: async function (o) {
      var r = await sb.rpc(HOME ? "submit_salon_request" : "submit_salon_request_city", Object.assign(HOME ? {} : { p_city: CITY }, { p_name: o.name, p_address: o.address, p_phone: o.phone, p_note: o.note }));
      if (r.error) throw r.error;
    },
    report: async function (id) {
      var r = await sb.rpc("report_salon", { p_salon: id });
      if (r.error) throw r.error;
    },
    call: function (id) { if (nieLicz()) return; try { sb.rpc("track_call", { p_salon: id }).then(function () {}, function () {}); } catch (e) {} },
    sms: function (id) { if (nieLicz()) return; try { sb.rpc("track_sms", { p_salon: id }).then(function () {}, function () {}); } catch (e) {} },
    /* flm-v159: wyświetlenia kart salonów (supabase-wyswietlenia.sql); bez tej funkcji w bazie po cichu nic */
    seen: function (ids) { if (nieLicz()) return; try { if (ids && ids.length) sb.rpc("track_salon_views", { p_salons: ids }).then(function () {}, function () {}); } catch (e) {} },
    callsFor: async function (id) {
      var d = new Date(); d.setDate(d.getDate() - 29);
      var from = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
      var r = await sb.from("calls_daily").select("day,count,sms,views").eq("salon_id", id).gte("day", from);
      /* baza bez kolumny views (nieuruchomiony supabase-wyswietlenia.sql): bez wyświetleń */
      if (r.error) r = await sb.from("calls_daily").select("day,count,sms").eq("salon_id", id).gte("day", from);
      /* baza bez kolumny sms (nieuruchomiony supabase-sms.sql): same kliknięcia "Zadzwoń" */
      if (r.error) r = await sb.from("calls_daily").select("day,count").eq("salon_id", id).gte("day", from);
      if (r.error) throw r.error;
      return r.data || [];
    }
  };

  /* flm-v156: szybki link salonu – dodawanie terminów bez logowania (supabase-szybki-link.sql) */
  window.FLM_QUICK = {
    create: async function (salonId) { var r = await sb.rpc("quick_link_create", salonId ? { p_salon: salonId } : {}); if (r.error) throw r.error; return r.data; },
    info: async function (salonId) { var r = await sb.rpc("quick_link_info", salonId ? { p_salon: salonId } : {}); if (r.error) throw r.error; return (r.data || [])[0] || null; },
    revoke: async function (salonId) { var r = await sb.rpc("quick_link_revoke", salonId ? { p_salon: salonId } : {}); if (r.error) throw r.error; },
    open: async function (tok) { var r = await sb.rpc("quick_open", { p_token: tok }); if (r.error) throw r.error; return (r.data || [])[0] || null; },
    add: async function (tok, o) {
      var r = await sb.rpc("quick_add_slot", { p_token: tok, p_date: o.date, p_time: o.time, p_dur: o.dur, p_service: o.service || "", p_price: o.price == null ? null : o.price,
        p_price_mode: o.priceMode || "exact", p_promo: o.promo == null ? null : o.promo, p_promo_pct: o.promoPct == null ? null : o.promoPct });
      if (r.error) throw r.error; return r.data;
    },
    setTaken: async function (tok, id, taken) { var r = await sb.rpc("quick_slot_set", { p_token: tok, p_slot: id, p_taken: !!taken }); if (r.error) throw r.error; },
    remove: async function (tok, id) { var r = await sb.rpc("quick_slot_delete", { p_token: tok, p_slot: id }); if (r.error) throw r.error; }
  };

  window.FLM_ADMIN = {
    /* zużycie klucza AI asystenta (supabase-kotek-ai-koszt.sql) */
    ai: async function () { var r = await sb.rpc("admin_ai_uzycie"); if (r.error) throw r.error; return r.data; },
    /* tryb asystenta: auto | mix | ai (supabase-kotek-ai-tryb.sql) */
    aiTryb: async function (s, k) { var r = await sb.rpc("admin_ai_tryb", { p_salony: s, p_klienci: k }); if (r.error) throw r.error; return r.data; },
    isAdmin: async function () { var r = await sb.rpc("is_admin"); return !r.error && r.data === true; },
    reports: async function () {
      var r = await sb.from("salon_reports").select("salon_id,count,last_at");
      if (r.error) throw r.error;
      return r.data || [];
    },
    requests: async function () {
      var r = await sb.from("salon_requests").select("*").order("created_at", { ascending: false });
      if (r.error) throw r.error;
      return (r.data || []).filter(function (x) { return (x.city || "radomsko") === CITY; });
    },
    deleteRequest: async function (id) {
      var r = await sb.from("salon_requests").delete().eq("id", id);
      if (r.error) throw r.error;
    },
    savePush: async function (sub) {
      var r = await sb.from("admin_push_subs").upsert({ endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth }, { onConflict: "endpoint" });
      if (r.error) throw r.error;
    },
    removePush: async function (endpoint) {
      var r = await sb.from("admin_push_subs").delete().eq("endpoint", endpoint);
      if (r.error) throw r.error;
    },
    clearReports: async function (id) {
      var r = await sb.from("salon_reports").delete().eq("salon_id", id);
      if (r.error) throw r.error;
    },
    /* aktywność salonów: kiedy ostatnio zmieniały terminy, przypomnienia, liczba telefonów z powiadomieniami */
    activity: async function () {
      var r = await sb.rpc("admin_activity_list");
      if (r.error) throw r.error;
      return r.data || [];
    },
    /* statystyki: konta klientów, rezerwacje, „Szukam terminu” (supabase-statystyki-klientow.sql) */
    stats: async function () {
      var r = await sb.rpc("admin_stats");
      if (r.error) throw r.error;
      return r.data || {};
    }
  };

  /* przypomnienia dla salonu: zapis i usunięcie telefonu (subskrypcji push) zalogowanego salonu */
  window.FLM_PUSH = {
    saveSalon: async function (sub) {
      var r = await sb.rpc("save_salon_push", { p_endpoint: sub.endpoint, p_p256dh: sub.p256dh, p_auth: sub.auth });
      if (r.error) throw r.error;
    },
    removeSalon: async function (endpoint) {
      var r = await sb.rpc("remove_salon_push", { p_endpoint: endpoint });
      if (r.error) throw r.error;
    },
    /* klient (bez logowania): powiadomienia o nowych wolnych terminach jednego salonu albo wszystkich */
    saveClient: async function (o) {
      var r = await sb.rpc(HOME ? "save_client_push" : "save_client_push_city", Object.assign(HOME ? {} : { p_city: CITY }, { p_endpoint: o.endpoint, p_p256dh: o.p256dh, p_auth: o.auth, p_salon: o.salon || null, p_categories: o.cats || [] }));
      if (r.error) throw r.error;
    },
    removeClient: async function (endpoint) {
      var r = await sb.rpc("remove_client_push", { p_endpoint: endpoint });
      if (r.error) throw r.error;
    }
  };

  /* pliki salonu w publicznych magazynach: "logos" (logo) i "zdjecia" (zdjęcia salonu i prac);
   * każdy salon ma własny folder o nazwie swojego id */
  function extOf(blob) { return blob.type === "image/png" ? "png" : (blob.type === "image/jpeg" ? "jpg" : "webp"); }
  async function upload(bucket, path, blob) {
    var r = await sb.storage.from(bucket).upload(path, blob, { contentType: blob.type, cacheControl: "31536000", upsert: false });
    if (r.error) throw r.error;
    return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  }
  async function removeUrls(urls) {
    var by = {};
    (urls || []).forEach(function (u) {
      var m = /\/object\/public\/([^/]+)\/(.+)$/.exec(String(u || "").split("?")[0]);
      if (m) (by[m[1]] = by[m[1]] || []).push(decodeURIComponent(m[2]));
    });
    for (var b in by) { try { await sb.storage.from(b).remove(by[b]); } catch (e) {} }
  }
  window.FLM_STORAGE = {
    uploadLogo: function (uid, blob) { return upload("logos", uid + "/logo-" + Date.now() + "." + extOf(blob), blob); },
    removeLogo: function (url) { return removeUrls([url]); },
    uploadPhoto: async function (uid, full, thumb) {
      var base = uid + "/" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      var url = await upload("zdjecia", base + "." + extOf(full), full);
      var th;
      try { th = await upload("zdjecia", base + "-m." + extOf(thumb), thumb); }
      catch (e) { await removeUrls([url]); throw e; }
      return { url: url, thumb: th };
    },
    removeFiles: removeUrls
  };

  /* SZKICE SALONÓW (tylko administrator): dane i zdjęcia przygotowane przed wizytą w salonie,
   * niewidoczne dla klientów; po rejestracji salonu przenoszone na jego konto */
  async function myUid() { var r = await sb.auth.getSession(); return r && r.data && r.data.session ? r.data.session.user.id : null; }
  function pathOf(url) { var m = /\/object\/public\/zdjecia\/(.+)$/.exec(String(url || "").split("?")[0]); return m ? decodeURIComponent(m[1]) : null; }
  window.FLM_DRAFTS = {
    list: async function () { var r = await sb.from("salon_drafts").select("*").order("updated_at", { ascending: false }); if (r.error) throw r.error; return r.data || []; },
    save: async function (id, data) {
      var r = id ? await sb.from("salon_drafts").update({ data: data, updated_at: new Date().toISOString() }).eq("id", id).select("id")
                 : await sb.from("salon_drafts").insert({ data: data }).select("id");
      if (r.error) throw r.error; return r.data && r.data[0] ? r.data[0].id : id;
    },
    remove: async function (id, photos) {
      var urls = []; (photos || []).forEach(function (p) { urls.push(p.url, p.thumb); });
      await removeUrls(urls);
      var r = await sb.from("salon_drafts").delete().eq("id", id); if (r.error) throw r.error;
    },
    uploadPhoto: async function (draftId, full, thumb) {
      var uid = await myUid(); if (!uid) throw new Error("forbidden");
      var base = uid + "/szkic-" + draftId + "/" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      var url = await upload("zdjecia", base + "." + extOf(full), full), th;
      try { th = await upload("zdjecia", base + "-m." + extOf(thumb), thumb); } catch (e) { await removeUrls([url]); throw e; }
      return { url: url, thumb: th };
    },
    removeFiles: removeUrls,
    /* kopiuje zdjęcie szkicu do folderu salonu; zwraca nowe adresy */
    copyPhoto: async function (p, salonId) {
      var out = {};
      for (var k of ["url", "thumb"]) {
        var from = pathOf(p[k]); if (!from) throw new Error("bad_photo");
        var to = salonId + "/" + from.split("/").pop();
        var r = await sb.storage.from("zdjecia").copy(from, to); if (r.error) throw r.error;
        out[k] = sb.storage.from("zdjecia").getPublicUrl(to).data.publicUrl;
      }
      return out;
    }
  };

  /* REZERWACJE: konta klientów (pseudonim + hasło, bez telefonu i e-maila) i rezerwacje z potwierdzeniem salonu.
   * Login klienta to <klucz pseudonimu>@k.<loginDomain>, więc nie myli się z loginami salonów. */
  function nickKey(n) {
    var m = { "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n", "ó": "o", "ś": "s", "ź": "z", "ż": "z" };
    return String(n || "").toLowerCase().replace(/[ąćęłńóśźż]/g, function (c) { return m[c]; }).replace(/[._-]/g, "");
  }
  function clientEmail(key) { return key + "@k." + ((window.FLM_CONFIG && window.FLM_CONFIG.loginDomain) || "salony.invalid"); }
  function codeErr(code) { var e = new Error(code); e.code = code; return e; }
  async function rpc(name, args) {
    var r = await sb.rpc(name, args || {});
    if (r.error) {
      var m = String(r.error.message || "");
      var known = ["limit", "taken", "too_late", "booking_off", "blocked", "not_client", "is_salon", "no_slot", "forbidden", "client_account", "bad_time", "bad_service", "use_range", "not_range", "closed", "too_fast", "too_many", "bad_text", "blocked_salon"];
      for (var i = 0; i < known.length; i++) if (m.indexOf(known[i]) >= 0) throw codeErr(known[i]);
      throw r.error;
    }
    return r.data;
  }
  window.FLM_BOOK = {
    nickKey: nickKey,
    register: async function (nick, password, captchaToken) {
      var chk = await rpc("client_nick_check", { p_nick: nick });
      var st = chk && chk[0] ? chk[0].status : "invalid";
      if (st !== "ok") throw codeErr("nick_" + st);
      var o = { data: { nick: nick, kind: "client" } }; if (captchaToken) o.captchaToken = captchaToken;
      var r = await sb.auth.signUp({ email: clientEmail(chk[0].nick_key), password: password, options: o });
      if (r.error) {
        if (/already/i.test(r.error.message || "")) throw codeErr("nick_taken");
        throw r.error;
      }
      if (!r.data.session) throw codeErr("confirm");
      var c = await rpc("create_client", { p_nick: nick });
      if (c !== "ok") throw codeErr("nick_" + c);
      return { id: r.data.user.id, nick: nick };
    },
    login: async function (nick, password, captchaToken) {
      var r = await sb.auth.signInWithPassword({ email: clientEmail(nickKey(nick)), password: password, options: captchaToken ? { captchaToken: captchaToken } : undefined });
      if (r.error) throw r.error;
      var me = await rpc("client_me");
      if (!me || !me[0]) { var c = await rpc("create_client", { p_nick: nick }); if (c !== "ok") throw codeErr("nick_" + c); me = await rpc("client_me"); }
      return { id: r.data.user.id, nick: me && me[0] ? me[0].nick : nick };
    },
    me: async function () { var d = await rpc("client_me"); return d && d[0] ? d[0] : null; },
    book: function (slotId) { return rpc("book_slot", { p_slot: slotId }); },
    bookRange: function (slotId, serviceId, time) { return rpc("book_range", { p_slot: slotId, p_service: serviceId, p_time: time }); },
    mine: function () { return rpc("my_bookings"); },
    cancel: function (id) { return rpc("cancel_my_booking", { p_id: id }); },
    salonList: function () { return rpc("salon_bookings"); },
    /* „Szukam terminu” (supabase-szukam-terminu.sql) */
    reqCreate: function (o) { return rpc(HOME ? "request_create" : "request_create_city", Object.assign(HOME ? {} : { p_city: CITY }, { p_grp: o.grp, p_service: o.service, p_day: o.day, p_part: o.part, p_note: o.note || null, p_mode: o.mode || "day", p_day_to: o.dayTo || null, p_wdays: o.wdays || null, p_parts: o.parts || null })); },
    reqMine: async function () { return (await rpc("request_mine")) || []; },
    reqClose: function (id) { return rpc("request_close", { p_id: id }); },
    salonReqs: async function () { return (await rpc("salon_requests")) || []; },
    salonOffer: function (id, day, time, note) { return rpc("salon_offer", { p_req: id, p_day: day, p_time: time, p_note: note || null }); },
    reqAccept: function (id, salonId) { return rpc("request_accept", { p_req: id, p_salon: salonId }); },
    publicCounts: async function () { if (!HOME) return { d7: 0 }; return (await rpc("public_request_counts")) || { d7: 0 }; },
    decide: function (id, accept) { return rpc("salon_decide", { p_id: id, p_accept: !!accept }); },
    salonCancel: function (id) { return rpc("salon_cancel_booking", { p_id: id }); },
    /* zmiana terminu potwierdzonej wizyty (zmiana-terminu.sql, flm-v175): ok | busy | past | invalid | closed */
    salonMove: function (id, day, time, force) { return rpc("salon_move_booking", { p_id: id, p_date: day, p_time: time, p_force: !!force }); },
    /* wizyty z telefonu (wizyty-telefoniczne.sql, flm-v185): ok | busy | past | invalid | name | limit | gone */
    visits: function () { return rpc("salon_visits_list"); },
    visitSave: function (id, day, time, dur, name, service, force) { return rpc("salon_visit_save", { p_id: id || null, p_date: day, p_time: time, p_dur: dur, p_name: name, p_service: service || null, p_force: !!force }); },
    visitDel: function (id) { return rpc("salon_visit_del", { p_id: id }); },
    send: function (id, body) { return rpc("send_message", { p_booking: id, p_body: body }); },
    /* kontakt z administratorem (salon i klient; administrator: adminList/adminGet/adminReply) */
    contactSend: async function (body) { var st = await rpc("contact_admin_send", { p_body: body }); if (st !== "ok") throw codeErr(st); return true; },
    contactGet: async function () { var r = await rpc("contact_admin_get"); return (r || []).slice().reverse(); },
    contactUnread: async function () { return (await rpc("contact_admin_unread")) || 0; },
    adminList: async function () { return (await rpc("admin_threads_list")) || []; },
    /* komunikaty administratora */
    annGet: async function (key) { return (await rpc("ann_get_city", { p_city: CITY, p_key: key })) || []; },
    annSeen: function (id, key) { return rpc("ann_seen", { p_id: id, p_key: key }); },
    annCreate: async function (o) { var st = await rpc("ann_create_city", { p_city: o.city || null, p_title: o.title, p_body: o.body, p_to_salons: !!o.toSalons, p_to_clients: !!o.toClients, p_cats: o.cats || [], p_salon: o.salon || null, p_nick: o.nick || null, p_expires: o.expires || null }); if (st !== "ok") throw codeErr(st); return true; },
    annList: async function () { return (await rpc("ann_list_city")) || []; },
    annCities: async function () { return (await rpc("ann_cities")) || []; },
    annDelete: function (id) { return rpc("ann_delete", { p_id: id }); },
    adminGet: async function (uid) { var r = await rpc("admin_thread_get", { p_user: uid }); return (r || []).slice().reverse(); },
    adminReply: async function (uid, body) { var st = await rpc("admin_reply", { p_user: uid, p_body: body }); if (st !== "ok") throw codeErr(st); return true; },
    messages: function (id, after) { return rpc("get_messages", { p_booking: id, p_after: after || 0 }); },
    block: function (id, on) { return rpc("salon_block", { p_booking: id, p_block: !!on }); },
    savePush: function (sub) { return rpc("save_account_push_city", { p_city: CITY, p_endpoint: sub.endpoint, p_p256dh: sub.p256dh, p_auth: sub.auth }); },
    /* flm-v151: wyłączenie powiadomień o rezerwacjach na tym telefonie (supabase-powiadomienia-v151.sql) */
    removePush: function (endpoint) { return rpc("remove_account_push", { p_endpoint: endpoint }); },
    /* przypomnienia o wizycie: "off" | "once" | "twice" */
    remindGet: function () { return rpc("my_reminder_mode"); },
    remindSet: function (mode) { return rpc("set_reminder_mode", { p_mode: mode }); }
  };

  /* pomoc AI dla kotka: Edge Function „kotek-ai” (klucz jest tylko w sekretach Supabase) */
  window.FLM_AI = async function (o) { var s = o.stan || o.rola === "klient" ? null : (await sb.auth.getSession()).data.session, r = await sb.functions.invoke("kotek-ai", { headers: { Authorization: "Bearer " + cfg.key }, body: s ? Object.assign({ token: s.access_token }, o) : o }); if (r.error) throw r.error; return r.data; };

  window.FLM_AUTH = {
    current: async function () { var r = await sb.auth.getSession(); return r && r.data && r.data.session ? r.data.session.user : null; },
    signUp: async function (email, password, name, captchaToken) {
      var o = { data: { name: name } }; if (captchaToken) o.captchaToken = captchaToken;
      var r = await sb.auth.signUp({ email: email, password: password, options: o });
      if (r.error) throw r.error;
      return { user: r.data.user, hasSession: !!r.data.session };
    },
    signIn: async function (email, password, captchaToken) {
      var r = await sb.auth.signInWithPassword({ email: email, password: password, options: captchaToken ? { captchaToken: captchaToken } : undefined });
      if (r.error) throw r.error;
      return r.data.user;
    },
    signOut: async function () { try { await sb.auth.signOut(); } catch (e) {} }
  };

  /* hasło: zmiana przez zalogowanego oraz hasło tymczasowe nadane przez administratora */
  window.FLM_PW = {
    isTemp: async function () { var r = await sb.rpc("my_pw_temp"); return !r.error && r.data === true; },
    change: async function (pw) {
      var r = await sb.auth.updateUser({ password: pw });
      if (r.error) throw r.error;
      try { await sb.rpc("clear_pw_temp"); } catch (e) {}
    },
    /* kod zapasowy: nowy (pokazywany raz) i ustawienie hasła kodem */
    recNew: async function () { return rpc("recovery_code_new"); },
    recover: async function (email, nick, code, pw) {
      var r = await rpc("account_recover", { p_email: email || clientEmail(nickKey(nick)), p_code: code, p_password: pw });
      if (!r || r.st !== "ok") throw codeErr(r && r.st || "error");
      return r.code;
    },
    adminTemp: async function (o) {
      var r = await sb.rpc("admin_temp_password", { p_salon: o.salon || null, p_nick: o.nick || null });
      if (r.error) throw r.error;
      return r.data;
    }
  };
})();
