/* Prosty service worker: najpierw sieć, a gdy jej brak, kopia z pamięci. Dzięki temu aplikacja otwiera się też offline. */
var CACHE = "flm-v201";
var SHELL = ["./", "index.html", "style.css", "app.js", "asystent.js", "licznik.js", "minutek.webp", "minutek-stoi.webp", "config.js", "supabase-db.js", "supabase.js?v=2.45.4", "manifest.webmanifest?v=4", "ikona-192.png", "ikona.svg", "kod-qr.svg", "foto-wnetrze.jpg", "foto-wnetrze-m.jpg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); }).catch(function () {}));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* filmy (fragmenty "Range") idą prosto z sieci – bez zapisywania w pamięci */
  if (req.headers.has("range") || /\.mp4$/.test(new URL(req.url).pathname)) return;
  e.respondWith(
    /* pliki aplikacji zawsze sprawdzane na serwerze (bez 10-minutowej pamięci przeglądarki), zdjęcia mogą iść z pamięci */
    (req.mode === "navigate" ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" })
      : /\.(jpe?g|png|webp|svg|woff2)$/.test(new URL(req.url).pathname) ? fetch(req) : fetch(req, { cache: "no-cache" })).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (r) { return r || caches.match("index.html"); });
    })
  );
});

/* Powiadomienia push (dla administratora) */
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Last Minute Radomsko", {
    body: d.body || "",
    icon: "ikona-192.png",
    badge: "ikona-192.png",
    data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if ("focus" in c) { if (c.navigate) { try { c.navigate(url); } catch (x) {} } return c.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
