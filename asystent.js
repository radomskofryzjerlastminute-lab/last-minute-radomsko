/* Minutek – asystent Salonów i Gabinetów.
   Fryzjer mówi albo pisze polecenie, kotek pokazuje, co zrobi, i po „tak” wykonuje to funkcjami aplikacji (window.FLM_KOT w app.js).
   Rozpoznaje słowa na telefonie. Tryb ustawia administrator (Statystyki → Asystent AI), osobno dla salonów i klientów: auto = bez AI; mix = AI (Edge Function „kotek-ai”, Gemini) tylko dla zdań niezrozumianych; ai = AI czyta zdanie pierwsza, a przy błędzie lub limicie działa automat. AI tylko tłumaczy zdanie na polecenia automatu, za zgodą osoby, a każdą zmianę i tak zatwierdza „tak”.
   Nowe pytanie = wpis w WIEDZA_S (salon) albo WIEDZA_K (klient). Nowe polecenie = wpis w POLECENIA. */
(function () {
  "use strict";
  var A = window.FLM_KOT; if (!A || window.KOTEK || !window.customElements) return;
  var e = A.esc, DNI = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"], WKAZDY = ["każdy poniedziałek", "każdy wtorek", "każdą środę", "każdy czwartek", "każdy piątek", "każdą sobotę", "każdą niedzielę"];

  /* ================= TEKST ================= */
  function bez(s) { return String(s || "").toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function norm(s) { return bez(s).replace(/[^a-z0-9]+/g, " ").trim(); }
  /* godziny i kwoty słowami → cyfry */
  var SL = {}; ["pierwsz", "drug", "trzec", "czwart", "piat", "szost", "siodm", "osm", "dziewiat", "dziesiat", "jedenast", "dwunast", "trzynast", "czternast", "pietnast", "szesnast", "siedemnast", "osiemnast", "dziewietnast", "dwudziest"].forEach(function (r, i) { ["a", "ej"].forEach(function (k) { SL[r + (r === "drug" && k === "ej" ? "iej" : r === "trzec" ? "i" + k : k)] = i + 1; }); });
  var LI = { jeden: 1, jedna: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, piec: 5, szesc: 6, siedem: 7, osiem: 8, dziewiec: 9, dziesiec: 10, jedenascie: 11, dwanascie: 12, trzynascie: 13, czternascie: 14, pietnascie: 15, szesnascie: 16, siedemnascie: 17, osiemnascie: 18, dziewietnascie: 19, dwadziescia: 20, trzydziesci: 30, czterdziesci: 40, piecdziesiat: 50, szescdziesiat: 60, siedemdziesiat: 70, osiemdziesiat: 80, dziewiecdziesiat: 90, sto: 100, dwiescie: 200, trzysta: 300, czterysta: 400, piecset: 500 };
  function cyfry(s) { /* s: tekst bez polskich znaków, z zachowanymi : . , % - */
    var w = s.replace(/[–—]/g, "-").replace(/(\d),\s+(?=\d)/g, "$1 i ").replace(/(ej|a),\s+/g, "$1 i ").replace(/([a-z])[.,;!?]+(?=\s|$)/g, "$1").replace(/[;!?„”"]/g, " ").replace(/(\d)\s*(zl|zlotych|%|proc)/g, "$1 $2").replace(/(\d)[.,](?=\s|$)/g, "$1").split(/\s+/), o = [];
    for (var i = 0; i < w.length; i++) {
      var x = w[i];
      if (/^(wpol|pol)$/.test(x) && w[i + 1] === "do" && (SL[w[i + 2]] || /^\d{1,2}$/.test(w[i + 2]))) { var h = SL[w[i + 2]] || +w[i + 2]; o.push((h - 1) + ":30"); i += 2; continue; }
      if (SL[x]) { var n = SL[x]; if (n === 20 && SL[w[i + 1]] && SL[w[i + 1]] < 5) { n += SL[w[i + 1]]; i++; } if (LI[w[i + 1]] && /^(pietnascie|trzydziesci|czterdziesci|dziesiec|dwadziescia|piecdziesiat)$/.test(w[i + 1])) { var m = LI[w[i + 1]]; i++; if (m > 15 && LI[w[i + 1]] < 10) { m += LI[w[i + 1]]; i++; } o.push(n + ":" + (m < 10 ? "0" : "") + m); } else o.push(String(n)); continue; }
      if (LI[x]) { var s2 = 0, j = i, ost = 1000; while (LI[w[j]] && LI[w[j]] < ost && (ost >= 100 || (ost >= 20 && LI[w[j]] < 10) || ost === 1000)) { ost = LI[w[j]]; s2 += ost; j++; if (ost < 20) break; } i = j - 1; o.push(String(s2)); continue; }
      o.push(x);
    }
    return o.join(" ");
  }
  function wsp(a, b) { var i = 0; while (i < a.length && a[i] === b[i]) i++; return i; }
  function odmiana(a, b) { if (a === b) return true; if (/\d/.test(a + b)) return false; var w = wsp(a, b), k = Math.min(a.length, b.length), d = Math.max(a.length, b.length); return w >= 3 && (k > 4 || d - w < 3) && w >= k - 2 && w >= d - 3; }
  function wielka(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ================= DZIEŃ, GODZINA, KWOTA ================= */
  var MIE = ["styczni", "lut", "marc", "kwietni", "maj", "czerwc", "lipc", "sierpni", "wrzesni", "pazdziernik", "listopad", "grudni"], TYG = [/^niedziel/, /^poniedzial/, /^wtor/, /^srod[aey]?$/, /^czwart(ek|ku|ki)$/, /^piat(ek|ku|ki)$/, /^sobot/];
  function dtz(off) { var d = A.dateOf(off).split("-"); return new Date(+d[0], d[1] - 1, +d[2]); }
  function opisDnia(off) { var d = dtz(off), x = d.getDate() + "." + ("0" + (d.getMonth() + 1)).slice(-2); return (off === 0 ? "dziś, " : off === 1 ? "jutro, " : "") + DNI[d.getDay()] + " " + x; }
  /* zwraca {d:[przesunięcia], t: tekst bez dni} */
  function dni(q) {
    var w = q.split(" "), zn = [], uz = {}, dzis = dtz(0), wd = dzis.getDay();
    function data(dd, mm) { var r = dzis.getFullYear(), x = new Date(r, mm - 1, dd); if (x < dzis) x = new Date(r + 1, mm - 1, dd); return x.getDate() === dd ? Math.round((x - dzis) / 864e5) : null; }
    for (var i = 0; i < w.length; i++) {
      var o = null, n = 1, p = w[i - 1] || "";
      if (/^dzis(iaj|iejsz\w*)?$/.test(w[i])) o = 0; else if (/^jutr/.test(w[i])) o = 1; else if (/^pojutrz/.test(w[i])) o = 2;
      else if (w[i] === "za" && /^(tydzien|dzien)$/.test(w[i + 1])) { o = w[i + 1] === "dzien" ? 1 : 7; n = 2; }
      else if (w[i] === "za" && /^\d{1,2}$/.test(w[i + 1]) && /^(dni|tygodni\w*)$/.test(w[i + 2])) { o = +w[i + 1] * (w[i + 2] === "dni" ? 1 : 7); n = 3; }
      else if (/^weekend/.test(w[i])) { var so = (6 - wd + 7) % 7; if (wd === 0) { zn.push({ i: i, o: 0 }); } else { zn.push({ i: i, o: so }); zn.push({ i: i, o: so + 1 }); } uz[i] = 1; continue; }
      else if (/^\d{1,2}$/.test(w[i]) && w[i + 1]) { for (var m = 0; m < 12; m++) if (w[i + 1].indexOf(MIE[m]) === 0) { o = data(+w[i], m + 1); n = 2; } if (o === null && w[i + 1] === "do" && w[i + 3]) for (m = 0; m < 12; m++) if (w[i + 3].indexOf(MIE[m]) === 0 && /^\d{1,2}$/.test(w[i + 2])) o = data(+w[i], m + 1); }
      else if (/^\d{1,2}\.\d{2}$/.test(w[i]) && !/^(o|od|do|na|godz\w*|i|a)$/.test(p) && +w[i].split(".")[1] >= 1 && +w[i].split(".")[1] <= 12) o = data(+w[i].split(".")[0], +w[i].split(".")[1]);
      else for (var k = 0; k < 7; k++) if (TYG[k].test(w[i])) { o = (k - wd + 7) % 7; if (/^(przyszl|nastepn)/.test(p)) { if (o < 7) o += 7; uz[i - 1] = 1; } }
      if (o !== null) { zn.push({ i: i, o: o }); for (var j = 0; j < n; j++) uz[i + j] = 1; if (/^(w|we|na|od)$/.test(p) && !(p === "od" && w[i + n] !== "do")) uz[i - 1] = 1; i += n - 1; }
    }
    var zt = zn.filter(function (x) { return x.o === 7 && /^tydzien/.test(w[x.i + 1] || ""); })[0]; if (zt && zn.length === 2) { var dt2 = zn.filter(function (x) { return x !== zt; })[0]; if (TYG.some(function (r) { return r.test(w[dt2.i]); })) { zn = [{ i: dt2.i, o: dt2.o + 7 }]; } }
    var d = zn.map(function (x) { return x.o; }), zak = false;
    if (zn.length === 2 && /^(do|-)$/.test(w[zn[0].i + 1] === "do" ? "do" : w[zn[1].i - 1] || "") && (/\bod\b/.test(q) || /\bdo\b/.test(q))) { var a = d[0], b = d[1]; if (b < a) b += 7; if (b - a < 60) { d = []; for (i = a; i <= b; i++) d.push(i); zak = true; } }
    if (/\bcodziennie\b|\bcaly tydzien\b/.test(q) && !d.length) { d = [0, 1, 2, 3, 4, 5, 6]; }
    return { d: d.filter(function (x, i2) { return d.indexOf(x) === i2; }).sort(function (x, y) { return x - y; }), t: w.filter(function (x, i2) { return !uz[i2] && !(zak && x === "do" && uz[i2 + 1]); }).join(" "), zak: zak };
  }
  function kwota(t) { /* {c: cena, p: procent, t: reszta} */
    var c = null, p = null;
    t = t.replace(/(?:znizk\w*|rabat\w*|promocj\w*|taniej|minus|obniz\w*)?\s*(?:o |do |na )?(\d{1,2}) ?(?:%|proc\w*)/, function (_, n) { p = +n; return " "; });
    t = t.replace(/(?:\b(?:za|cena|cene|cenie|ceny|po|promocj\w*|w cenie|kosztuje|na|do|od)\s+)?(\d{1,4}(?:[.,]\d{1,2})?) ?(?:zl|zlotych|zlote|zloty)\b/, function (_, n) { if (c === null) c = parseFloat(n.replace(",", ".")); return " "; });
    if (c === null && p === null) t = t.replace(/\b(?:za|cena|cene|cenie|promocj\w*|po)\s+(\d{1,4}(?:[.,]\d{1,2})?)(?![:\d])(?! (?:godz|min))/, function (_, n) { c = parseFloat(n.replace(",", ".")); return " "; });
    return { c: c, p: p, t: t.replace(/\s+/g, " ").trim() };
  }
  var G = "(\\d{1,2})(?:[:.](\\d{2})|\\s(00|05|10|15|20|30|40|45|50)(?![\\d:.]))?";
  function godziny(t, off) { /* {od, do, l:[pojedyncze], min, t} */
    var r = { od: null, do: null, l: [], min: null, t: t }, sal = A.salon(), H = sal && off != null ? A.hoursOn(sal, A.dateOf(off)) : null, wie = /wieczor|po poludniu|popoludni/.test(t), ran = /\brano\b|przed poludniem/.test(t);
    function mk(h, m) { h = +h; m = +(m || 0); if (h > 24 || m > 59) return null; if (h < 12 && !ran && h > 0) { var a = h * 60 + m, b = a + 720; if (wie && h < 11) h += 12; else if (H ? (a < H.a && b <= H.b) : h < 7) h += 12; } return A.fromMin(h * 60 + m); }
    var x;
    t = t.replace(/\b(?:godzin[aeyi]|godz)\b\.?/g, "o");
    if ((x = new RegExp("(?:\\bod |miedzy |\\bw godzinach |\\bo )?(?:o )?" + G + "\\s*(?:do|-|a)\\s*(?:o )?" + G).exec(t))) { r.od = mk(x[1], x[2] || x[3]); r.do = mk(x[4], x[5] || x[6]); if (r.od && r.do && A.toMin(r.do) <= A.toMin(r.od) && +x[4] < 12) r.do = A.fromMin(A.toMin(r.do) + 720); t = t.replace(x[0], " "); }
    if ((x = /(?:przez |na )?(\d{1,3}) ?min\w*/.exec(t))) { r.min = +x[1]; t = t.replace(x[0], " "); }
    else if ((x = /(?:przez |na )?(?:pol o\b|pol godziny)/.exec(t))) { r.min = 30; t = t.replace(x[0], " "); } else if ((x = /\bpoltorej o\b/.exec(t))) { r.min = 90; t = t.replace(x[0], " "); }
    else if ((x = /(?:przez |na )(?:(\d) )?(?:o)$/.exec(t.trim()))) { r.min = (+x[1] || 1) * 60; t = t.trim().replace(x[0], " "); }
    if (!r.od) {
      var re = new RegExp("(?:\\b(?:o|na|od|z|termin|okienko|i|oraz|,)\\s+|,\\s*|^)" + G + "(?=\\s|,|$)", "g"), l = [], u;
      while ((x = re.exec(t))) { u = mk(x[1], x[2] || x[3]); if (u) l.push(u); re.lastIndex = x.index + x[0].length; }
      if (!l.length && (x = new RegExp("(?:^|\\s)(\\d{1,2})[:.](\\d{2})(?=\\s|$)").exec(t))) { u = mk(x[1], x[2]); if (u) l.push(u); }
      if (!l.length && (x = /(?:^|\s)(\d{1,2})(?=\s|$)/.exec(t)) && +x[1] >= 6 && +x[1] < 24) { u = mk(x[1]); if (u) l.push(u); }
      r.l = l; t = t.replace(re, " ").replace(/(^|\s)\d{1,2}([:.]\d{2})?(?=\s|$)/g, " ");
    }
    r.t = t.replace(/\s+/g, " ").trim(); return r;
  }
  /* usługa z cennika; zwraca listę najlepszych dopasowań */
  var SMIE = /^(dodaj|opublikuj|publikuj|wystaw|wrzuc|wstaw|zapisz|mam|jest|wolny|wolne|wolna|termin\w*|okien\w*|prosze|nowy|na|w|we|o|i|z|za|do|od|usluga|uslugi|usluge|cena|cene|ceny|zmien|usun|skasuj|minutek|minutku|klient\w*|godzin\w*|oraz|mi|sie|zwolnil\w*|promocj\w*|to|bedzie|chce|poprosze|dla|ten|jeszcze|jeden|zl|cennik\w*|nowa|nazwa|teraz|rano|wieczorem|salon\w*|przesun|przenies|popoludniu|poludniu|po)$/;
  function slowa(t) { return norm(t).split(" ").filter(function (x) { return x.length > 2 && !SMIE.test(x) && !/^\d+$/.test(x); }); }
  function uslugi(t, bezDom) {
    var s = A.salon(), w = slowa(t), l = [], naj = 0; if (!w.length || !s) return [];
    (bezDom ? s.services || [] : A.allSvc(s)).forEach(function (v) {
      var n = norm(A.svcName(v.name)).split(" ").filter(function (x) { return x.length > 2; }), tr = 0; n.forEach(function (x) { if (w.some(function (y) { return odmiana(x, y); })) tr++; }); if (!tr) return;
      var p = tr * 2 - (n.length - tr) * .5 - (w.length - tr) * .1; if (p > naj + .01) { naj = p; l = [v]; } else if (Math.abs(p - naj) <= .01) l.push(v);
    });
    return l;
  }
  function osoba(t, l) { /* rezerwacja lub prośba po pseudonimie */
    var w = norm(t).split(" ").filter(function (x) { return x.length > 1; });
    return l.filter(function (b) { return norm(b.nick).split(" ").some(function (n) { return n.length > 1 && w.some(function (y) { return odmiana(n, y) || (n.length > 4 && y === n); }); }) || w.indexOf(norm(b.nick).replace(/ /g, "")) >= 0; });
  }

  /* ================= ODPOWIEDZI ================= */
  function o(t, l, dol, p, wiecej) { return Object.assign({ h: "<p>" + t + "</p>" + (l && l.length ? "<ul>" + l.join("") + "</ul>" : "") + (dol || ""), p: p || [] }, wiecej || {}); }
  function k(n, st, op, dol, kl) { return '<li class="mk-k">' + (st ? '<span class="mk-st ' + (kl || "") + '">' + e(st) + "</span>" : "") + "<b>" + e(n) + "</b>" + (op ? "<small>" + e(op) + "</small>" : "") + (dol ? '<div class="mk-dol">' + dol + "</div>" : "") + "</li>"; }
  function idz(v, t) { return '<button type="button" class="mk-link" data-idz="' + v + '">' + e(t) + " →</button>"; }
  function zad(q, t) { return '<button type="button" class="mk-mini" data-q="' + e(q) + '">' + e(t) + "</button>"; }
  function pl(n, a, b, c) { return n + " " + (n === 1 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c); }
  var STAN = null, OST = null, COFNIJ = null; /* STAN: pytanie albo potwierdzenie, na które czekam */
  function potw(tyt, l, przycisk, fn, wiecej) { STAN = Object.assign({ typ: "potw", fn: fn, sl: norm(przycisk).replace(/^tak ?/, "") }, wiecej || {}); return o("<b>" + tyt + "</b>", l, "", [{ t: przycisk, q: "tak", g: 1 }, { t: "Nie", q: "nie" }], { mow: norm2mow(tyt, l) + ". Powiedz tak albo nie.", czekam: 1 }); }
  function naGlos(h) { return norm2mow(h.replace(/<ul>[\s\S]*<\/ul>/, "").replace(/<(button|a)\b[\s\S]*?<\/\1>/g, "").replace(/<p class="mk-pr">[\s\S]*?<\/p>/g, "").replace(/([.!?])(<\/\w+>)*$/, "$1"), []).replace(/([.!?])(\s*\.)+/g, "$1"); }
  function norm2mow(t, l) { return (t + ". " + (l || []).join(". ")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
  function pytaj(t, plan, pole, p) { STAN = { typ: "pyt", plan: plan, pole: pole }; return o(t, [], "", p, { czekam: 1 }); }

  /* ================= TERMINY ================= */
  function opisTerminu(x) { return A.isRange(x) ? "Wolne godziny " + x.time + "–" + A.endOf(x) : x.time + "–" + A.endOf(x) + ", " + A.svcName(x.service); }
  function plan0(q, st) { /* wyłuskuje z polecenia dzień, godziny, usługę, cenę */
    var a = cyfry(bez(q)), D = dni(a), K = kwota(D.t), off = D.d.length ? D.d[0] : st && st.dni ? st.dni[0] : 0, g = godziny(K.t, off), u = uslugi(g.t, false);
    return { dni: D.d.length ? D.d : null, od: g.od, do: g.do, l: g.l, min: g.min, cena: K.c, proc: K.p, usl: u, reszta: g.t };
  }
  function doS(P) { var m = A.toMin(P.l[0]), h = P.dni && A.hoursOn(A.salon(), A.dateOf(P.dni[0])), l = [m + 60, m + 120, m + 180].filter(function (x) { return !h || x < h.b; }); if (h && h.b > m) l.push(h.b); return l.map(function (x) { return "Do " + A.fromMin(x); }); }
  function powtorz(t) {
    var z = A.ostatni(), d = dni(cyfry(bez(t))).d, v = z && z.kind === "svc" ? A.allSvc(A.salon()).filter(function (x) { return String(x.id) === String(z.svc); })[0] : null; if (!z || z.kind === "svc" && !v) return o("Nie pamiętam jeszcze żadnego terminu dodanego na tym telefonie.", [], "", ["Dodaj termin"]);
    var pr = z.promo ? parseFloat(String(z.promo).replace(",", ".")) : null, plan = { dni: d.length ? d : null, od: v ? null : z.time, do: v ? null : z.to, l: v ? [z.time] : [], usl: v ? [v] : [], cena: v && pr != null && A.modeOf(v) !== "ask" ? pr : null, proc: v && pr != null && A.modeOf(v) === "ask" ? pr : null };
    return d.length ? dodaj("", plan) : pytaj("Na który dzień? <b>" + e(v ? A.svcName(v.name) + ", " + z.time : "Wolne godziny " + z.time + "–" + z.to) + "</b>", plan, "dodaj", dniS());
  }
  /* najbliższy dzień pracy po podanym (do podpowiedzi „To samo: …”) */
  function poDniu(d) { for (var i = d + 1; i < 14; i++) if (!A.closedOn(A.salon(), A.dateOf(i))) return i; return null; }
  function toSamo(d) { var n = poDniu(d), x; if (n == null) return []; x = dtz(n); return [{ t: "To samo: " + opisDnia(n).replace(/^\w+, /, ""), q: "powtórz ostatni termin " + x.getDate() + " " + MIEP[x.getMonth()] }]; }
  var MIEP = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
  function dodaj(q, st) {
    var n = plan0(q, st), P = st || { dni: null, od: null, do: null, l: [], usl: [], cena: null, proc: null }, s = A.salon();
    if (n.dni) { P.dni = n.dni; P.domysl = false; } if (n.od) { P.od = n.od; P.do = n.do; P.l = []; } else if (n.l.length) { if (st && st.pole === "do") { P.do = n.l[0]; } else { P.l = n.l; P.od = P.do = null; } } if (n.usl.length) P.usl = n.usl; if (n.cena != null) P.cena = n.cena; if (n.proc != null) P.proc = n.proc; if (n.min) P.min = n.min; if (/wolne godziny|bez uslugi|dowoln/.test(norm(q))) { P.zakres = true; P.usl = []; }
    if (st && st.pole === "do" && P.do && P.l.length) { P.od = P.l[0]; P.l = []; }
    P.pole = "";
    if (!P.od && !P.l.length && !P.dni) return pytaj("Którego dnia masz wolne?", Object.assign(P, { pole: "dzien" }), "dodaj", dniS());
    if (!P.od && !P.l.length) return pytaj("Od której masz wolne? <b>" + e(wielka(opisDnia(P.dni[0]))) + "</b>", Object.assign(P, { pole: "godz" }), "dodaj", godzS(P.dni[0]));
    if (P.l.length && !P.usl.length && P.min) { P.od = P.l[0]; P.do = A.fromMin(A.toMin(P.od) + P.min); P.l = []; }
    if (P.l.length && P.zakres && !P.do) { P.pole = "do"; return pytaj("Od " + P.l[0] + ". Do której masz wolne?", P, "dodaj", doS(P)); }
    if (P.l.length && !P.usl.length) { P.pole = "usl"; return pytaj("Co ma być o " + P.l.join(", ") + "? Przy „Wolne godziny” klient sam wybierze usługę.", P, "dodaj", ["Wolne godziny"].concat(A.allSvc(s).slice(1, 8).concat(A.allSvc(s)[0]).map(function (v) { return A.svcName(v.name); }))); }
    if (P.l.length && P.usl.length > 1) { P.pole = "usl"; return pytaj("Która usługa?", P, "dodaj", P.usl.slice(0, 6).map(function (v) { return A.svcName(v.name); })); }
    if (!P.dni) { var t0 = A.toMin(P.od || P.l[0]); P.dni = [t0 > A.nowMin() ? 0 : 1]; P.domysl = true; }
    /* sprawdzenie przed pokazaniem */
    var zle = [], L = [], v = P.usl[0], prom = P.cena != null ? P.cena : P.proc, uwCena = "";
    if (v && !P.od && !A.noPrice(s) && prom != null) {
      if (P.proc != null && A.modeOf(v) !== "ask" && v.price) { prom = Math.round(v.price * (100 - P.proc)) / 100; }
      else if (P.cena != null && A.modeOf(v) === "ask") { prom = null; uwCena = "Ta usługa nie ma ceny w cenniku, więc kwoty nie dopiszę. Cenę dodasz poleceniem „zmień cenę " + A.svcName(v.name) + " na " + P.cena + " zł”."; }
      else if (P.cena != null && v.price && P.cena === +v.price) prom = null;
      if (prom != null) { var c = A.promoCheck(v, prom); if (c.err) { uwCena = c.err + " Podam zwykłą cenę."; prom = null; } }
    } else prom = null;
    P.dni.forEach(function (d) {
      var nz = opisDnia(d);
      if (d < 0 || d >= A.ndays) return zle.push(nz + ": terminy można dodawać tylko na najbliższe 14 dni");
      if (A.closedOn(s, A.dateOf(d))) return zle.push(nz + ": salon jest zamknięty");
      (P.od ? [P.od] : P.l).forEach(function (t) {
        var a = A.toMin(t), b = P.od ? A.toMin(P.do) : a + (+v.dur || 30), kol = A.moje().filter(function (x) { return x.date === A.dateOf(d) && a < A.toMin(x.time) + x.dur && A.toMin(x.time) < b; })[0], h = A.hoursOn(s, A.dateOf(d));
        if (!(b > a)) return zle.push("godzina „do” musi być późniejsza niż „od”"); if (P.od && b - a > 1080) return zle.push("wolne godziny mogą trwać najwyżej 18 godzin");
        if (d === 0 && (P.od ? b : a) <= A.nowMin()) return zle.push(nz + ", " + t + ": ta godzina już minęła"); if (kol) return zle.push(nz + ", " + t + ": nachodzi na " + opisTerminu(kol));
        L.push({ day: d, time: t, to: P.od ? P.do : "", svc: P.od ? null : v.id, promo: prom, poza: h && (a < h.a || b > h.b) });
      });
    });
    if (!L.length) { STAN = null; return o("Nie mogę tego dodać: " + e(zle.join("; ")) + ". Podaj inny dzień albo godzinę.", [], "", []); }
    var karty = L.slice(0, 8).map(function (x) {
      var b = x.to || A.fromMin(A.toMin(x.time) + (+v.dur || 30)), cena = P.od || A.noPrice(s) ? "" : x.promo != null ? (A.modeOf(v) === "ask" ? "zniżka " + x.promo + "%" : x.promo + " zł zamiast " + A.priceLabel(v)) : A.priceLabel(v);
      return k(wielka(opisDnia(x.day)) + ", " + x.time + "–" + b, "", (P.od ? "Wolne godziny, usługę wybierze klient" : A.svcName(v.name)) + (cena ? ", " + cena : "") + (x.poza ? ". Uwaga: poza godzinami otwarcia" : ""));
    });
    if (zle.length) karty.push('<li class="mk-uw">Pomijam: ' + e(zle.join("; ")) + "</li>"); if (P.domysl) karty.push('<li class="mk-uw">Nie usłyszałem dnia, więc przyjmuję ' + (P.dni[0] === 0 ? "dziś" : "jutro") + ". Inny dzień? Po prostu go powiedz.</li>"); if (uwCena) karty.push('<li class="mk-uw">' + e(uwCena) + "</li>");
    if (s.approved === false) karty.push('<li class="mk-uw">Salon czeka na zatwierdzenie, więc klienci zobaczą termin dopiero potem.</li>');
    return potw(L.length > 1 ? "Opublikować " + pl(L.length, "termin", "terminy", "terminów") + "?" : "Opublikować termin?", karty, "Tak, opublikuj", async function () {
      var ok = [], bl = []; for (var i = 0; i < L.length; i++) { var r = await A.dodaj(L[i]); if (r.ok) ok.push(L[i]); else bl.push(opisDnia(L[i].day) + ", " + L[i].time + ": " + r.err); }
      if (ok.length) COFNIJ = { t: pl(ok.length, "termin", "terminy", "terminów"), fn: async function () { var n2 = 0; for (var j = 0; j < ok.length; j++) { var x = A.znajdz(A.dateOf(ok[j].day), ok[j].time); if (x && !A.isTaken(x) && (await A.usun(x.id)).ok) n2++; } return n2; } };
      var no = ok.length ? await pasujace(A.moje().filter(function (x) { return !A.isTaken(x) && ok.some(function (y) { return A.dateOf(y.day) === x.date && y.time === x.time; }); })) : [];
      return o((ok.length ? "Gotowe! Opublikowałem " + pl(ok.length, "termin", "terminy", "terminów") + "." : "") + (bl.length ? " Nie udało się: " + e(bl.join("; ")) : "") + (no.length ? " Ktoś właśnie tego szuka:" : ""), no.slice(0, 3).map(kartaP), ok.length ? idz("mine", "Moje terminy") : "", ok.length ? toSamo(Math.max.apply(null, P.dni)).concat(["Dodaj kolejny termin", "Cofnij"]) : []);
    }, { plan: P, popr: dodaj });
  }
  function szukajTerminow(q, filtr) { /* istniejące terminy pasujące do dnia / godziny / usługi */
    var n = plan0(q), l = A.moje().filter(filtr || function () { return true; });
    if (n.dni) l = l.filter(function (x) { return n.dni.indexOf(A.offsetOf(x.date)) >= 0; });
    var h = n.od ? [n.od] : n.l; if (h.length) l = l.filter(function (x) { return h.some(function (t) { return x.time === t || (A.isRange(x) && A.toMin(t) >= A.toMin(x.time) && A.toMin(t) < A.toMin(x.time) + x.dur) || A.fromMin(A.toMin(t) + 720) === x.time; }); });
    if (n.usl.length && !h.length) { var f = l.filter(function (x) { return n.usl.some(function (v) { return v.name === x.service; }); }); if (f.length) l = f; }
    return { l: l, n: n, sprec: !!(n.dni || h.length || n.usl.length) };
  }
  function wybor(l, czas, tyt) { return o(tyt || "Który termin?", [], "", l.slice(0, 7).map(function (x) { return { t: opisDnia(A.offsetOf(x.date)) + ", " + x.time, q: czas + " termin " + (function (d) { return d.getDate() + " " + ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"][d.getMonth()]; })(dtz(A.offsetOf(x.date))) + " o " + x.time }; })); }
  function kartaT(x) { var b = A.slotBooking(x.id); return k(wielka(opisDnia(A.offsetOf(x.date))) + ", " + x.time + "–" + A.endOf(x), A.isTaken(x) ? "zajęty" : "wolny", (A.isRange(x) ? "Wolne godziny" : A.svcName(x.service)) + (b ? ". Rezerwacja: " + b.nick : ""), "", A.isTaken(x) ? "nie" : "tak"); }
  function zajmij(q, tk) {
    var r = szukajTerminow(q, function (x) { return A.isTaken(x) !== tk; }), l = r.l, sl = tk ? "zajmij" : "zwolnij";
    if (!l.length) return o(tk ? "Nie widzę takiego wolnego terminu." : "Nie widzę takiego zajętego terminu.", [], idz("mine", "Moje terminy"));
    if (!r.sprec && l.length > 1 || l.length > 1 && !/wszystk/.test(norm(q))) return wybor(l, sl, tk ? "Który termin jest już zajęty?" : "Który termin zwolnić?");
    if (tk && l.length === 1 && A.isRange(l[0])) { var np = plan0(bez(q)), hh = np.od || np.l[0], X = l[0], S0a = A.toMin(X.time), S0b = S0a + X.dur; if (hh && A.toMin(hh) >= S0a && A.toMin(hh) < S0b) return (async function () {
      var a1 = A.toMin(hh), pr = (await przyjete()).filter(function (y) { return y.my_day === X.date && y.my_time === hh; })[0], us = pr ? uslugi(pr.service, true)[0] : np.usl[0]; if (!np.do && !pr && !np.min && a1 === S0a) return potw("Oznaczyć jako zajęte całe wolne godziny?", [kartaT(X)], "Tak, zajęty", async function () { var y = await A.zajety(X.id, true); return o(y.err ? e(y.err) : "Gotowe. Klienci już ich nie widzą.", [], idz("mine", "Moje terminy")); });
      var b1 = Math.min(S0b, np.do ? A.toMin(np.do) : a1 + (np.min || us && us.dur || 30)), cz = [[S0a, a1], [b1, S0b]].filter(function (y) { return y[1] - y[0] >= 15; }), off = A.offsetOf(X.date), op = function (y) { return A.fromMin(y[0]) + "–" + A.fromMin(y[1]); };
      return potw("Zająć " + op([a1, b1]) + "?", [k(wielka(opisDnia(off)), "", cz.length ? "Nadal wolne: " + cz.map(op).join(" i ") : "Nic wolnego nie zostanie")], "Tak, zajęty", async function () {
        var y = cz.length ? await A.zmien(X.id, { time: A.fromMin(cz[0][0]), to: A.fromMin(cz[0][1]) }) : await A.zajety(X.id, true); if (y.ok && cz[1]) y = await A.dodaj({ day: off, time: A.fromMin(cz[1][0]), to: A.fromMin(cz[1][1]), svc: null, promo: null }); return o(y.err ? "Nie udało się: " + e(y.err) : "Gotowe. " + (cz.length ? "Klienci widzą już tylko pozostałe godziny." : "Klienci już ich nie widzą."), [], idz("mine", "Moje terminy")); });
    })(); }
    var b = !tk && l.map(function (x) { return A.slotBooking(x.id); }).filter(Boolean)[0];
    return potw(tk ? "Oznaczyć jako zajęty?" : "Zwolnić termin?", l.map(kartaT).concat(b ? ['<li class="mk-uw">Klient ' + e(b.nick) + " ma tu rezerwację. Dostanie powiadomienie o odwołaniu.</li>"] : []), tk ? "Tak, zajęty" : "Tak, zwolnij", async function () { var bl = ""; for (var i = 0; i < l.length; i++) { var x = await A.zajety(l[i].id, tk); if (x.err) bl = x.err; } return o(bl ? e(bl) : tk ? "Gotowe. Klienci już go nie widzą." : "Gotowe. Klienci znowu widzą ten termin.", [], idz("mine", "Moje terminy"), bl ? [] : tk ? [{ t: "Zapisz, kto przyjdzie", q: "zapisz klienta" }, "Inna sprawa"] : ["Kto szuka terminu?", "Inna sprawa"]); });
  }
  function usun(q) {
    var r = szukajTerminow(q), l = r.l, wsz = /wszystk|cale|caly/.test(norm(q));
    if (!l.length) return o("Nie widzę takiego terminu.", [], idz("mine", "Moje terminy")); if (l.length > 1 && !(wsz && r.sprec)) return wybor(l, "usuń", wsz && !r.sprec ? "Dla bezpieczeństwa podaj dzień, na przykład „usuń wszystkie terminy jutro”. Albo wybierz jeden:" : "Który termin usunąć?");
    var b = l.map(function (x) { return A.slotBooking(x.id); }).filter(Boolean);
    return potw(l.length > 1 ? "Usunąć " + pl(l.length, "termin", "terminy", "terminów") + "?" : "Usunąć termin?", l.slice(0, 10).map(kartaT).concat(b.length ? ['<li class="mk-uw">Rezerwacja: ' + e(b.map(function (x) { return x.nick; }).join(", ")) + ". Klient dostanie powiadomienie o odwołaniu.</li>"] : []), "Tak, usuń", async function () { var n = 0, bl = ""; for (var i = 0; i < l.length; i++) { var x = await A.usun(l[i].id); if (x.ok) n++; else bl = x.err; } return o((n ? "Usunąłem " + pl(n, "termin", "terminy", "terminów") + "." : "") + (bl ? " " + e(bl) : ""), [], idz("mine", "Moje terminy")); });
  }
  async function przesun(q) {
    try { var pw = pewne(await A.rez(true)); if (pw.length && (/wizyt|rezerw|klient/.test(norm(q)) || osoba(q, pw).length)) return przesunW(q); } catch (x) { }
    var a = cyfry(bez(q)), x = /^(.*?)\s(?:na|do)\s(.*)$/.exec(a.replace(/^(przesun|przenies|zmien|przeloz)\s*/, " ").replace(/\bna na\b/, "na")), lewa = x ? x[1] : a, prawa = x ? x[2] : "";
    var r = szukajTerminow(lewa || ""), l = r.l; if (!l.length) return o("Nie widzę takiego terminu.", [], idz("mine", "Moje terminy"));
    if (l.length > 1) return wybor(l, "przesuń" + (prawa ? "" : ""), "Który termin zmienić? Powiedz na przykład „przesuń termin jutro o 15 na 16”.");
    var t = l[0], n = plan0(prawa, { dni: [A.offsetOf(t.date)] }), up = {}, op = []; if (!prawa) return pytaj("Na kiedy przesunąć „" + e(opisTerminu(t)) + "”?", { lewa: lewa }, "przesun");
    if (n.dni) up.day = n.dni[0]; if (n.od) { up.time = n.od; up.to = n.do; } else if (n.l.length) up.time = n.l[0];
    if (n.usl.length === 1 && !A.isRange(t)) up.svc = n.usl[0].id; if (n.cena != null) up.promo = n.cena; else if (n.proc != null) up.promo = t.price ? Math.round(t.price * (100 - n.proc)) / 100 : n.proc;
    if (!Object.keys(up).length) return pytaj("Na kiedy przesunąć „" + e(opisTerminu(t)) + "”?", { lewa: lewa }, "przesun");
    var b = A.slotBooking(t.id), nd = up.day != null ? up.day : A.offsetOf(t.date), nt = up.time || t.time, na0 = A.toMin(nt), nk = na0 + (up.to ? A.toMin(up.to) - na0 : t.dur), kol = A.moje().filter(function (y) { return y.id !== t.id && y.date === A.dateOf(nd) && na0 < A.toMin(y.time) + y.dur && A.toMin(y.time) < nk; })[0];
    if (nd < 0 || nd >= A.ndays) return o("Terminy mogą być tylko w najbliższych 14 dniach."); if (A.closedOn(A.salon(), A.dateOf(nd))) return o("Salon jest wtedy zamknięty (" + e(opisDnia(nd)) + ")."); if (kol) return o("Wtedy masz już inny termin: " + e(opisTerminu(kol)) + ". Podaj inną godzinę.");
    return potw("Zmienić termin?", [k("Teraz: " + opisDnia(A.offsetOf(t.date)), "", opisTerminu(t)), k("Będzie: " + opisDnia(nd) + ", " + nt + (up.to ? "–" + up.to : ""), "", (up.svc != null ? A.svcName(n.usl[0].name) + ". " : "") + (up.promo != null ? "Cena promocyjna: " + up.promo + (t.price ? " zł" : "%") : ""), "", "tak")].concat(b ? ['<li class="mk-uw">Ten termin ma rezerwację (' + e(b.nick) + "). Uzgodnij zmianę z klientem, najlepiej wiadomością.</li>"] : []), "Tak, zmień", async function () { var st0 = { day: A.offsetOf(t.date), time: t.time, to: A.isRange(t) ? A.endOf(t) : undefined }, z = await A.zmien(t.id, up), tylko = up.svc == null && up.promo == null; if (z.ok) COFNIJ = tylko && !b ? { wl: "Termin wrócił na " + opisDnia(st0.day) + ", " + st0.time + ".", fn: async function () { return (await A.zmien(t.id, st0)).ok; } } : null; return z.ok ? o("Gotowe, termin zmieniony.", [], idz("mine", "Moje terminy"), COFNIJ ? ["Cofnij"] : []) : o("Nie udało się: " + e(z.err)); });
  }
  function lista(q) {
    var r = szukajTerminow(q), l = r.l, wol = /woln/.test(norm(q)), zaj = /zajet/.test(norm(q)); if (wol) l = l.filter(function (x) { return !A.isTaken(x); }); if (zaj) l = l.filter(A.isTaken);
    var w = l.filter(function (x) { return !A.isTaken(x); }).length, kied = r.n.dni ? " (" + r.n.dni.map(opisDnia).join(", ") + ")" : "";
    if (!l.length) return o("Nie masz " + (wol ? "wolnych " : "") + "terminów" + kied + ".", [], "", ["Dodaj termin"]);
    var t = "Masz " + pl(l.length, "termin", "terminy", "terminów") + kied + ", " + (w === 1 ? "wolny jest 1" : "wolnych: " + w) + "."; return o(t, l.slice(0, 10).map(kartaT), l.length > 10 ? idz("mine", "Wszystkie terminy") : idz("mine", "Moje terminy"), ["Dodaj termin", "Rezerwacje"], { mow: t + " " + l.slice(0, 5).map(function (x) { return opisDnia(A.offsetOf(x.date)) + " " + x.time + (A.isTaken(x) ? " zajęty" : " wolny"); }).join(". ") });
  }

  /* ================= REZERWACJE I WIADOMOŚCI ================= */
  function ms(b) { var p = b.date.split("-"), t = b.time.split(":"); return new Date(+p[0], p[1] - 1, +p[2], +t[0], +t[1]).getTime(); }
  function czek(l) { return l.filter(function (b) { return b.status === "pending" && ms(b) > Date.now(); }); }
  function pewne(l) { return l.filter(function (b) { return b.status === "confirmed" && ms(b) > Date.now(); }); }
  function kiedyB(b) { return opisDnia(A.offsetOf(b.date)) + ", " + b.time; }
  function kartaB(b, st) { return k(b.nick + ", " + kiedyB(b), st ? (b.status === "pending" ? "czeka" : "potwierdzona") : "", (b.service ? A.svcName(b.service) : "") + (b.dur ? ", " + b.dur + " min" : "") + (b.unread ? ". Nowe wiadomości: " + b.unread : ""), st ? (b.status === "pending" ? zad("potwierdź rezerwację " + b.nick + " " + b.time, "Potwierdź") + zad("odrzuć rezerwację " + b.nick + " " + b.time, "Odrzuć") : "") + (b.chat_open || b.msgs ? zad("przeczytaj wiadomości " + b.nick, "Wiadomości") : "") : "", b.status === "pending" ? "moze" : "tak"); }
  function brakRez() { return A.salon().booking ? o("Nie masz teraz rezerwacji.", [], idz("rez", "Rezerwacje")) : o("Rezerwacje w aplikacji są u Ciebie wyłączone, więc klienci dzwonią albo piszą SMS.", [], idz("rez", "Rezerwacje"), ["Włącz rezerwacje", "Jak działają rezerwacje?"]); }
  async function rezerwacje(q) {
    var l = await A.rez(true), c = czek(l), p = pewne(l), D = dni(cyfry(bez(q))).d; if (D.length) { c = c.filter(function (b) { return D.indexOf(A.offsetOf(b.date)) >= 0; }); p = p.filter(function (b) { return D.indexOf(A.offsetOf(b.date)) >= 0; }); }
    if (!c.length && !p.length) return brakRez(); var t = (c.length ? "Na odpowiedź " + (c.length === 1 ? "czeka 1 prośba" : "czekają prośby: " + c.length) + ". " : "Nikt nie czeka na odpowiedź. ") + (p.length ? "Potwierdzone wizyty: " + p.length + "." : "");
    return o(t, c.concat(p).slice(0, 8).map(function (b) { return kartaB(b, 1); }), idz("rez", "Wszystkie rezerwacje"), c.length > 1 ? ["Potwierdź wszystkie"] : [], { mow: t + " " + c.concat(p).slice(0, 4).map(function (b) { return b.nick + ", " + kiedyB(b) + ", " + A.svcName(b.service || ""); }).join(". ") });
  }
  function zawez(q, l) { var n = osoba(q, l), g = plan0(bez(q)); if (n.length) l = n; if (g.dni) { var a = l.filter(function (b) { return g.dni.indexOf(A.offsetOf(b.date)) >= 0; }); if (a.length || !n.length) l = a; } if (g.l.length) { var c = l.filter(function (b) { return g.l.indexOf(b.time) >= 0; }); if (c.length || !n.length) l = c; } return l; }
  async function decyzja(q, tak) {
    var w = czek(await A.rez(true)), l = zawez(q, w), sl = tak ? "potwierdź" : "odrzuć"; if (!w.length) { return o("Żadna rezerwacja nie czeka na odpowiedź.", [], idz("rez", "Rezerwacje")); }
    if (!l.length) l = w; if (l.length > 1 && !/wszystk/.test(norm(q))) return o("Którą prośbę " + (tak ? "potwierdzić" : "odrzucić") + "?", l.slice(0, 6).map(function (b) { return kartaB(b); }), "", l.slice(0, 6).map(function (b) { return { t: b.nick + ", " + b.time, q: sl + " rezerwację " + b.nick + " " + b.time }; }).concat(tak ? ["Potwierdź wszystkie"] : []));
    return potw(tak ? (l.length > 1 ? "Potwierdzić rezerwacje: " + l.length + "?" : "Potwierdzić rezerwację?") : (l.length > 1 ? "Odrzucić rezerwacje: " + l.length + "?" : "Odrzucić rezerwację?"), l.map(function (b) { return kartaB(b); }), tak ? "Tak, potwierdź" : "Tak, odrzuć", async function () { var n = 0, bl = ""; for (var i = 0; i < l.length; i++) { var r = await A.decyzja(l[i].id, tak); if (r.ok) n++; else bl = r.err; } return o((n ? (tak ? "Potwierdzone." : "Odrzucone. Termin wrócił na listę.") + " Klient dostanie powiadomienie." : "") + (bl ? " " + e(bl) : ""), [], idz("rez", "Rezerwacje"), (n === 1 && tak ? [{ t: "Napisz do klienta", q: "napisz do " + l[0].nick }] : []).concat(["Kto czeka?"])); });
  }
  async function odwolaj(q) {
    var w = await wizAll(), l = zawez(q, w); if (!w.length) return o("Nie masz potwierdzonych wizyt do odwołania.", [], idz("rez", "Rezerwacje"), czek(await A.rez()).length ? ["Odrzuć rezerwację"] : []); if (!l.length) l = w;
    if (l.length > 1) return o("Którą wizytę odwołać?", [], "", l.slice(0, 7).map(function (b) { return { t: b.nick + ", " + kiedyB(b), q: "odwołaj wizytę " + b.nick + " " + b.time }; }));
    if (l[0].tel) return potw("Usunąć wizytę z telefonu?", [kartaB(l[0]), '<li class="mk-uw">Klient nie dostanie powiadomienia.</li>'], "Tak, usuń", async function () { var r = await A.wizUsun(l[0].id); return o(r.ok ? "Wizyta usunięta." : e(r.err)); });
    return potw("Odwołać wizytę?", [kartaB(l[0]), '<li class="mk-uw">Klient dostanie powiadomienie, a termin wróci na listę.</li>'], "Tak, odwołaj", async function () { var r = await A.odwolaj(l[0].id); return r.ok ? o("Wizyta odwołana. Termin znowu jest wolny. Jeśli tego dnia nie pracujesz, usuń go.", [], idz("mine", "Moje terminy")) : o(e(r.err)); });
  }
  /* ================= WIZYTY Z TELEFONU (flm-v185) =================
     „zapisz panią Kasię jutro o 17 na strzyżenie”: imię, dzień, godzina, usługa. Całość rozpoznaje telefon; imię nie trafia do AI. */
  var TEL_CZ = /^((minutku|prosze|to|hej) )*(zapisz|zapisac|umow|umowic|wpisz|wpisac|dopisz|zanotuj|zarezerwuj)( mi)?\b/, TEL_DZ = /\b(zadzwonil\w*|dzwonil[aoy]?|telefonicznie|(przez|z) telefonu?)\b/,
    TEL_NIE = /^((minutku|prosze) )*(zapisz|umow|wpisz|dopisz|zarezerwuj) (mnie|sie|profil\w*|zmian\w*|cen\w*|uslug\w*|cennik\w*|godzin\w*|telefon\w*|numer\w*|adres\w*|haslo|nazw\w*|opis\w*|to|wszystk\w*|salon\w*)\b|\b(uslug\w*|cennik\w*)$|^(jak|gdzie|czy|kto|ile|co|kiedy|dlaczego|czemu|po co)\b/;
  function telZd(q) { if (/^((minutku|prosze) )*zarezerwuj\b/.test(q) && !/\b(dla|pani|pania|pana|klient\w*)\b/.test(q)) return false; return !TEL_NIE.test(q) && (TEL_CZ.test(q) && q.split(" ").length > 1 || TEL_DZ.test(q) && /\b(umow\w*|zapis\w*|wizyt\w*|przyjdzie|chce|bedzie|wpis\w*)\b/.test(q)) || /^(dodaj|nowa|wpisz|zapisz) (nowa )?wizyt[ea]\b/.test(q); }
  /* imię w bierniku → w mianowniku: Kasię → Kasia, Marka → Marek */
  var MES = "Adam Adrian Albert Aleksander Andrzej Antoni Arkadiusz Artur Bartek Bartosz Błażej Bogdan Bolesław Borys Bronisław Cezary Czesław Damian Daniel Darek Dariusz Dawid Dominik Edward Emil Eryk Filip Franek Franciszek Gabriel Grzegorz Grzesiek Henryk Hubert Igor Ireneusz Jacek Jakub Jan Janek Janusz Jarek Jarosław Jerzy Jurek Józef Kacper Kajetan Kamil Karol Kazimierz Konrad Krystian Krzysiek Krzysztof Leon Leszek Łukasz Maciej Maciek Maks Marcel Marcin Marek Mariusz Mateusz Michał Mieczysław Mikołaj Miłosz Mirek Mirosław Norbert Olek Oskar Patryk Paweł Piotr Piotrek Przemek Przemysław Radek Radosław Rafał Robert Roman Ryszard Sebastian Sławek Sławomir Stanisław Stasiek Stefan Szymon Tadeusz Tomasz Tomek Tymon Wacław Waldek Waldemar Wiesiek Wiesław Wiktor Witold Wojciech Wojtek Zbigniew Zbyszek Zdzisław Zenon Zygmunt".split(" "), MESB = {};
  MES.forEach(function (n) { var b = /(ek|iek)$/.test(n) ? n.replace(/iek$/, "ka").replace(/ek$/, "ka") : /eł$/.test(n) ? n.replace(/eł$/, "ła") : /ciej$/.test(n) ? n + "a" : /(oni|y)$/.test(n) ? n.replace(/i$/, "iego").replace(/y$/, "ego") : /ń$/.test(n) ? n.replace(/ń$/, "nia") : n + "a"; MESB[norm(b)] = n; if (/iek$/.test(n)) MESB[norm(n.replace(/iek$/, "ka"))] = n; });
  function mianownik(w, pani) { var m = MESB[norm(w)], x = w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); if (m && !pani) return m; if (/ęię$/.test(x)) return x; return x.replace(/ę$/, "a").replace(/ą$/, "a").replace(/(sk|ck|dzk)iego$/, "$1i"); }
  var IM_POM = /^(minutk\w*|prosze|zapisz|zapisac|umow\w*|wpisz|wpisac|dopisz|zanotuj|zarezerwuj\w*|dodaj|nowa|nowy|mi|na|w|we|o|i|z|ze|za|do|dla|od|a|to|po|jest|sie|ja|jego|go|jej|jemu|mu|ta|ten|tego|te|klient\w*|osob\w*|imie|imieniem|nazywa|wizyt\w*|termin\w*|rezerwacj\w*|kalendarz\w*|telefon\w*|numer\w*|zadzwonil\w*|dzwonil\w*|przyjdzie|chce|chcial\w*|bedzie|wlasnie|teraz|przez|godzin\w*|minut\w*|min|rano|wieczor\w*|poludni\w*|popoludni\w*|przed|okolo|kolo|prosil\w*|zapisal\w*|uslug\w*|zl|zlotych|przyszl\w*|nastepn\w*|tydzien|tygodni\w*|dzien|dni|jeszcze|jedna|jeden|nasz\w*|moj\w*|stal\w*|nowego|nowej|nie|tak|ma|na imie)$/;
  function imieZ(t, usl) { /* słowa, które nie są datą, godziną, usługą ani wypełniaczem */
    var pani = /\bpani(a|ą)?\b/i.test(bez(t)) , slu = [], raw = String(t).replace(/[„”",;!?()]/g, " ").replace(/\d{1,2}[:.]\d{2}/g, " ").split(/\s+/).filter(Boolean);
    (usl || []).forEach(function (v) { slu = slu.concat(norm(A.svcName(v.name)).split(" ")); });
    var l = raw.filter(function (w) {
      var q = norm(w); if (q.length < 2 || /\d/.test(q) || /^(pani|pania|pan|pana|panem)$/.test(q) || IM_POM.test(q)) return false;
      if (dni(q).d.length || cyfry(bez(w)) !== bez(w).replace(/\.$/, "") || MIE.some(function (m) { return q.indexOf(m) === 0 && q.length - m.length < 3 && q.length > 3; })) return false;
      return !slu.some(function (x) { return x.length > 2 && odmiana(x, q); }) && !SWOJE_U.test(q);
    }).slice(0, 2);
    var dla = /(^|\s)dla\s/i.test(t);
    return l.map(function (w) { w = w.replace(/\.$/, ""); if (dla && !(MESB[norm(w)] && !pani)) w = w.replace(/([sśzźcćn])i$/, "$1ia").replace(/li$/, "la").replace(/([kg])i$/, "$1a").replace(/y$/, "a"); return mianownik(w, pani); }).join(" ").slice(0, 40);
  }
  var SWOJE_U = /^(strzyz\w*|fryzur\w*|wlos\w*|brod[aey]|farbowan\w*|koloryzacj\w*|paznok\w*|hybryd\w*|manicur\w*|pedicur\w*|masaz\w*|makijaz\w*|brwi|rzes\w*|damsk\w*|mesk\w*|dziecięc\w*|dzieciec\w*|modelowan\w*|balejaz\w*|pasemk\w*|czesani\w*|przeglad\w*|zab\w*|plomb\w*)$/;
  function wizTel(t, st) {
    var P = st || { imie: "", dzien: null, godz: "", usl: null, min: null }, n = plan0(t, P.dzien != null ? { dni: [P.dzien] } : null), im, pole = P.pole; P.pole = "";
    if (n.dni) P.dzien = n.dni[0]; if (n.od) { P.godz = n.od; if (n.do) P.min = Math.max(5, A.toMin(n.do) - A.toMin(n.od)); } else if (n.l.length) P.godz = n.l[0]; if (n.min) P.min = n.min;
    if (n.usl.length && !(n.usl.length === 1 && /^uslugi w salonie/.test(norm(A.svcName(n.usl[0].name))))) { P.usl = n.usl; if (n.usl.length === 1 && !n.min && !n.do && +n.usl[0].dur) P.min = +n.usl[0].dur; }
    im = pole === "imie" && /^bez imienia$/.test(norm(t)) ? "Klient" : imieZ(t, n.usl); if (im && (!P.imie || pole === "imie" || pole === "zmiana")) P.imie = im;
    function py(tx, p, l) { P.pole = p; return pytaj(tx, P, "wizTel", l); }
    if (!P.imie) return py("Jak ma na imię klient?", "imie", ["Bez imienia"]);
    if (P.dzien == null) return py("Na jaki dzień zapisać: " + e(P.imie) + "?", "dzien", dniS());
    if (!P.godz) return py("O której godzinie, " + e(opisDnia(P.dzien)) + "?", "godz", godzS(P.dzien));
    if (P.usl && P.usl.length > 1) return py("Która usługa?", "usl", P.usl.slice(0, 5).map(function (v) { return A.svcName(v.name); }));
    var u = P.usl && P.usl[0], d = P.dzien, dur = P.min || 30, kar = k(P.imie, "telefon", opisDnia(d) + ", " + P.godz + "–" + A.fromMin(A.toMin(P.godz) + dur) + (u ? ". " + A.svcName(u.name) : "")), S = A.salon(), zam = A.closedOn(S, A.dateOf(d));
    if (dur > 480) return o("Wizyta może trwać najwyżej 8 godzin.");
    function zr(sila) { return async function () { var r = await A.wizZapisz(null, { n: P.imie, d: A.dateOf(d), g: P.godz, dur: dur, s: u ? u.name : "" }, sila); return r.ok ? o("<b>Zapisane:</b> " + e(P.imie) + ", " + e(opisDnia(d)) + ", " + P.godz + ".", [], idz("kal", "Kalendarz"), [{ t: "Zapisz następnego", q: "zapisz klienta" }, "Inna sprawa"]) : r.busy && !sila ? potw("O tej porze masz już coś innego. Zapisać mimo to?", [kar], "Tak, zapisz", zr(true)) : o(e(r.err)); }; }
    return potw("Zapisać wizytę?", [kar].concat(zam ? ['<li class="mk-uw">Tego dnia salon jest zamknięty.</li>'] : []), "Tak, zapisz", zr(false), { plan: P, popr: function (t2, pl2) { pl2.pole = "zmiana"; return wizTel(t2, pl2); }, mow: "" });
  }
  function telB(l) { return l.map(function (v) { return { id: v.id, nick: v.name, date: v.date, time: v.time, dur: v.dur, service: v.service || "", status: "confirmed", tel: 1 }; }).filter(function (b) { return ms(b) > Date.now(); }); }
  /* najbliższe wizyty z obu źródeł: z aplikacji i z telefonu */
  async function wizAll() { var l = await A.rez(true); return pewne(l).concat(telB(await A.wizyty())).sort(function (a, b) { return ms(a) - ms(b); }); }
  var TELB = []; function telOsoba(q) { return TELB.length ? osoba(q, TELB) : []; }
  /* „przesuń wizytę Ani na jutro o 16”: potwierdzone wizyty z aplikacji i z telefonu */
  async function przesunW(q) {
    var w = await wizAll(), a = String(q).replace(/^\s*(przesuń|przesun|przenieś|przenies|przełóż|przeloz|zmień|zmien)\s+(termin\s+)?/i, ""), x = /^(.*?)(?:^|\s)(?:na|do)\s+(.*)$/i.exec(a), lewa = x ? x[1] : a, prawa = x ? x[2] : ""; if (!w.length) return o("Nie masz zapisanych wizyt.", [], idz("kal", "Kalendarz"));
    var l = zawez(lewa, w); if (!l.length) l = w; if (l.length > 1) return o("Którą wizytę przesunąć?", [], "", l.slice(0, 7).map(function (b) { return { t: b.nick + ", " + kiedyB(b), q: "przesuń wizytę " + b.nick + " " + b.time + (prawa ? " na " + prawa : "") }; }));
    var b = l[0], n = plan0(prawa), d = n.dni ? n.dni[0] : A.offsetOf(b.date), g = (n.l && n.l[0]) || n.od || (n.dni ? b.time : ""); if (!prawa || !g) return pytaj("Na kiedy przesunąć wizytę: " + e(b.nick) + ", " + kiedyB(b) + "?", { lewa: b.nick + " " + b.time }, "przesunW");
    function zr(sila) { return async function () { var r = b.tel ? await A.wizZapisz(b.id, { n: b.nick, d: A.dateOf(d), g: g, dur: b.dur, s: b.service }, sila) : await A.przesunWizyte(b.id, A.dateOf(d), g, sila); return r.ok ? o("<b>Przesunięte na " + e(opisDnia(d)) + ", " + g + ".</b> " + (b.tel ? "Daj znać klientowi, bo nie dostanie powiadomienia." : "Klient dostanie wiadomość."), [], idz("kal", "Kalendarz")) : r.busy && !sila ? potw("O tej porze masz inną wizytę albo zajęty termin. Przesunąć mimo to?", [], "Tak, przesuń", zr(true)) : o(e(r.err), [], idz("rez", "Rezerwacje")); }; }
    return potw("Przesunąć wizytę?", [k(b.nick, "", kiedyB(b) + " → " + opisDnia(d) + ", " + g), '<li class="mk-uw">' + (b.tel ? "Klient z telefonu nie dostanie powiadomienia." : "Klient dostanie wiadomość z nowym terminem.") + '</li>'], "Tak, przesuń", zr(false));
  }
  async function czytaj(q) {
    var w = (await A.rez(true)).filter(function (b) { return b.msgs > 0 || b.chat_open; }), n = osoba(q, w), l = n.length ? n : w.filter(function (b) { return b.unread; });
    if (!l.length) return o("Nie masz nowych wiadomości.", [], idz("rez", "Rezerwacje"), w.slice(0, 4).map(function (b) { return { t: "Napisz: " + b.nick, q: "napisz do " + b.nick }; }));
    var b = l[0], m = (await A.wiadomosci(b.id)) || [], os = m.slice(-6); OST = { osoba: b };
    var kt = os.filter(function (x) { return x.sender !== "salon"; }).slice(-1)[0], zm = kt && os[os.length - 1] === kt && b.status === "confirmed" && /^Proszę o zmianę terminu na (\d\d\.\d\d) o (\d\d:\d\d)\.$/.exec(kt.body);
    return o("<b>" + e(b.nick) + "</b>, " + e(kiedyB(b)) + ":", os.map(function (x) { return '<li class="mk-k"><small>' + (x.sender === "salon" ? "Ty" : e(b.nick)) + "</small><b class=\"mk-w8\">" + e(x.body) + "</b></li>"; }), '<button type="button" class="mk-link" data-czat="' + e(b.id) + '">Otwórz rozmowę →</button>', (zm ? [{ t: "Zmień na " + zm[1] + " " + zm[2], q: "przesuń wizytę " + b.nick + " " + b.time + " na " + zm[1] + " o " + zm[2], g: 1 }, "Odpisz: Niestety nie"] : ["Odpisz: Tak, zapraszam!", "Odpisz: Niestety nie"]).concat(l.length > 1 ? [{ t: "Następna: " + l[1].nick, q: "przeczytaj wiadomości " + l[1].nick }] : []), { mow: b.nick + " pisze: " + (kt ? kt.body : "brak wiadomości") });
  }
  var OCZ = /^(?:minutku?,?\s+)?(?:odpisz|odpowiedz|napisz|wyslij(?:\s+wiadomosc)?|przekaz|powiedz)\s*/;
  async function napisz(q, st) {
    var su = String(q).trim(), nb = bez(su), m = OCZ.exec(nb), tr = m ? su.slice(m[0].length) : su;
    if (/^(?:do\s+)?(?:administrator|admin|tworc|obslug)/.test(bez(tr))) { var ta = tr.replace(/^(?:do\s+)?\S+\s*[:,]?\s*(?:że\s+)?/i, "").trim(); if (!ta) return pytaj("Co przekazać administratorowi?", { admin: 1 }, "napisz"); return wyslijAdm(ta); }
    if (st && st.admin) return wyslijAdm(su);
    var w = (await A.rez()).length ? await A.rez() : await A.rez(true); w = w.filter(function (b) { return b.chat_open; }); if (!w.length) return o("Nie ma teraz otwartej rozmowy z klientem. Pisać można przy rezerwacji, do 24 godzin po wizycie.", [], idz("rez", "Rezerwacje"));
    var kto = st && st.b, tx = tr;
    if (!kto) {
      var c = /^(?:do\s+|klient\w*\s+)*([^\s:,]+)\s*([:,]|\s+że\s|\s+ze\s|\s|$)([\s\S]*)$/i.exec(tr), n = c ? osoba(c[1], w) : [];
      if (n.length) { kto = n[0]; tx = c[3].replace(/^\s*(że|ze|[:,])\s+/i, ""); } else { tx = tr.replace(/^(do\s+)?(klient\w*|mu|jej|jemu)?\s*(że|ze|[:,])?\s*/i, ""); if (OST && OST.osoba && w.some(function (b) { return b.id === OST.osoba.id; })) kto = OST.osoba; else if (w.length === 1) kto = w[0]; else { var nu = w.filter(function (b) { return b.unread; }); if (nu.length === 1) kto = nu[0]; } }
      if (!kto) return o("Do kogo napisać?", [], "", w.slice(0, 7).map(function (b) { return { t: b.nick + ", " + b.time, q: "napisz do " + b.nick + (tx ? ": " + tx : "") }; }));
    }
    tx = tx.trim().replace(/^(że|ze)\s+/i, ""); OST = { osoba: kto };
    if (!tx) return pytaj("Co napisać? Klient: <b>" + e(kto.nick) + "</b>", { b: kto }, "napisz", ["Tak, zapraszam!", "Proszę o telefon do salonu.", "Spóźnię się około 10 minut."]);
    tx = wielka(tx); if (!/[.!?…]$/.test(tx)) tx += "."; if (tx.length > 500) return o("Wiadomość może mieć najwyżej 500 znaków. Powiedz to krócej.");
    return potw("Wysłać wiadomość?", [k("Do: " + kto.nick, "", kiedyB(kto)), '<li class="mk-cyt">' + e(tx) + "</li>"], "Tak, wyślij", async function () { var r = await A.napisz(kto.id, tx); return r.ok ? o("Wysłane. Klient dostanie powiadomienie, jeśli ma je włączone.") : o(e(r.err)); }, { popr: function (q2) { return napisz(q2, { b: kto }); } });
  }
  function wyslijAdm(t) { t = wielka(t); return potw("Wysłać do administratora?", ['<li class="mk-cyt">' + e(t) + "</li>"], "Tak, wyślij", async function () { var r = await A.doAdmina(t); return r.ok ? o("Wysłane. Odpowiedź pojawi się w Pomoc → Kontakt z administratorem.", [], idz("kontakt", "Rozmowa z administratorem")) : o(e(r.err)); }); }
  /* ---- prośby klientów a wolne okienka salonu ---- */
  function pora(m) { return m < 720 ? "morning" : m < 1020 ? "afternoon" : "evening"; }
  function usluzOk(r, x) { /* czy usługa z terminu odpowiada prośbie; termin bez usługi pasuje zawsze */
    if (!x.service || /^uslugi w/.test(norm(A.svcName(x.service)))) return true; var a = slowa(r.service), b = slowa(A.svcName(x.service)), c = norm(r.service + " | " + A.svcName(x.service));
    if (/mesk/.test(c) && /damsk/.test(c)) return false; return a.some(function (p) { return b.some(function (s) { return odmiana(s, p) || odmiana(p, s); }); });
  }
  function okienka(r, zr, inne) { /* godziny z listy zr, które mieszczą się w dniach i porze klienta */
    var od = Math.max(0, A.offsetOf(r.day)), dd = A.offsetOf(r.day_to || r.day), ps = r.parts && r.parts.length ? r.parts : r.part && r.part !== "any" ? [r.part] : null, cen = uslugi(r.service, true), l = [], nt = bez(r.note || ""), g1 = /\b(?:od|po)(?: godz\w*\.?)? (\d{1,2})(?:[:.](\d{2}))?/.exec(nt), g2 = /\b(?:do|przed)(?: godz\w*\.?)? (\d{1,2})(?:[:.](\d{2}))?/.exec(nt), tyl = /\btylko ((?:\d{1,2}\.\d{2}(?:, )?)+)/.exec(nt), min = g1 && +g1[1] < 24 ? +g1[1] * 60 + +(g1[2] || 0) : 0, max = g2 && +g2[1] > 6 && +g2[1] < 24 ? +g2[1] * 60 + +(g2[2] || 0) : 1440;
    zr.forEach(function (x) {
      var d = A.offsetOf(x.date), wd = (dtz(d).getDay() + 6) % 7 + 1; if (d < od || d > dd || r.wdays && r.wdays.length && r.wdays.indexOf(wd) < 0 || A.closedOn(A.salon(), x.date) || !usluzOk(r, x) || tyl && tyl[1].split(", ").indexOf(opisDnia(d).split(" ").pop()) < 0) return;
      var a = A.toMin(x.time), b = a + x.dur, zak = !x.jed && A.isRange(x), ile = zak ? (cen[0] && cen[0].dur || 30) : x.dur, m = a, teraz = d === 0 ? A.nowMin() + 5 : 0;
      if (zak && m < Math.max(teraz, min)) m = Math.ceil(Math.max(teraz, min) / 15) * 15; if (m < teraz || m < min) return;
      for (; zak ? m + ile <= b : m === a; m += 15) {
        if (m >= max) break; if (ps && ps.indexOf(pora(m)) < 0 && ps.indexOf("any") < 0) continue;
        if (inne.some(function (y) { return y.id !== r.id && y.my_time && y.my_day === x.date && A.toMin(y.my_time) < m + ile && m < A.toMin(y.my_time) + (zak ? ile : 15); })) continue;
        l.push({ x: x, d: d, h: A.fromMin(m) }); break;
      }
    });
    return l.sort(function (p, s) { return p.d - s.d || A.toMin(p.h) - A.toMin(s.h); });
  }
  function kiedy(f) { return opisDnia(f.d) + ", " + f.h; }
  function polecOferty(r, f) { var x = f.x, dt = dtz(f.d), c = x.promo != null && x.promo !== "" ? x.promo : x.price; return "zaproponuj " + r.nick + " " + dt.getDate() + "." + ("0" + (dt.getMonth() + 1)).slice(-2) + " o " + f.h + (x.service && !/^uslugi w/.test(norm(A.svcName(x.service))) ? " " + A.svcName(x.service) + (c != null && c !== "" ? " za " + c + " zł" : "") : ""); }
  async function dopasuj(zr) { /* [{r, f:[pasujące okienka]}]; null = lista niedostępna */
    var l = await A.prosby(); if (!l) return null; zr = zr || A.moje().filter(function (x) { return !A.isTaken(x); });
    return l.filter(function (r) { return r.status !== "accepted"; }).map(function (r) { return { r: r, f: r.my_time ? [] : okienka(r, zr, l) }; }).sort(function (a, b) { return (b.f.length > 0) - (a.f.length > 0) || (b.r.mode === "urgent") - (a.r.mode === "urgent"); });
  }
  function kartaP(m) {
    var r = m.r, f = m.f, s = A.salon(), cen = (s.services || []).length && !uslugi(r.service, true).length;
    return k(r.nick + ": " + r.service, f.length ? "pasuje" : r.mode === "urgent" ? "pilne" : "", A.prosbaKiedy(r) + (r.note ? ". " + r.note : "") + (r.my_time ? ". Twoja propozycja: " + r.my_time : f.length ? ". Masz wolne: " + f.slice(0, 3).map(kiedy).join("; ") : ". Nie masz wtedy wolnego terminu na liście") + (cen ? ". Tej usługi nie ma w Twoim cenniku" : ""),
      r.my_time ? "" : f.slice(0, 2).map(function (y) { return zad(polecOferty(r, y), "Zaproponuj " + (f.length > 1 && f[0].d !== f[1].d ? DNI[dtz(y.d).getDay()] + " " : "") + y.h); }).join("") + zad("zaproponuj " + r.nick, f.length ? "Inna godzina" : "Zaproponuj godzinę"), f.length ? "ok" : "moze");
  }
  async function przyjete() { try { return (await A.prosby() || []).filter(function (r) { return r.status === "accepted" && A.offsetOf(r.my_day) >= 0; }); } catch (x) { return []; } }
  function kolPrz(r) { var m = A.toMin(r.my_time); return A.moje().filter(function (x) { return !A.isTaken(x) && x.date === r.my_day && A.toMin(x.time) <= m && m < A.toMin(x.time) + x.dur; })[0]; }
  function kartaPrz(r) { var x = kolPrz(r), dt = dtz(A.offsetOf(r.my_day)); return k(r.nick + ": " + r.service, "przyjęta", opisDnia(A.offsetOf(r.my_day)) + ", " + r.my_time + (r.my_note ? ". " + r.my_note : "") + (r.booked ? ". Wizyta jest w „Kalendarzu”" : "") + (x ? ". Uwaga: tę godzinę nadal widzą inni klienci" : ""), x ? zad("zajmij " + dt.getDate() + "." + ("0" + (dt.getMonth() + 1)).slice(-2) + " o " + r.my_time, "Oznacz jako zajęte") : "", "ok"); }
  async function prosby(t) {
    var g = t && /szuka|pasuj|chetn/.test(norm(t)) ? plan0(bez(t)) : null, h = g && (g.od || g.l[0]), zr = null;
    if (g && (g.dni || h)) { /* pytanie o konkretne okienko, także takie, którego nie ma na liście */
      zr = A.moje().filter(function (x) { return !A.isTaken(x) && (!g.dni || g.dni.indexOf(A.offsetOf(x.date)) >= 0) && (!h || A.toMin(x.time) <= A.toMin(h) && A.toMin(h) < A.toMin(x.time) + x.dur); });
      if (h) zr = (g.dni || [0]).map(function (d) { var ma = zr.filter(function (x) { return A.offsetOf(x.date) === d; })[0]; return { id: "", jed: !g.do, date: A.dateOf(d), time: h, dur: g.do ? A.toMin(g.do) - A.toMin(h) : ma && !A.isRange(ma) ? ma.dur : 30, service: g.usl[0] ? g.usl[0].name : ma && !A.isRange(ma) ? ma.service : "", price: ma ? ma.price : null, promo: ma ? ma.promo : null }; });
    }
    var l = await dopasuj(zr); if (!l) return o("Ta lista jest chwilowo niedostępna."); var pz = zr ? [] : await przyjete(); if (!l.length) return o("Teraz nikt nie szuka terminu w Twojej branży." + (pz.length ? " Przyjęte propozycje: " + pz.length + "." : ""), pz.slice(0, 5).map(kartaPrz), idz("szuk", "Klienci szukają"));
    var ps = l.filter(function (m) { return m.f.length; }), t0 = "Terminu " + (l.length === 1 ? "szuka 1 osoba" : "szuka osób: " + l.length) + ". " + (ps.length ? "Do Twoich wolnych okienek pasuje: " + ps.length + "." : zr ? "Do tego okienka nikt nie pasuje." : "Nikt nie pasuje do wolnych terminów z Twojej listy.");
    return o(t0, pz.slice(0, 3).map(kartaPrz).concat((zr ? ps : l).slice(0, 6).map(kartaP)), idz("szuk", "Klienci szukają"), [], { mow: t0 + " " + (ps.length ? ps : l).slice(0, 3).map(function (m) { return m.r.nick + ", " + m.r.service + ", " + (m.f[0] ? "masz wolne " + kiedy(m.f[0]) : A.prosbaKiedy(m.r)); }).join(". ") });
  }
  async function pasujace(zr) { try { return (await dopasuj(zr) || []).filter(function (m) { return m.f.length; }); } catch (x) { return []; } }
  async function zaproponuj(q, st) {
    var l = (await A.prosby() || []).filter(function (r) { return r.status !== "accepted"; }), r = st && st.r, n; if (!l.length && !r) return o("Teraz nikt nie szuka terminu w Twojej branży.", [], idz("szuk", "Klienci szukają"));
    if (!r) { n = osoba(q, l); if (n.length !== 1 && l.length > 1) return o("Komu zaproponować godzinę?", [], "", l.slice(0, 7).map(function (x) { return { t: x.nick + ": " + x.service, q: "zaproponuj " + x.nick + " " + q.replace(/^\S+\s*/, "") }; })); r = n[0] || l[0]; }
    var g = plan0(bez(q)), od = Math.max(0, A.offsetOf(r.day)), d = g.dni ? g.dni[0] : st && st.d != null ? st.d : od, h = g.od || g.l[0]; if (!h) return pytaj("<b>" + e(r.nick) + "</b>: " + e(r.service) + ", " + e(A.prosbaKiedy(r)) + ". Jaką godzinę zaproponować?", { r: r, d: g.dni ? d : null }, "zaproponuj", okienka(r, A.moje().filter(function (x) { return !A.isTaken(x); }), l).slice(0, 4).map(function (f) { return { t: kiedy(f), q: polecOferty(r, f) }; }));
    var u = g.usl[0], nt = u ? A.svcName(u.name) + (u.price ? " " + (g.cena != null ? g.cena + " zł" : A.priceLabel(u)) : "") : g.cena != null ? g.cena + " zł" : "";
    return potw("Wysłać propozycję?", [k(r.nick + ": " + r.service, "", opisDnia(d) + ", " + h + (nt ? ". " + nt : ""))], "Tak, wyślij", async function () { var z = await A.propozycja(r.id, A.dateOf(d), h, nt); var ma = A.moje().filter(function (x) { return !A.isTaken(x) && x.date === A.dateOf(d) && A.toMin(x.time) <= A.toMin(h) && A.toMin(h) < A.toMin(x.time) + x.dur; })[0]; return z.ok ? o("Wysłane. Klient dostanie powiadomienie i może przyjąć godzinę." + (ma ? " Ten termin nadal widzą inni klienci. Gdy się umówicie, oznacz go jako zajęty." : "")) : o(e(z.err)); }, { popr: function (q2) { return zaproponuj(q2, { r: r, d: d }); } });
  }

  /* ================= SALON ================= */
  function zamknij(q, zam) {
    var D = dni(cyfry(bez(q))).d, s = A.salon(); if (!D.length) return pytaj(zam ? "Który dzień zamknąć? Na przykład „jutro” albo „od 2 do 5 stycznia”." : "Który dzień otworzyć?", {}, zam ? "zamknij" : "otworz");
    D = D.filter(function (d) { return A.closedOn(s, A.dateOf(d)) !== zam; }); if (!D.length) return o(zam ? "Salon jest już wtedy zamknięty." : "Salon jest już wtedy otwarty."); if (D.length > 31) return o("Zamknę najwyżej 31 dni naraz. Podaj krótszy okres.");
    var w = zam ? A.moje().filter(function (x) { return D.indexOf(A.offsetOf(x.date)) >= 0; }) : [], zj = w.filter(A.isTaken), wo = w.length - zj.length;
    return potw((zam ? "Zamknąć salon" : "Otworzyć salon") + "?", [k(D.length > 2 ? opisDnia(D[0]) + " – " + opisDnia(D[D.length - 1]) : D.map(opisDnia).join(", "), "", D.length > 1 ? "Dni: " + D.length : "")].concat(wo ? ['<li class="mk-uw">Wolne terminy z tych dni zostaną usunięte: ' + wo + ".</li>"] : [], zj.length ? ['<li class="mk-uw">Uwaga: zajęte terminy w tych dniach: ' + zj.length + ". Zadzwoń albo napisz do tych klientów.</li>"] : []), zam ? "Tak, zamknij" : "Tak, otwórz", async function () { for (var i = 0; i < D.length; i++) { var r = await A.dzien(A.dateOf(D[i]), zam); if (r.err) return o("Nie udało się: " + e(r.err)); } if (!zam) return o("Gotowe, salon jest wtedy otwarty.", [], idz("add", "Kalendarz"), ["Dodaj termin", "Inna sprawa"]);
      var wt = []; try { wt = (await wizAll()).filter(function (b) { return D.indexOf(A.offsetOf(b.date)) >= 0; }); } catch (x) { }
      return o("Gotowe. Klienci zobaczą, że salon jest wtedy nieczynny." + (wt.length ? " <b>Masz wtedy umówione wizyty: " + wt.length + ".</b> Daj znać tym klientom." : ""), wt.slice(0, 5).map(function (b) { return kartaB(b); }), idz(wt.length ? "kal" : "add", "Kalendarz")); });
  }
  function wolneCzyZamkn(q) { var D = dni(cyfry(bez(q))).d, d = D.length ? opisDnia(D[0]) : "", c = D.length ? (function (x) { return x.getDate() + " " + ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"][x.getMonth()]; })(dtz(D[0])) : ""; return o("Rozumiem to na dwa sposoby (" + e(d) + "). Co zrobić?", [], "", [{ t: "Zamknąć salon", q: "zamknij salon " + c }, { t: "Dodać wolne godziny", q: "dodaj wolne godziny " + c }]); }
  function rezOnOff(on) { var s = A.salon(); if (!!s.booking === on) return o(on ? "Rezerwacje są już włączone." : "Rezerwacje są już wyłączone.", [], idz("rez", "Rezerwacje")); return potw(on ? "Włączyć rezerwacje w aplikacji?" : "Wyłączyć rezerwacje w aplikacji?", [k(on ? "Klienci zobaczą przycisk „Zarezerwuj”" : "Klienci będą tylko dzwonić i pisać SMS", "", on ? "Każdą prośbę potwierdzasz sam, w ciągu 30 minut." : "Oczekujące prośby możesz jeszcze potwierdzić.")], on ? "Tak, włącz" : "Tak, wyłącz", async function () { var r = await A.zapisz({ booking: on }, "rez"); return r.ok ? o(on ? "Rezerwacje włączone." : "Rezerwacje wyłączone.") : o(e(r.err)); }); }
  function odReki(on) { return potw(on ? "Włączyć „Przyjmuję od ręki”?" : "Wyłączyć „Przyjmuję od ręki”?", [k(on ? "Salon będzie widoczny w dni otwarcia, nawet bez terminów" : "Salon będzie na liście wolnych terminów tylko wtedy, gdy je dodasz")], "Tak", async function () { var r = await A.zapisz({ walkin: on }); return r.ok ? o("Gotowe.") : o(e(r.err)); }); }
  function pokazCennik() { var s = A.salon(), l = A.allSvc(s); return o("Twój cennik:", l.map(function (v) { return k(A.svcName(v.name), A.noPrice(s) ? "" : A.priceLabel(v)); }), idz("profil", "Profil"), ["Dodaj usługę", "Zmień cenę"]); }
  function usluga(q, st) {
    var s = A.salon(), n = norm(q), l = s.services || [], K = kwota(cyfry(bez(q))), od = /\bod \d/.test(cyfry(bez(q))), us = /\b(usun|skasuj|wyrzuc)/.test(n), zm = st ? st.zm : /\b(zmien|podnies|obniz|ustaw|nowa cena)/.test(n);
    if (us || zm) {
      var f = uslugi(K.t.replace(/\b(cene|cena|cennik\w*|usluge|uslugi|usluga|na|zmien|usun)\b/g, " "), true); if (st && st.v) f = [st.v]; if (!l.length) return o("W cenniku nie ma jeszcze usług.", [], "", ["Dodaj usługę"]);
      if (f.length !== 1) return o(us ? "Którą usługę usunąć?" : "Której usługi?", [], "", (f.length ? f : l).slice(0, 8).map(function (v) { return { t: v.name, q: (us ? "usuń usługę " : "zmień cenę ") + v.name + (K.c != null ? " na " + K.c + " zł" : "") }; }));
      var v = f[0]; if (us) return potw("Usunąć usługę z cennika?", [k(v.name, A.priceLabel(v), "Opublikowane terminy zostają bez zmian.")], "Tak, usuń", async function () { var r = await A.zapisz({ services: l.filter(function (x) { return x !== v && x.id !== v.id; }) }, "profil"); return r.ok ? o("Usługa usunięta.") : o(e(r.err)); });
      if (A.noPrice(s)) return o("Gabinety stomatologiczne nie podają cen w aplikacji."); if (K.c == null) { var li = /(?:na|:)\s*(\d{1,4})\s*$/.exec(cyfry(bez(q))) || (st && /(\d{1,4})/.exec(cyfry(bez(q)))); if (li) K.c = +li[1]; else return pytaj("Jaka nowa cena za „" + e(v.name) + "”?", { zm: true, v: v }, "usluga"); } if (!(K.c > 0)) return o("Podaj cenę w złotych, na przykład 60.");
      return potw("Zmienić cenę?", [k(v.name, "", A.priceLabel(v) + " → " + (od ? "od " : "") + K.c + " zł. Opublikowane terminy zostają bez zmian.")], "Tak, zmień", async function () { var r = await A.zapisz({ services: l.map(function (x) { return x.id === v.id ? Object.assign({}, x, { price: K.c, pm: od ? "from" : "exact" }) : x; }) }, "profil"); return r.ok ? o("Cena zmieniona.") : o(e(r.err)); });
    }
    /* dodawanie: nazwa z oryginalnego tekstu, z polskimi znakami */
    var naz = st && st.naz ? st.naz : String(q).replace(/^\s*(minutku?,?\s*)?(dodaj|dopisz|wpisz)?\s*(nową|nowa)?\s*(usług[aęi]|usluge?|do cennika)?\s*:?\s*/i, "").replace(/\s*(do cennika)\s*/i, " ").replace(/\s*,?\s*(za|po|cena|w cenie|od)?\s*\d+([.,]\d+)?\s*(zł|zl|złotych|zlotych)?\.?\s*$/i, "").trim();
    if (K.c == null) { var lc = /(\d{1,4})\s*$/.exec(cyfry(bez(q))); if (lc) K.c = +lc[1]; }
    if (!naz) return pytaj("Jaka usługa i cena? Na przykład „Modelowanie 60 zł”.", {}, "usluga"); naz = wielka(naz).slice(0, 80);
    if (l.some(function (x) { return norm(x.name) === norm(naz); })) return o("Usługa „" + e(naz) + "” już jest w cenniku.", [], "", [{ t: "Zmień jej cenę", q: "zmień cenę " + naz }]);
    if (K.c == null && !A.noPrice(s) && !/w salonie|ustal|bez ceny/.test(n)) return pytaj("Ile kosztuje „" + e(naz) + "”?", { naz: naz }, "usluga", ["Cena ustalana w salonie"]);
    var pm = A.noPrice(s) || K.c == null ? "ask" : od ? "from" : "exact"; return potw("Dodać usługę do cennika?", [k(naz, pm === "ask" ? (A.noPrice(s) ? "" : "cena w salonie") : (od ? "od " : "") + K.c + " zł")], "Tak, dodaj", async function () { var r = await A.zapisz({ services: l.concat([{ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: naz, dur: 30, price: pm === "ask" ? null : K.c, pm: pm }]) }, "profil"); return r.ok ? o("Usługa dodana.", [], idz("profil", "Cennik"), ["Dodaj usługę", "Dodaj termin"]) : o(e(r.err)); });
  }
  function godzOtw(q) {
    var a = cyfry(bez(q)), w = a.split(" "), D = [], s = A.salon(), H = s.hours && s.hours.length === 7 ? s.hours.map(function (x) { return Object.assign({}, x); }) : null, zam = /zamkn|nieczynn|nie prac/.test(a);
    var id = w.map(function (x) { for (var k2 = 0; k2 < 7; k2++) if (TYG[k2].test(x) || (k2 === 3 && /^srody$/.test(x))) return (k2 + 6) % 7; return -1; }).filter(function (x) { return x >= 0; }); if (id.length === 2 && /(poniedz\w*|wtor\w*|srod\w*|czwart\w*|piat\w*|sobot\w*) (do|-) /.test(a)) for (var i = id[0]; i <= id[1]; i++) D.push(i); else D = id; if (/codziennie/.test(a)) D = [0, 1, 2, 3, 4, 5, 6];
    var t = a.replace(/\b(poniedz\w*|wtor\w*|srod\w*|czwart\w*|piat\w*|sobot\w*|niedziel\w*)( do (poniedz\w*|wtor\w*|srod\w*|czwart\w*|piat\w*|sobot\w*|niedziel\w*))?/g, " "), g = godziny(t.replace(/\bod\s+(?=od)/, ""), null);
    if (!D.length && !g.od) return o("Godziny otwarcia:", (H || []).map(function (h, i2) { return k(wielka(DNI[(i2 + 1) % 7]), h.closed ? "zamknięte" : h.from + "–" + h.to); }), idz("profil", "Zmień w profilu"), ["Zmień godziny w sobotę na 8 do 14"]);
    if (!D.length || (!g.od && !zam)) return o("Powiedz dzień i godziny, na przykład „w sobotę otwarte od 8 do 14” albo „w niedzielę zamknięte”.", [], idz("profil", "Profil")); if (!H) return o("Najpierw zapisz godziny otwarcia w profilu.", [], idz("profil", "Profil"));
    D.forEach(function (i3) { H[i3] = zam ? { closed: true, from: H[i3].from, to: H[i3].to } : { closed: false, from: g.od.length < 5 ? "0" + g.od : g.od, to: g.do.length < 5 ? "0" + g.do : g.do }; });
    return potw("Zmienić stałe godziny otwarcia?", D.map(function (i4) { return k("W " + WKAZDY[i4], zam ? "zamknięte" : H[i4].from + "–" + H[i4].to); }).concat(['<li class="mk-uw">To zmiana na każdy tydzień. Jeden wyjątkowy dzień zamkniesz poleceniem „zamknij jutro”.</li>']), "Tak, zmień", async function () { var r = await A.zapisz({ hours: H }, "profil"); return r.ok ? o("Godziny zapisane.") : o(e(r.err)); });
  }
  async function staty() { var r = await A.staty(), d7 = A.dateOf(-6), t = A.dateOf(0), S = { v: [0, 0, 0], c: [0, 0, 0], m: [0, 0, 0] }; (r || []).forEach(function (x) { [["v", x.views], ["c", x.count], ["m", x.sms]].forEach(function (y) { var n = y[1] || 0; S[y[0]][2] += n; if (x.day >= d7) S[y[0]][1] += n; if (x.day === t) S[y[0]][0] += n; }); }); function w(n, a) { return k(n, "", "Dziś: " + a[0] + ", 7 dni: " + a[1] + ", 30 dni: " + a[2]); } return o("Tak klienci korzystają z Twojego profilu:", [w("Wyświetlenia", S.v), w("Kliknięcia „Zadzwoń”", S.c), w("Kliknięcia „SMS”", S.m)], idz("mine", "Moje terminy"), [], { mow: "Przez ostatnie 7 dni: wyświetlenia " + S.v[1] + ", telefony " + S.c[1] + ", SMS-y " + S.m[1] }); }
  async function cofnij() { if (!COFNIJ) return o("Nie mam czego cofnąć. Cofam tylko ostatnie dodanie albo przesunięcie terminu."); var c = COFNIJ; COFNIJ = null; var n = await c.fn(); return o(n && c.wl ? "Cofnięte. " + c.wl : n ? "Cofnięte. Usunąłem " + pl(n, "termin", "terminy", "terminów") + "." : "Nie udało się cofnąć, termin mógł już zostać zajęty.", [], idz("mine", "Moje terminy")); }
  async function podsum() { var pz = (await przyjete()).filter(function (r) { return !r.booked || kolPrz(r); }), ps = await pasujace(), l = await A.rez(true), c = czek(l), p = pewne(l).filter(function (b) { return A.offsetOf(b.date) === 0; }), t = A.moje().filter(function (x) { return A.offsetOf(x.date) === 0; }), w = t.filter(function (x) { return !A.isTaken(x); }).length, u = l.reduce(function (a, b) { return a + (b.unread || 0); }, 0), m = "Dziś wolne terminy: " + w + ", potwierdzone wizyty: " + p.length + ". Czeka na odpowiedź: " + c.length + ". Nowe wiadomości: " + u + "." + (ps.length ? " Klienci szukający terminu, którzy pasują do Twoich okienek: " + ps.length + "." : ""); return o(m, c.concat(p).slice(0, 6).map(function (b) { return kartaB(b, 1); }).concat(pz.slice(0, 3).map(kartaPrz), ps.slice(0, 3).map(kartaP)), "", ["Dodaj termin"].concat(u ? ["Przeczytaj wiadomości"] : [], ["Kto szuka terminu?"]), { mow: m }); }

  /* ================= WIEDZA: pytania o aplikację ================= */
  var TEL_JAK, S0 = "Profil", WIEDZA_S = [
    [TEL_JAK = /(jak|gdzie|czy|mozesz|moge|mozna).*(zapis|wpis|doda|umow|zanot)\w* .*(klient\w*|osob\w*|wizyt\w*|kto\w*) ?.*(telefon\w*|dzwoni\w*|kalendarz\w*|recznie)|(klient|osob)\w* .*(z telefonu|dzwoni\w*|telefonicznie).*(kalendarz|zapis|wpis)/, "Powiedz na przykład „zapisz panią Kasię jutro o 17 na strzyżenie” albo dotknij „Dodaj wizytę” w zakładce „Kalendarz”."],
    [/^(?!.*(zamkn|urlop|usun|odwol)).*(jak|gdzie|czy|chce).*(kilka|pare|wiele|kilku|wielu|wszystkie|caly tydzien).*(dni|dniach|tydzien)/, "W „Dodaj termin” wybierz nad kalendarzem „Kilka dni”, dotknij dni, w których przyjmujesz, i dotknij „Opublikuj zaznaczone dni”."],
    [/^(?!.*\bnie\b).*((dlaczego|czemu|po co|czy|co) .*(warto (miec|korzyst|pobra|instal|uzyw|sciagn)|(mam|powinien\w*|powinnam) (to )?(korzyst|pobra|instal|uzyw|sciagn|miec))|dlaczego warto$|^po co (mi |nam )?(ta |wasza |taka )?aplikacj|\bzalet[ay]?\b|korzysci|co (mi )?(to|ta aplikacja) daje|co to (jest )?(radomsko )?last ?minute)|^(radomsko )?last ?minute( radomsko)?$/, function () { return o("Dlaczego warto?", [k("Zapełnisz puste okienka", "", "Klienci widzą wolny termin od razu po dodaniu"), k("0 zł prowizji", "", "Bez umowy i bez opłat"), k("Klienci sami piszą, czego szukają", "", "Zaproponujesz godzinę jednym dotknięciem"), k("Pomogę głosem", "", "Dodam termin, potwierdzę rezerwację, odpiszę klientowi")]); }],
    [/co (umiesz|potrafisz)|jak ci mowic|jakie polecenia|kim jestes|co mozesz|pomoz/, function () { return o("Jestem Minutek, Twój pomocnik w salonie. Mów do mnie albo pisz. Przed każdą zmianą zapytam, czy na pewno.", [k("Terminy", "", "„Opublikuj jutro o 15 strzyżenie męskie”, „Mam wolne w sobotę od 10 do 13”, „Zajmij 15”, „Przesuń termin z 15 na 16”, „Usuń termin jutro o 12”"), k("Rezerwacje", "", "„Kto czeka?”, „Potwierdź Anię”, „Odrzuć”, „Odwołaj wizytę Marka”"), k("Klient z telefonu", "", "„Zapisz panią Kasię jutro o 17 na strzyżenie”, „Przesuń Kasię na piątek o 12”"), k("Wiadomości", "", "„Przeczytaj wiadomości”, „Odpisz Ani, że zapraszam o 15”"), k("Klienci szukają", "", "„Czy ktoś szuka terminu na moje okienka?”, „Zaproponuj Kasi jutro 14”"), k("Salon", "", "„Zamknij jutro”, „Urlop od 2 do 5 stycznia”, „Dodaj usługę modelowanie 60 zł”, „W sobotę otwarte od 8 do 14”"), k("Pytania", "", "Na przykład „Jak zmienić logo?” albo „Ile mam czasu na potwierdzenie?”")]); }],
    [/zapomnial\w* hasl|nie pamiet\w* (hasl|login)|odzysk\w* hasl|reset\w* hasl/, "Napisz do nas na kontakt@radomskolastminute.pl. Podaj nazwę salonu i login, jeśli go pamiętasz. Oddzwonimy na numer z profilu salonu i nadamy hasło tymczasowe."],
    [/hasl/, "Hasło zmienisz sam: dotknij „Więcej”, potem „Zmień hasło”."],
    [/(zatwierdz|weryfik|akcept)\w* (salon|kont|mnie)|kiedy (mnie|salon) (zatwierdz|bedzie widoczn)|czeka na zatwierdz|(klien\w*|nikt|ktos).*nie (widz|zna)|nie widac (mnie|salon|mojego)/, function () {
      var s = A.salon(); if (!s || s.approved === false) return o("Nowy salon klienci widzą dopiero po zatwierdzeniu przez administratora. Dzwonimy na numer z profilu, więc sprawdź, czy telefon jest wpisany.", [], s ? idz("profil", S0) : "");
      if (s.hidden) return o("Twój salon jest ukryty: widzą go tylko osoby z Twoim linkiem albo kodem QR. Zmienisz to w profilu, w „Widoczność salonu”.", [], idz("profil", S0));
      var w = A.moje().filter(function (x) { return !A.isTaken(x); }).length; return o(w ? "Salon jest zatwierdzony i widoczny. Masz teraz wolnych terminów: " + w + ". Klienci widzą je na stronie Twojej branży, sprawdź więc „Rodzaj usług” w profilu." : "Salon jest zatwierdzony, ale nie masz teraz wolnych terminów, więc nie ma Cię na liście „Wolne terminy”. Dodaj termin albo włącz „Przyjmuję klientów od ręki”. W zakładce „Wszystkie salony” jesteś zawsze.", [], idz("profil", S0), w ? [] : ["Dodaj termin", "Włącz od ręki"]);
    }],
    [/zaloz\w* kont|rejestr|nowe konto|zapisac salon|dolaczyc/, "Wejdź w „Salon” na górze i wybierz założenie konta. Podajesz nazwę salonu, login i hasło, a potem krok po kroku telefon, adres i branżę. Klienci zobaczą salon po zatwierdzeniu."],
    [/zalog|wylog/, "Logujesz się loginem i hasłem z rejestracji. „Wyloguj” jest w „Więcej”."],
    [/usun\w* (moje )?kont|skasowac konto|zlikwid|rezygn/, "Napisz do administratora, a usunie konto razem z profilem i terminami. Możesz powiedzieć: „napisz do administratora: proszę usunąć moje konto”.", "kontakt", "Napisz do administratora"],
    [/kosztuj|platn\w* aplik|za darmo|darmow|prowizj|oplat|abonament|haczyk/, "Aplikacja nic nie kosztuje, ani salonu, ani klienta. Nie ma prowizji. Klient płaci za wizytę u Ciebie w salonie."],
    [/roznic\w*|wolne godziny (czy|a|co|to)|co to (sa )?wolne godziny|konkretna usluga/, "<b>Konkretna usługa</b> to jeden termin z nazwą i ceną, na przykład strzyżenie o 15. <b>Wolne godziny</b> to dłuższe okienko, na przykład 10–13: klient sam wybiera usługę z cennika i godzinę, a reszta okienka zostaje wolna.", "add", "Dodaj termin"],
    [/(jak|gdzie) (moge )?(doda|opublik|wystaw|wrzuc)\w* (wolny |nowy |wolne )?(termin|godzin|okien)/, "Najprościej powiedz mi, na przykład „opublikuj jutro o 15 strzyżenie”. Możesz też w „Dodaj termin” wybrać dzień, godzinę i usługę i dotknąć „Opublikuj termin”. Klienci widzą go od razu.", "add", "Dodaj termin"],
    [/na ile dni|jak daleko|ile dni (do przodu|naprzod)|14 dni|ile terminow|limit termin|maksym/, "Terminy dodajesz na najbliższe 14 dni. Wolne godziny mogą trwać cały dzień pracy. Naraz możesz mieć do 300 przyszłych terminów."],
    [/promocj|znizk|rabat|taniej|przecen/, "Dodając termin z usługą, podaj cenę promocyjną niższą od zwykłej. Klient zobaczy starą cenę przekreśloną. Gdy usługa nie ma ceny, podaj zniżkę w procentach, od 1 do 90. Możesz też powiedzieć: „opublikuj jutro o 15 strzyżenie za 40 zł”."],
    [/znika|minion|przeszl|po terminie|sam sie usun/, "Minione terminy znikają same. Termin oznaczony jako „Zajęty” od razu znika klientom."],
    [/(jak|gdzie|kiedy).*(zajet|zajac|zaznacz)/, "Powiedz „zajmij 15” albo w „Kalendarzu” wybierz dzień i dotknij „Zajęty”. Rób to od razu, gdy ktoś umówi się telefonicznie: klienci ufają aplikacji, gdy terminy są aktualne.", "mine", "Moje terminy"],
    [/(jak|gdzie).*(edyt|zmien|przesun|popraw).*(termin|godzin)/, "Powiedz „przesuń termin z 15 na 16” albo w „Kalendarzu” wybierz dzień i dotknij „Edytuj”.", "mine", "Moje terminy"],
    [/(jak|gdzie).*(usun|skas).*termin/, "Powiedz „usuń termin jutro o 15” albo w „Kalendarzu” wybierz dzień i dotknij „Usuń”.", "mine", "Moje terminy"],
    [/(jak|gdzie).*(urlop|swiet|zamkn|dzien woln|dni woln|nieczynn)/, "Powiedz „zamknij jutro” albo „urlop od 2 do 5 stycznia”. Możesz też w „Dodaj termin” wybrać dzień w kalendarzu i dotknąć „Zamknięte (święto, urlop)”.", "add", "Kalendarz"],
    [/ile (mam )?czasu|30 minut|pol godziny|wygas|nie (zdaze|potwierdz)|kiedy musze (potwierdz|odpowied)/, "Na potwierdzenie masz 30 minut. Potem prośba wygasa, a termin wraca na listę. Prośby wysłane między 21:00 a 8:00 czekają do 8:30. Odpowiedź musi być najpóźniej 15 minut przed wizytą.", "rez", "Rezerwacje"],
    [/(ile|limit).*(rezerwacj|klient)|klient.*(ile|limit)/, "Jeden klient może mieć naraz najwyżej 2 rezerwacje w jednej branży, a 4 łącznie."],
    [/klien\w* (widzi|widza|zobacz\w*|zna|maja|ma) (moj|nasz|numer|telefon|adres)/, "Tak, klienci widzą telefon, adres i godziny z Twojego profilu. Telefon jest pod przyciskami „Zadzwoń” i „SMS”.", "profil", S0],
    [/(telefon|numer|nazwisk|dane|kto to).*klient|klient.*(telefon|numer|nazwisk|dane)|pseudonim/, "Przy rezerwacji widzisz tylko pseudonim klienta. Aplikacja nie zbiera jego telefonu. Rozmawiacie w „Wiadomościach” przy rezerwacji.", "rez", "Rezerwacje"],
    [/nie przysz|nie przyjd|nieobecn|nie pojawil/, "Aplikacja nie liczy jeszcze nieobecności. Jeśli klient nie przyszedł, możesz go zablokować w oknie „Wiadomości” przy rezerwacji: nie zarezerwuje już u Ciebie i nie napisze.", "rez", "Rezerwacje"],
    [/blok|odblok/, "Otwórz „Wiadomości” przy rezerwacji i dotknij „Zablokuj tego klienta”. Nie zarezerwuje już u Ciebie i nie napisze, a jego oczekujące prośby zostaną odrzucone. Odblokujesz go w tym samym miejscu.", "rez", "Rezerwacje"],
    [/(jak|co|czy|gdzie).*(rezerwacj)/, "Rezerwacje włączasz w „Więcej” → „Rezerwacje w aplikacji”, a prośby widzisz na górze „Kalendarza”. Klient wysyła prośbę, termin od razu znika z listy, a Ty potwierdzasz albo odrzucasz w 30 minut. Po odrzuceniu termin wraca. Możesz mi powiedzieć: „kto czeka?” i „potwierdź”.", "rez", "Rezerwacje"],
    [/(jak|gdzie|czy|kiedy|ile).*(wiadomosc|czat|pisac|napisac do klient|rozmaw)/, "Przy każdej rezerwacji jest „Wiadomości”. Piszesz do 500 znaków, rozmowa działa do 24 godzin po wizycie, a znika 30 dni po niej. Możesz mi powiedzieć „przeczytaj wiadomości” i „odpisz Ani, że zapraszam”.", "rez", "Rezerwacje"],
    [/(co to|jak|gdzie|po co).*(szuka|prosb|propozyc)/, "W „Klienci szukają” są prośby klientów z Twojej branży. Proponujesz godzinę, a klient ją przyjmuje w aplikacji albo dzwoni. Gdy masz włączone rezerwacje, przyjęta propozycja od razu staje się wizytą.", "szuk", "Klienci szukają"],
    [/\blogo(typ\w*)?\b/, "Logo dodasz w „Więcej” → „Profil salonu” → „Logo i zdjęcia”. Najlepiej wygląda kwadratowe. Zdjęcia musisz wybrać sam, tego nie zrobię za Ciebie.", "profil", S0],
    [/zdjec|fotk|galeri/, function () { return o("W „Profil” dodasz do " + A.foto.salon + " zdjęć salonu i do " + A.foto.work + " zdjęć Waszych prac. Tylko własne zdjęcia, a klienta na zdjęciu tylko za jego zgodą.", [], idz("profil", S0)); }],
    [/(jak|gdzie).*(cennik|cene|ceny|uslug)|cen(a|y|nik)/, "Cennik jest w „Więcej” → „Profil salonu” → „Cennik usług”. Cena może być dokładna, „od” albo ustalana w salonie. Możesz powiedzieć „dodaj usługę modelowanie 60 zł” albo „zmień cenę strzyżenia na 70”. Zmiana nie dotyczy już opublikowanych terminów.", "profil", S0],
    [/stomatolog|dentyst|gabinet/, "Gabinety stomatologiczne mają listę usług bez cen. Reszta działa tak samo jak w salonach: terminy, rezerwacje, wiadomości."],
    [/adres|map[aey]|dojazd|lokaliz/, "Adres wpisz w „Więcej” → „Profil salonu” → „Dane salonu”: ulica, numer i miejscowość, na przykład „Główna 5, Gidle”. „Utwórz link z adresu” przygotuje link do mapy.", "profil", S0],
    [/(telefon|numer).*(salon|profil|zmien)|zmien\w* (telefon|numer)/, "Numer telefonu zmienisz w „Więcej” → „Profil salonu” → „Dane salonu”. Zapisuje się sam.", "profil", S0],
    [/szybk\w* link|bez logowania/, "„Szybki link” w „Profilu” otwiera dodawanie terminów bez logowania. Zapisz go w telefonie i nikomu nie dawaj: kto go ma, może zmieniać Twoje terminy. Nowy link wyłącza poprzedni.", "profil", S0],
    [/\bqr\b|\bkod\b|etykiet|naklejk|plakat|druk|wydruk|moj link|link do salonu|udostepn/, "W „Więcej” → „Profil salonu” → „Kod QR i link” masz swój link, kod QR i etykietę do druku: PDF 4 na A4 albo obrazek. Klient, który z nich wejdzie, widzi tylko Twój salon.", "profil", S0],
    [/ukry|tylko dla moich|nie chce byc na liscie|widoczn/, "Salon może być widoczny tylko dla osób z Twoim linkiem lub kodem QR. Tę opcję włącza na prośbę administrator. Powiedz: „napisz do administratora: proszę o ukrycie salonu”."],
    [/iphon|safari/, "Na iPhonie powiadomienia działają tylko w aplikacji dodanej do ekranu głównego: w Safari dotknij „Udostępnij”, potem „Do ekranu początkowego” i otwórz ją z nowej ikony."],
    [/powiadom|dzwon(ek|ka)|nie przychodz|alert/, "Powiadomienia włączysz dzwonkiem na górze ekranu. Dostaniesz rezerwacje, wiadomości i prośby klientów (prośby między 8:00 a 21:00), a po 3 dniach bez zmian przypomnienie o terminach."],
    [/klien\w* (dosta|widz|wie)|skad klient/, "Klienci widzą nowy termin od razu. Kto włączył powiadomienia, dostaje je w około minutę, między 8:00 a 21:00, najwyżej jedno na godzinę z jednego salonu."],
    [/zainstal|ekran\w* glown|ikon\w* na|pobrac aplik|sklep play|app store/, "Aplikacji nie ma w sklepie, dodajesz ją prosto ze strony. Android: menu ⋮ → „Zainstaluj aplikację”. iPhone: Safari → „Udostępnij” → „Do ekranu początkowego”."],
    [/od reki|bez zapis/, "Włącz „Przyjmuję klientów od ręki” na dole zakładki „Dodaj termin”, a w dni otwarcia salon będzie widoczny nawet bez terminów. Możesz mi powiedzieć: „włącz od ręki”.", "profil", S0],
    [/branz|rodzaj uslug|kategori|strona (fryzj|masaz|urod)/, "Rodzaje usług zaznaczasz w „Więcej” → „Profil salonu” → „Dane salonu”. Klienci zobaczą Cię na stronach tych branż: Fryzjer, Uroda, Masaż albo Stomatolog.", "profil", S0],
    [/opis salon|opis/, "Opis salonu wpiszesz w „Więcej” → „Profil salonu” → „Dane salonu”, do 400 znaków. Zapisuje się sam.", "profil", S0],
    [/(nazw\w*).*salon/, "Nazwę salonu zmienisz w „Więcej” → „Profil salonu” → „Dane salonu”. Nie może się powtarzać z innym salonem.", "profil", S0],
    [/statyst/, "W „Kalendarzu” → „Lista wszystkich terminów” widzisz wyświetlenia i kliknięcia „Zadzwoń” i „SMS”: dziś, w 7 i w 30 dni. Pierwszego dnia miesiąca dostajesz podsumowanie. Zapytaj mnie: „ile osób dzwoniło?”.", "mine", "Moje terminy"],
    [/angielsk|jezyk|\bpl\b|\ben\b/, "Język zmienisz przełącznikiem PL / EN na górze. Ja mówię tylko po polsku, więc w wersji angielskiej mnie nie ma."],
    [/wyglad|kolor|ciemn\w* tryb|motyw|styl/, "Wygląd zmienisz przyciskiem palety na górze: tryb jasny lub ciemny, kolor i styl. Zmiana dotyczy tylko Twojego telefonu."],
    [/\bfilm/, "Klient, który pierwszy raz wejdzie z Twojego kodu QR, zobaczy krótki film Twojej branży. Może go pominąć."],
    [/rodo|prywatn|dane osobow|regulamin|zasady/, "Zasady i informacja o prywatności są na dole strony. Klienci rezerwują pod pseudonimem, bez telefonu i e-maila, a rozmowy znikają 30 dni po wizycie."],
    [/mikrofon|glos|dyktow|slysz/, "Dotknij mikrofonu i mów. Za pierwszym razem telefon zapyta o zgodę. Głos zamienia na tekst przeglądarka, na przykład przez serwery Google lub Apple. Głośnik u góry okna włącza i wyłącza czytanie odpowiedzi."],
    [/administrator|kontakt|zglos\w* (problem|blad)|nie dziala|awari/, "Napisz do nas: Pomoc → Kontakt z administratorem albo kontakt@radomskolastminute.pl. Możesz też powiedzieć: „napisz do administratora: …”.", "kontakt", "Napisz do administratora"],
    [/przymierz/, "Przymierzalnia jest dla klientów, na stronach „Fryzjer” i „Uroda”: sprawdzają kolor włosów, brodę, makijaż i paznokcie w kamerze telefonu. Obraz nie opuszcza telefonu."],
    [/sztuczn|\bai\b|\brobot(em|y)?\b/, function () { return o(oAI()); }]
  ];
  var WIEDZA_K = [
    [/^(?!.*\bnie\b).*((dlaczego|czemu|po co|czy|co) .*(warto (miec|korzyst|pobra|instal|uzyw|sciagn)|(mam|powinien\w*|powinnam) (to )?(korzyst|pobra|instal|uzyw|sciagn|miec))|dlaczego warto$|^po co (mi |nam )?(ta |wasza |taka )?aplikacj|\bzalet[ay]?\b|korzysci|co (mi )?(to|ta aplikacja) daje|co to (jest )?(radomsko )?last ?minute)|^(radomsko )?last ?minute( radomsko)?$/, function () { return o("Dlaczego warto?", [k("Wolne terminy w jednym miejscu", "", "Fryzjer, uroda, masaż i stomatolog"), k("Nie ma terminu?", "", "Wyślę prośbę, a salony zaproponują godzinę"), k("Rezerwujesz pod pseudonimem", "", "Bez telefonu i e-maila"), k("Za darmo i bez reklam", "", "Płacisz tylko w salonie")]); }],
    [/(usun|skasow|zlikwid|zamkn)\w* .*kont/, "Konto usunie administrator. Napisz na kontakt@radomskolastminute.pl i podaj swój pseudonim. Prośby i wizyty możesz wycofać sam, powiedz „zrezygnuj”."],
    [/(musz|trzeba|potrzeb|poda[cwj]|widzi|zna)\w* .*(telefon|numer|mail|dane|nazwisk)/, "Nie musisz podawać telefonu ani e-maila. Rezerwujesz pod pseudonimem i tylko pseudonim widzi salon."],
    [/najbliz(ej|szy|sza)|blisko mnie|odleglo|w poblizu/, "Na liście wolnych terminów dotknij „Pokaż odległość do salonów”. Telefon zapyta o zgodę na lokalizację, a przy salonach pojawią się kilometry.", "find", "Wolne terminy"],
    [/co (umiesz|potrafisz)|kim jestes|pomoz/, function () { if (!A.zalogowany()) return o("Jestem Minutek. Znajdę wolny termin i odpowiem na pytania o aplikację.", [k("Bez konta", "", "„Fryzjer jutro po 15”, „paznokcie w sobotę”, „Telefon do salonu …”, „Jak zarezerwować?”"), k("Po zalogowaniu jako klient", "", "Wyślę prośbę do salonów, zarezerwuję i odwołam wizytę, przeczytam propozycje i wiadomości")], A.kto() === "nikt" ? '<button type="button" class="mk-link" data-idz="loguj">Zaloguj się albo załóż konto →</button>' : ""); return o("Jestem Minutek. Znajdę termin i zajmę się Twoimi wizytami.", [k("Szukanie", "", "„Fryzjer jutro po 15”, „paznokcie w sobotę”"), k("Rezerwacja", "", "„Zarezerwuj jutro o 15 strzyżenie”, „Moje wizyty”, „Odwołaj wizytę”, „Zrezygnuj z prośby”"), k("Mam wolny czas", "", "„Mam wolne jutro po 16, szukam strzyżenia”. Wyślę prośbę do salonów, a one zaproponują godzinę: „Są propozycje?”, „Przyjmij”"), k("Wiadomości", "", "„Nowe wiadomości”, „Spóźnię się 10 minut”"), k("Salony", "", "„Telefon do salonu …”"), k("Pytania", "", "„Jak zarezerwować?”, „Jak odwołać wizytę?”")]); }],
    [/(jestem|mam|prowadze|dla) (fryzj|salon|kosmet|gabinet|barber)|konto salonu|dodac (swoj )?salon/, "Prowadzisz salon albo gabinet? Dotknij „Salon” na górze i załóż konto. Aplikacja jest darmowa i bez prowizji.", "trybSalon", "Panel salonu"],
    [/kosztuj|za darmo|darmow|platn|oplat|zaplac|placi/, "Aplikacja jest darmowa. Za wizytę płacisz w salonie."],
    [/odwol|anul|rezygn|zrezygn/, "Wizytę odwołasz w „Moje rezerwacje”. Salon dostanie powiadomienie, a termin wróci na listę.", "moje", "Moje rezerwacje"],
    [/zapomnial\w* hasl|nie pamiet\w* hasl|odzysk\w* hasl|haslo/, "Znane hasło zmienisz w „Moje rezerwacje” → „Zmień hasło”. Gdy go nie pamiętasz, napisz na kontakt@radomskolastminute.pl. Podaj pseudonim oraz salon i dzień ostatniej rezerwacji."],
    [/przypomn|kalendarz/, "Przy potwierdzonej wizycie jest „Dodaj do kalendarza”. Przypomnienie ustawisz pod dzwonkiem na górze: wyłączone, raz albo dwa razy.", "dzwonek", "Powiadomienia"],
    [/iphon|safari/, "Na iPhonie powiadomienia działają tylko w aplikacji dodanej do ekranu głównego: Safari → „Udostępnij” → „Do ekranu początkowego”."],
    [/powiadom|dzwon(ek|ka)|daj znac|zawiadom/, "Włącz dzwonek na górze, a dam Ci znać o wolnym terminie. Wybierzesz tam usługi albo jeden salon. Między 21:00 a 8:00 jest cisza.", "dzwonek", "Powiadomienia"],
    [/zainstal|ekran\w* glown|pobrac aplik|sklep/, "Android: menu ⋮ → „Zainstaluj aplikację”. iPhone: Safari → „Udostępnij” → „Do ekranu początkowego”."],
    [/spozni|napisac do salon|wiadomosc|czat/, "Przy rezerwacji w „Moje rezerwacje” dotknij „Wiadomości”. Możesz uprzedzić o spóźnieniu albo o coś zapytać.", "moje", "Moje rezerwacje"],
    [/ile rezerwacj|limit|ile moge/, "Naraz możesz mieć 2 rezerwacje w jednej branży, a 4 łącznie."],
    [/kiedy (salon )?(odpowie|potwierdz)|ile (czekam|trwa|sie czeka)|czeka na potwierdz|nie potwierdz/, "Salon ma 30 minut na odpowiedź. Prośby z wieczoru i nocy czekają do rana. Gdy salon nie odpowie, prośba wygasa i możesz wybrać inny termin."],
    [/(jak|gdzie).*(rezerw|umow|zapis)|zarezerwowac|konto|zalog|pseudonim|rejestr/, "Przy terminie dotknij „Zadzwoń” albo „SMS”, konto nie jest potrzebne. Jeśli widzisz „Zarezerwuj”, zakładasz konto z pseudonimem i hasłem, bez telefonu i e-maila, i wysyłasz prośbę. Salon odpowiada zwykle w 30 minut."],
    [/moje rezerw|moja wizyt|moje wizyt|status/, "Swoje wizyty i odpowiedzi salonów masz w „Moje rezerwacje”.", "moje", "Moje rezerwacje"],
    [/nie ma (wolnych )?termin|nie widze|szukam termin|nic nie pasuje/, "Dotknij „Szukam terminu” i napisz, czego potrzebujesz. Salony z tej branży dostaną powiadomienie i zaproponują godzinę.", "szukam", "Szukam terminu"],
    [/brakuje salon|nie ma (mojego )?salon|zglos/, "Na dole listy dotknij „Zgłoś nam salon” i podaj jego nazwę."],
    [/przymierz|kolor wlos|makijaz w kamer/, 'W przymierzalni sprawdzisz kolor włosów, brodę, makijaż i paznokcie w kamerze telefonu. Obraz nie opuszcza telefonu. <a class="mk-link" href="przymierz/">Otwórz przymierzalnię →</a>'],
    [/\bqr\b|tylko jeden salon|wroc\w* do wszystk|wszystkie salony/, "Po zeskanowaniu kodu salonu widzisz tylko ten salon. Wszystkie znajdziesz w zakładce „Wszystkie salony” albo pod adresem radomskolastminute.pl/#wszystkie.", "all", "Wszystkie salony"],
    [/wyglad|kolor|ciemn|motyw|angielsk|jezyk/, "Wygląd zmienisz przyciskiem palety na górze, a język przełącznikiem PL / EN."],
    [/rodo|prywatn|dane|regulamin/, "Rezerwujesz pod pseudonimem, bez telefonu i e-maila. Rozmowy i rezerwacje znikają 30 dni po wizycie. Zasady są na dole strony."],
    [/administrator|kontakt|problem|blad|nie dziala|skarg/, "Napisz na kontakt@radomskolastminute.pl albo w Pomoc → Kontakt z administratorem.", "help", "Pomoc"],
    [/sztuczn|\bai\b|robot/, function () { return o(oAI()); }]
  ];
  /* zostaje tylko odpowiedź na pytanie: bez zdań-podpowiedzi „Możesz mi (też) powiedzieć…”, „Zapytaj mnie…” */
  function krotko(t) { var z = String(t).match(/\S.*?[.!?…]+[”)]*(?=\s+[A-ZĄĆĘŁŃÓŚŹŻ„]|\s*$)/g); if (!z) return t; var w = z.filter(function (x) { return !/^(Możesz (mi |też |mi też )?powiedzieć|Zapytaj mnie|„[^”]*”\.?$)/.test(x); }); return (w.length ? w : z).join(" "); }
  function odpowiedz(W, q) { for (var i = 0; i < W.length; i++) if (W[i][0].test(q)) { var x = W[i]; return typeof x[1] === "function" ? x[1]() : o(krotko(x[1])); } return null; }
  /* gdy nie ma gotowej odpowiedzi: najlepszy temat z Pomocy aplikacji */
  function zPomocy(L, q) {
    var w = q.split(" ").filter(function (x) { return x.length > 3 && !/^(jest|moge|mozna|gdzie|kiedy|dlaczego|aplikacj\w*|salon\w*|klient\w*|chce|zeby|sobie|moje|moja|mojej|mojego|mnie|termin\w*|mozesz|moglbys|mogl\w*|zrob\w*|robi\w*|prosze|jestem|tego|tych|tylko|jeszcze|teraz|bardzo|trzeba|potrzebuj\w*|przez|jakis|jakies|jaki|jaka|jakie|dzis|dzisiaj|jutro|mamy|bede|bedzie|zawsze|nigdy|dzien|pierwsz\w*|kiedys|wiecej|mniej|nowy|nowa|nowe)$/.test(x); }); if (!w.length) return null; var naj = 0, z = null;
    L.forEach(function (x) { var T = norm(x[0]).split(" "), B = norm(x[1]).split(" "), p = 0; w.forEach(function (y) { if (T.some(function (a) { return a.length > 3 && odmiana(a, y); })) p += 3; else if (B.some(function (a) { return a.length > 3 && odmiana(a, y); })) p += 1; }); if (p > naj) { naj = p; z = x; } });
    if (!z || naj < Math.max(3, w.length)) return null; var zd = String(z[1]).match(/\S.*?[.!?]+(?=\s+[A-ZĄĆĘŁŃÓŚŹŻ„]|\s*$)/g) || [z[1]], kr = zd.slice(0, 2).join(" ").trim(); return o(e(krotko(kr)));
  }

  /* ================= KLIENT: szukanie terminu ================= */
  var BRAN = [["barber", /barber|\bbrod|\bwas(y|ow)\b/], ["fryzjer", /fryzj|strzyz|wlos|farbow|koloryz|balejaz|pasemk|modelow/], ["paznokcie", /paznok|hybryd|manicur|pedicur|\bzel/], ["brwi", /\bbrwi|\brzes/], ["masaz", /masaz|masow/], ["stomatolog", /stomat|dentyst|\bzab|\bzeb/], ["kosmetyka", /kosmet|depilac|makijaz|twarz|urod|henn/]];
  function szukaj(q) {
    var a = cyfry(bez(q)), D = dni(a), b = BRAN.filter(function (x) { return x[1].test(a); })[0], g = godziny(D.t, null), po = /\bpo\b/.test(D.t), dop = /\bdo\b|\bprzed\b/.test(D.t) && !g.od, l = A.wolne(), sal = salonZ(q);
    var ur = /\burod/.test(a) && !/paznok|brwi|rzes/.test(a); if (ur) l = l.filter(function (x) { return A.kategorie(A.salonId(x.salonId)).some(function (c) { return GRP[c] === "uroda"; }); });
    else if (b) l = l.filter(function (x) { return A.kategorie(A.salonId(x.salonId)).indexOf(b[0]) >= 0 || (b[0] === "fryzjer" && A.kategorie(A.salonId(x.salonId)).indexOf("barber") >= 0 && /mesk|wlos/.test(a)); }); if (sal) l = l.filter(function (x) { return x.salonId === sal.id; });
    if (/mesk|damsk/.test(a)) l = l.filter(function (x) { return !(/mesk/.test(a) ? /damsk/ : /mesk/).test(norm(x.service)); });
    if (D.d.length) l = l.filter(function (x) { return D.d.indexOf(A.offsetOf(x.date)) >= 0; });
    var h = g.od || g.l[0]; if (h) { var m = A.toMin(h), m2 = g.do ? A.toMin(g.do) : null; l = l.filter(function (x) { var s = A.toMin(x.time), k2 = s + x.dur; return m2 ? k2 > m && s < m2 : po || !dop ? (po ? k2 > m && (A.isRange(x) || s >= m) : A.isRange(x) ? s <= m && k2 > m : Math.abs(s - m) <= 90) : s < m; }); }
    if (/wieczor/.test(a)) l = l.filter(function (x) { return A.toMin(x.time) + x.dur > 1020; }); if (/\brano\b/.test(a)) l = l.filter(function (x) { return A.toMin(x.time) < 720; });
    var opis = (ur ? "Uroda" : b ? A.katNazwa(b[0]) : sal ? sal.name : "Wolne terminy") + (D.d.length ? ", " + D.d.map(opisDnia).join(", ") : "");
    if (!l.length) return o("<b>" + e(opis) + "</b>: teraz nic wolnego nie widzę. Mogę wysłać prośbę, a salony same zaproponują godzinę.", [], "", b ? [{ t: "Wyślij prośbę do salonów", q: "szukam terminu: " + q }].concat(D.d.length ? [{ t: "Inny dzień", q: "inny dzień: " + (ur ? "Uroda" : A.katNazwa(b[0])) }] : [], ["Powiadom mnie"]) : ["Powiadom mnie"]);
    return o("<b>" + e(opis) + "</b>, wolne: " + l.length, l.slice(0, 6).map(function (x) { var s = A.salonId(x.salonId); return k(wielka(opisDnia(A.offsetOf(x.date))) + ", " + x.time + (A.isRange(x) ? "–" + A.endOf(x) : ""), "", (A.isRange(x) ? "Wolne godziny" : A.svcName(x.service) + (A.noPrice(s) ? "" : ", " + A.priceText(x))) + ". " + s.name, (A.moznaRez(s, x) ? '<button type="button" class="mk-mini g" data-rez="' + e(x.id) + '">Zarezerwuj</button>' : "") + (s.phone ? '<a class="mk-tel" href="' + e(A.tel(s.phone)) + '">📞 Zadzwoń</a>' : "")); }), idz("find", "Wszystkie wolne terminy"), dalejK());
    /* zawężenie albo inny dzień; „Tylko po 16” tylko wtedy, gdy coś wtedy zostaje i nie są to wszystkie wyniki */
    function dalejK() { var n16 = l.filter(function (x) { return A.toMin(x.time) >= 960 || A.isRange(x) && A.toMin(x.time) + x.dur > 1020; }).length, baza = ur ? "Uroda" : b ? A.katNazwa(b[0]) : ""; return (!h && n16 && n16 < l.length ? [{ t: "Tylko po 16", q: String(q).trim() + " po 16" }] : []).concat(baza ? [{ t: D.d.length ? "Inny dzień" : "Wybierz dzień", q: "inny dzień: " + baza }] : [], ["Inna sprawa"]); }
  }
  /* ================= KLIENT: prośby, wizyty, wiadomości ================= */
  var KST = null; /* pytanie albo potwierdzenie po stronie klienta */
  function kpotw(tyt, l, przycisk, fn, w) { KST = Object.assign({ typ: "potw", fn: fn, sl: norm(przycisk).replace(/^tak ?/, "") }, w || {}); return o("<b>" + tyt + "</b>", l, "", [{ t: przycisk, q: "tak", g: 1 }, { t: "Nie", q: "nie" }].concat(w && w.chip || []), { mow: norm2mow(tyt, l) + ". Powiedz tak albo nie.", czekam: 1 }); }
  function kpyt(t, fn, p) { KST = { typ: "pyt", fn: fn }; return o(t, [], "", p, { czekam: 1 }); }
  function kLog(q) { if (A.kto() === "salon") return o("Jesteś zalogowany jako salon (<b>" + e(A.nazwaSalonu()) + "</b>). Własne wizyty i prośby ma tylko konto klienta. Terminami salonu zajmę się w panelu.", [], idz("trybSalon", "Panel salonu"), ["Fryzjer jutro"]); DOK = q || ""; return o("Do tego potrzebne jest konto. Wystarczy pseudonim i hasło, bez telefonu i e-maila.", [], '<button type="button" class="mk-link" data-idz="loguj">Zaloguj się albo załóż konto →</button>', q ? [{ t: "Już mam konto, dokończ", q: q }] : []); }
  var GRP = { barber: "fryzjer", fryzjer: "fryzjer", paznokcie: "uroda", brwi: "uroda", kosmetyka: "uroda", masaz: "masaz", stomatolog: "stomatolog" };
  var USLK = [[/(strzyz|obci|fryzj).*(dziec|syn|cork)|(dziec|syn|cork)\w*.*(strzyz|obci|fryzj)/, "strzyżenie dziecka", "fryzjer"], [/mesk|barber/, "strzyżenie męskie", "fryzjer"], [/damsk/, "strzyżenie damskie", "fryzjer"], [/farbow|koloryz/, "koloryzacja", "fryzjer"], [/balejaz|baleyage/, "balejaż", "fryzjer"], [/pasemk/, "pasemka", "fryzjer"], [/modelow/, "modelowanie", "fryzjer"], [/\bbrod/, "broda", "fryzjer"],
    [/pedicur/, "pedicure", "uroda"], [/hybryd|manicur|paznok/, "manicure hybrydowy", "uroda"], [/henn|\bbrwi/, "henna brwi", "uroda"], [/\brzes/, "rzęsy", "uroda"], [/oczyszcz.*twarz|twarz.*oczyszcz/, "oczyszczanie twarzy", "uroda"], [/makijaz/, "makijaż", "uroda"], [/depilac/, "depilacja", "uroda"],
    [/masaz.*relaks|relaks.*masaz/, "masaż relaksacyjny", "masaz"], [/masaz.*leczn|leczn.*masaz/, "masaż leczniczy", "masaz"], [/masaz.*plec|plec.*masaz/, "masaż pleców", "masaz"], [/(boli|bol|bolacy).*\bz[ae]b|\bz[ae]b\w*.*(boli|bol)/, "ból zęba", "stomatolog"], [/przeglad/, "przegląd", "stomatolog"], [/higieniz|kamien/, "higienizacja", "stomatolog"], [/\bmasaz/, "masaż", "masaz"], [/stomat|dentyst/, "wizyta u dentysty", "stomatolog"]];
  var OGOLNE = { fryzjer: ["Strzyżenie męskie", "Strzyżenie damskie", "Koloryzacja", "Strzyżenie dziecka"], uroda: ["Manicure hybrydowy", "Pedicure", "Henna brwi", "Oczyszczanie twarzy"] };
  async function szukam(t, st) { /* wysłanie prośby „Szukam terminu” */
    if (!A.zalogowany()) return kLog(t); st = st || {};
    var a = cyfry(bez(t)).replace(/^szukam terminu:? ?/, ""), D = dni(a), u = USLK.filter(function (x) { return x[0].test(a); })[0], b = BRAN.filter(function (x) { return x[1].test(a); })[0], x = Object.assign({}, st);
    if (st.czekaUslugi && !u && !b && a.length > 1) { x.service = t.trim().slice(0, 80); x.grp = x.grp || "uroda"; } if (u) { x.service = u[1]; x.grp = u[2]; } else if (b) { x.grp = GRP[b[0]]; if (!x.service && !OGOLNE[x.grp]) x.service = A.katNazwa(x.grp); }
    delete x.czekaUslugi; if (/ustale|obojetnie jaka/.test(a) && x.grp && !x.service) x.service = A.katNazwa(x.grp);
    if (/pilne|pilnie|najszybciej|natychmiast|od zaraz/.test(a)) x.kiedy = { mode: "urgent" };
    else if (D.d.length) x.kiedy = { d: D.d }; else if (/(2|dwa|dwoch|dwu) ?tyg/.test(a)) x.kiedy = { zak: 13 }; else if (/(ten|tym|tego|w ciagu|przez|najblizsz\w*) (tydzien|tygodni\w*)|caly tydzien|kiedykolwiek|obojetnie|dowoln\w* dzien|kazdy dzien|elastycz/.test(a)) x.kiedy = { zak: 6 };
    /* pora i godziny */
    var tt = D.t.replace(/\bpo (\d)/, "od $1"), dop = /\b(do|przed) \d/.test(tt) && !/\bod \d/.test(tt), g = godziny(tt.replace(/\bprzed (\d)/, "do $1"), null), h = g.od || g.l[0], m1 = null, m2 = null;
    if (g.od && g.do) { m1 = A.toMin(g.od); m2 = A.toMin(g.do); } else if (h) { if (dop) m2 = A.toMin(h); else if (/\bod \d/.test(tt)) m1 = A.toMin(h); else x.okolo = h; }
    if (m1 != null || m2 != null || x.okolo && h) { x.parts = []; var aa = m1 != null ? m1 : x.okolo ? A.toMin(x.okolo) : 0, bb = m2 != null ? m2 : x.okolo ? aa + 1 : 1440; if (aa < 720) x.parts.push("morning"); if (aa < 1020 && bb > 720) x.parts.push("afternoon"); if (bb > 1020) x.parts.push("evening"); x.uw = m1 != null && m2 != null ? "Mogę od " + A.fromMin(m1) + " do " + A.fromMin(m2) : m1 != null ? "Mogę od " + A.fromMin(m1) : m2 != null ? "Mogę do " + A.fromMin(m2) : "Najlepiej około " + x.okolo; }
    else { var pp = []; if (/\brano\b|przed poludniem/.test(a)) pp.push("morning"); if (/po poludniu|popoludni/.test(a)) pp.push("afternoon"); if (/wieczor/.test(a)) pp.push("evening"); if (pp.length) { x.parts = pp; x.uw = ""; } }
    if (!x.service) { x.czekaUslugi = 1; return kpyt("Jakiej usługi szukasz?", function (q2) { return szukam(q2, x); }, x.grp ? OGOLNE[x.grp].concat(["Ustalę z salonem"]) : ["Strzyżenie męskie", "Strzyżenie damskie", "Manicure hybrydowy", "Masaż", "Dentysta"]); }
    if (!x.kiedy) return kpyt("Kiedy masz czas? <b>" + e(x.service) + "</b>", function (q2) { return szukam(q2, x); }, ["Jutro", "Jutro po 16", "W weekend", "W tym tygodniu", "Pilne"]);
    var K = x.kiedy, P = x.parts && x.parts.length && x.parts.length < 3 ? x.parts : null, v = { grp: x.grp, service: x.service, note: x.uw || "", day: A.dateOf(0), part: "any", mode: "day", dayTo: null, wdays: null, parts: null }, op;
    if (K.d && (K.d[K.d.length - 1] > 13)) { delete x.kiedy; return kpyt("Mogę szukać w najbliższych 14 dniach. Kiedy masz czas?", function (q2) { return szukam(q2, x); }, ["Jutro", "W weekend", "W tym tygodniu"]); }
    if (K.mode) { v.mode = "urgent"; op = "Pilne: dziś lub jutro"; }
    else if (K.d && K.d.length === 1 && K.d[0] < 7) { v.day = A.dateOf(K.d[0]); v.part = P && P.length === 1 ? P[0] : "any"; op = opisDnia(K.d[0]); }
    else { v.mode = "flex"; var os = K.d ? K.d[K.d.length - 1] : K.zak; os = os <= 2 ? 2 : os <= 6 ? 6 : 13; v.dayTo = A.dateOf(os); v.parts = P; if (K.d) { v.wdays = K.d.map(function (d) { return (dtz(d).getDay() + 6) % 7 + 1; }).filter(function (y, i, l) { return l.indexOf(y) === i; }).sort(); } if (K.d && K.d[K.d.length - 1] > 6) v.note = ("Tylko " + K.d.map(function (d) { return opisDnia(d).split(" ").pop(); }).join(", ") + (v.note ? ". " + v.note : "")); op = K.d ? K.d.map(opisDnia).join("; ") : "w najbliższych dniach, do " + opisDnia(os).split(" ").pop(); }
    if (P && !(v.mode === "urgent")) op += ", " + P.map(function (y) { return { morning: "rano", afternoon: "po południu", evening: "wieczorem" }[y]; }).join(" lub ");
    var jest = A.wolne().filter(function (y) { var s = A.salonId(y.salonId); return A.kategorie(s).some(function (c) { return GRP[c] === x.grp; }) && usluzOk({ service: x.service }, y) && (!K.d || K.d.indexOf(A.offsetOf(y.date)) >= 0); }).length;
    return kpotw("Wysłać prośbę do salonów?", [k(wielka(x.service), "", op + (v.note ? ". " + v.note : ""))].concat(jest ? ['<li class="mk-uw">Są już wolne terminy: ' + jest + ".</li>"] : []), "Tak, wyślij", async function () { var r = await A.prosbaNowa(v); return r.ok ? o("Wysłane. Salony z tej branży dostaną powiadomienie. Gdy ktoś zaproponuje godzinę, zapytaj mnie: „są propozycje?”", [], idz("moje", "Moje rezerwacje")) : o(e(r.err), [], idz("moje", "Moje rezerwacje")); },
      { popr: function (q2) { return szukam(q2, x); }, chip: jest ? [{ t: "Pokaż wolne", q: "pokaż wolne " + x.service + (K.d ? " " + K.d.map(function (d) { var y = dtz(d); return y.getDate() + "." + ("0" + (y.getMonth() + 1)).slice(-2); }).join(" i ") : "") }] : [] });
  }
  function kOf(r) { return r.offers.map(function (f) { return k(f.name, "", r.service + ": " + opisDnia(A.offsetOf(f.day)) + ", " + f.time + (f.note ? ". " + f.note : ""), '<button type="button" class="mk-mini g" data-q="' + e("przyjmij propozycję " + f.name + " " + f.time) + '">Przyjmuję</button>' + (f.phone ? '<a class="mk-tel" href="' + e(A.tel(f.phone)) + '">📞 Zadzwoń</a>' : "")); }); }
  async function mojeProp() {
    if (!A.zalogowany()) return kLog("są propozycje?"); var l = await A.mojePr(); if (!l) return o("Ta lista jest chwilowo niedostępna."); l = l.filter(function (r) { return r.status === "open"; });
    if (!l.length) return o("Nie masz aktywnej prośby. Powiedz na przykład „szukam strzyżenia jutro po 16”.", [], "", ["Szukam terminu"]);
    var z = l.filter(function (r) { return r.offers && r.offers.length; }), n = z.reduce(function (s, r) { return s + r.offers.length; }, 0);
    return o(n ? "Propozycje salonów: " + n + "." : "Salony jeszcze nie odpowiedziały.", z.reduce(function (s, r) { return s.concat(kOf(r)); }, []).concat(l.filter(function (r) { return z.indexOf(r) < 0; }).map(function (r) { return k(wielka(r.service), "czeka", A.prosbaKiedy(r) + (r.note ? ". " + r.note : ""), "", "moze"); })), idz("moje", "Moje rezerwacje"), [l.length > 1 ? "Zamknij prośbę" : { t: "Zamknij prośbę", q: "zamknij prośbę" }], n ? { mow: "Propozycje: " + n + ". " + z[0].offers.slice(0, 2).map(function (f) { return f.name + ", " + opisDnia(A.offsetOf(f.day)) + ", " + f.time; }).join(". ") + ". Żeby przyjąć, powiedz przyjmij." } : {});
  }
  function traf(l, q, naz) { /* wybór z listy po nazwie salonu i godzinie */
    var w = norm(q).split(" ").filter(function (x) { return x.length > 2; }), a = cyfry(bez(q)), D = dni(a), g = godziny(D.t, null), h = g.od || g.l[0], r = l.filter(function (x) { return norm(naz(x)).split(" ").some(function (n) { return n.length > 2 && !/^(salon\w*|studio|fryzj\w*|barber\w*|kosmet\w*|gabinet\w*|masaz\w*)$/.test(n) && w.some(function (y) { return odmiana(n, y); }); }); });
    if (!r.length) r = l; var r2 = h ? r.filter(function (x) { return x.time === h; }) : []; if (r2.length) r = r2; if (D.d.length) { r2 = r.filter(function (x) { return D.d.indexOf(A.offsetOf(x.date || x.day)) >= 0; }); if (r2.length) r = r2; } return r;
  }
  async function przyjmijP(q) {
    if (!A.zalogowany()) return kLog(q); var l = []; (await A.mojePr() || []).forEach(function (r) { if (r.status === "open") (r.offers || []).forEach(function (f) { l.push(Object.assign({ r: r }, f)); }); });
    if (!l.length) return o("Nie masz teraz propozycji do przyjęcia.", [], idz("moje", "Moje rezerwacje")); var c = traf(l, q, function (x) { return x.name; }); if (c.length > 1) return kpyt("Którą propozycję przyjąć?", function (q2) { return przyjmijP(q + " " + q2); }, c.slice(0, 6).map(function (f) { return { t: f.name + ", " + f.time, q: "przyjmij propozycję " + f.name + " " + f.time }; })); var f = c[0];
    return kpotw("Przyjąć propozycję?", [k(f.name, "", f.r.service + ": " + opisDnia(A.offsetOf(f.day)) + ", " + f.time + (f.note ? ". " + f.note : ""))], "Tak, przyjmuję", async function () { var z = await A.przyjmijK(f.r.id, f.salon_id); return z.ok ? o(z.rez ? "Umówione! Wizyta jest w „Moje rezerwacje”." : "Umówione! Salon dostanie powiadomienie. Jeśli coś się zmieni, zadzwoń.", [], idz("moje", "Moje rezerwacje")) : o(e(z.err)); });
  }
  async function zamknijP(q) {
    if (!A.zalogowany()) return kLog(q); var l = (await A.mojePr() || []).filter(function (r) { return r.status === "open"; }); if (!l.length) return o("Nie masz aktywnej prośby."); var w = slowa(q), c = l.filter(function (r) { return slowa(r.service).some(function (n) { return w.some(function (y) { return odmiana(n, y); }); }); }); if (!c.length) c = l;
    if (c.length > 1) return kpyt("Którą prośbę zamknąć?", function (q2) { return zamknijP(q + " " + q2); }, c.map(function (r) { return { t: r.service, q: "zamknij prośbę " + r.service }; })); return kpotw("Zamknąć prośbę?", [k(wielka(c[0].service), "", A.prosbaKiedy(c[0]))], "Tak, zamknij", async function () { var z = await A.prosbaZamknij(c[0].id); return o(z.ok ? "Prośba zamknięta." : e(z.err)); });
  }
  var STB = { pending: ["czeka na salon", "moze"], confirmed: ["potwierdzona", "ok"], rejected: ["odrzucona", ""], expired: ["salon nie odpowiedział", ""], cancelled_client: ["odwołana", ""], cancelled_salon: ["odwołana przez salon", ""] };
  function kBk(b) { var ak = b.status === "pending" || b.status === "confirmed"; return k(b.salon_name, (STB[b.status] || [b.status])[0], opisDnia(A.offsetOf(b.date)) + ", " + b.time + (b.service ? ". " + A.svcName(b.service) : "") + (b.unread ? ". Nowe wiadomości: " + b.unread : ""), ak ? zad("napisz do salonu " + b.salon_name + " " + b.time, "Napisz") + zad("odwołaj wizytę " + b.salon_name + " " + b.time, "Odwołaj") + (b.salon_phone ? '<a class="mk-tel" href="' + e(A.tel(b.salon_phone)) + '">📞 Zadzwoń</a>' : "") : "", (STB[b.status] || ["", ""])[1]); }
  function akt(l) { return l.filter(function (b) { return (b.status === "pending" || b.status === "confirmed") && A.offsetOf(b.date) >= 0; }); }
  async function mojeWiz() {
    if (!A.zalogowany()) return kLog("moje wizyty"); var l = await A.mojeBk(), a = akt(l), i = l.filter(function (b) { return a.indexOf(b) < 0 && A.offsetOf(b.date) >= 0 && b.status !== "cancelled_client"; }).sort(function (x, y) { return (y.status === "cancelled_salon") - (x.status === "cancelled_salon"); }).slice(0, 3), t = a.length ? "Twoje wizyty: " + a.length + "." : "Nie masz teraz umówionej wizyty.";
    return o(t, a.concat(i).slice(0, 6).map(kBk), idz("moje", "Moje rezerwacje"), a.length ? [] : ["Fryzjer jutro", "Szukam terminu"], { mow: t + " " + a.slice(0, 3).map(function (b) { return b.salon_name + ", " + opisDnia(A.offsetOf(b.date)) + ", " + b.time + ", " + STB[b.status][0]; }).join(". ") });
  }
  async function odwolajK(q) {
    if (!A.zalogowany()) return kLog(q); var l = akt(await A.mojeBk()); if (!l.length) return o("Nie masz wizyty do odwołania.", [], idz("moje", "Moje rezerwacje")); var c = traf(l, q, function (b) { return b.salon_name; }); if (c.length > 1) return kpyt("Którą wizytę odwołać?", function (q2) { return odwolajK(q + " " + q2); }, c.slice(0, 5).map(function (b) { return { t: b.salon_name + ", " + b.time, q: "odwołaj wizytę " + b.salon_name + " " + b.time }; })); var b = c[0];
    return kpotw("Odwołać wizytę?", [k(b.salon_name, "", opisDnia(A.offsetOf(b.date)) + ", " + b.time + (b.service ? ". " + A.svcName(b.service) : ""))], "Tak, odwołaj", async function () { var z = await A.odwolajK(b.id); return o(z.ok ? "Wizyta odwołana. Salon dostanie powiadomienie." : e(z.err)); });
  }
  async function rezygnujK(q) {
    if (!A.zalogowany()) return kLog(q); var n = norm(q), wi = akt(await A.mojeBk()), pr = (await A.mojePr() || []).filter(function (r) { return r.status === "open"; }), oP = /prosb|ogloszen|szuka|zapytan/.test(n), oW = /wizyt|rezerw/.test(n), w, br;
    if (!wi.length && !pr.length) return o("Nie masz teraz ani wizyty, ani wysłanej prośby, więc nie ma z czego rezygnować.", [], idz("moje", "Moje rezerwacje"));
    if (oP && pr.length) return zamknijP(q); if (oW && wi.length) return odwolajK(q);
    if (wi.length && pr.length && !oP && !oW) { var s1 = traf(wi, q, function (b) { return b.salon_name; }); if (s1.length === 1 && wi.length > 1) return odwolajK(q); return kpyt("Z czego zrezygnować?", function (q2) { return rezygnujK(q2); }, wi.slice(0, 4).map(function (b) { return { t: "Wizyta: " + b.salon_name + ", " + b.time, q: "odwołaj wizytę " + b.salon_name + " " + b.time }; }).concat(pr.slice(0, 4).map(function (r) { return { t: "Prośba: " + r.service, q: "zamknij prośbę " + r.service }; }))); }
    if (wi.length) { w = await odwolajK(q); br = oP ? "Nie masz wysłanej prośby, ale masz umówioną wizytę." : ""; } else { w = await zamknijP(q); br = oW ? "Nie masz umówionej wizyty, ale masz wysłaną prośbę." : ""; }
    if (br) { w.h = "<p>" + br + "</p>" + w.h; if (w.mow) w.mow = br + " " + w.mow; } return w;
  }
  async function zmienK(q) {
    if (!A.zalogowany()) return kLog(q); var wi = akt(await A.mojeBk()), pr = (await A.mojePr() || []).filter(function (r) { return r.status === "open"; });
    if (/prosb/.test(norm(q)) || !wi.length && pr.length) return pr.length ? o("Wysłanej prośby nie da się poprawić. Zamknij ją i wyślij nową.", [], "", pr.slice(0, 4).map(function (r) { return { t: "Zamknij: " + r.service, q: "zamknij prośbę " + r.service }; }).concat(["Szukam terminu"])) : o("Nie masz wysłanej prośby.", [], "", ["Szukam terminu"]);
    if (!wi.length) return o("Nie masz umówionej wizyty.", [], "", ["Fryzjer jutro", "Szukam terminu"]); var b = traf(wi, q, function (x) { return x.salon_name; })[0];
    if (b.status !== "confirmed") return o("Salon jeszcze nie potwierdził tej wizyty. Możesz ją odwołać i wybrać inny termin.", [kBk(b)]);
    /* „przesuń wizytę na czwartek o 16” → prośba do salonu, po „tak” */
    var x = /(?:^|\s)na\s+(.*)$/i.exec(String(q)), pr2 = x ? x[1] : "", n = plan0(pr2), d = n.dni ? n.dni[0] : A.offsetOf(b.date), g = (n.l && n.l[0]) || n.od || "";
    if (!g) return kpyt("Na kiedy? Podaj dzień i godzinę, na przykład „w czwartek o 16”. Teraz: " + e(b.salon_name) + ", " + e(opisDnia(A.offsetOf(b.date)) + ", " + b.time) + ".", function (q2) { return zmienK("przesuń wizytę na " + (n.dni && !plan0(q2).dni ? pr2 + " " : "") + String(q2).replace(/^\s*na\s+/i, "")); });
    return kpotw("Wysłać salonowi prośbę o zmianę?", [k(b.salon_name, "", opisDnia(A.offsetOf(b.date)) + ", " + b.time + " → " + opisDnia(d) + ", " + g), '<li class="mk-uw">Do odpowiedzi salonu obowiązuje obecny termin.</li>'], "Tak, wyślij", async function () { var r = await A.prosbaZmiany(b.id, A.dateOf(d), g); return o(r.ok ? "Prośba wysłana. Dam znać, gdy salon odpowie." : e(r.err), [], idz("moje", "Moje rezerwacje")); });
  }
  async function czytajK(q) {
    if (!A.zalogowany()) return kLog(q); var w = (await A.mojeBk()).filter(function (b) { return b.chat_open || b.msgs > 0; }), c = w.length ? traf(w, q, function (b) { return b.salon_name; }) : [], n = c.filter(function (b) { return b.unread; }), b = n[0] || (c.length === 1 ? c[0] : null); if (!b) return o("Nie masz nowych wiadomości.", [], idz("moje", "Moje rezerwacje"));
    var m = ((await A.wiadomosci(b.id)) || []).slice(-6), os = m.filter(function (x) { return x.sender === "salon"; }).slice(-1)[0]; return o("<b>" + e(b.salon_name) + "</b>, " + e(opisDnia(A.offsetOf(b.date)) + ", " + b.time) + ":", m.map(function (x) { return '<li class="mk-k"><small>' + (x.sender === "salon" ? e(b.salon_name) : "Ty") + '</small><b class="mk-w8">' + e(x.body) + "</b></li>"; }), '<button type="button" class="mk-link" data-czat="' + e(b.id) + '">Otwórz rozmowę →</button>', [{ t: "Odpisz", q: "napisz do salonu " + b.salon_name + " " + b.time }], { mow: os ? b.salon_name + " pisze: " + os.body : "Salon jeszcze nie napisał." });
  }
  async function piszK(q, st) {
    if (/administrator|\badmin/.test(norm(q)) && !st) return odpowiedz(WIEDZA_K, "administrator"); if (!A.zalogowany()) return kLog(q); var w = (await A.mojeBk()).filter(function (b) { return b.chat_open; }); if (!w.length) return o("Do salonu napiszesz przy swojej rezerwacji. Teraz nie masz otwartej rozmowy.", [], idz("moje", "Moje rezerwacje"));
    var b = st && st.b, tx = q.trim(), m = /^\s*(?:odpisz|odpowiedz|napisz|przekaż|przekaz|wyślij wiadomość|daj znać)\s*/i.exec(tx); if (!st) {
      if (m) tx = tx.slice(m[0].length); var cz = /^(.*?)(?:\s*:\s*|,?\s+że\s+|,?\s+ze\s+(?=\S+))([\s\S]+)$/i.exec(tx), gl = m ? (cz ? cz[1] : /^(do|salon)/i.test(tx) ? tx : "") : "", c = traf(w, gl, function (x) { return x.salon_name; }); if (m) tx = cz ? cz[2] : gl ? "" : tx.replace(/^(że|ze)\s+/i, "");
      if (c.length > 1) return o("Do którego salonu?", [], "", c.slice(0, 5).map(function (x) { return { t: x.salon_name + ", " + x.time, q: "napisz do salonu " + x.salon_name + " " + x.time + (tx ? ": " + tx : "") }; })); b = c[0];
    }
    if (!tx) return kpyt("Co napisać? Salon: <b>" + e(b.salon_name) + "</b>", function (q2) { return piszK(q2, { b: b }); }, ["Spóźnię się około 10 minut.", "Czy mogę przyjść wcześniej?", "Dziękuję, będę na czas."]);
    tx = wielka(tx); if (!/[.!?…]$/.test(tx)) tx += /^czy /i.test(tx) ? "?" : "."; if (tx.length > 500) return o("Wiadomość może mieć najwyżej 500 znaków. Powiedz to krócej.");
    return kpotw("Wysłać wiadomość?", [k("Do: " + b.salon_name, "", opisDnia(A.offsetOf(b.date)) + ", " + b.time), '<li class="mk-cyt">' + e(tx) + "</li>"], "Tak, wyślij", async function () { var r = await A.napisz(b.id, tx); return o(r.ok ? "Wysłane do salonu." : e(r.err)); }, { popr: function (q2) { return piszK(q2, { b: b }); } });
  }
  async function rezerwujK(q) { /* rezerwacja od razu, gdy polecenie wskazuje jeden termin; inaczej lista */
    var a = cyfry(bez(q)).replace(/\b(zarezerwuj|zarezerwowac|umow|zapisz|zapisac|rezerwuj|chce|mnie|prosze|sie|mi)\b/g, " ").replace(/\s+/g, " ").trim(), D = dni(a), g = godziny(D.t, null), h = g.od || g.l[0], b = BRAN.filter(function (x) { return x[1].test(a); })[0], s = salonZ(q), sl = slowa(D.t).filter(function (x) { return !/^(salon\w*|fryzj\w*|barber\w*|kosmety\w*)$/.test(x); });
    var l = A.wolne().filter(function (x) { var S = A.salonId(x.salonId); return A.moznaRez(S, x) && (!s || s.id === x.salonId) && (!b || A.kategorie(S).some(function (c) { return GRP[c] === GRP[b[0]]; })) && (!D.d.length || D.d.indexOf(A.offsetOf(x.date)) >= 0) && (!h || (A.isRange(x) ? A.toMin(x.time) <= A.toMin(h) && A.toMin(h) < A.toMin(x.time) + x.dur : x.time === h)); });
    var u = USLK.filter(function (x) { return x[0].test(a); })[0]; if (u) { var l2 = l.filter(function (x) { return usluzOk({ service: u[1] }, x); }); if (l2.length) l = l2; }
    if (!l.length) return szukaj(a || q); if (l.length > 1) { var d1 = l.filter(function (x) { return !A.isRange(x); }); if (h && d1.length === 1) l = d1; else return szukaj((b || s || D.d.length ? a : "wolne terminy") + (s ? " " + s.name : "")); }
    if (!A.zalogowany()) return kLog(q); var x = l[0], S = A.salonId(x.salonId), svc = null, naz = A.isRange(x) ? "" : A.svcName(x.service) + (A.noPrice(S) ? "" : ", " + A.priceText(x)), godz = x.time;
    if (A.isRange(x)) { var W = A.wyborGodzin(x.id), P = W.filter(function (v) { var n = slowa(A.svcName(v.v.name)); return usluzOk({ service: u ? u[1] : sl.join(" ") || "?" }, { service: v.v.name }) && n.length && !/^uslugi w/.test(norm(v.v.name)); }); if (W.length === 1) P = W; var kr = function (v, hh) { return "zarezerwuj " + S.name + " " + dtz(A.offsetOf(x.date)).getDate() + "." + x.date.slice(5, 7) + " " + (hh ? "o " + hh + " " : "") + A.svcName(v.v.name); };
      if (P.length !== 1) return kpyt("Jaka usługa? <b>" + e(S.name) + "</b>", function (q2) { return rezerwujK(q + " " + q2); }, W.slice(0, 7).map(function (v) { return { t: A.svcName(v.v.name), q: kr(v, h) }; })); if (!h || P[0].g.indexOf(h) < 0) return kpyt((h ? "Ta godzina już nie jest wolna. " : "") + "O której? <b>" + e(A.svcName(P[0].v.name)) + "</b>, " + e(opisDnia(A.offsetOf(x.date))), function (q2) { return rezerwujK(q + " " + q2); }, P[0].g.filter(function (y, i, L2) { return L2.length < 9 || i % Math.ceil(L2.length / 8) === 0; }).map(function (y) { return { t: y, q: kr(P[0], y) }; })); svc = P[0].v.id; godz = h; naz = A.svcName(P[0].v.name) + (A.noPrice(S) ? "" : ", " + A.priceLabel(P[0].v)); }
    return kpotw("Wysłać prośbę o rezerwację?", [k(S.name, "", opisDnia(A.offsetOf(x.date)) + ", " + godz + ". " + naz)], "Tak, rezerwuję", async function () { var r = await A.rezerwujK(x.id, svc, godz); return r.ok ? o("Wysłane. Salon odpowie zwykle w 30 minut, a na prośby z wieczoru i nocy rano. Po potwierdzeniu dodasz ją do kalendarza w „Moje rezerwacje”.", [], idz("moje", "Moje rezerwacje") + (dzwWl() ? "" : idz("dzwonek", "Włącz powiadomienia o odpowiedzi i przypomnienie")), ["Moje wizyty", "Inna sprawa"]) : o(e(r.err), [], idz("find", "Wolne terminy")); });
  }
  var POLK_K = [
    [function (q) { return /^(przyjmij|przyjmuje|akceptuj|zgadzam sie na|biore)\b/.test(q); }, przyjmijP],
    [function (q) { return /(odrzuc|nie przyjmuj|nie chce|nie pasuje|rezygnuj)\w* .*propozycj/.test(q); }, async function () { return o("Propozycji nie trzeba odrzucać. Po prostu jej nie przyjmuj, a salon nic nie zarezerwuje. Możesz też zamknąć całą prośbę.", [], "", ["Zamknij prośbę", "Są propozycje?"]); }],
    [function (q) { return (/^(odwolaj|odwoluje|anuluj|anuluje|rezygnuje|zrezygnuj|rezygnuj\w*|wycofaj|wycofuje|skasuj|usun|zamknij|cofnij|nie (przyjde|dam rady|moge przyjsc|bede mogl\w*)|juz nie|nie chce juz|(jednak )?nie (szukam|potrzebuje))\b/.test(q) || /\b(zrezygnuj|rezygnuje|odwolaj|anuluj)\b/.test(q)) && !/konto|konta|haslo|powiadom|propozycj|aplikacj/.test(q); }, rezygnujK],
    [function (q) { return /^(zmien|przesun|przeloz|przenies)\b.*(wizyt|rezerw|termin|godzin|prosb)/.test(q); }, zmienK],
    [function (q) { return /propozycj|moj\w* prosb|ktos odpowiedzial|salony odpowiedz|odpowiedzial\w* salon/.test(q); }, mojeProp],
    [function (q) { return /(przeczytaj|odczytaj|pokaz|nowe|mam|sa).*wiadomos|^wiadomosci|co (pisze|napisal|odpisal)/.test(q); }, czytajK],
    [function (q) { return /^(odpisz|odpowiedz|napisz|przekaz|daj znac|wyslij wiadom)/.test(q) || /^(spoznie sie|bede (pozniej|spozni\w*))/.test(q); }, piszK],
    [function (q) { return /^(pokaz )?(moje|moja) (wizyt|rezerw)|^status|(kiedy|o ktorej|gdzie) mam wizyt|(czy|potwierdzil\w*) .*(salon|wizyt|rezerw).*|salon potwierdz/.test(q) && /moj|status|potwierdz|mam wizyt/.test(q); }, mojeWiz],
    [function (q) { return /^(prosze )?(zarezerwuj|umow|zapisz mnie|rezerwuj|chce (zarezerwowac|sie (umowic|zapisac)))/.test(q); }, rezerwujK],
    [function (q) { return /\b(szukam|potrzebuje|poszukuje)\b|(mam|jestem|bede mial\w*) .*(wolne|wolny|woln[ay]|czas)\b|mam czas|niech salon|(wyslij|dodaj|wystaw|opublikuj|zloz|nowa)\w* prosb|moge (przyjsc|jutro|dzis|w |od |po )/.test(q); }, function (t) { return /szukam (salonu|gabinetu)/.test(norm(t)) && !/termin/.test(norm(t)) ? szukaj(t) : szukam(t); }]
  ];
  function salonZ(q) { var w = norm(q).split(" ").filter(function (x) { return x.length > 2 && !/^(salon\w*|studio|fryzj\w*|barber\w*|kosmet\w*|gabinet\w*|telefon|numer|godzin\w*|otwar\w*|adres|gdzie|jest|wolny|wolne|termin\w*|jutro|dzis|masaz\w*|paznok\w*)$/.test(x); }), n = 0, z = null; A.salony().forEach(function (s) { var p = 0; norm(s.name).split(" ").forEach(function (x) { if (x.length > 2 && !/^(salon|studio|fryzjer\w*|barber\w*|kosmet\w*|gabinet\w*|masaz\w*)$/.test(x) && w.some(function (y) { return odmiana(x, y); })) p++; }); if (p > n) { n = p; z = s; } }); return z; }
  function cenySalon(s, q) {
    var l = A.noPrice(s) ? [] : (s.services || []).slice(), w = norm(q).split(" ").filter(function (x) { return x.length > 3; }), tr = l.filter(function (v) { return norm(A.svcName(v.name)).split(" ").some(function (x) { return x.length > 3 && w.some(function (y) { return odmiana(x, y); }); }); });
    if (!l.length) return o("<b>" + e(s.name) + "</b> nie podaje cen w aplikacji. Zapytaj telefonicznie.", [], s.phone ? '<a class="mk-tel" href="' + e(A.tel(s.phone)) + '">📞 Zadzwoń</a>' : "");
    return o("<b>" + e(s.name) + "</b>, cennik:", (tr.length ? tr : l).slice(0, 12).map(function (v) { return k(A.svcName(v.name), A.priceLabel(v), v.dur ? v.dur + " min" : ""); }), idz("all", "Wszystkie salony"), [{ t: "Wolne terminy", q: "wolne terminy " + s.name }]);
  }
  function cenyUsl(t) {
    var w = norm(t).split(" ").filter(function (x) { return x.length > 3 && !/^(ile|kosztuj\w*|koszt\w*|cen\w*|zaplac\w*|plac\w*|bierz\w*|jest|jaka|jakie|salon\w*|usluga|uslug\w*|bedzie|radomsk\w*|aplikacj\w*)$/.test(x); }), l = [], m = 0; if (!w.length) return null;
    A.salony().forEach(function (s) { if (A.noPrice(s)) return; (s.services || []).forEach(function (v) { var n = norm(A.svcName(v.name)).split(" ").filter(function (x) { return x.length > 3; }), p = w.filter(function (y) { return n.some(function (x) { return odmiana(x, y); }); }).length; if (p) { l.push({ s: s, v: v, p: p }); m = Math.max(m, p); } }); });
    l = l.filter(function (x) { return x.p === m; }).sort(function (x, y) { return (x.v.price == null) - (y.v.price == null) || (x.v.price || 0) - (y.v.price || 0); });
    if (l.length) return o("Tyle to kosztuje w salonach:", l.slice(0, 6).map(function (x) { return k(A.svcName(x.v.name), A.priceLabel(x.v), x.s.name + (x.v.dur ? ", " + x.v.dur + " min" : "")); }), idz("all", "Wszystkie salony"), znaBr(t) ? [{ t: "Wolne terminy", q: "inny dzień: " + znaBr(t) }] : []);
    if (/stomat|dentyst|\bzab|\bzeb|plomb/.test(norm(t))) return o("Gabinety stomatologiczne nie podają cen w aplikacji. Zapytaj telefonicznie.", [], idz("all", "Wszystkie salony"));
    return znaBr(t) || USLK.some(function (x) { return x[0].test(norm(t)); }) ? o("Żaden salon nie podał tej ceny w aplikacji. Zapytaj telefonicznie.", [], idz("all", "Wszystkie salony")) : null;
  }
  function znaBr(t) { var n = norm(t), b = BRAN.filter(function (x) { return x[1].test(n); })[0]; return b ? A.katNazwa(b[0]) : ""; }
  function infoSalon(s) { var h = A.hoursOn(s, A.dateOf(0)), z = A.closedOn(s, A.dateOf(0)); return o("<b>" + e(s.name) + "</b>", [k(s.address || "Brak adresu", z ? "dziś zamknięte" : h ? "dziś " + A.fromMin(h.a) + "–" + A.fromMin(h.b) : "", s.phone || "", s.phone ? '<a class="mk-tel" href="' + e(A.tel(s.phone)) + '">📞 Zadzwoń</a>' : "", z ? "nie" : "tak")], idz("all", "Wszystkie salony"), [{ t: "Wolne terminy", q: "wolne terminy " + s.name }]); }

  /* ================= PIERWSZEŃSTWO: pytania, które dawniej trafiały w złą odpowiedź =================
     [wzór, tekst albo funkcja(q, t), dokąd, napis, podpowiedzi]. Tekst krótki, z jednym następnym krokiem; liczby zawsze z danych salonu. */
  /* ---------- MINUTEK O SOBIE (v177): żartobliwa historia w odcinkach; tylko całe, krótkie pytania o kotka ---------- */
  var JA_N = {}, JA_H = [
    "Urodziłem się spóźniony. Rodzeństwo przyszło na świat równo o dwunastej, a ja minutę później. Dlatego jestem Minutek i od tamtej pory pilnuję, żeby żadna minuta się nie zmarnowała. 🐾",
    "Pewnego dnia zajrzałem przez szybę do salonu w Radomsku. Stał tam pusty, ciepły fotel, więc wskoczyłem i zasnąłem. Obudził mnie krzyk: „Klient odwołał, a fotel zajął kot!”.",
    "Fryzjer chciał mnie wyprosić, ale przez okno zobaczyłem kogoś, kto rozpaczliwie szukał wolnego terminu. Miauknąłem na oboje. Pięć minut później fotel był zajęty, klient ostrzyżony, a ja dostałem miskę śmietanki.",
    "I tak znalazłem pracę w Last Minute Radomsko: pokazuję wolne terminy, zanim sam w nich zasnę. Pensję biorę w głaskach. Mam tylko jedną słabość: nadal nie umiem przejść obojętnie obok pustego fotela. 😺"
  ], JA_Z = [
    "Dlaczego kot nie chodzi do fryzjera? Bo sam się układa, najchętniej na fotelu. 😹",
    "Poprosiłem fryzjera, żeby tylko podciął końcówki. Pilnuję teraz ogona. 🙀",
    "Kot ma podobno siedem żyć, a na umówioną wizytę i tak potrafi się spóźnić. Dlatego wysyłam przypomnienia. 😼",
    "Byłem na masażu. Pani masowała, ja mruczałem, a sąsiedzi pytali, kto uruchomił kosiarkę. 😹"
  ];
  function jaNast(n, l) { var i = JA_N[n] || 0; JA_N[n] = (i + 1) % l.length; return l[i]; }
  function jaHist(od) { if (od != null) JA_N.h = od; var i = JA_N.h || 0; if (i >= JA_H.length) { JA_N.h = 0; return o("To już cała moja historia. Następny odcinek napiszemy razem: Ty szukasz terminu, a ja pilnuję fotela.", [], "", ["Opowiedz od początku", "Opowiedz żart"]); } JA_N.h = i + 1; return o(JA_H[i], [], "", i < JA_H.length - 1 ? ["Co było dalej?"] : ["Opowiedz żart", "Co potrafisz?"]); }
  var JA = [
    [/^((a )?(jak|co) (sie masz|tam|u ciebie( slychac)?|leci|ci (sie zyje|mija dzien)|samopoczucie|tam u ciebie|zdrowko)|wszystko (dobrze|w porzadku|ok)( u ciebie)?|jak dzien|jak zyjesz)( dzis(iaj)?)?$/, function () { return o(jaNast("m", ["Mruczę, czyli świetnie! Drzemka zaliczona, wąsy ułożone, mogę szukać terminów. A Ty jak się masz? 😺", "Puszyście, dziękuję! Od rana pilnuję wolnych foteli i tylko raz w jednym zasnąłem. 🐾", "Jak kot na ciepłym parapecie, czyli doskonale. W czym pomóc?"]), [], "", ["Powiedz coś o sobie", "Co potrafisz?"]); }],
    [/^co slychac( u ciebie)?$/, function () { return A.rola() === "klient" ? o("U mnie po kociemu: trochę drzemki, trochę szukania terminów. 😺 A u Ciebie? Może czas na wizytę?", [], "", ["Powiedz coś o sobie", "Co potrafisz?"]) : null; }],
    [/^((kim|kto|co) (ty )?(wlasciwie )?(jestes|ty jestes|to jest minutek|ty)( ty)?|kim jest minutek|przedstaw sie|jak (masz na imie|sie nazywasz|ci na imie)|(powiedz|opowiedz|napisz)( mi)?( cos| troche| wiecej)? o sobie|cos o sobie)$/, function () { return o("Jestem Minutek, rudy kotek z Radomska i asystent Last Minute. " + (A.rola() === "klient" ? "Znajduję wolne terminy w salonach i odpowiadam na pytania." : "Pomagam w terminach, rezerwacjach i wiadomościach.") + " Lubię ciepłe fotele, punktualność i drapanie za uchem. A jak tu trafiłem? To dłuższa historia…", [], "", ["Opowiedz swoją historię", "Co potrafisz?"]); }],
    [/^((opowiedz|powiedz|jaka jest|znasz)( mi)?( o)? (swoja|twoja|swojej|twojej) histori\w*|(opowiedz|powiedz)( mi)?( jakas| ciekawa| zabawna| smieszna)* (histori\w*|bajk\w*)|(opowiedz )?(ja |to )?(jeszcze raz )?od poczatku|skad (ty )?(sie (tu )?(wziales|wzioles)|jestes|pochodzisz)( minutku)?|jak (tu|sie tu) (trafiles|znalazles)|twoja historia|(dlaczego|czemu|skad)( masz| sie)?( na)?( imie| nazywasz( sie)?| nazwa)( sie)?( minutek)?)$/, function () { return jaHist(0); }],
    [/^((i |a )?co (bylo|stalo sie|sie stalo) (dalej|potem|pozniej)|(i |no i )?co dalej z (kotkiem|toba)|opowiadaj( dalej)?|opowiedz (dalej|jeszcze|wiecej))$/, function () { return jaHist(); }],
    [/^((opowiedz|powiedz|znasz|dawaj|jeszcze( jeden)?|masz)( mi)?( jakis| jakies)?( dobry| smieszny)? (zart\w*|dowcip\w*|kawal\w*)|rozsmiesz mnie|nudzi mi sie|nudze sie|zart|jeszcze jeden)$/, function () { return o(jaNast("z", JA_Z), [], "", ["Jeszcze jeden żart", "Opowiedz swoją historię"]); }],
    [/^(ile (ty )?masz lat|w jakim jestes wieku|kiedy (sie )?(urodziles( sie)?|masz urodziny))$/, function () { return o("W kocich latach liczę tylko minuty, a tych mam mnóstwo. Dokładnie nie powiem, bo koty nie zdradzają wieku. 😼", [], "", ["Opowiedz swoją historię"]); }],
    [/^(gdzie (ty )?(mieszkasz|jestes|spisz)|masz dom)$/, function () { return o("Mieszkam w tej aplikacji, a sercem w Radomsku. Najlepiej śpi mi się na wolnym fotelu, dopóki ktoś go nie zarezerwuje. 🐾", [], "", ["Opowiedz swoją historię"]); }],
    [/^(co (ty )?(lubisz|jesz|lubisz jesc)( najbardziej| robic)?|(jestes|nie jestes) glodny|chcesz (jesc|mleka|rybke)|jaka jest twoja ulubiona \w+)$/, function () { return o("Lubię rybkę, śmietankę i ciepłe fotele. Najbardziej jednak lubię, gdy wolny termin znajduje właściciela. 🐟", [], "", ["Opowiedz żart"]); }],
    [/^(czy )?(ty )?jestes (prawdziwym )?(kotem|kotkiem|kot|kotek)$/, function () { return o("Tak, rudym i bardzo punktualnym! Tyle że mieszkam w aplikacji, więc naprawdę jestem programem. Mruczę za to szczerze. 😺", [], "", ["Opowiedz swoją historię"]); }],
    [/^(co (ty )?(teraz )?robisz( teraz)?|(czy )?(ty )?spisz|obudz sie|pobudka)$/, function () { return o("Jednym okiem drzemię, drugim pilnuję wolnych terminów. Już jestem cały dla Ciebie! 😺", [], "", ["Co potrafisz?", "Powiedz coś o sobie"]); }],
    [/^((czy )?(ty )?(mnie )?(lubisz|kochasz)( mnie)?|(kocham|lubie|uwielbiam) cie|(jestes )?(slodki|fajny|sliczny|uroczy|super|kochany|ladny)( kotek| kotku| jestes)?|dobry kotek|glaszcze( cie)?|glask\w*)$/, function () { return o("Mrrr… to się nazywa miła wiadomość! 😻 Ogon mi się sam podniósł.", [], "", ["Opowiedz żart", "Co potrafisz?"]); }],
    [/^(czy )?(ty )?masz (dziewczyne|zone|rodzine|rodzenstwo|dzieci|przyjaciol|kolegow)$/, function () { return o("Mam liczne rodzeństwo, wszyscy starsi ode mnie o minutę. A przyjaciół mam w salonach w całym Radomsku. 🐾", [], "", ["Opowiedz swoją historię"]); }]
  ];
  function oMnie(q) { q = q.replace(/^((czesc|hej|hejka|witaj|witam|siema|dzien dobry|dobry wieczor|halo|ok|no|minutku|minutek|kotku|kotek) )+/, "").replace(/ (minutku|kotku|kocie|kiciu|prosze|mi prosze)$/, ""); for (var i = 0; i < JA.length; i++) if (JA[i][0].test(q)) { var r = JA[i][1](); if (r) return r; } return null; }
  async function wczesne(W, q, t) { var ja = ZAI ? null : oMnie(q); if (ja) return ja; if (/^(napisz (do|mu|jej|im)|odpisz|odpowiedz|przekaz|powiedz (mu|jej|im|klient)|wyslij (prosb|wiadom|do))\b/.test(q) || /^(napisz|wyslij) .*:/.test(String(t))) return null; for (var i = 0; i < W.length; i++) if (W[i][0].test(q)) { var x = W[i], r = typeof x[1] === "function" ? await x[1](q, t) : o(krotko(x[1])); if (r) return r; } return null; }
  function dniQ(q) { var d = dni(cyfry(bez(q))).d; return d.length ? d : null; }
  function godzTxt(s, d) { var ds = A.dateOf(d), h = A.hoursOn(s, ds); return A.closedOn(s, ds) ? "zamknięte" : h ? A.fromMin(h.a) + "–" + A.fromMin(h.b) : "bez podanych godzin"; }
  function otwarteS(q) { var s = A.salon(), D = dniQ(q) || (/godzin|tydzien|tygod/.test(q) && !/dzis/.test(q) ? [0, 1, 2, 3, 4, 5, 6] : [0]); return o(D.length > 1 ? "Godziny w Twoim profilu:" : "<b>" + e(wielka(opisDnia(D[0]))) + ": " + godzTxt(s, D[0]) + ".</b>", D.length > 1 ? D.map(function (d) { return k(wielka(opisDnia(d)), "", godzTxt(s, d)); }) : [], idz("profil", "Zmień godziny"), ["Zamknij jutro"]); }
  /* wizyty z danego dnia: rezerwacje z aplikacji i terminy oznaczone jako zajęte */
  async function wizytyS(q) {
    var D = dniQ(q) || [0], w = {}, l = []; try { l = pewne(await A.rez(true)); } catch (x) { l = []; }
    l.forEach(function (b) { var d = A.offsetOf(b.date); if (D.indexOf(d) >= 0) w[b.date + b.time] = { d: d, g: b.time, t: b.nick + (b.service ? ", " + A.svcName(b.service) : "") }; });
    (await A.wizyty(true)).forEach(function (v) { var d = A.offsetOf(v.date); if (D.indexOf(d) >= 0) w[v.date + v.time + v.id] = { d: d, g: v.time, t: v.name + " (telefon)" + (v.service ? ", " + A.svcName(v.service) : "") }; });
    A.moje().forEach(function (x) { var d = A.offsetOf(x.date); if (A.isTaken(x) && !A.wizytaTerminu(x.id) && D.indexOf(d) >= 0 && !w[x.date + x.time]) w[x.date + x.time] = { d: d, g: x.time, t: A.isRange(x) ? "zajęte do " + A.endOf(x) : A.svcName(x.service) }; });
    var L = Object.keys(w).sort().map(function (z) { return w[z]; }), kied = D.map(opisDnia).join(", ");
    if (!L.length) return o("<b>" + e(wielka(kied)) + ": nie widzę " + (D[0] === 0 ? "już " : "") + "żadnej wizyty.</b> Znam rezerwacje z aplikacji, wizyty z telefonu wpisane do kalendarza i terminy oznaczone jako zajęte.", [], idz("rez", "Rezerwacje"), ["Moje terminy", "Dodaj termin"]);
    return o("<b>" + e(wielka(kied)) + ": " + pl(L.length, "wizyta", "wizyty", "wizyt") + ", pierwsza o " + L[0].g + ".</b>", L.slice(0, 8).map(function (x) { return k(x.g, "", (D.length > 1 ? opisDnia(x.d) + ". " : "") + x.t); }), idz("rez", "Rezerwacje"), [], { mow: kied + ": " + pl(L.length, "wizyta", "wizyty", "wizyt") + ", pierwsza o " + L[0].g });
  }
  function wolneO(q) {
    var g = godziny(dni(cyfry(bez(q))).t, null), h = g.l && g.l[0], D = dniQ(q) || [0]; if (!h) return lista(q); var m = A.toMin(h), L = A.moje().filter(function (x) { return A.offsetOf(x.date) === D[0]; }), tr = L.filter(function (x) { var a = A.toMin(x.time); return a <= m && a + (+x.dur || 0) > m; })[0], kied = wielka(opisDnia(D[0])) + " o " + h;
    if (tr) return o("<b>" + e(kied) + ": " + (A.isTaken(tr) ? "zajęte" : "tak, masz tu wolny termin") + ".</b>", [kartaT(tr)], idz("mine", "Moje terminy")); return o("<b>" + e(kied) + ": nie masz tu żadnego terminu</b>, więc klienci go nie widzą.", [], "", [{ t: "Opublikuj tę godzinę", q: "opublikuj " + opisDnia(D[0]).replace(/^.*, /, "").replace(/^(\S+) (\d+)\.(\d+)$/, "$2.$3") + " o " + h }, "Moje terminy"]);
  }
  async function odwolajWszystkie(q) {
    var D = dniQ(q) || [0], l = []; try { l = pewne(await A.rez(true)); } catch (x) { l = []; } l = l.filter(function (b) { return D.indexOf(A.offsetOf(b.date)) >= 0; }); var kd = D[0] === 0 ? "dziś" : D[0] === 1 ? "jutro" : opisDnia(D[0]);
    if (!l.length) return o("Na ten dzień (" + e(opisDnia(D[0])) + ") nie ma w aplikacji potwierdzonych rezerwacji. Osoby umówione przez telefon trzeba uprzedzić osobiście. Mogę za to zamknąć salon, wtedy wolne terminy z tego dnia znikną.", [], "", [{ t: "Zamknij salon " + kd, q: "zamknij " + kd }]);
    return o("Odwołaj je po kolei, każdy klient dostanie powiadomienie:", l.slice(0, 8).map(function (b) { return k(b.nick + ", " + kiedyB(b), "", b.service ? A.svcName(b.service) : "", zad("odwołaj wizytę " + b.nick + " " + b.time, "Odwołaj")); }), "", [{ t: "Zamknij salon " + kd, q: "zamknij " + kd }]);
  }
  /* dlaczego nikt nie dzwoni: najpierw to, co naprawdę brakuje w tym salonie */
  async function malo() {
    var s = A.salon(), l = [], w = A.moje().filter(function (x) { return !A.isTaken(x) && A.offsetOf(x.date) < 7; }).length, zd = (s.photos || []).length;
    if (s.approved === false) l.push(k("Salon czeka na zatwierdzenie", "", "Do tego czasu klienci go nie widzą.", "", "nie"));
    if (w < 3) l.push(k(w ? "Mało wolnych terminów: " + w : "Brak wolnych terminów", "najważniejsze", "Klienci szukają na dziś i jutro. Dodaj kilka godzin na najbliższe dni.", zad("dodaj termin", "Dodaj termin"), "moze"));
    if (!s.booking) l.push(k("Rezerwacje są wyłączone", "", "Klient może tylko zadzwonić, a wieczorem nikt nie odbiera.", zad("włącz rezerwacje", "Włącz"), "moze"));
    if (!s.walkin) l.push(k("Przyjmujesz bez zapisu?", "", "Z opcją „od ręki” salon widać w dni otwarcia nawet bez terminów.", zad("włącz od ręki", "Włącz"), "moze"));
    if (zd < 3) l.push(k(zd ? "Mało zdjęć: " + zd : "Brak zdjęć", "", "Dodaj 3–4 zdjęcia swoich prac.", idz("profil", "Profil"), "moze"));
    l.push(k("Powieś kod QR przy kasie i lustrze", "", "Stali klienci zobaczą Twoje wolne godziny.", idz("profil", "Pobierz etykietę"))); return o("Od tego bym zaczął:", l.slice(0, 5), "", ["Kto szuka terminu?", "Napisz post na Facebooka", "Statystyki"]);
  }
  /* gotowy tekst z prawdziwych wolnych terminów, bez AI */
  function post() {
    var s = A.salon(), w = A.moje().filter(function (x) { return !A.isTaken(x); }).slice(0, 4), tel = s.phone ? "Zadzwoń: " + s.phone : "Napisz do nas wiadomość";
    if (!w.length) return o("Najpierw dodaj wolny termin, a ułożę post z dniem, godziną i ceną.", [], "", ["Dodaj termin"]);
    var L = [s.name + ": wolne terminy"].concat(w.map(function (x) { return "• " + wielka(opisDnia(A.offsetOf(x.date)).replace(/^(dziś|jutro), /, "")) + ", " + (A.isRange(x) ? "od " + x.time + " do " + A.endOf(x) : x.time + ", " + A.svcName(x.service) + (A.noPrice(s) ? "" : ", " + A.priceText(x))); }), ["Kto pierwszy, ten lepszy!", tel]), tx = L.join("\n");
    return o("Gotowy tekst z Twoich wolnych terminów:", ['<li class="mk-k">' + L.map(e).join("<br>") + '<div class="mk-dol"><button type="button" class="mk-mini" data-kop="' + e(tx) + '">Kopiuj</button></div></li>'], '<p class="mk-pr">Dodaj własne zdjęcie pracy: post ze zdjęciem lepiej widać.</p>', [], { mow: "Post jest gotowy. Dotknij Kopiuj." });
  }
  function telS() { var s = A.salon(); return o(s.phone ? "W profilu masz numer <b>" + e(s.phone) + "</b>. Klienci go widzą." : "W profilu nie ma numeru telefonu. Klienci nie mają jak zadzwonić.", [], idz("profil", s.phone ? "Zmień numer" : "Dodaj numer")); }
  function przepr() { return o("Przepraszam. Powiedz to inaczej, najlepiej jednym zdaniem: co zrobić, kiedy i jaka usługa.", [], "", (COFNIJ ? ["Cofnij"] : []).concat(START().slice(0, 4))); }
  var MILE = /^(dobra robota|brawo|swietna robota|dobry kotek|jestes (super|swietny|najlepszy|kochany|madry)|lubie cie|pieknie|ekstra|rewelacja|no i super|(jestem|jestesmy) (bardzo )?zadowolon\w*.*|(bardzo )?(podoba mi sie|fajna aplikacja).*)( minutku)?$/;
  var ZLE_R = /^(nie to|nie o to|zle|to nie to|nie tak|co ty|glupi|bez sensu)\b|zle (mnie )?(zrozumial|rozumiesz)|nie (rozumiesz|zrozumiales)( mnie)?|nie to (mialem|mialam|chcial)|glup(i|ie|ia)\b|jestes do niczego/;
  var KTOS = /(jestes|czy to) (\w+ )?(czlowiek\w*|robot\w*|prawdziw\w*|zyw\w*|bot\w*|maszyn\w*|kot\w*)|rozmawiam z (czlowiek|robot|kim)/, NAPRAWA = "Zamknij aplikację, otwórz ją ponownie i sprawdź internet. Jeśli dalej nie działa, napisz, co dokładnie się dzieje i na jakim telefonie.";
  var WCZ_S = [
    [/^now\w* uslug\w* .*\d+ ?(zl|zlotych)/, function (q, t) { return usluga("dodaj usługę " + String(t).replace(/^\S+\s+\S+\s*:?\s*/, "")); }],
    [/(usun|skasuj|zmien|wymien|wgraj|dodaj)\w* .*(\blogo\b|zdjec|fotk)/, function (q) { return o(/logo/.test(q) ? "Logo zmienisz albo usuniesz w „Profilu”, w części „Logo i zdjęcia”. Najlepiej wygląda kwadratowe. Zdjęcie wybierasz na swoim telefonie, więc tego nie zrobię za Ciebie." : "Zdjęcia dodasz i usuniesz w „Profil”: do " + A.foto.salon + " zdjęć salonu i do " + A.foto.work + " prac. Tylko własne, a klienta tylko za jego zgodą.", [], idz("profil", "Profil")); }],
    [MILE, function () { return o("Dziękuję, miau! 🐾"); }], [ZLE_R, przepr], [/^(wroc|cofnij to|poprzednie)$/, function () { return COFNIJ ? cofnij() : przepr(); }],
    [KTOS, "Nie, jestem kotkiem z aplikacji, czyli programem."],
    [/(moge|mozna) (ci|tobie|wam) (ufac|zaufac)|jestes pewien|pomylisz|mylisz sie/, "Nic nie zmienię bez Twojego „tak”. Zanim potwierdzisz, pokazuję dzień, godzinę i usługę, więc rzuć na to okiem. Pomyłkę w dodanym terminie cofnie słowo „cofnij”."],
    [/(nie widac|nie widza|nie jest widoczn\w*|nie widoczn\w*|niewidoczn\w*|zniknal\w*|nie ma) .*(salon|mnie|nas)|(salon|nas|mnie)\w* .*(nie (jest )?widoczn|niewidoczn|nie widac|zniknal)/, function () { return odpowiedz(WIEDZA_S, "nie widac mnie"); }],
    [/(jak|gdzie|chce|musze).*(zmien|ustaw|popraw|wpis)\w* .*(godzin\w* (otwar|prac)|otwarci)|zmien\w* godziny (otwarcia|pracy)$/, "Powiedz na przykład „w sobotę otwarte od 8 do 14” albo zmień godziny w „Więcej” → „Profil salonu” → „Godziny otwarcia”. Klienci zobaczą je od razu.", "profil", "Profil", ["Jakie mam godziny otwarcia?"]],
    [/(do ktorej|od ktorej|o ktorej|kiedy|w jakich|jakie) .*(otwart|otwier|zamyka|czynn|godziny (otwar|prac))|czy .*(jestem|jestesmy|salon|mamy).*(otwart|czynn|zamkniet)/, otwarteS],
    [/(zamykam|zamkne|koncze|skoncze|wychodze|musze wyjsc) (dzis |dzisiaj |jutro )?(wczesniej|szybciej)|(dzis|dzisiaj|jutro) .*(wczesniej (zamyk|koncz|wychodz)|przyjde pozniej|otwieram pozniej|zaczynam pozniej|bede pozniej)|(przyjde|bede|otworze|zaczne) .*pozniej|spoznie sie/, function (q) { var D = dniQ(q) || [0], w = A.moje().filter(function (x) { return !A.isTaken(x) && A.offsetOf(x.date) === D[0]; }); return o(w.length ? "Zajmij wolne terminy z godzin, w których Cię nie będzie. Wtedy nikt ich nie weźmie:" : "Nie masz wtedy wolnych terminów, więc nic nie trzeba zmieniać. Osoby już umówione uprzedź telefonem albo w „Wiadomościach”.", w.slice(0, 6).map(function (x) { return k(x.time + (A.isRange(x) ? "–" + A.endOf(x) : ""), "", A.isRange(x) ? "wolne godziny" : A.svcName(x.service), zad("zajmij " + (D[0] === 0 ? "dziś" : D[0] === 1 ? "jutro" : opisDnia(D[0])) + " " + x.time, "Zajmij")); }), idz("rez", "Rezerwacje")); }],
    [/jestem chor|zachorow|rozchorow|wypadek|nie dam rady (przyjsc|przyjechac|pracowac)|nie moge (przyjsc|pracowac)|nie bedzie mnie/, function (q) { var D = dniQ(q) || [0], kd = D[0] === 0 ? "dziś" : D[0] === 1 ? "jutro" : opisDnia(D[0]); return o((/chor/.test(q) ? "Zdrowia! " : "") + "Mogę zamknąć salon, wtedy wolne terminy znikną. Umówionych klientów trzeba odwołać osobno.", [], "", [{ t: "Zamknij " + kd, q: "zamknij " + kd }, { t: "Pokaż wizyty", q: "ile mam " + (D[0] === 1 ? "jutro" : "dziś") + " wizyt" }, { t: "Odwołaj wizyty", q: "odwołaj wszystkie wizyty " + kd }]); }],
    [/odwol\w* (mi )?(wszystk\w*|cal\w*)|(wszystk\w*|cal\w*) .*odwol/, odwolajWszystkie],
    [/(ile|jakie|ktore|czy) .*(mam|mamy|bedzie|jest) .*(wizyt|klient(ek|ow|ki|ke|a)\b|zapis\w*)|(o ktorej|kiedy) .*(pierwsz|nastepn|ostatni)\w* (klient|wizyt|osob)|kto (dzis|jutro|dzisiaj) (przychodzi|przyjdzie|jest zapisan)|^(dzisiejsze|jutrzejsze) wizyty/, function (q) { return /limit|naraz|moze miec/.test(q) ? null : wizytyS(q); }],
    [/^czy .*\bwoln|^(mam|jest) .*(cos )?woln\w*( \d.*)?$/, function (q) { return /doda|dzien wolny|dni wolne|szuka/.test(q) ? null : wolneO(q); }],
    [/klient\w* .*(przeloz|przesun|zmienic|inn\w* (godzin|termin))|(jak|chce) .*(przeloz|przesun)\w* (rezerw|wizyt)/, "Dotknij „Zmień termin” przy wizycie albo powiedz „przesuń wizytę Ani na jutro o 16”. Klient dostanie wiadomość. Umówiony przez telefon? Powiedz „przesuń termin z 15 na 16”.", "rez", "Rezerwacje"],
    [/(jak|gdzie|czy) .*(odwol|anul)\w* .*(wizyt|rezerw|klient)/, "Powiedz „odwołaj wizytę Ani” albo dotknij „Odwołaj wizytę” w „Kalendarzu”. Klient dostanie powiadomienie, a termin wróci na listę.", "rez", "Rezerwacje"],
    [/nie przychodzi|nie przychodza (klien|na wizyt)|nie przyszl|nie przyszed|nie pojawi|nie odwolal|wystawi\w* mnie/, "Zapytaj w „Wiadomościach”, co się stało. Jeśli to się powtarza, dotknij tam „Zablokuj tego klienta”: nie zarezerwuje już u Ciebie. Aplikacja nie liczy nieobecności.", "rez", "Rezerwacje"],
    [/(klient\w*|ktos) .*(niemil|chamsk|wulgar|obraza|wyzywa|grozi|natret|dziwn)/, "Nie musisz odpowiadać. Otwórz „Wiadomości” przy tej rezerwacji i dotknij „Zablokuj tego klienta”. Gdy ktoś grozi, zrób zrzut ekranu i napisz do administratora, a w pilnej sprawie dzwoń pod 112.", "rez", "Rezerwacje"],
    [/(czemu|dlaczego|gdzie|czy) .*termin\w* .*(znikn|znika|nie ma|zginal)|znikn\w* .*termin/, "Termin znika z listy klientów, gdy: minęła jego godzina, jest „Zajęty”, ktoś wysłał na niego prośbę albo dzień oznaczono jako zamknięty. Po odrzuceniu prośby wraca.", "mine", "Moje terminy"],
    [/(na )?ile (dni|terminow) .*(moge|mozna|da sie)|(moge|mozna|da sie) .*termin\w* .*(za miesiac|za \w+ tygodn|na (caly )?miesiac|z wyprzedzeniem)|limit termin/, "Terminy dodasz na najbliższe 14 dni, naraz najwyżej 300. Dalszych nie da się dodać, bo to aplikacja na ostatnią chwilę."],
    [/^(powtorz|skopiuj|powiel|to samo|jeszcze raz (to samo|ten sam))\b/, function (q, t) { return powtorz(t); }],
    [/kopiow|skopi\w* .*termin|powtorz\w* .*termin|co tydzien|powiel/, "Powiedz „powtórz ostatni termin”, a zapytam, na który dzień. Kilka dni dodasz jednym zdaniem: „mam wolne w piątek i sobotę od 10 do 13”.", "", "", ["Powtórz ostatni termin", "Dodaj termin"]],
    [/przerw\w* (obiad|na |w prac)|przerwa|na obiad\b/, "Przerwy nie trzeba ustawiać. Klienci widzą tylko godziny, które sam dodasz, więc zrób dwa okienka, na przykład od 10 do 13 i od 14 do 17."],
    [/(now\w* )?(pracowni|kolezank|fryzjerk|stylist|kosmetyczk|osob)\w*.*(doda|zatrudn|now)|(doda|zatrudn|now)\w* .*(pracowni|kolezank|fryzjer|stylist|osob)|dwo(ch|je)|dwie osoby|drug\w* (osob|stanowisk|fotel|grafik)/, "Salon ma jeden wspólny grafik i terminy nie mogą się w nim nakładać. Osobnych kont dla pracowników nie ma. Potrzebujesz drugiego grafiku? Napisz do administratora.", "kontakt", "Napisz do administratora"],
    [/(post|ogloszenie|reklam\w*|tekst|wpis) .*(facebook|fb|instagram|napis|uloz|termin|promocj)|(napisz|uloz|zrob|jak napisac) .*(post|ogloszen|reklam)|facebook/, post],
    [/nikt (mnie |do mnie |sie |u mnie )?nie (?!szuka)|nic sie nie dzieje|malo (klien|ludzi|osob|telefon)|(wiecej|zdoby\w*|przyciagn\w*|pozyska\w*|brak\w*) klien|jak (sie )?(reklamowac|wypromowac)|poprawic (profil|widocznosc)|nie mam klientow/, malo],
    [/(nowy|nowego|nowa|nowej) (zabieg|uslug|ofert)\w*|(oglosic|pochwalic|poinformowac klient)/, "Najpierw dopisz ją do cennika, na przykład „dodaj usługę modelowanie 60 zł”. Potem opublikuj na nią termin, najlepiej w promocji: klienci z włączonymi powiadomieniami dowiedzą się od razu.", "profil", "Cennik w profilu", ["Jak zrobić promocję?"]],
    [/nie nadaz|za duzo (telefon|klient)|(ciagle|caly czas|non stop) (dzwoni|telefon)|nie (zdazam|mam czasu) (odbiera|odpisywac)/, function () { return A.salon().booking ? o("Zachęć klientów, żeby zamiast dzwonić dotykali „Zarezerwuj”. Ty potwierdzasz jednym dotknięciem, a mnie możesz powiedzieć „potwierdź wszystkie”.", [], idz("rez", "Rezerwacje")) : o("Włącz rezerwacje w aplikacji. Klient sam wybierze godzinę, a Ty tylko potwierdzisz jednym dotknięciem.", [], "", ["Włącz rezerwacje"]); }],
    [/zarobi\w*|zarobk|\bprzychod(y|u|ow)?\b|utarg|obrot|ile (mam )?pieniedzy/, "Zarobków nie liczę, bo klienci płacą w salonie. Mogę pokazać, ile osób oglądało profil i dzwoniło.", "", "", ["Statystyki"]],
    [/(kto|ile osob|ilu) .*(odwiedz|oglada|wchodzil|zaglada|widzialo?|kliknel)/, function () { return staty(); }],
    [/klien\w* .*(plac|zaplac)|(plac|zaplac)\w* .*(aplikacj|karta|blik|online)|platnosc|przedplat|zadatek|zaliczk|\bblik|(plac|zaplac)\w* karta/, "Klient płaci u Ciebie w salonie: gotówką, kartą albo BLIK-iem, jak wolisz. Przez aplikację nie da się zapłacić ani wziąć zadatku."],
    [/klien\w* .*(musi|musza|potrzebuj\w*) .*(konto|sie (reje|logow))|czy .*klien\w* .*konto/, "Nie, żeby zadzwonić albo wysłać SMS. Konto (pseudonim i hasło) jest potrzebne tylko do rezerwacji w aplikacji i do próśb „Szukam terminu”."],
    [/(jak dlugo|ile|do kiedy|kiedy) .*(wazna|wygasa|trwa|aktualna).*prosb|prosb\w* .*(wazn|wygas|jak dlugo)/, "Prośba o rezerwację czeka na Ciebie 30 minut, a wysłana w nocy do 8:30. Prośba „Szukam terminu” wygasa po ostatnim dniu, który podał klient.", "szuk", "Klienci szukają"],
    [/(jaki|podaj|pokaz|sprawdz) .*(numer|telefon).*(profil|mam|moj|salon)|jaki (mam|jest moj) (numer|telefon)/, telS],
    [/powiadomien\w* .*nie|nie (przychodz|dziala|dosta)\w* .*powiadom|nie slysze powiadom/, function (q) { return /iphon|safari/.test(q) ? null : o("Sprawdź po kolei: dzwonek na górze ma być włączony, a przeglądarka nie może blokować powiadomień (ikona obok adresu strony → „Powiadomienia” → „Zezwalaj”). Prośby klientów przychodzą od 8:00 do 21:00.", [], idz("help", "Pomoc")); }],
    [/(aplikacj\w*|stron\w*|kurde|cos|to|nic) (.*)?(nie dziala|sie zawiesz|zacina|nie wczyt|nie laduj)|^nie dziala|zawiesi\w* sie|(zglasz|zglos)\w* (blad|problem|usterk)/, NAPRAWA, "kontakt", "Napisz do administratora"],
    [/(zakoncz|zrezygn|koniec|rozwiaz)\w* .*(wspolprac|umow|aplikacj|korzystan)/, function () { return odpowiedz(WIEDZA_S, "usunac konto"); }]
  ];
  var ZAPYT = "Tego aplikacja nie podaje. Najszybciej zapytaj salon: numer jest przy każdym terminie i w zakładce „Wszystkie salony”.";
  function ktoreS(q) { var s = salonZ(q); return s ? infoSalon(s) : /(salon|gabinet|studio|barber)\w* \w{3,}/.test(q) && !/potwierdz|odpowied|odpis|napisal|\bmoj|wizyt|rezerw/.test(q) ? o("Nie znam salonu o takiej nazwie. Adres, godziny i telefon każdego salonu są w zakładce „Wszystkie salony”.", [], idz("all", "Wszystkie salony")) : null; }
  function wizytaK() { return A.zalogowany() ? mojeWiz() : A.kto() === "salon" ? null : o("Rezerwacje z aplikacji są w „Moje rezerwacje”. Jeśli umówiłeś się przez telefon, zadzwoń do salonu, bo tej wizyty nie widzę.", [], idz("moje", "Moje rezerwacje")); }
  var WCZ_K = [
    [/karta\b.*(plac|zaplac)|(plac|zaplac)\w* .*(karta|gotowk|blik|telefonem)|\bblik/, "Płacisz w salonie. Czy przyjmuje karty albo BLIK, zapytaj przy umawianiu.", "all", "Wszystkie salony"],
    [/(plac|zaplac)\w* .*aplikacj|przedplat|zaliczk|zadatek/, "Nie, przez aplikację nic nie płacisz. Za wizytę płacisz dopiero w salonie."],
    [MILE, function () { return o("Dziękuję, miau! 🐾"); }], [ZLE_R, function () { return o("Przepraszam. Powiedz krócej, na przykład „fryzjer jutro po 15” albo „paznokcie w sobotę”.", [], "", START()); }],
    [KTOS, "Nie, jestem kotkiem z aplikacji, czyli programem. Rozpoznaję słowa i szukam w aplikacji."],
    [/kto (to |cie |ja )?(stworzyl|zrobil|prowadzi)|czyja (to )?(jest )?(ta )?aplikacj/, "Aplikację prowadzi Radomsko Last Minute. Kontakt: kontakt@radomskolastminute.pl.", "help", "Pomoc"],
    [/zab\b.*(boli|bol)|(boli|bol|rwie|spuch|opuch).*(zab|zeb|dziasl|policz|szczek)|ropa .*zeb/, function (q, t) { if (A.zalogowany() && (dniQ(q) || /rano|wieczor|pilnie/.test(q))) return null; var w = szukaj("stomatolog " + (dniQ(q) ? t : "")); w.h += '<p class="mk-rada">Przy silnym bólu, opuchliźnie albo gorączce nie czekaj na wolny termin: zadzwoń od razu do gabinetu lub lekarza. Gdy trudno oddychać albo przełykać, dzwoń pod 112.</p>'; return w; }],
    [/nfz|na fundusz|refund|z dziec|przyjmuj\w* .*dziec|dla dzieci|parking|zaparkow|bon(em|y|u)?\b|voucher|talon|winda|wozk|jak dlugo (trwa|robi)|ile (trwa|czasu trwa|zajmuje) (strzy|farb|kolor|paznok|manic|hybr|pedic|masaz|zabieg|wizyt|makijaz)/, function (q) { return /strzyz\w* dzieck/.test(q) ? null : o(ZAPYT, [], idz("all", "Wszystkie salony")); }],
    [/(bez|nie) (umowienia|umawiania|zapisu|zapisow|zapisyw)|z ulicy|od reki/, "Niektóre salony przyjmują od ręki i mają przy nazwie taki dopisek. Zadzwoń przed wyjściem, żeby nie czekać.", "all", "Wszystkie salony"],
    [/(polec\w*|najlepsz\w*|dobr(y|ego|a) (fryz|salon|kosm|barb|gabin))|opini|ocen\w* salon|gwiazdk/, "Nie oceniam salonów i nie ma tu opinii. Pokażę wolne terminy, a w profilu salonu zobaczysz zdjęcia prac i ceny.", "all", "Wszystkie salony", ["Fryzjer jutro", "Paznokcie"]],
    [/(jaki|ktory) kolor .*(pasuj|wlos|paznok)|pasuje mi|czy (bedzie )?mi (pasuj|do twarzy)|jak (bede )?wygladal/, function () { return odpowiedz(WIEDZA_K, "przymierz"); }],
    [/salon\w* (nie|dlugo|wciaz|ciagle) .*(odpowiad|odpis|potwierdz|odbier)|nie (dosta\w*|mam|ma|przyszlo) .*(potwierdz|odpowiedz)|(ile|jak dlugo) .*(czeka|potwierdz|odpowied)/, "Salon ma 30 minut na odpowiedź, a na prośby z wieczoru i nocy odpowiada rano. Gdy nie odpowie, prośba wygasa i możesz wybrać inny termin. Najszybciej jest zadzwonić.", "moje", "Moje rezerwacje"],
    [/(usun|skasow|wycof)\w* .*(rezerw|wizyt)/, function (q, t) { return PYT.test(q) || !A.zalogowany() ? odpowiedz(WIEDZA_K, "odwolac") : odwolajK(t); }],
    [/^(jakie sa |pokaz )?godziny( otwarcia)?$|^(ktor\w* |jaki\w* )?(salon\w* )?(jest |sa )?(teraz |dzis )?(otwart|czynn)/, "Godziny otwarcia, adres i telefon każdego salonu są w zakładce „Wszystkie salony”.", "all", "Wszystkie salony"],
    [/(zmien|przeloz|przesun)\w* .*(wizyt|rezerw|godzin)|inn\w* godzin\w* wizyt/, function () { return A.zalogowany() ? null : o("Przy potwierdzonej wizycie w „Moje rezerwacje” dotknij „Zmień termin” i wybierz dzień i godzinę. Salon dostanie prośbę i ją zatwierdzi.", [], idz("moje", "Moje rezerwacje")); }],
    [/zapomnial\w* .*(wizyt|kiedy|na ktora|o ktorej|termin)|(na ktora|o ktorej|kiedy) (ja )?mam (ta )?(wizyt|rezerw|termin|fryzj)/, wizytaK],
    [/nie ma (tu )?nic (dla mnie|ciekaw|woln)|nic (dla mnie|tu nie ma)|same (zajete|dalekie)/, function () { return odpowiedz(WIEDZA_K, "szukam termin"); }],
    [/^(kiedy|do ktorej|od ktorej|o ktorej|czy) .*(otwart|czynn|otwier|zamyka).*|^(adres|numer|telefon|nr|gdzie jest) .*(salon|gabinet|studio|barber)/, ktoreS],
    [/(aplikacj\w*|stron\w*|cos|to|nic) (.*)?(nie dziala|zacina|sie zawiesz|nie wczyt|nie laduj)|^nie dziala/, NAPRAWA, "help", "Pomoc"],
    [/^(szukam|potrzebuje|chce|chcialbym|chcialabym)\b/, function (q, t) { return !A.zalogowany() && !/prosb|szukam termin|:/.test(q) && BRAN.some(function (x) { return x[1].test(q); }) ? szukaj(t) : null; }],
    [/^(czy )?(jest|macie|masz|znajdziesz|bedzie) (cos|jakis|jakies|co)\b/, function (q, t) { return dniQ(q) || BRAN.some(function (x) { return x[1].test(q); }) ? szukaj(t) : null; }]
  ];
  async function najAd() { var L = A.admin.listy().ok.map(function (s) { return { s: s, n: A.wolne().filter(function (x) { return x.salonId === s.id; }).length }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; }); return L.length ? o("Najwięcej wolnych terminów mają teraz:", L.slice(0, 6).map(function (x) { return k(x.s.name, String(x.n), ""); }), idz("adm-act", "Aktywność"), ["Kto nieaktywny?"]) : o("Żaden salon nie ma teraz wolnych terminów.", [], idz("adm-act", "Aktywność"), ["Kto nieaktywny?"]); }
  var WCZ_A = [
    [MILE, function () { return o("Dziękuję, miau! 🐾"); }], [ZLE_R, function () { return o("Przepraszam. Powiedz to krócej albo wybierz:", [], "", START()); }], [KTOS, "Nie, jestem kotkiem z aplikacji, czyli programem."],
    [/hasl/, "Otwórz „Zatwierdzone salony”, znajdź salon i dotknij „Nadaj nowe hasło”. Najpierw oddzwoń na numer z profilu, żeby sprawdzić, kto prosi. Hasło pokaże się tylko raz.", "adm-ok", "Zatwierdzone salony"],
    [/(nie dziala|nie moze|problem) .*(logow|zalogow)|nie (moze|moga) sie zalogowac/, "Salon wpisuje login (nie e-mail) i hasło. Jeśli zapomniał hasła, nadaj nowe w „Zatwierdzone salony”.", "adm-ok", "Zatwierdzone salony"],
    [/(jak|gdzie|czy) .*(usun|skasow)\w* .*(salon|konto)/, "Zrobisz to w „Zatwierdzone salony”, przy salonie. Usunięcia nie da się cofnąć, więc zwykle lepiej salon wstrzymać: powiedz „wstrzymaj Salon Ania”.", "adm-ok", "Zatwierdzone salony"],
    [/(jak|gdzie|czy) .*ukry\w* .*salon/, "Opcja ukrycia jest przy salonie w „Zatwierdzone salony”. Taki salon widzą tylko osoby z jego linkiem albo kodem QR.", "adm-ok", "Zatwierdzone salony"],
    [/(jak|gdzie) .*zatwierdz\w* .*salon/, "Zadzwoń na numer z profilu i sprawdź, czy to prawdziwy salon. Potem powiedz „zatwierdź” i nazwę albo dotknij przycisku na liście.", "adm-pend", "Do zatwierdzenia", ["Kto czeka?"]],
    [/(pozysk|zdoby|znalez|zachec|przyciagn|namow)\w* .*salon|wiecej salonow/, "Najlepiej działa krótka wizyta z gotowym szkicem profilu: właściciel od razu widzi, jak będzie wyglądał jego salon. Przygotujesz go w „Szkice salonów”. Zajrzyj też do „Od klientów”: to salony, o które pytali klienci.", "adm-draft", "Szkice salonów", ["Co nowego?"]],
    [/(jak|gdzie|czy|chce) .*(doda\w*|zalozyc|nowy) .*salon/, "Salon zakłada konto sam, a Ty je zatwierdzasz. Wcześniej możesz przygotować mu profil w „Szkice salonów” i przenieść go po rejestracji.", "adm-draft", "Szkice salonów"],
    [/ile .*(woln\w* )?termin/, function () { var w = A.wolne(), z = {}; w.forEach(function (x) { z[x.salonId] = 1; }); return o("Klienci widzą teraz <b>" + pl(w.length, "wolny termin", "wolne terminy", "wolnych terminów") + "</b>. Salony z terminami: " + Object.keys(z).length + ".", [], idz("adm-act", "Aktywność"), ["Kto ma najwięcej terminów?", "Kto nieaktywny?"]); }],
    [/kto .*(dzis|ostatnio|wczoraj)? ?.*(dodal|zmienil|opublikowal)/, "Kto i kiedy zmieniał terminy, widać w „Aktywność”.", "adm-act", "Aktywność", ["Kto nieaktywny?"]],
    [/(ktory|kto|jaki|ktore) .*(najaktywn|najwiecej|najlepsz)/, najAd],
    [/ile .*(powiadom|rezerw|wizyt|prosb|klient|kont|osob)/, function () { return statyAd(); }],
    [/(wysl\w*|napis\w*|zrob\w*) .*(powiadom|wiadomosc)\w* .*(wszystk|salon(ow|om)|klient(ow|om))|do wszystkich/, "Do wszystkich naraz piszesz w „Komunikaty”. Komunikat pokaże się na górze aplikacji, a osoby z powiadomieniami dostaną go na telefon między 8:00 a 21:00.", "adm-ann", "Komunikaty"],
    [/(co|czy) .*(mam|musze|trzeba) .*(zrobic|zalatwic|do zrobienia)|co dzis$/, function () { return coNowego(); }],
    [/jak dziala .*minut|co to .*minut/, "U salonów Minutek dodaje terminy, potwierdza rezerwacje i odpisuje klientom, zawsze po „tak”. Klientom szuka wolnych terminów. Tobie pokazuje, co czeka, i pomaga odpisywać.", "", "", ["Co potrafisz?", "Zużycie AI"]]
  ];

  /* ================= ROZPOZNAWANIE ================= */
  var PYT = /^(a )?(jak |dlaczego|czemu|po co|co to|co znacz|co sie stanie|co robi|co jesli|co gdy|gdzie |czy (moge|mozna|klient|trzeba|musze|aplikacj|to|da sie|jest mozliw)|kiedy (klient|dostan|przyj|zatwierdz|mus|salon|mnie)|ile (kosztuje|czasu|moge|mozna|trwa|to|dni|zdjec|mam czasu)|co (umiesz|potrafisz|mozesz)|jaka jest roznica|na ile|do czego|skad)/;
  var CZAS = /\b\d{1,2}([:.]\d{2})?\b/;
  /* nazwa, warunek na tekst znormalizowany (q) i z cyframi (a), funkcja(tekst oryginalny) */
  var POLECENIA = [
    ["cofnij", function (q) { return /^(cofnij|odwolaj to|wycofaj)( ostatni\w*| to)?( termin\w*)?$/.test(q); }, cofnij],
    ["napisz", function (q, a) { return /^(minutku? )?(odpisz|odpowiedz|napisz|wyslij wiadom|przekaz)/.test(q) || /^powiedz (?!mi)\w+ ze /.test(q); }, napisz],
    ["zaproponuj", function (q) { return /zapropon|wyslij propoz/.test(q); }, zaproponuj],
    ["dodajusl", function (q) { return /(dodaj|dopisz|wpisz|nowa|zmien|usun|skasuj|podnies|obniz)\b.*\b(uslug|cennik)/.test(q); }, usluga],
    ["cena", function (q, a) { return /(zmien|podnies|obniz|ustaw)\w* cen/.test(q) && !/termin|\bo \d/.test(a); }, usluga],
    ["cennik", function (q) { return /^(moj |pokaz )?cennik$|jaki mam cennik|jakie mam (ceny|uslugi)/.test(q); }, pokazCennik],
    ["rezon", function (q) { return /(wlacz|uruchom|aktywuj)\w* rezerw/.test(q); }, function () { return rezOnOff(true); }], ["rezoff", function (q) { return /wylacz\w* rezerw/.test(q); }, function () { return rezOnOff(false); }],
    ["reka", function (q) { return /(wlacz|przyjmuje|wylacz|nie przyjmuje).*od reki/.test(q); }, function (t) { return odReki(!/wylacz|nie przyjm/.test(norm(t))); }],
    ["decT", function (q) { return /^(minutku? )?(potwierdz|zatwierdz|akceptuj|zaakceptuj|przyjmij)/.test(q); }, function (t) { return decyzja(t, true); }],
    ["decN", function (q) { return /^(minutku? )?(odrzuc|odmow)/.test(q); }, function (t) { return decyzja(t, false); }],
    ["odwolaj", function (q) { return /^(minutku? )?(odwolaj|anuluj) (wizyt|rezerw|\w)/.test(q); }, odwolaj],
    ["czytaj", function (q) { return /(przeczytaj|odczytaj|pokaz|jakie|nowe|sa|mam).*wiadomos|^wiadomosci|kto (do mnie )?(pisal|napisal)|co (pisze|napisal)/.test(q); }, czytaj],
    ["godzotw", function (q, a) { return /godzin\w* (otwarcia|pracy)|(otwarte|czynne|pracuj\w*|zamkniete|nieczynne)\b/.test(q) && (/(poniedz|wtor|srod|czwart|piat|sobot|niedziel|codzien)/.test(q) || /godzin\w* (otwarcia|pracy)/.test(q)) && !/^(zamknij|otworz)/.test(q); }, godzOtw],
    ["otworz", function (q) { return /^(minutku? )?otworz/.test(q) && dni(q).d.length > 0; }, function (t) { return zamknij(t, false); }],
    ["zamknij", function (q, a) { return /\b(zamknij|urlop|nieczynne|zamkniete|nie pracuj\w*|dzien wolny|mam wolne)\b/.test(q) && !/okienk|termin/.test(q) && (/zamknij|urlop|nieczynn|zamkniete|nie prac|dzien wolny/.test(q)); }, function (t) { return zamknij(t, true); }],
    ["dwuzn", function (q, a) { var D = dni(a); return /^(mam )?(jutro |dzis |pojutrze |w \w+ )?(mam )?wolne( jutro| dzis| pojutrze| w \w+)?$/.test(q) && D.d.length && !CZAS.test(D.t); }, wolneCzyZamkn],
    ["usun", function (q) { return /\b(usun|skasuj|wyrzuc|wycofaj)/.test(q); }, usun],
    ["przesun", function (q, a) { return /\b(przesun|przenies|przeloz)/.test(q) || (/^zmien\b/.test(q) && /termin|godzin|\bz \d|\bo \d/.test(a)); }, przesun],
    ["zwolnij", function (q) { return /\bzwolnij|znow woln|znowu woln|odblokuj termin/.test(q); }, function (t) { return zajmij(t, false); }],
    ["zajmij", function (q) { return /\bzajmij|\bzajet|umowil\w* sie|zarezerwowal\w* (telefon|przez)|zapisal\w* sie/.test(q) && !/^(jakie|ile|pokaz)/.test(q); }, function (t) { return zajmij(t, true); }],
    ["prosby0", function (q) { return /\b(szuka|szukaja|chetn\w*)\b|kto\w* .*pasuj|pasuj\w* .*(klient|okienk|prosb)/.test(q); }, prosby],
    ["dodaj", function (q, a) { return /\b(dodaj|opublikuj|publikuj|wystaw|wrzuc|wstaw|daj)\b/.test(q) || (/\b(woln\w*|okienk\w*|zwolnil\w*|luk[aeę])\b/.test(q) && CZAS.test(dni(a).t) && !/^(jakie|ile|pokaz|czy|co)/.test(q)); }, async function (t) { if (/zwolnil/.test(norm(t))) { var r = szukajTerminow(t, A.isTaken); if (r.sprec && r.l.length === 1) return zajmij(t, false); } return dodaj(t); }],
    ["prosby", function (q) { return /kto szuka|szukaja|prosb\w* klient|klienci szuk|zapytani/.test(q); }, prosby],
    ["rezerwacje", function (q) { return /rezerwac|kto (czeka|przych|ma wizyt|jest zapis)|czeka na (potw|odp)|\bwizyt/.test(q); }, rezerwacje],
    ["staty", function (q) { return /statyst|ile (osob|razy|klient|telefon|wyswietl)|kto dzwonil|klikn/.test(q); }, staty],
    ["podsum", function (q) { return /^(podsumuj|podsumowanie|co (nowego|slychac|dzis)|co mam (dzis|zrobic)|jak (dzis|wyglada) dzien|plan dnia)/.test(q); }, podsum],
    ["lista", function (q) { return /\b(moje|jakie|ile|pokaz|co|czy)\b.*\b(termin|woln|zajet|grafik|mam)|^(terminy|grafik|wolne terminy)/.test(q); }, lista],
    ["profil", function (q) { return /^(pokaz|otworz|idz do|przejdz do)?\s*(profil\w*|pomoc\w*|rezerwacje|moje terminy|kalendarz\w*)$/.test(q); }, async function (t) { var q = norm(t), v = /kalendarz/.test(q) ? "kal" : /profil/.test(q) ? "profil" : /pomoc/.test(q) ? "help" : /rezerw/.test(q) ? "rez" : /termin/.test(q) ? "mine" : "add"; await A.idz(v); return o("Otworzyłem.", [], "", [], { zamknij: 1 }); }],
    ["dodaj2", function (q, a) { var D = dni(a); return (D.d.length > 0 && CZAS.test(D.t)) && q.split(" ").length < 10; }, dodaj]
  ];
  var WZN = { wizTel: wizTel, dodaj: dodaj, przesun: function (q, st) { return przesun("przesuń " + st.lewa + " na " + q); }, przesunW: function (q, st) { return przesunW("przesuń wizytę " + st.lewa + " na " + q); }, napisz: napisz, zaproponuj: zaproponuj, zamknij: function (q) { return zamknij(q, true); }, otworz: function (q) { return zamknij(q, false); }, usluga: usluga };
  /* „tak”: tylko wyraźna zgoda albo dokładnie to słowo, które jest na przycisku (np. „opublikuj”) */
  var TAK = /^(tak|no tak|potwierdzam|zgadza sie|zgoda|jasne|dobrze|okej|ok|pewnie|zrob to|dawaj)( (tak|prosze|dobrze|zgadza sie|potwierdzam|opublikuj|wyslij|usun|zmien|dodaj|zamknij|odwolaj|wlacz|wylacz|zwolnij|zajety|odrzuc|otworz|potwierdz))*$/, NIE = /^(nie|anuluj|stop|zostaw|nic|rezygnuje|niewazne|nie nie|przerwij)( dziekuje| trzeba| chce| teraz)?$/;
  async function salon(t) {
    var q = norm(t), a = cyfry(bez(t));
    if (STAN && STAN.typ === "potw") {
      var S = STAN; if (TAK.test(q) || (S.sl && q === S.sl)) { STAN = null; return S.fn(); } if (NIE.test(q)) { STAN = null; return o("Dobrze, nic nie zmieniam."); }
      if (S.popr && !PYT.test(q) && (/^nie /.test(q) || q.split(" ").length < 5) && !POLECENIA.slice(0, 20).some(function (p) { return p[1](q, a); })) { STAN = null; var t2 = t.replace(/^\s*nie[, ]+/i, ""); return S.popr(t2, S.plan ? Object.assign(S.plan, { pole: "" }) : undefined); } STAN = null;
    } else if (STAN && STAN.typ === "pyt") {
      var P = STAN; if (NIE.test(q)) { STAN = null; return o("Dobrze, zostawiam."); }
      if (P.pole === "dodaj" && /^(dodaj|opublikuj|wystaw|wrzuc|mam wolne)\b/.test(q) && q.split(" ").length > 2) P.plan = undefined;
      if (P.pole === "dodaj" && /^dodaj (wolny |nowy |kolejny )?termin$/.test(q)) { STAN = null; return salon("dodaj termin"); }
      if (!PYT.test(q) && !(P.pole !== "napisz" && P.pole !== "usluga" && POLECENIA.slice(0, 18).some(function (p) { return p[1](q, a); }))) { STAN = null; return WZN[P.pole](t, P.plan); } STAN = null;
    }
    if (!q) return o("Nie usłyszałem. Spróbuj jeszcze raz.");
    if (!ZAI && telZd(q)) return wizTel(t);
    if (!ZAI && telOsoba(q).length && !/^(napisz|odpisz|odpowiedz|przekaz|powiedz)\b/.test(q)) { if (/\b(przesun|przenies|przeloz|zmien)/.test(q)) return przesunW(t); if (/\b(usun|skasuj|odwol\w*|anuluj|wykresl|rezygn\w*|zrezygn\w*|nie (przyjdzie|da rady|moze|bedzie))\b/.test(q)) return odwolaj(t); }
    var wc = ZAI ? null : await wczesne(WCZ_S, q, t); if (wc) return wc;
    if (/^(dziekuj|dzieki|super|swietnie)/.test(q)) return o("Miau, do usług! 🐾"); if (/^(czesc|hej|dzien dobry|dobry|siema|witaj|miau|halo|minutku?)$/.test(q)) return o("Miau! Co robimy?", [], "", START()); if ((TAK.test(q) && !/^(potwierdz|zatwierdz)$/.test(q) && q.split(" ").length === 1 || NIE.test(q))) return o("Teraz o nic nie pytam. Powiedz, co zrobić.", [], "", START());
    if (PYT.test(q)) { var w = odpowiedz(WIEDZA_S, q) || zPomocy(A.pomoc.s, q); if (w) return w; }
    if (/^(dodaj|nowy|kolejny|dodaj kolejny|opublikuj)( wolny| nowy)? ?(termin)?$/.test(q)) return pytaj("Którego dnia masz wolne?", undefined, "dodaj", dniS());
    if (/^(zarezerwuj|umow mnie|zapisz mnie|szukam)\b/.test(q) && !/klient|chetn/.test(q)) return o("Jesteś w panelu salonu (<b>" + e(A.salon().name) + "</b>). Dla siebie termin znajdziesz na stronie dla klientów. Tutaj mogę pokazać klientów, którzy szukają terminu.", [], idz("trybKlient", "Dla klientów"), ["Kto szuka terminu?", "Dodaj termin"]);
    if (/^zmien cene$/.test(q)) return usluga(t);
    if (pisanka(t) || !ZAI && pozaTematem(t)) return pomocAI(t);
    for (var i = 0; i < POLECENIA.length; i++) if (POLECENIA[i][1](q, a)) return POLECENIA[i][2](t);
    return odpowiedz(WIEDZA_S, q) || zPomocy(A.pomoc.s, q) || pomocAI(t);
  }
  /* ---- pomoc AI: tryb ustawia administrator, zawsze za zgodą osoby ---- */
  var ZAI = false, STAI = null, TRYB = null, TRP = null, AIP = null, AIB = false, PRZYC = false, KOL = [], HIS = []; /* AIP: AI o coś dopytała; KOL: kolejne sprawy z jednego zdania; HIS: ostatnie zdania */
  function tryb() {
    if (!TRP) TRP = (window.FLM_AI ? Promise.race([window.FLM_AI({ stan: 1 }), new Promise(function (_, n) { setTimeout(n, 5000); })]) : Promise.reject()).then(function (r) { STAI = r.typ === "gotowe"; TRYB = STAI ? r.tryb || { salony: "mix", klienci: "auto" } : { salony: "auto", klienci: "auto" }; }).catch(function () { TRP = null; }); return TRP;
  }
  function trybR() { var r = A.rola(), t = TRYB || { salony: "mix", klienci: "auto" }; return r === "login" ? "auto" : r === "klient" ? t.klienci : t.salony; }
  function oAI() { var m = trybR(); return "Jestem programem, a nie człowiekiem. " + (m === "auto" || zgodaAI() === "0" ? "Rozpoznaję słowa sam i szukam w aplikacji, bez sztucznej inteligencji." : m === "ai" ? "Za Twoją zgodą zdania pomaga mi zrozumieć AI (Google Gemini). Terminy, ceny i rezerwacje biorę prosto z aplikacji." : "Zwykle rozpoznaję słowa sam. Gdy czegoś nie zrozumiem, mogę za Twoją zgodą zapytać AI (Google Gemini).") + (A.rola() === "klient" ? "" : " Każdą zmianę i tak zatwierdzasz Ty.") + (m === "auto" ? "" : " Powiedz „wyłącz AI” albo „włącz AI”."); }
  function nieWiem(p) { return A.rola() === "klient" ? o((p ? p + " " : "") + "Tego nie wiem. Spróbuj krócej albo wybierz:", [], "", START(), { nw: 1 }) : o((p ? p + " " : "") + (A.rola() === "admin" ? "Tego nie zrozumiałem. Powiedz krócej albo wybierz:" : "Tego nie zrozumiałem. Powiedz krócej, na przykład „opublikuj jutro o 15 strzyżenie”, albo wybierz:"), [], "", START(), { nw: 1 }); }
  function zgodaAI(v) { try { if (v != null) localStorage.setItem("flm_kot_ai", v); return localStorage.getItem("flm_kot_ai") || ""; } catch (x) { return ""; } }
  /* pytania wyraźnie nie na temat odpadają tutaj i nie zużywają klucza; jedno słowo o salonie wystarczy, żeby przejść dalej */
  var SWOJE = /\b(salon|klient|termin|rezerw|wizyt|cen(a|e|y|nik)|uslug|strzyz|fryz|wlos|brod|paznok|hybryd|masaz|kosmet|makijaz|brwi|rzes|stomat|dentyst|zab(ek|ow|y)?\b|gabinet|aplikac|grafik|godzin|otwar|otworz|zamkn|zamyk|urlop|promoc|znizk|wiadomos|komunikat|powiadom|hasl|kont[oa]\b|log(in|owa|o\b)|profil|zdjec|link|kod|statyst|napisz do|odpisz|admin|opublik|reklam|facebook|post(y|a|em)?\b|ulotk|minut(ek|ka|ku)\b)/,
    POZA = /\b(pogod\w*|deszcz\w*|przepis\w* na|ugotow\w*|upiec|ciast(o|a|ka)|horoskop\w*|polityk\w*|wybory|prezydent\w*|premier(a|em)?|sejm\w*|mecz\w*|lig[aię]|olimpiad\w*|wypracowan\w*|rozprawk\w*|zadani\w* (domow\w*|z (matematyki|fizyki|chemii|polskiego))|matematy\w*|rownani\w*|wiersz\w*|piosenk\w*|bajk\w*|dowcip\w*|kawal|zart\w*|stolic[aey]|kurs (euro|dolara|walut\w*|franka)|bitcoin\w*|kryptowalut\w*|gield\w*|lotto|film(y|u|ow)?|serial\w*|netflix\w*|python\w*|javascript\w*|przetlumacz\w*|podat(ek|ku|ki|kow\w*)|vat|zus|jaki\w* lek\w*|co na bol)\b/;
  function pisanka(t) { var q = norm(t); return /^napisz (mi )?(\w+[aey] )?(wypracowan|wiersz|rozprawk|bajk|piosenk|dowcip|zart|przepis)/.test(q) && !SWOJE.test(q); }
  function pozaTematem(t) { var q = norm(t); return POZA.test(q) && !SWOJE.test(q); }
  var AI_CO = function () { return k("Co trafi do Google?", "", A.rola() === "klient" ? "Twoje zdania. Bez numerów telefonu i e-maili. Odpowiedź AI może być błędna." : A.rola() === "admin" ? "Twoje zdania. Bez numerów telefonu i e-maili. Odpowiedź AI może być błędna." : "Twoje zdania, nazwy usług i ustawienia salonu. Bez numerów telefonu i e-maili. Odpowiedź AI może być błędna."); };
  function zgodaPyt(tyt, tak, nie) { var zg = (A.rola() === "klient" ? kpotw : potw)(tyt, [AI_CO()], "Tak, zgadzam się", function () { zgodaAI("2"); return tak(); }, { nie: function () { zgodaAI("0"); return nie(); } }); zg.mow = tyt.replace(" (Google Gemini)", "") + " Powiedz tak albo nie."; return zg; }
  /* tryb „mix”: automat nie zrozumiał */
  async function pomocAI(t) {
    if (!ZAI && A.rola() !== "klient" && pozaTematem(t)) return o(A.rola() === "admin" ? "Pomagam tylko w sprawach aplikacji." : "Pomagam tylko w sprawach salonu i aplikacji. Co zrobić?", [], "", START(), { nw: 1 });
    if (ZAI || AIB || !window.FLM_AI || zgodaAI() === "0" || norm(t).split(" ").length < 2) return nieWiem();
    if (!TRYB) await tryb(); if (!STAI || trybR() === "auto" || pozaTematem(t)) return nieWiem(); /* brak klucza albo wyłączone przez administratora: kotek nie proponuje AI */
    if (zgodaAI() !== "2") return zgodaPyt("Nie rozumiem. Zapytać AI (Google Gemini)?", function () { return pytajAI(t); }, function () { return nieWiem(); });
    return pytajAI(t);
  }
  /* tryb „ai”: AI czyta zdanie pierwsza; null = odpowiada automat */
  async function najpierwAI(t) {
    if (pozaTematem(t)) return null; if (zgodaAI() !== "2") return zgodaPyt("Mogę używać AI (Google Gemini), żeby lepiej Cię rozumieć?", function () { return pytajAI(t, true).then(function (w) { return w || bezAI(t); }); }, function () { return bezAI(t); });
    return await pytajAI(t, true) || bezAI(t);
  }
  async function bezAI(t) { AIB = true; try { return await automat(t); } finally { AIB = false; } }
  function automat(t) { var r = A.rola(); return r === "klient" ? klient(t) : r === "login" ? login(t) : r === "admin" ? admin(t) : salon(t); }
  function telefonAI() { try { var x = localStorage.getItem("flm_kot_id"); if (!x) { x = Array.from(crypto.getRandomValues(new Uint8Array(12)), function (b) { return b.toString(16).padStart(2, "0"); }).join(""); localStorage.setItem("flm_kot_id", x); } return x; } catch (x) { return "brak"; } }
  function daneAI(t) {
    var r = A.rola(), b = { q: t.slice(0, 300), wczesniej: HIS.slice(-2) }, s; if (r === "admin") return Object.assign(b, { rola: "admin" });
    if (r === "klient") return Object.assign(b, { rola: "klient", telefon: telefonAI(), konto: A.zalogowany(), salony: A.salony().slice(0, 60).map(function (s) { return s.name + " (" + A.kategorie(s).map(A.katNazwa).join(", ") + ")"; }) });
    s = A.salon(); return Object.assign(b, { uslugi: A.allSvc(s).map(function (v) { return A.svcName(v.name); }), ustawienia: [s.approved === false ? "salon czeka na zatwierdzenie" : "salon zatwierdzony", s.hidden ? "ukryty na wspólnej liście" : "widoczny na wspólnej liście", "rezerwacje w aplikacji " + (s.booking ? "włączone" : "wyłączone"), "od ręki: " + (s.walkin ? "tak" : "nie"), "zdjęcia: " + (s.photos || []).length, "wolne terminy: " + A.moje().filter(function (x) { return !A.isTaken(x); }).length] });
  }
  /* AI nie może za nikogo powiedzieć „tak” ani cofnąć czegoś bez pytania */
  function dobreAI(tx) { var q = norm(tx); return !!tx && !/\[(telefon|e-mail)\]/.test(tx) && !TAK.test(q) && !NIE.test(q) && !/^(cofnij|wycofaj|odwolaj to$|wlacz ai|wylacz ai|ukryj)/.test(q); }
  async function wykonajAI(tx) { ZAI = true; STAN = KST = null; try { return await automat(tx); } finally { ZAI = false; } }
  async function pytajAI(t, cicho) {
    var r, nic = function (p) { return cicho ? null : nieWiem(p); }; try { r = await Promise.race([window.FLM_AI(daneAI(t)), new Promise(function (_, n) { setTimeout(n, 12000); })]); } catch (x) { r = null; }
    if (r && r.typ === "wylaczone") { TRP = TRYB = null; return nic(); } if (!r || !r.typ || r.typ === "blad" || r.typ === "zaloguj") return nic(); if (r.typ === "limit") return nic();
    var tx = String(r.tekst || "").trim(); if (r.typ === "odpowiedz" && tx) return o(e(krotko(tx)));
    if (r.typ === "pytanie" && tx) { AIP = t; return o(e(tx), [], "", [], { czekam: 1 }); }
    if (r.typ !== "polecenie" || !dobreAI(tx)) return nic();
    var w = await wykonajAI(tx); if (w.nw) return nic(); KOL = (r.dalej || []).map(String).filter(dobreAI).slice(0, 3);
    return w;
  }
  async function klient(t) {
    var q = norm(t), a = cyfry(bez(t));
    if (KST) { var S = KST; KST = null; if (NIE.test(q)) return o(S.typ === "potw" ? "Dobrze, nic nie zmieniam." : "Dobrze, zostawiam."); if (S.typ === "potw") { if (TAK.test(q) || S.sl && q === S.sl) return S.fn(); if (S.popr && !PYT.test(q) && q.split(" ").length < 6 && !/^pokaz/.test(q) && !POLK_K.some(function (p) { return p[0](q); })) return S.popr(t.replace(/^\s*nie[, ]+/i, "")); } else if (!PYT.test(q) && !POLK_K.slice(0, 5).some(function (p) { return p[0](q); })) return S.fn(t); }
    if (NIE.test(q) && !/rezygn/.test(q)) return o("Dobrze."); if (TAK.test(q)) return o("Nic teraz nie czeka na potwierdzenie. Czego szukasz?", [], "", START());
    if (/^(dziekuj|dzieki|super)/.test(q)) return o("Miau, proszę bardzo! 🐾"); if (/^(czesc|hej|dzien dobry|siema|witaj|miau|halo|minutku?)$/.test(q)) return o("Miau! Czego szukasz?", [], "", START());
    if (/^(((umow|zapisz)( mnie)?|umowic( sie)?|zarezerwuj|rezerwuj|poprosze|prosze)( na| o)?( (jakas )?(wizyte|termin))?|(na )?(wizyte|wizyta|termin)|(poprosze|prosze) o (wizyte|termin)|wizyt[eay] (poprosze|prosze))$/.test(q)) return znajdz();
    var cu = /ile (to )?(kosztuj|plac|bierz|zaplac)|\bcen[ayęe]\b|za ile\b|jaki koszt/.test(q) && !salonZ(t) && cenyUsl(t); if (cu) return cu;
    var wc = await wczesne(WCZ_K, q, t); if (wc) return wc;
    if (pisanka(t) || pozaTematem(t)) return o("Tym się nie zajmuję. Pomagam znaleźć i umówić wizytę w salonie. Czego szukasz?", [], "", START());
    if (/^(jestem|mam|prowadze|mamy|prowadzimy)\b.*(fryzj|salon|kosmet|gabinet|barber|stomat|masaz)/.test(q) && !/woln|termin|szuk|\bjest\b|wizyt|rezerw|umow/.test(q) || /dolacz\w*|konto salonu/.test(q)) return o("Prowadzisz salon albo gabinet? Dotknij „Salon” na górze i „Załóż konto salonu”. To nic nie kosztuje.", [], idz("trybSalon", "Dla salonu"));
    if (!PYT.test(q) || /^czy (salon|moja|mam|sa|ktos)/.test(q)) for (var ik = 0; ik < POLK_K.length; ik++) if (POLK_K[ik][0](q)) return POLK_K[ik][1](t);
    if (/^(opublikuj|publikuj|wystaw|dodaj|potwierdz|zatwierdz|odrzuc|zajmij|zamknij|przesun|zwolnij|kto (czeka|szuka))\b/.test(q)) { var kt = A.kto(); return kt === "klient" ? o("To robi salon, a Ty jesteś zalogowany jako klient. Mogę za to znaleźć termin albo wysłać Twoją prośbę do salonów.", [], "", START()) : o(kt === "salon" ? "Jesteś teraz na stronie dla klientów. Terminami Twojego salonu zajmę się w panelu." : "Tym zajmuje się salon. Jeśli to Twój salon, zaloguj się, a zrobię to za Ciebie.", [], idz("trybSalon", kt === "salon" ? "Panel salonu" : "Dla salonu")); }
    var sc = /cennik|ile (kosztuj|plac|bierze)|\bcen[ayęe]\b|za ile|koszt/.test(q) && salonZ(t); if (sc) return cenySalon(sc, q);
    if (/^powiadom mnie$/.test(q)) return odpowiedz(WIEDZA_K, "powiadom"); var w; if (PYT.test(q) && (w = odpowiedz(WIEDZA_K, q))) return w;
    var s = salonZ(t); if (s && /telefon|numer|adres|gdzie|otwar|czynn|godzin|zadzwon/.test(q)) return infoSalon(s);
    if (BRAN.some(function (x) { return x[1].test(a); }) && !/przymierz/.test(q) || /wolne|woln[ya]|termin/.test(q) && !/szukam termin|nie ma/.test(q) || (dni(a).d.length && q.split(" ").length < 6)) return szukaj(t);
    if ((w = odpowiedz(WIEDZA_K, q))) return w; if (s) return infoSalon(s); return zPomocy(A.pomoc.k, q) || pomocAI(t);
  }
  async function login(t) { var q = norm(t), kl = A.zalogowany(), aa = cyfry(bez(t));
    if (kl && !PYT.test(q)) return o("Jesteś zalogowany jako klient <b>" + e(A.nick()) + "</b>, a to strona dla salonów. Twoje wizyty i prośby obsłużę na stronie dla klientów. Konto salonu jest osobne.", [], idz("trybKlient", "Dla klientów"), ["Jak założyć konto salonu?"]);
    if (!PYT.test(q) && !/hasl|konto|kosztuj/.test(q) && POLECENIA.some(function (p) { return p[1](q, aa); })) return o("Żebym mógł to zrobić, najpierw zaloguj się na konto salonu. O aplikację możesz pytać już teraz.", [], "", START());
    return odpowiedz(WIEDZA_S, q) || zPomocy(A.pomoc.s, q) || o("Żebym mógł dodawać terminy i potwierdzać rezerwacje, najpierw się zaloguj. O aplikację możesz pytać już teraz.", [], "", START()); }
  /* ================= ADMINISTRATOR: liczy tylko telefon, bez AI. Zatwierdzenie, wstrzymanie i odpowiedź zawsze po „tak”; odrzucanie i usuwanie tylko w panelu ================= */
  var AS = null; /* ostatni salon, o którym była mowa */
  var OGOLNE_AD = /^(salon\w*|studio|fryzj\w*|barber\w*|kosmet\w*|gabinet\w*|masaz\w*|uroda|paznok\w*|stomat\w*|telefon\w*|numer\w*|adres\w*|zatwierdz\w*|wstrzym\w*|pokaz|dodaj|termin\w*|odpisz|napisz|wiadomosc\w*|odpowiedz|dla|jest|kiedy|ile|info\w*|dane|znajdz|klient\w*|jaki|gdzie)$/;
  function slowaAd(s) { return norm(s).split(" ").filter(function (x) { return x.length > 2 && !OGOLNE_AD.test(x); }); }
  function szukajAd(t, L, nazwa) { var w = slowaAd(t), cale = " " + norm(t) + " ", m = 0, r = []; L.forEach(function (x) { var n = norm(nazwa(x)), p = n && cale.indexOf(" " + n + " ") >= 0 ? 10 : 0; slowaAd(nazwa(x)).forEach(function (a) { if (w.some(function (b) { return odmiana(a, b); })) p++; }); if (p > m) { m = p; r = [x]; } else if (p && p === m) r.push(x); }); return r; }
  function telAd(p, t) { return p ? '<a class="mk-tel" href="' + e(A.tel(p)) + '">' + e(t || "Zadzwoń " + p) + "</a>" : ""; }
  function guz(q, t) { return '<button type="button" class="mk-mini" data-q="' + e(q) + '">' + e(t) + "</button>"; }
  function kiedyAd(d) { var x = d && new Date(d); return x && !isNaN(x) ? x.toLocaleString("pl-PL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""; }
  function kartaAd(s) { var c = s.approved === false; return k(s.name, c ? "czeka" : s.hidden ? "ukryty" : "widoczny", [s.address, c ? (s.phone ? "" : "Brak numeru telefonu") : "Terminy: " + A.admin.terminy(s.id)].filter(Boolean).join(". "), telAd(s.phone) + (c && s.phone ? guz("zatwierdź " + s.name, "Zatwierdź") : ""), c ? "moze" : "tak"); }
  function ktoryAd(r, co) { return o("Który salon?", [], "", r.slice(0, 6).map(function (s) { return { t: s.name, q: co + " " + s.name }; })); }
  async function coNowego() {
    var d = await A.admin.dane(), l = [], n = d.wiad.reduce(function (a, x) { return a + (+x.unread || 0); }, 0);
    if (d.czeka.length) l.push(k("Salony do zatwierdzenia", String(d.czeka.length), d.czeka.slice(0, 3).map(function (s) { return s.name; }).join(", "), guz("kto czeka", "Pokaż"), "moze"));
    if (n) l.push(k("Nowe wiadomości", String(n), d.wiad.filter(function (x) { return x.unread; }).slice(0, 3).map(function (x) { return x.who; }).join(", "), guz("przeczytaj wiadomości", "Przeczytaj"), "moze"));
    if (d.naduz.length) l.push(k("Zgłoszenia nadużyć", String(d.naduz.length), d.naduz.map(function (s) { return s.name; }).slice(0, 3).join(", "), idz("adm-rep", "Sprawdź"), "nie"));
    if (d.klienci.length) l.push(k("Salony polecone przez klientów", String(d.klienci.length), d.klienci.map(function (x) { return x.salon_name; }).slice(0, 3).join(", "), idz("adm-req", "Zobacz"), "moze"));
    if (d.cicho.length) l.push(k("Salony bez zmian od kilku dni", String(d.cicho.length), d.cicho.slice(0, 3).map(function (x) { return x.s.name; }).join(", "), guz("kto nieaktywny", "Pokaż"), "moze"));
    return l.length ? o("Czeka na Ciebie:", l, "", ["Statystyki", "Zużycie AI"]) : o("Wszystko załatwione, nic nie czeka. 🐾", [], "", ["Statystyki", "Zużycie AI", "Kto nieaktywny?"]);
  }
  async function czekajaAd() { var d = await A.admin.dane(); return d.czeka.length ? o("Do zatwierdzenia: <b>" + d.czeka.length + "</b>. Najpierw zadzwoń i potwierdź salon.", d.czeka.slice(0, 8).map(kartaAd), idz("adm-pend", "Otwórz listę")) : o("Żaden salon nie czeka na zatwierdzenie.", [], "", ["Co nowego?"]); }
  async function zatwAd(t) {
    var L = (await A.admin.dane()).czeka, r = szukajAd(t, L, function (s) { return s.name; }); if (!L.length) return o("Żaden salon nie czeka na zatwierdzenie."); if (!r.length && L.length === 1 && !slowaAd(t).length) r = L; if (!r.length) return slowaAd(t).length ? o("Nie widzę takiego salonu wśród czekających.", [], "", ["Kto czeka?"]) : ktoryAd(L, "zatwierdź"); if (r.length > 1) return ktoryAd(r, "zatwierdź");
    var s = r[0]; if (!String(s.phone || "").trim()) return o("<b>" + e(s.name) + "</b> nie ma numeru telefonu, więc nie da się go sprawdzić.", [], idz("adm-pend", "Otwórz w panelu")); return potw("Zatwierdzić salon? Potwierdź, że numer jest sprawdzony telefonicznie.", [k(s.name, "", [s.address, s.phone].filter(Boolean).join(", "), telAd(s.phone))], "Tak, zatwierdź", async function () { return await A.admin.zatwierdz(s.id, true) ? o("<b>" + e(s.name) + "</b> zatwierdzony. Klienci już go widzą.", [], "", ["Co nowego?"]) : o("Nie udało się zatwierdzić. Spróbuj w panelu.", [], idz("adm-pend", "Do zatwierdzenia")); });
  }
  async function wstrzAd(t) {
    var L = (await A.admin.dane()).ok, r = szukajAd(t, L, function (s) { return s.name; }); if (r.length !== 1) return r.length ? ktoryAd(r, "wstrzymaj") : o("Podaj nazwę salonu, na przykład „wstrzymaj Salon Ania”.", [], idz("adm-ok", "Zatwierdzone salony")); var s = r[0];
    return potw("Wstrzymać salon? Zniknie z listy klientów.", [k(s.name, "", s.address || "")], "Tak, wstrzymaj", async function () { return await A.admin.zatwierdz(s.id, false) ? o("<b>" + e(s.name) + "</b> wstrzymany. Przywrócisz go słowami „zatwierdź " + e(s.name) + "”.") : o("Nie udało się. Spróbuj w panelu.", [], idz("adm-ok", "Zatwierdzone")); });
  }
  async function wiadAd() {
    var L = (await A.admin.dane()).wiad, n = L.filter(function (x) { return x.unread; }), p = n.length ? n : L.slice(0, 3); if (!L.length) return o("Nie ma żadnych wiadomości."); return o(n.length ? "Nowe wiadomości:" : "Nowych nie ma. Ostatnie rozmowy:", p.slice(0, 6).map(function (x) { return k(x.who, x.kind === "salon" ? "salon" : "klient", (x.last_from_admin ? "Ty: " : "") + String(x.last_body || "").slice(0, 260) + " (" + kiedyAd(x.last_at) + ")", idz("czat:" + x.user_id, "Otwórz i odpisz")); }), "", n.length ? [] : ["Co nowego?"]);
  }
  async function odpiszAd(t) {
    var m = /^\s*(?:odpisz|napisz|odpowiedz)(?:\s+(?:do|dla))?\s+([^:]+):\s*([\s\S]+)$/i.exec(t.replace(/odpowiedź|odpowiedz/i, "odpowiedz")), L = (await A.admin.dane()).wiad; if (!m) return o("Powiedz na przykład: „odpisz Salon Ania: już sprawdzam”.", [], idz("adm-msg", "Wiadomości")); var r = szukajAd(m[1], L, function (x) { return x.who; }), tx = m[2].trim().slice(0, 1000);
    if (!r.length) return o("Nie mam rozmowy z „" + e(m[1].trim()) + "”. Mogę odpisać tylko komuś, kto już napisał.", [], idz("adm-msg", "Wiadomości")); if (r.length > 1) return o("Kilka rozmów pasuje. Otwórz właściwą:", r.slice(0, 5).map(function (x) { return k(x.who, x.kind === "salon" ? "salon" : "klient", "", idz("czat:" + x.user_id, "Otwórz")); }));
    return potw("Wysłać odpowiedź?", [k("Do: " + r[0].who, "", tx)], "Tak, wyślij", async function () { return await A.admin.odpisz(r[0].user_id, tx) ? o("Wysłane.") : o("Nie udało się wysłać.", [], idz("czat:" + r[0].user_id, "Otwórz rozmowę")); });
  }
  async function statyAd() {
    var d; try { d = await A.admin.staty(); } catch (x) { return o("Nie udało się pobrać statystyk.", [], idz("adm-stat", "Statystyki")); } var c = d.clients || {}, r = d.requests || {}, b = d.bookings || {}, s = d.salons || {};
    return o("Tak to dziś wygląda:", [k("Klienci", String(c.total || 0), "Nowe konta: " + (c.d7 || 0) + " w 7 dni, " + (c.d30 || 0) + " w 30 dni"), k("Salony", String(s.approved || 0), "Z powiadomieniami: " + (s.push || 0)), k("Rezerwacje w 30 dni", String(b.d30 || 0), "Potwierdzone teraz: " + (b.confirmed || 0)), k("Szukam terminu w 30 dni", String(r.d30 || 0), "Aktywne teraz: " + (r.active || 0) + ". Z propozycją salonu: " + (r.offered_d30 || 0))], idz("adm-stat", "Pełne statystyki"), ["Zużycie AI"]);
  }
  async function kosztAd() {
    var d; try { d = await A.admin.ai(); } catch (x) { d = null; } if (!d) return o("Nie udało się pobrać zużycia.", [], idz("adm-stat", "Statystyki")); var m = d.miesiac || {}, r = d.razem || {}, u = function (x) { var v = A.admin.usd(x); return v > 0 && v < .01 ? "poniżej 0,01 $" : v.toFixed(2).replace(".", ",") + " $"; };
    return o("Klucz AI w tym miesiącu: <b>" + u(m) + "</b>, pytania: " + (m.pytania || 0) + ". Od początku: " + u(r) + ". Dziś pytań: " + (d.dzis || 0) + ".", d.blad && Date.now() - new Date(d.blad.kiedy) < 7 * 864e5 ? ['<li class="mk-uw">Ostatni błąd Google: ' + e(d.blad.kod) + ", " + e(kiedyAd(d.blad.kiedy)) + ".</li>"] : [], '<a class="mk-link" href="https://aistudio.google.com/billing" target="_blank" rel="noopener">Ile zostało na koncie Google ↗</a>' + idz("adm-stat", "Statystyki"));
  }
  async function cichoAd() { var L = (await A.admin.dane()).cicho; return L.length ? o("Dawno nie zmieniały terminów:", L.slice(0, 8).map(function (x) { return k(x.s.name, x.dni + " dni", "", telAd(x.s.phone), "moze"); }), idz("adm-act", "Aktywność i SMS")) : o("Wszystkie salony są aktywne albo dostają przypomnienia.", [], idz("adm-act", "Aktywność")); }
  function ktorySalonAd(t) { return szukajAd(t, A.admin.listy().ok.concat(A.admin.listy().pend), function (s) { return s.name; }); }
  function salonAd(t, co) { var r = ktorySalonAd(t); if (!r.length && AS && !slowaAd(t).length) { var z = A.salonId(AS); if (z) r = [z]; } if (!r.length) return null; if (r.length > 1) return ktoryAd(r, co === "termin" ? "dodaj termin za" : "pokaż"); var s = r[0]; AS = s.id; return co === "termin" ? s.approved === false ? o("Najpierw zatwierdź <b>" + e(s.name) + "</b>.", [kartaAd(s)]) : o("Otworzę dodawanie terminu za <b>" + e(s.name) + "</b>.", [], idz("act:" + s.id, "Dodaj termin")) : o("", [kartaAd(s)], s.approved === false ? idz("adm-pend", "Otwórz w panelu") : idz("act:" + s.id, "Dodaj termin za salon")); }
  var EKR_AD = [[/komunikat|ogloszen/, "adm-ann", "Komunikaty"], [/szkic/, "adm-draft", "Szkice salonów"], [/naduzy|zgloszen/, "adm-rep", "Nadużycia"], [/od klientow|polecon|zaproponowan/, "adm-req", "Od klientów"], [/haslo|hasla/, "adm-ok", "Zatwierdzone salony"], [/etykiet|kod qr|szybki link|ukry\w*|zgod[aey]/, "adm-ok", "Zatwierdzone salony"], [/aktywnosc|przypomn|sms/, "adm-act", "Aktywność"], [/zatwierdzone|lista salonow|wszystkie salony/, "adm-ok", "Zatwierdzone salony"]];
  async function admin(t) {
    var q = norm(t), i, w;
    if (STAN && STAN.typ === "potw") { var S = STAN; STAN = null; if (TAK.test(q) || S.sl && q === S.sl) return S.fn(); if (NIE.test(q)) return o("Dobrze, nic nie zmieniam."); }
    if (/^(dziekuj|dzieki|super|swietnie)/.test(q)) return o("Miau, do usług! 🐾"); if (/^(czesc|hej|dzien dobry|siema|witaj|miau|halo|minutku?)$/.test(q)) return coNowego(); if (NIE.test(q)) return o("Dobrze."); if (TAK.test(q)) return o("Teraz o nic nie pytam.", [], "", START());
    if (!ZAI && !/^(odpisz|napisz|odpowiedz)\b/.test(q)) { w = await wczesne(WCZ_A, q, t); if (w) return w; }
    if (/co (umiesz|potrafisz)|pomoz|pomoc$/.test(q)) return o("Pomagam administratorowi:", [k("Codziennie", "", "„Co nowego?”, „kto czeka?”, „przeczytaj wiadomości”, „kto nieaktywny?”"), k("Salony", "", "„Zatwierdź Salon Ania”, „telefon do Salonu Ania”, „dodaj termin za Salon Ania”"), k("Wiadomości", "", "„Odpisz Salon Ania: już sprawdzam”"), k("Z pomocą AI", "", "„Odpisz Ani, jak zmienić logo”, „napisz komunikat do salonów o nowej funkcji”. Zdanie trafia do Google (Gemini), bez telefonów i e-maili."), k("Liczby", "", "„Statystyki”, „zużycie AI”")], "", START());
    if (/^(odrzuc|usun|skasuj)\b/.test(q)) return o("Tego nie robię za Ciebie, bo nie da się cofnąć. Zrobisz to przyciskiem w panelu.", [], idz(/konto|zatwierdzon/.test(q) ? "adm-ok" : "adm-pend", "Otwórz panel"));
    if (pisanka(t)) return pomocAI(t);
    if (/komunikat/.test(q)) { if (q.split(" ").length > 4 && !ZAI) { w = await pomocAI(t); if (!w.nw) { w.h += w.czekam ? "" : idz("adm-ann", "Komunikaty"); return w; } } return o("Komunikat napiszesz i wyślesz tutaj:", [], idz("adm-ann", "Komunikaty")); } if (/^(odpisz|napisz|odpowiedz)\b/.test(q) && (/:/.test(t) || ZAI || q.split(" ").length < 4)) return odpiszAd(t); if (/^(odpisz|napisz|odpowiedz)\b/.test(q)) { w = await pomocAI(t); return w.nw ? odpiszAd(t) : w; } if (/^zatwierdz\b(?!on)/.test(q)) return zatwAd(t); if (/^(wstrzymaj|zawies|zablokuj)\b/.test(q)) return wstrzAd(t);
    if (/(dodaj|opublikuj|wystaw|nowy).*(termin|wolne)|za salon/.test(q)) return salonAd(t, "termin") || o("Za który salon? Powiedz na przykład „dodaj termin za Salon Ania”.", [], idz("adm-ok", "Zatwierdzone salony"));
    if (/zuzyci|\bai\b|klucz|gemini|ile .*(wydal|kosztuj)|koszt/.test(q)) return kosztAd(); if (/nieaktywn|dawno|cicho|uspion|nic nie dodal/.test(q)) return cichoAd();
    if (/co (nowego|slychac|dzis|teraz|czeka|do zrobienia|jest do)|podsum|raport|do zrobienia/.test(q)) return coNowego(); if (/kto czeka|czekaj|do zatwierdzenia|nowe salony|niezatwierdzon/.test(q)) return czekajaAd(); if (/wiadomos|kto (na)?pisal|poczta/.test(q)) return wiadAd();
    if (/statyst|ile (jest |mamy |mam )?(klient|kont|salon|rezerw|prosb)|liczby/.test(q)) return statyAd();
    if (/^(polacz|zadzwon|telefon|numer|adres|pokaz|znajdz|info|dane|salon)/.test(q) || PYT.test(q)) { w = salonAd(t); if (w) return w; }
    if (!ZAI && pozaTematem(t)) return pomocAI(t); if (/^(jak|czy|dlaczego|po co)\b/.test(q) && (w = odpowiedz(WIEDZA_S, q))) return w; for (i = 0; i < EKR_AD.length; i++) if (EKR_AD[i][0].test(q)) return o("To jest tutaj:", [], idz(EKR_AD[i][1], EKR_AD[i][2]));
    return salonAd(t) || odpowiedz(WIEDZA_S, q) || zPomocy(A.pomoc.s, q) || pomocAI(t);
  }
  /* v205: na start najwyżej 3 podpowiedzi, reszta pod „Więcej”; każdą można dotknąć, powiedzieć albo napisać */
  function START() { var r = A.rola(); return r === "admin" ? ["Co nowego?", "Kto czeka?", "Przeczytaj wiadomości", "Więcej"] : r === "salon" ? ["Dodaj termin", "Kto czeka?", "Moje terminy", "Więcej"] : r === "login" ? ["Mam konto", "Nie mam konta", "Więcej"] : A.zalogowany() ? ["Znajdź termin", "Moje wizyty", "Więcej"] : ["Znajdź termin", "Więcej"]; }
  function START2() { var r = A.rola(), pr = { t: "Wyślij prośbę do salonów", q: "Szukam terminu" }; return r === "admin" ? ["Statystyki", "Zużycie AI", "Co potrafisz?"] : r === "salon" ? ["Przeczytaj wiadomości", "Kto szuka terminu?", "Co potrafisz?"] : r === "login" ? ["Jak założyć konto salonu?", "Ile to kosztuje?", "Nie pamiętam hasła", "Jak działają rezerwacje?"] : A.zalogowany() ? ["Są propozycje?", "Nowe wiadomości", pr, "Co potrafisz?"] : ["Jak zarezerwować?", pr, "Co potrafisz?"]; }
  /* powitanie: kto nie jest zalogowany jako klient, najpierw mówi, kim jest (klient czy salon) */
  function powit() {
    var ro = A.rola(); if (ro === "klient" && !A.zalogowany()) return o("Miau! Jestem Minutek. Kim jesteś?", ['<li class="mk-pr">Dotknij przycisku albo powiedz.</li>'], "", ["Jestem klientem", "Jestem salonem"], { czekam: 1 });
    return ro === "login" ? o("Miau! Masz już konto salonu?", [], "", START(), { czekam: 1 }) : o(ro === "admin" ? "Miau, szefie! Co mam zrobić?" : "Miau, " + e(ro === "salon" ? (A.salon() ? A.salon().name : "") : A.nick()) + "! Co mam zrobić?", [], "", START(), { czekam: 1 });
  }
  function naKiedy(t2) { return kpyt("Na kiedy? <b>" + e(wielka(t2.trim())) + "</b>", function (t3) { return /obojetn|kiedykolwiek|wszystko jedno|dowoln/.test(norm(t3)) ? szukaj(t2) : klient(t2 + " " + t3); }, ["Dziś", "Jutro", "W sobotę", "Obojętnie"]); }
  function znajdz() {
    return kpyt("Czego szukasz?", function (t2) {
      var a2 = norm(t2), b = BRAN.filter(function (x) { return x[1].test(a2); })[0]; if (!b && !/^urod/.test(a2) || a2.split(" ").length > 1) return klient(t2);
      return naKiedy(t2);
    }, ["Fryzjer", "Paznokcie", "Kosmetyczka", "Masaż", "Stomatolog"]);
  }
  function zmienRole(sal) { if (sal) A.trybSalon(); else if (A.rola() !== "klient") A.klient("find"); rolaOkna = A.rola(); }
  function otworzKonto(k2) { setTimeout(function () { var b = document.querySelector('[data-slgo="' + k2 + '"]'); if (b && b.getAttribute("aria-expanded") !== "true") b.click(); }, 700); return o(k2 === "login" ? "Otwieram logowanie." : "Otwieram zakładanie konta. To nic nie kosztuje.", [], "", [], { zamknij: 1 }); }
  /* krótkie odpowiedzi na pytania prowadzące; null = to nie jest jedna z nich */
  function prowadz(q) {
    var r = A.rola(), m; if (/^(zacznij )?od (poczatku|nowa)$/.test(q)) { zerujStan(); return powit(); }
    if (/^inna sprawa$/.test(q)) { zerujStan(); return o("Co mam zrobić?", [], "", START(), { czekam: 1 }); }
    if (/^(pokaz )?wiecej$/.test(q)) { zerujStan(); return o("Mogę też to:", [], "", START2(), { czekam: 1 }); }
    if (STAN || KST) return null;
    if (r === "klient" || r === "login") {
      if (/^(jestem |jako )?(klient|klientem|klientka|klientke)$/.test(q)) { zmienRole(false); return znajdz(); }
      if (/^(jestem |jako |mam |prowadze )?(salon|salonem|salonu|z salonu|wlasciciel\w*( salonu)?|fryzjerem|fryzjerka|kosmetyczka)$/.test(q) && (r === "login" || !/^kosmetyczka$/.test(q))) { zmienRole(true); return powit(); }
    }
    if (r === "klient" && (m = /^inny dzien (.+)$/.exec(q))) return naKiedy(m[1]);
    if (r === "klient" && /^(znajdz|szukaj|pokaz)( mi)?( wolny| wolne)? termin(y|u)?$/.test(q)) return znajdz();
    if (r === "login" && /^(tak )?(mam( juz)? konto|zaloguj( mnie| sie)?|logowanie|tak)$/.test(q)) return otworzKonto("login");
    if (r === "login" && /^((nie )?nie mam( jeszcze)?( konta)?|nie|zaloz konto|(chce )?zalozyc konto)$/.test(q)) return otworzKonto("register");
    return null;
  }
  function dzwWl() { try { return !!(JSON.parse(localStorage.getItem("flm_ntf") || "{}") || {}).on; } catch (x) { return true; } }
  /* po załatwionej sprawie, najwyżej raz na rozmowę: rzecz, z której salon jeszcze nie korzysta; ta sama nie wraca przez 30 dni */
  var RADA = false;
  function porada(r) {
    if (RADA || r.nw || r.zamknij) return; var s = A.salon(), M = {}, x; if (!s || s.approved === false) return; try { M = JSON.parse(localStorage.getItem("flm_kot_rady") || "{}") || {}; } catch (y) { }
    x = [["ceny", !A.noPrice(s) && !(s.services || []).length, "Nie masz jeszcze cennika. Klienci chętniej rezerwują, gdy znają cenę.", { t: "Dodaj usługę", q: "dodaj usługę" }],
      ["rez", !s.booking, "Masz wyłączone rezerwacje w aplikacji. Klienci mogą tylko dzwonić albo pisać SMS. Włączyć?", { t: "Włącz rezerwacje", q: "włącz rezerwacje" }],
      ["dzw", !dzwWl(), "Masz wyłączone powiadomienia. Nie dowiesz się od razu, że ktoś chce się umówić.", null, idz("dzwonek", "Włącz powiadomienia")],
      ["foto", !(s.photos || []).length, "Nie masz jeszcze zdjęć. Salon ze zdjęciami łatwiej zauważyć.", null, idz("profil", "Dodaj zdjęcia")]].filter(function (y) { return y[1] && !(M[y[0]] > Date.now() - 2592e6); })[0]; if (!x) return;
    RADA = true; M[x[0]] = Date.now(); try { localStorage.setItem("flm_kot_rady", JSON.stringify(M)); } catch (y) { }
    r.h += '<div class="mk-rada"><p>💡 ' + x[2] + "</p>" + (x[4] || "") + "</div>"; if (x[3]) r.p = [x[3]].concat((r.p || []).slice(0, 3));
  }
  function zerujStan() { STAN = KST = AIP = null; KOL = []; }
  /* przyciski z dniami i godzinami pracy salonu */
  var DNIP = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"];
  function dniS() { var l = [], s = A.salon(); for (var i = 0; i < 7 && l.length < 5; i++) { var ds = A.dateOf(i); if (A.closedOn(s, ds) || i === 0 && !godzS(0).length) continue; l.push(i === 0 ? "Dziś" : i === 1 ? "Jutro" : DNIP[new Date(ds + "T12:00").getDay()]); } return l; }
  function godzS(d) { var s = A.salon(), l = [], h = s && !A.closedOn(s, A.dateOf(d)) && A.hoursOn(s, A.dateOf(d)); if (h) for (var m = Math.ceil(h.a / 60) * 60; m <= h.b - 30; m += 60) if (d > 0 || m > A.nowMin()) l.push(A.fromMin(m)); return l.length > 12 ? l.filter(function (x, i2) { return i2 % 2 === 0; }) : l; }
  /* ---- wspólne dla ról: grzeczności, bezokoliczniki i „zrób to za mnie” ---- */
  var BEZOK = { odwolac: "odwołaj", zrezygnowac: "zrezygnuj", anulowac: "anuluj", zamknac: "zamknij", usunac: "usuń", skasowac: "usuń", wycofac: "wycofaj", dodac: "dodaj", opublikowac: "opublikuj", wystawic: "wystaw", napisac: "napisz", odpisac: "odpisz", wyslac: "wyślij", przeczytac: "przeczytaj", przyjac: "przyjmij", potwierdzic: "potwierdź", zatwierdzic: "zatwierdź", odrzucic: "odrzuć", zarezerwowac: "zarezerwuj", umowic: "umów mnie", zapisac: "zapisz mnie", przesunac: "przesuń", przelozyc: "przełóż", przeniesc: "przesuń", zmienic: "zmień", zwolnic: "zwolnij", zajac: "zajmij", otworzyc: "otwórz", zaproponowac: "zaproponuj", wlaczyc: "włącz", wylaczyc: "wyłącz", pokazac: "pokaż", sprawdzic: "pokaż", znalezc: "szukam", szukac: "szukam" };
  function prosto(t, pyt) {
    var s = String(t).trim(), p;
    do { p = s; s = s.replace(/^(?:a|to|no|ale|hej|cześć|minutku?|proszę(?: cię)?|prosze(?: cie)?)[\s,]+(?=\S)/i, "").replace(/^jestem\s+(?:już\s+)?(?:klientem|klientką|klientka|zalogowan\S*(?:\s+jako\s+\S+)?)\s*(?:,|i|a|oraz|więc)?\s+(?=\S)/i, "").replace(/^(?:czy\s+)?(?:możesz|mozesz|mógłbyś|moglbys|mogłabyś|potrafisz|umiesz)\s+(?:mi\s+|za mnie\s+|dla mnie\s+)?(?=\S)/i, "").replace(/^(?:chcę|chce|chciałbym|chciałabym|chcialbym|chcialabym|muszę|musze|chciałam|chciałem)\s+(?=\S)/i, ""); if (pyt) s = s.replace(/^(?:jak|gdzie|kiedy|czy)\s+(?:mogę|moge|mam|można|mozna|da się|da sie)?\s*(?=\S)/i, ""); } while (s !== p);
    var m = /^(?:się\s+|sie\s+)?(\S+)([\s\S]*)$/.exec(s), b = m && BEZOK[norm(m[1])]; return b ? b + m[2].replace(/^\s+(się|sie|mnie)(?=\s|$)/i, "") : s;
  }
  var OSTQ = "", DOK = "";
  async function rola0(t) {
    if (A.rola() !== "login" && !STAN && !KST && !ZAI && !zwykle(t)) { if (!TRYB) await Promise.race([tryb(), new Promise(function (f) { setTimeout(f, 1500); })]); if (trybR() === "ai" && zgodaAI() !== "0" && STAI) { var w = await najpierwAI(t); if (w) return w; } }
    return automat(t);
  }
  async function zapytaj1(t) {
    if (STAN && STAN.typ === "pyt" || KST && KST.typ === "pyt") return rola0(t);
    var s = prosto(t), q = norm(s);
    if (/^(to )?(zrob|zrobic|zrobisz|zalatw|zalatwic|wykonaj|wykonac)( to| tak)?( za mnie| dla mnie| ty| sam| prosze| teraz)*$/.test(q) && !STAN && !KST) {
      var c = OSTQ ? prosto(OSTQ, true) : ""; if (!c || norm(c) === norm(OSTQ)) return o("Chętnie. Powiedz, co mam zrobić, na przykład:", [], "", START());
      OSTQ = ""; return rola0(c);
    }
    if (!TAK.test(q) && !NIE.test(q)) OSTQ = t; return rola0(PYT.test(norm(t)) && !/^(czy )?(mozesz|moglbys|moglabys)/.test(norm(t)) ? t : s);
  }

  /* zdania, przy których AI nic nie wnosi: jedno słowo, grzeczności, pytania o kotka, dotknięte podpowiedzi */
  function zwykle(t) { var q = norm(t); return PRZYC || q.split(" ").length < 2 || TAK.test(q) || NIE.test(q) || /^(dziekuj|dzieki|czesc|hej|dzien dobry|dobry wieczor|cofnij)\b/.test(q) && q.split(" ").length < 4 || /co (umiesz|potrafisz)/.test(q) || JA.some(function (x) { return x[0].test(q); }) || /\bai\b|sztuczn\w* intelig/.test(q); }
  /* v206: „dodaj jutro o 17 strzyżenie i zamknij sobotę” = dwie osobne sprawy. Dzielimy tylko przed słowem-poleceniem,
     a treści wiadomości (napisz, odpisz …) nie dzielimy nigdy. */
  var CZAS_P = /^(prosze )?(dodaj|opublikuj|wystaw|zamknij|otworz|usun|skasuj|przesun|przenies|przeloz|zajmij|zwolnij|zapisz|wpisz|potwierdz|zatwierdz|odrzuc|odwolaj|anuluj|zmien|ustaw|podnies|obniz|wlacz|wylacz|napisz|odpisz|pokaz|przeczytaj|zaproponuj)\b/;
  function podziel(t) {
    var cz = [], od = 0, re = /(?:[,;.]\s*|\s)(?:(?:i|oraz|a|potem|następnie|później|jeszcze)\s+)+|[,;.]\s+/gi, m, l;
    while ((m = re.exec(t))) { l = norm(prosto(t.slice(od, m.index))); if (/^(minutku? )?(napisz|odpisz|odpowiedz|przekaz|powiedz|wyslij)\b/.test(l)) break; if (CZAS_P.test(norm(t.slice(m.index + m[0].length))) && (CZAS_P.test(l) || /^(mam wolne|urlop)\b/.test(l))) { cz.push(t.slice(od, m.index).trim()); od = m.index + m[0].length; } }
    cz.push(t.slice(od).trim()); return cz.slice(0, 5);
  }
  async function zapytaj0(t) {
    var q = norm(t), P = STAN || KST, w, r;
    if (/^((ukryj|schowaj|wylacz)( tego| mi)? (asystenta|kotka|minutka|kota)|(ukryj|schowaj) sie|nie chce (tego )?(asystenta|kotka|minutka|kota))$/.test(q)) { STAN = KST = AIP = null; KOL = []; A.ukryj(true); return o("Dobrze, chowam się. Gdy będę potrzebny, dotknij palety „Wygląd” na górze i wybierz „Pokaż” przy asystencie. 🐾", [], "", [{ t: "Jednak zostań", q: "pokaż asystenta" }]); }
    if (/^(pokaz|przywroc|wlacz) (asystenta|kotka|minutka)$/.test(q)) { A.ukryj(false); return o("Miau, zostaję! 🐾", [], "", START()); }
    if (/^(wlacz|wylacz) (ai|a i|sztuczna inteligencje)$/.test(q)) { STAN = KST = AIP = null; KOL = []; if (/^wy/.test(q)) { zgodaAI("0"); return o("AI wyłączone. Działam dalej sam. Włączysz ją słowami „włącz AI”."); } await tryb(); if (trybR() === "auto") return o("Tutaj AI jest teraz wyłączona dla wszystkich. Działam sam."); zgodaAI("2"); return o("AI włączone. " + (trybR() === "ai" ? "Pomoże mi rozumieć Twoje zdania." : "Zapytam ją tylko wtedy, gdy sam czegoś nie zrozumiem."), [AI_CO()]); }
    if (!(P && P.typ === "potw") && (w = prowadz(q))) return w;
    if (P && P.nie && NIE.test(q)) { STAN = KST = null; return P.nie(); }
    if (!P || P.typ === "potw" && !TAK.test(q) && !NIE.test(q) && !(P.sl && q === P.sl)) KOL = [];
    if (AIP && !(A.rola() === "salon" && telZd(q))) { var pop = AIP; AIP = null; if (NIE.test(q)) return o("Dobrze, zostawiam."); if (!PRZYC && !P) { r = await pytajAI(pop + ". " + t, true); if (!r) r = await bezAI(t); } }
    var RESZTA = []; if (A.rola() === "salon" && !PRZYC && !(P && P.typ === "pyt")) { RESZTA = podziel(t); t = RESZTA.shift(); if (RESZTA.length) q = norm(t); }
    var tylkoTu = false; if (A.rola() === "salon") { try { TELB = (await A.wizyty()).map(function (v) { return { nick: v.name }; }); } catch (x) { TELB = []; } tylkoTu = telZd(q) || TEL_JAK.test(q) || telOsoba(q).length > 0 || !!(P && P.plan && P.plan.imie !== undefined); }
    if (!r) r = tylkoTu ? await bezAI(t) : await zapytaj1(t);
    /* kolejne sprawy z tego samego zdania: następna dopiero, gdy poprzednia jest załatwiona */
    if (RESZTA.length) { KOL = KOL.concat(RESZTA.map(function (x) { return { sam: x }; })); if (!r.nw) r.h = '<p class="mk-pr">Dwie sprawy? Robię po kolei.</p>'.replace("Dwie sprawy?", "Sprawy: " + (RESZTA.length + 1) + ".") + r.h; }
    var BYLO = !!(P && P.typ === "potw" && (TAK.test(q) || P.sl && q === P.sl));
    while (KOL.length && !STAN && !KST && !AIP && !r.nw) { w = KOL.shift(); w = w.sam ? await bezAI(w.sam) : await wykonajAI(w); if (w.nw) { KOL = []; break; } r = Object.assign({}, w, { h: r.h + w.h, mow: w.mow ? naGlos(r.h) + " " + w.mow : "" }); }
    if (BYLO && !STAN && !KST && !KOL.length && A.rola() === "salon") porada(r);
    if (!P && !tylkoTu && !/:/.test(t) && q) { HIS.push(t.slice(0, 200)); HIS = HIS.slice(-3); } return r;
  }

  /* ================= OKNO ================= */
  /* v204: ciemny motyw – kolory z aplikacji (--fg, --surface, --accent …), klasa .ciem ustawiana w motyw() */
  var CIEMNY = ".mk.ciem{--bg:var(--abg);--ink:var(--fg);--mut:var(--muted);--line:var(--aln);color-scheme:dark}.ciem .mk-b.on,.ciem .mk-f{background:var(--surface)}.ciem .mk-b.ja{background:var(--accent);color:var(--accent-fg)}.ciem .mk-f input{background:var(--abg);border-color:var(--line-strong)}.ciem .mk-f input::placeholder{color:var(--muted)}.ciem .mk-c button:not(.g),.ciem .mk-mini:not(.g),.ciem .mk-cyt,.ciem .mk-st,.ciem .mk-f .mk-mik:not(.rec) svg{background:var(--soft);color:var(--accent-ink)}.ciem .mk-cyt{color:var(--fg)}.ciem .mk-zap{background:none;border-color:var(--line-strong);color:var(--accent-ink)}.ciem .mk-link{color:var(--accent-ink)}.ciem .mk-st.tak{background:#124a2b;color:#b9f3cf}.ciem .mk-st.moze{background:#4d3a0a;color:#ffe29a}.ciem .mk-st.nie{background:var(--soft);color:var(--muted)}.ciem .mk-uw{background:#46360f;color:#ffe9b0}.ciem .mk-uw a:not(.mk-tel){color:#ffe9b0}.ciem .mk-kr i{background:var(--accent)}";
  var STYL = ":host{all:initial;--abg:var(--bg);--aln:var(--line);font-family:Poppins,system-ui,-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif}*{box-sizing:border-box}[hidden]{display:none!important}.mk{--p1:#4c1d95;--p2:#7c3aed;--pink:#db2777;--or:#f97316;--gold:#fde047;--bg:#f6f3fb;--ink:#1e1b2e;--mut:#5f5a75;--line:#e7e2f1;font-size:16px;line-height:1.5}button,input{font-family:inherit}\n.mk{width:min(100vw,460px);max-width:none;height:min(720px,92vh);max-height:none;margin:auto;padding:0;border:0;border-radius:24px;background:var(--bg);color:var(--ink);overflow:hidden;box-shadow:0 24px 70px rgba(20,5,50,.45)}\n.mk[open]{display:flex;flex-direction:column}\n.mk::backdrop{background:rgba(25,10,55,.6)}\n.mk-g{display:flex;align-items:center;gap:10px;padding:8px 8px 0 16px;background:linear-gradient(120deg,var(--p1),var(--p2) 70%,var(--pink));color:#fff;font-size:1.12rem}\n.mk-g img{align-self:flex-end;width:36px;height:auto}\n.mk-g b{flex:1}\n.mk-x{width:48px;height:48px;border:0;border-radius:50%;background:none;color:#fff;font-size:1.15rem;cursor:pointer}\n.mk-l{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 14px;display:flex;flex-direction:column;gap:12px;position:relative}\n.mk-b{max-width:94%;border-radius:20px;padding:11px 14px;line-height:1.4;overflow-wrap:anywhere}\n.mk-b.on{align-self:flex-start;background:#fff;border:1px solid var(--line);border-bottom-left-radius:6px;min-width:120px}\n.mk-b.ja{align-self:flex-end;background:var(--p1);color:#fff;border-bottom-right-radius:6px}\n.mk-b p{margin:0}.mk-b p+p{margin-top:10px}\n.mk-b ul{list-style:none;margin:8px 0 0;padding:0}\n.mk-k{padding:10px 0;border-top:1px solid var(--line)}\n.mk-k b{display:block;font-size:1rem}.mk-k small{display:block;color:var(--mut);font-size:.88rem}\n.mk-st{float:right;margin:0 0 2px 10px;padding:2px 10px;border-radius:99px;background:#efeaf8;color:var(--p1);font-size:.83rem;font-weight:700}\n.mk-st.tak{background:#d9f5e3;color:#0b5a2d}.mk-st.moze{background:#fff0c2;color:#6b4300}.mk-st.nie{background:#eeedf2;color:#565168}\n.mk-w a{display:block;color:inherit;text-decoration:none}\n.mk-dol{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}\n.mk-tel{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:99px;background:#12733a;color:#fff;font-weight:700;text-decoration:none;white-space:nowrap}\n.mk-uw{margin-top:10px!important;padding:9px 12px;border-radius:12px;background:#fff6dc;color:#4f3500;font-size:.88rem}\n.mk-uw .mk-tel{min-height:34px;padding:0 11px;margin-left:3px;font-size:.88rem}\n.mk-uw a:not(.mk-tel){color:#4f3500;font-weight:700;display:inline-block;padding:4px 2px}\n.mk-link{display:flex;align-items:center;min-height:44px;margin-top:4px;color:var(--p1);font-weight:700;text-decoration:none}\n.mk-dol .mk-link{margin:0}\n.mk-zap{display:block;min-height:44px;margin-top:10px;padding:0 14px;border:1px solid var(--p2);border-radius:99px;background:#fff;color:var(--p1);font:inherit;font-weight:700;cursor:pointer}\n.mk-c{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.mk-c button{min-height:44px;padding:6px 15px;border:0;border-radius:99px;background:#efeaf8;color:var(--p1);font:inherit;font-weight:700;font-size:.93rem;text-align:left;cursor:pointer}\n.mk-pr{color:var(--mut);font-size:.82rem}\n.mk-f{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line)}\n.mk-f input{flex:1;min-width:0;height:50px;padding:0 17px;border:1.5px solid #8d85a5;border-radius:99px;background:#fff;color:var(--ink);font:inherit;font-size:1rem}\n.mk-f button svg{flex:none;border-radius:50%;background:#fde047;fill:#3b0764}.mk-f button{flex:none;padding:0 0 0;border:0;background:none;cursor:pointer}.mk-f button svg{display:block;width:50px;height:50px;padding:12px}\n.mk-kr{display:inline-flex;gap:5px;padding:5px 0}.mk-kr i{width:8px;height:8px;border-radius:50%;background:var(--p2);animation:mkkr 1s infinite alternate}.mk-kr i:nth-child(2){animation-delay:.2s}.mk-kr i:nth-child(3){animation-delay:.4s}\n@keyframes mkkr{from{opacity:.25}to{opacity:1}}\n.mk-uk{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.mk :focus-visible{outline:3px solid var(--or);outline-offset:2px}\n@media(max-width:639px){.mk{width:100%;height:100dvh;margin:0;inset:0;border-radius:0}}\n@media(prefers-reduced-motion:reduce){.mk-kr i{animation:none}}\n.mk-f .mk-mik svg{background:#efeaf8;color:var(--p1);fill:currentColor}.mk-f .mk-mik.rec svg{background:#c81e3a;color:#fff;animation:mkmik 1s infinite alternate}@keyframes mkmik{from{box-shadow:0 0 0 0 rgba(200,30,58,.45)}to{box-shadow:0 0 0 7px rgba(200,30,58,.12)}}@media(prefers-reduced-motion:reduce){.mk-f .mk-mik.rec svg{animation:none}}.mk-f input{padding:0 14px}.mk-w .mk-st{float:none;display:inline-block;margin:0 0 4px}\n.mk-x[hidden]{display:none}.mk-link{border:0;background:none;padding:0;font:inherit;font-weight:700;cursor:pointer;text-align:left}.mk-c button.g,.mk-mini.g{background:#12733a;color:#fff}.mk-mini{min-height:44px;padding:0 14px;border:0;border-radius:99px;background:#efeaf8;color:var(--p1);font:inherit;font-weight:700;font-size:.92rem;cursor:pointer}.mk-cyt{margin:4px 0;padding:11px 14px;border-radius:14px;background:#efeaf8;font-size:1.02rem}.mk-b b.mk-w8{font-weight:500}.mk-b li.mk-uw{list-style:none}.mk-g .mk-x{font-size:1.2rem}.mk-op{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:64px;height:54px;padding:0 2px;border-radius:12px;font-weight:600;line-height:1.12}.mk-g .mk-op{font-size:11.5px}.mk-op i{font-style:normal;font-size:19px;line-height:1.1}.mk-g{gap:4px;min-height:62px}.mk-g img{margin-right:4px}@media(max-width:350px){.mk-op{width:56px}.mk-g{padding-left:8px}}.mk-f .mk-mik{display:flex;align-items:center;gap:7px;height:50px;padding:0 16px 0 12px;border-radius:99px;background:var(--p1);color:#fff}.mk-f .mk-mik b{font:inherit;font-weight:700;font-size:1rem}.mk-f .mk-mik svg{width:26px;height:26px;padding:0;background:none!important;color:inherit!important;border-radius:0}.mk-f .mk-mik.rec{background:#c81e3a;animation:mkmik 1s infinite alternate}.mk-f .mk-mik.rec svg{animation:none}@media(prefers-reduced-motion:reduce){.mk-f .mk-mik.rec{animation:none}}.mk-c button{min-height:48px;font-size:1rem;padding:6px 17px}.mk-b.on:has(.mk-st){width:94%}.mk-rada{margin-top:12px;padding:10px 12px;border-radius:14px;background:#fff6dc;color:#4f3500}.mk-rada .mk-link{color:#4f3500;text-decoration:underline}.ciem .mk-rada{background:#46360f;color:#ffe9b0}.ciem .mk-rada .mk-link{color:#ffe9b0}.mk-b p.mk-pr{margin-bottom:8px}.mk-b li.mk-pr{padding:0;font-size:.92rem}.ciem .mk-f .mk-mik:not(.rec){background:var(--accent);color:var(--accent-fg)}" + CIEMNY, KS = ":host{display:block}*{box-sizing:border-box}.w{display:flex;align-items:center;gap:6px;max-width:560px;margin:0 auto;font-size:16px;line-height:1.3;text-align:left}\n.kot{flex:none;width:104px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.kot img{display:block;width:100%;height:auto;transform-origin:50% 100%}.kot.hop img{animation:h .7s ease-out}\n@keyframes h{0%{transform:scale(1.06,.9)}35%{transform:translateY(-18px) scale(.97,1.04)}65%{transform:translateY(0) scale(1.05,.93)}100%{transform:none}}\n.ch{position:relative;flex:1;min-width:0;padding:12px;border-radius:20px;background:var(--tlo,#fff);color:#1e1b2e;box-shadow:0 2px 4px rgba(20,10,40,.06),0 6px 18px rgba(20,10,40,.12)}:host([tlo]) .ch{box-shadow:none}\n.ch::before{content:\"\";position:absolute;left:-9px;top:50%;margin-top:-9px;border:9px solid transparent;border-left:0;border-right-color:var(--tlo,#fff)}\np{margin:0 0 9px 3px;font-weight:700;font-size:16px;line-height:1.3}\n.r{display:flex;gap:7px}.pole{flex:1;min-width:0;height:48px;padding:0 14px;border:1.5px solid #8d85a5;border-radius:99px;background:#fff;color:#5a556e;font:inherit;font-size:15px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:text}\n.mik{flex:none;width:48px;height:48px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:var(--kol,#4c1d95);color:#fff;cursor:pointer}.mik svg{width:25px;height:25px;fill:currentColor}\n:focus-visible{outline:3px solid #f97316;outline-offset:2px}@media(max-width:350px){.kot{width:82px}.ch{padding:10px}.pole{padding:0 11px;font-size:14px}}@media(prefers-reduced-motion:reduce){.kot.hop img{animation:none}}.w.s .kot{width:88px}@media(max-width:350px){.w.s .kot{width:70px}}", MIKR = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var H = document.createElement("div"), R = H.attachShadow({ mode: "open" }), $ = function (i) { return R.getElementById(i); };
  R.innerHTML = "<style>" + STYL + '</style><dialog class="mk" id="mk" aria-label="Minutek, asystent"><div class="mk-g"><img src="minutek-stoi.webp" alt="" width="34" height="48"><b>Minutek</b><button type="button" class="mk-x mk-op" id="nowa"><i aria-hidden="true">↺</i>Od początku</button><button type="button" class="mk-x mk-op" id="gl" aria-pressed="false"></button><button type="button" class="mk-x" id="zam" aria-label="Zamknij">✕</button></div><div class="mk-l" id="mkL" role="log" aria-live="polite" tabindex="0" aria-label="Rozmowa"></div><form class="mk-f"><input id="mkQ" type="text" enterkeyhint="send" autocomplete="off" maxlength="600" aria-label="Polecenie albo pytanie" placeholder="Napisz…"><button type="button" class="mk-mik" id="mkMik" aria-pressed="false">' + MIKR + '<b>Mów</b></button><button type="submit" aria-label="Wyślij"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-5 16-3.5-6.5z"/></svg></button></form></dialog>';
  document.body.appendChild(H);
  var D = $("mk"), L = $("mkL"), Q = $("mkQ"), otw = false, PCH = false, POLK = 0, NR = 0, rolaOkna = "";
  function motyw() { D.classList.toggle("ciem", document.documentElement.getAttribute("data-theme") === "dark"); } motyw();
  try { new MutationObserver(motyw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); } catch (x) { }
  /* czytanie na głos */
  var GLOS; try { GLOS = localStorage.getItem("flm_kot_glos"); } catch (x) { } if (GLOS !== "0" && GLOS !== "1") GLOS = "auto"; var MA = "speechSynthesis" in window;
  function glPaint() { var b = $("gl"); b.hidden = !MA; b.innerHTML = GLOS === "0" ? '<i aria-hidden="true">🔇</i>Nie czytam' : '<i aria-hidden="true">🔊</i>Czytam na głos'; b.setAttribute("aria-pressed", GLOS !== "0"); b.title = GLOS === "0" ? "Włącz czytanie odpowiedzi" : "Wyłącz czytanie odpowiedzi"; } glPaint();
  $("gl").addEventListener("click", function () { GLOS = GLOS === "0" ? "1" : "0"; try { localStorage.setItem("flm_kot_glos", GLOS); } catch (x) { } if (GLOS === "0" && MA) speechSynthesis.cancel(); glPaint(); });
  function czytajGlos(t, potem) {
    if (!MA || GLOS === "0") return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/[🐾→„”]/gu, " ").replace(/–/g, " do ").slice(0, 420)); u.lang = "pl-PL"; var v = speechSynthesis.getVoices().filter(function (x) { return /^pl/i.test(x.lang); })[0]; if (v) u.voice = v; if (potem) u.onend = potem; speechSynthesis.speak(u); } catch (x) { }
  }
  function babel(h, kl) { var d = document.createElement("div"); d.className = "mk-b " + kl; d.innerHTML = h; L.appendChild(d); return d; }
  function chipy(p) { return p && p.length ? '<div class="mk-c">' + p.map(function (x) { return '<button type="button"' + (x.g ? ' class="g"' : "") + ' data-q="' + e(x.q || x) + '">' + e(x.t || x) + "</button>"; }).join("") + "</div>" : ""; }
  var KOLEJ = Promise.resolve();
  function zapytaj(t, glosem, przycisk) {
    t = String(t).trim(); if (!t) return KOLEJ; var nr = ++NR; babel(e(t), "ja"); var b = babel('<span class="mk-kr"><i></i><i></i><i></i></span><span class="mk-uk">Chwileczkę</span>', "on"); L.scrollTop = L.scrollHeight;
    /* stare podpowiedzi znikają, zostają tylko te pod ostatnią odpowiedzią */ L.querySelectorAll(".mk-c").forEach(function (x) { x.remove(); });
    KOLEJ = KOLEJ.then(function () { PRZYC = !!przycisk; return zapytaj0(t); }).catch(function (x) { STAN = null; if (window.console) console.warn("kotek", x); return o("Coś się nie udało. Sprawdź internet i spróbuj jeszcze raz.", [], "", []); }).then(function (r) {
      if (!(r.p && r.p.length) && !STAN && !KST && !r.zamknij) r.p = ["Inna sprawa"];
      b.innerHTML = r.h + (nr === NR ? chipy(r.p) : ""); if (nr === NR) L.scrollTop = Math.min(L.scrollHeight, b.offsetTop - L.offsetTop - 64);
      if (glosem || GLOS === "1") czytajGlos((r.mow || naGlos(r.h)) + (glosem && r.czekam && !r.mow && r.p.length < 7 ? ". Do wyboru: " + r.p.map(function (x) { return x.t || x; }).join(", ") + "." : ""), glosem && r.czekam ? function () { if (otw && !rec) mow(true); } : null); if (glosem && r.czekam && (!MA || GLOS === "0")) setTimeout(function () { if (otw && !rec) mow(true); }, 400); if (r.zamknij) setTimeout(function () { zamknijOkno(); }, 500);
    }); return KOLEJ;
  }
  /* mikrofon */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, slowaR = "", sam = false;
  function mik(on) { var b = $("mkMik"); b.classList.toggle("rec", on); b.setAttribute("aria-pressed", on); b.querySelector("b").textContent = on ? "Gotowe" : "Mów"; Q.placeholder = on ? "Słucham…" : "Napisz…"; }
  function cisza() { if (!rec) return; var r = rec; rec = null; r.onend = r.onresult = r.onerror = null; try { r.abort(); } catch (x) { } mik(false); }
  function koniec(r) { if (rec !== r) return; rec = null; mik(false); if (slowaR) { Q.value = ""; zapytaj(slowaR, true); } }
  function powiedz(t) { babel("<p>" + t + "</p>", "on"); L.scrollTop = L.scrollHeight; }
  function mow(auto) {
    if (rec) { var s = rec; try { s.stop(); } catch (x) { } setTimeout(function () { koniec(s); }, 1500); return; } if (MA) try { speechSynthesis.cancel(); } catch (x) { }
    if (!SR) { Q.focus(); powiedz("Ta przeglądarka nie rozpoznaje mowy. Użyj mikrofonu na klawiaturze."); return; } var r = rec = new SR(); slowaR = ""; sam = auto === true; r.lang = "pl-PL"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = function (x) { var t = ""; for (var i = 0; i < x.results.length; i++) t += x.results[i][0].transcript; slowaR = t.trim(); Q.value = slowaR; };
    r.onerror = function (x) { if (x.error === "aborted") return; slowaR = ""; if (sam) return; powiedz(/not-allowed/.test(x.error) ? "Nie mam zgody na mikrofon. Włącz ją w ustawieniach przeglądarki dla tej strony albo napisz polecenie." : x.error === "no-speech" ? "Nic nie usłyszałem. Dotknij mikrofonu i spróbuj jeszcze raz." : "Mikrofon teraz nie działa. Napisz polecenie albo użyj mikrofonu na klawiaturze."); };
    r.onend = function () { koniec(r); }; Q.value = ""; Q.blur(); try { r.start(); mik(true); } catch (x) { rec = null; mik(false); if (!sam) Q.focus(); }
  }
  function wys() { var v = window.visualViewport; if (v && otw && innerWidth < 640) { D.style.height = v.height + "px"; D.style.top = v.offsetTop + "px"; } else D.style.height = D.style.top = ""; }
  function pokazPowit() { var r = powit(); babel(r.h + chipy(r.p), "on"); }
  function odNowa() { NR++; cisza(); if (MA) try { speechSynthesis.cancel(); } catch (x) { } zerujStan(); OSTQ = DOK = ""; OST = COFNIJ = null; HIS = []; L.innerHTML = ""; L.scrollTop = 0; pokazPowit(); }
  $("nowa").addEventListener("click", odNowa);
  function otworz(pisz) {
    if (otw) return; otw = true; tryb(); var ro = A.rola(); var kt = A.kto() + "|" + (A.zalogowany() ? A.nick() : ""), bylo = L.dataset.kto; L.dataset.kto = kt; if (rolaOkna !== ro || bylo && bylo !== kt && bylo.indexOf("nikt") !== 0) { L.innerHTML = ""; OSTQ = DOK = ""; KST = AIP = null; HIS = []; KOL = []; delete L.dataset.ps; delete L.dataset.of; STAN = OST = COFNIJ = null; rolaOkna = ro; } if (D.showModal) D.showModal(); else D.setAttribute("open", ""); document.documentElement.style.overflow = "hidden";
    if (!L.firstChild) pokazPowit();
    if (L.firstChild && ro === "klient" && bylo && bylo !== kt && A.zalogowany() && L.children.length > 1) { babel("<p>Miau, " + e(A.nick()) + "! To już Twoje konto.</p>" + chipy(DOK ? [{ t: "Dokończ: " + DOK, q: DOK }].concat(START()) : START()), "on"); DOK = ""; L.scrollTop = L.scrollHeight; }
    if (ro === "klient" && A.zalogowany()) A.mojePr().then(function (l) { var n = (l || []).filter(function (r) { return r.status === "open" && (r.offers || []).length; }), z = n.map(function (r) { return r.id + r.offers.length; }).join(); if (n.length && otw && L.dataset.of !== z) { L.dataset.of = z; babel("<p><b>Salony mają dla Ciebie propozycję:</b></p><ul>" + n.reduce(function (s, r) { return s.concat(kOf(r)); }, []).slice(0, 4).join("") + "</ul>", "on"); L.scrollTop = L.scrollHeight; } }).catch(function () { });
    if (ro === "salon" && !L.dataset.ps) { L.dataset.ps = 1; przyjete().then(function (m) { m = m.filter(kolPrz); if (m.length && otw && rolaOkna === "salon") { babel("<p><b>Klient przyjął Twoją propozycję:</b></p><ul>" + m.slice(0, 3).map(kartaPrz).join("") + "</ul>", "on"); L.scrollTop = L.scrollHeight; } }); pasujace().then(function (m) { if (m.length && otw && rolaOkna === "salon") { var d = babel("<p><b>" + (m.length === 1 ? "Ktoś szuka terminu, a Ty masz wolne okienko:" : "Szukają terminu, a Ty masz wolne okienka: " + m.length) + "</b></p><ul>" + m.slice(0, 3).map(kartaP).join("") + "</ul>", "on"); if (L.children.length === 2) L.insertBefore(d, L.firstChild), L.scrollTop = 0; } }); }
    try { history.pushState(history.state, ""); PCH = true; } catch (x) { } if (pisz) Q.focus(); else D.querySelector("#zam").focus({ preventScroll: true }); wys();
  }
  function zamknijOkno(h) { if (!otw) return; otw = false; cisza(); STAN = null; if (MA) try { speechSynthesis.cancel(); } catch (x) { } if (D.close) D.close(); else D.removeAttribute("open"); document.documentElement.style.overflow = ""; wys(); if (!h && PCH) { POLK = 1; history.back(); } PCH = false; }
  D.addEventListener("cancel", function (x) { x.preventDefault(); zamknijOkno(); });
  D.addEventListener("click", async function (x) {
    if (x.target === D || x.target.closest("#zam")) return zamknijOkno(); var b;
    if ((b = x.target.closest("[data-q]"))) return void zapytaj(b.dataset.q, false, true);
    if ((b = x.target.closest("[data-czat]"))) { zamknijOkno(); return setTimeout(function () { (A.rola() === "klient" ? A.czatK : A.czat)(b.dataset.czat); }, 60); } if ((b = x.target.closest("[data-rez]"))) { zamknijOkno(); return setTimeout(function () { A.rezerwuj(b.dataset.rez); }, 60); }
    if ((b = x.target.closest("[data-kop]"))) { var kb = b, ktx = b.dataset.kop, kk = function (u) { kb.textContent = u ? "Skopiowane ✓" : "Przytrzymaj tekst i skopiuj"; }; try { navigator.clipboard.writeText(ktx).then(function () { kk(1); }, function () { kk(0); }); } catch (y) { kk(0); } return; }
    if ((b = x.target.closest("[data-idz]"))) { var v = b.dataset.idz; zamknijOkno(); setTimeout(function () { if (A.rola() === "admin") return A.admin.idz(v); if (v === "loguj") A.loguj(); else if (v === "trybSalon") A.trybSalon(); else if (v === "trybKlient") A.klient("find"); else if (v === "dzwonek") A.dzwonek(); else if (v === "szukam") A.szukam(); else if (/^(find|all|moje|help)$/.test(v) && A.rola() !== "salon") A.klient(v); else if (A.rola() === "salon") A.idz(v).catch(function () { }); var ap = document.getElementById("app"); if (ap) window.scrollTo(0, ap.offsetTop - 10); }, 60); }
  });
  D.querySelector("form").addEventListener("submit", function (x) { x.preventDefault(); x.stopPropagation(); cisza(); var t = Q.value; Q.value = ""; zapytaj(t); });
  $("mkMik").addEventListener("click", function () { mow(); }); if (window.visualViewport) { visualViewport.addEventListener("resize", wys); visualViewport.addEventListener("scroll", wys); }
  window.addEventListener("popstate", function (x) { if (POLK) { POLK = 0; x.stopImmediatePropagation(); if (A.wstecz) A.wstecz(); return; } if (otw) { PCH = false; zamknijOkno(true); x.stopImmediatePropagation(); if (A.wstecz) A.wstecz(); } }, true);

  /* duży kotek z chmurką */
  /* Co jakiś czas Minutek sam mówi w chmurce, dlaczego warto (najwyżej 4 razy na wizytę) */
  var POWODY = { klient: ["Wolne terminy masz tu w jednym miejscu.", "Nie ma terminu? Wyślę prośbę do salonów.", "Rezerwujesz pod pseudonimem, bez telefonu.", "Jestem za darmo i bez reklam."], login: ["Pusty fotel? Klienci zobaczą Twój wolny termin.", "0 zł prowizji i bez umowy.", "Klienci sami piszą, jakiego terminu szukają."], salon: ["Odwołana wizyta? Powiedz, a dodam wolny termin.", "Zapytaj mnie: kto szuka terminu?", "Możesz do mnie mówić, wszystko potwierdzisz."] };
  var CZASY = window.MINUTEK_CZASY || [15e3, 8e3, 45e3], ILE = 0, KTORY = Math.floor(Math.random() * 12), NAST = Date.now() + CZASY[0];
  function gadaj(h, s, baza) {
    var p = s.querySelector("p"), w = s.querySelector(".w"), kot = s.querySelector(".kot");
    function plan(ms) { setTimeout(powiem, ms || Math.max(500, NAST - Date.now())); }
    /* tylko zdania, które mieszczą się w dwóch wierszach: chmurka nie może zmieniać wysokości strony */
    function miesci(t) { var c = p.cloneNode(); c.textContent = t; c.style.cssText = "position:absolute;visibility:hidden;left:0;top:0;width:" + p.clientWidth + "px"; p.parentNode.appendChild(c); var w1 = c.offsetHeight; c.remove(); return w1 <= Math.max(p.offsetHeight, 44); }
    function wybierz(l) { for (var i = 0; i < l.length; i++) { var t = l[KTORY++ % l.length]; if (miesci(t)) { p.style.minHeight = p.offsetHeight + "px"; return t; } } return ""; }
    function podmien(t) { p.classList.add("zn"); setTimeout(function () { p.textContent = t; p.classList.remove("zn"); }, 250); }
    function powiem() {
      if (!h.isConnected || ILE >= 4) return; var r = h.getBoundingClientRect(), l = POWODY[A.rola()];
      if (!l || otw || document.hidden || !r.height || r.bottom < 60 || r.top > innerHeight - 60 || w.matches(":hover,:focus-within")) return plan(Math.min(CZASY[1], 3000)); if (NAST > Date.now()) return plan();
      var zd = wybierz(l); if (!zd) return; ILE++; NAST = Date.now() + CZASY[1] + CZASY[2]; podmien(zd); kot.classList.remove("hop"); void kot.offsetWidth; kot.classList.add("hop"); setTimeout(function () { podmien(baza); plan(); }, CZASY[1]);
    }
    plan();
  }
  customElements.define("kotek-asystent", class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return; var s = this.attachShadow({ mode: "open" }), sal = this.hasAttribute("salon"), ad = this.hasAttribute("admin");
      s.innerHTML = "<style>p{transition:opacity .25s}p.zn{opacity:0}" + KS + '</style><div class="w' + (sal || ad ? " s" : "") + '"><button type="button" class="kot" aria-label="Porozmawiaj z Minutkiem"><picture><source media="(prefers-reduced-motion: reduce)" srcset="minutek-stoi.webp"><img src="minutek.webp" alt="" width="280" height="402"></picture></button><div class="ch"><p></p><div class="r"><button type="button" class="pole">' + (sal || ad ? "Powiedz, co zrobić…" : "Zapytaj…") + '</button><button type="button" class="mik" aria-label="Mów do Minutka">' + MIKR + "</button></div></div></div>";
      s.querySelector("p").textContent = ad ? "Zapytaj: co nowego?" : sal ? "Dodam termin, potwierdzę rezerwację, odpiszę klientowi." : "Cześć, tu Minutek! Znajdę wolny termin.";
      s.querySelector(".pole").onclick = function () { otworz(true); }; s.querySelector(".mik").onclick = function () { otworz(false); mow(); };
      s.querySelector(".kot").onclick = function () { var m = this; m.classList.remove("hop"); void m.offsetWidth; m.classList.add("hop"); setTimeout(function () { otworz(false); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 450); };
      gadaj(this, s, s.querySelector("p").textContent);
    }
  });
  window.KOTEK = { otwarty: function () { return otw || !!POLK; }, otworz: otworz, zapytaj: zapytaj, odp: zapytaj0, test: { poza: pozaTematem, cyfry: cyfry, dni: dni, plan0: plan0, bez: bez } };
})();
