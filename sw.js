/* Service worker shared by the Fellowship Sheet and the Loremaster's Companion.
   Bump CACHE whenever you change any cached file so phones pick up the new version. */
var CACHE = "fellowship-v22";
var ASSETS = [
  "./",
  "index.html",
  "crimson-pro-latin-400-normal.woff2",
  "crimson-pro-latin-600-normal.woff2",
  "ring.html",
  "ring.webmanifest",
  "ring-icon-192.png",
  "ring-icon-512.png",
  "ring-icon-maskable-512.png",
  "ring-apple-touch.png",
  "uncial-antiqua-latin-400-normal.woff2",
  "loremaster.html",
  "loremaster.css",
  "map-data.js",
  "map.html",
  "live.js",
  "quick-ref.js",
  "qrcode.js",
  "move.js",
  "live-config.js",
  "middle-earth-map.webp",
  "loremaster.webmanifest",
  "cinzel-latin-700-normal.woff2",
  "inter-latin-400-normal.woff2",
  "inter-latin-500-normal.woff2",
  "inter-latin-600-normal.woff2",
  "inter-latin-700-normal.woff2"
];

/* Each file is saved on its own, so one that hasn't been uploaded yet can't stop the rest installing. */
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return fetch(new Request(u, { cache: "reload" })).then(function (res) {
          if (res && res.ok) return c.put(u, res);
        }).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

/* Only tidy up our own old caches: every site on the same github.io address shares this storage. */
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf("fellowship-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Pages: try the network first (so updates arrive), but fall back to the saved copy
   when offline or when the network takes more than 4 seconds. */
function networkFirst(req) {
  return caches.open(CACHE).then(function (cache) {
    var timeout = new Promise(function (_, rej) { setTimeout(rej, 4000); });
    return Promise.race([fetch(req), timeout]).then(function (res) {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(function () {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || cache.match("index.html");
      }).then(function (hit) { return hit || Response.error(); });
    });
  });
}

/* Everything else (icons, fonts): serve the saved copy instantly, refresh it in the background. */
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(function () { return null; });
      return hit || net.then(function (res) { return res || Response.error(); });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(req.mode === "navigate" ? networkFirst(req) : staleWhileRevalidate(req));
});
