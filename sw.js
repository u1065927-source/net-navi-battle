/* Net Navi Battle service worker — Build 56
   App shell only. Battles (PeerJS/WebRTC), Firebase saves and CDN
   libraries are never cached: they always go to the network.
   models/ (optional sculpted Navi) is network-first, cache fallback. */
const CACHE = "net-navi-battle-v56";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./navi.webp",
  "./models/pet.glb"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Only our own origin's shell files; everything else (Firebase,
  // PeerJS broker, CDNs) goes straight to the network.
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes("/models/")) {
    // Build 52: cache-first + background revalidate. Cold start after
    // a while no longer waits on the network for the PET/Navi models
    // (that wait was the glitchy load-in); a replaced model still
    // lands on the next open.
    event.respondWith(
      caches.match(req).then(cached => {
        const network = fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || network;
      })
    );
    return;
  }
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(req.url, { cache: "no-store" }));
    return;
  }
  const isPage = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  if (isPage) {
    // Network-first so a new build lands immediately; cache is the
    // offline fallback (lobby + Practice shell).
    event.respondWith(
      fetch(req.url, { cache: "no-store" })
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Icons/manifest: cache-first, refresh in the background.
  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
