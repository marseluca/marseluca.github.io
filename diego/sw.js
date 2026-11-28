/* Service worker di "Diego - Terapie": l'app funziona anche senza rete. */
const CACHE = "diego-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pagina e manifest: prima la rete (così gli aggiornamenti arrivano subito), con la
// cache come rete di sicurezza quando si e' offline. Le icone restano dalla cache.
self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  const html = req.mode === "navigate" || /\.(html|webmanifest|json)$/.test(url.pathname);
  if (html) {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copia = res.clone();
            caches.open(CACHE).then(c => c.put(req.mode === "navigate" ? "./index.html" : req, copia));
          }
          return res;
        })
        .catch(() => caches.match(req.mode === "navigate" ? "./index.html" : req).then(h => h || caches.match("./index.html")))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200) {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(req, copia));
      }
      return res;
    }))
  );
});

// Tocco sulla notifica di un promemoria: porta in primo piano l'app.
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.includes("/diego") && "focus" in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow("./");
  }));
});
