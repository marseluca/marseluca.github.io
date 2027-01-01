/* Service worker di Impara il portoghese: l'app si apre anche senza rete.
   Se cambia l'elenco dei file si alza il numero di VERSIONE. */
const VERSIONE = "app-portoghese-v1";
const GUSCIO = [
  "./", "./app.js", "./icone.js", "./vocabolario.js", "./verbi.js", "./grammatica.js", "./storie.js", "./frasi.js",
  "./manifest.webmanifest", "./font/figtree.woff2",
  "./icone/icon.svg", "./icone/icon-192.png", "./icone/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE)
    .then(c => c.addAll(GUSCIO.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

// le cache sono comuni a tutto marseluca.github.io: qui si toccano solo le proprie
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("app-portoghese-") && n !== VERSIONE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// prima la rete, così gli aggiornamenti arrivano subito; se tarda o manca, la copia salvata
const fresca = async (req, chiave) => {
  const c = await caches.open(VERSIONE), salvata = await c.match(chiave);
  const rete = fetch(req).then(r => { if (r.status === 200) c.put(chiave, r.clone()).catch(() => {}); return r; });
  if (!salvata) return rete;
  rete.catch(() => {});
  return Promise.race([rete.catch(() => salvata), new Promise(ok => setTimeout(() => ok(salvata), 3500))]);
};

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  if (e.request.mode === "navigate") return e.respondWith(fresca(e.request, "./"));
  if (/\.(js|webmanifest)$/.test(u.pathname)) return e.respondWith(fresca(e.request, e.request));
  e.respondWith(caches.match(e.request).then(pronta => pronta || fetch(e.request)));
});
