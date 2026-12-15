// Pammy & Jay web counter - offline cache for the installed home screen app
var CACHE = "pammy-jay-web-v1";
var CORE = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png", "./apple-touch-icon.png"];
var FONT_CSS = "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@500;600;700&display=swap";

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(CORE).then(function () {
      // cache the font stylesheet and the font files it references
      return fetch(FONT_CSS).then(function (res) {
        if (!res.ok) return;
        return res.clone().text().then(function (css) {
          var urls = css.match(/https:\/\/fonts\.gstatic\.com\/[^)]+/g) || [];
          return c.put(FONT_CSS, res).then(function () {
            return Promise.all(urls.map(function (u) {
              return fetch(u).then(function (fr) { if (fr.ok) return c.put(u, fr); }).catch(function () {});
            }));
          });
        });
      }).catch(function () {});
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Network first, fall back to cache (so updates show when online, and it still opens offline)
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;
  var isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && (res.ok || res.type === "opaque")) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: sameOrigin }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("./index.html").then(function (h) { return h || caches.match("./"); });
        return Response.error();
      });
    })
  );
});
