/* Service worker di Giochi di carte: le regole si leggono anche senza rete. */
const CACHE = "giochi-carte-v2";
const ASSETS = [
  "./index.html",
  "./giochi-carte.webmanifest",
  "./font/figtree.woff2",
  "../font/gabarito.woff2",
  "./icone/icon.svg",
  "./icone/icon-192.png",
  "./icone/icon-512.png",
  "./icone/icon-maskable-512.png",
  "./icone/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

// le cache delle altre app stanno sullo stesso sito: si tolgono solo le proprie
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(chiavi => Promise.all(chiavi.filter(k => k.startsWith("giochi-carte-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// la pagina si chiede prima alla rete, così le modifiche arrivano subito;
// caratteri e icone si prendono dalla cache
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) { const copia = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put("./index.html", copia))); }
          return res;
        })
        .catch(() => caches.open(CACHE).then(c => c.match("./index.html")))
    );
    return;
  }
  // se la cache è stata svuotata, quello che arriva dalla rete ci rientra
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) c.put(req, res.clone());
    return res;
  }))));
});
