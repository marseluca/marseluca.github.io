/* Service worker della Mappa di Napoli: l'app si apre anche senza rete.
   A ogni modifica del guscio (index.html, lib, icone) si alza il numero di VERSIONE. */
const VERSIONE = "mappa-napoli-v10";
const DATI = "mappa-napoli-dati";   // riquadri, indice e civici: l'indirizzo porta ?v=<data dei dati>
const GUSCIO = [
  "./", "./manifest.webmanifest", "./comune.json", "./icone.json", "./linee.json",
  "./lib/maplibre-gl.js", "./lib/maplibre-gl.css",
  "./lib/barlow-semi-condensed-latin-500-normal.woff2",
  "./lib/barlow-semi-condensed-latin-600-normal.woff2",
  "./lib/barlow-semi-condensed-latin-700-normal.woff2",
  "./icone/icon-192.png", "./icone/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE)
    .then(c => c.addAll(GUSCIO.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

// le cache sono comuni a tutto marseluca.github.io: qui si toccano solo le proprie
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("mappa-napoli-") && n !== VERSIONE && n !== DATI).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

const dallaCache = async (nome, req) => {
  const c = await caches.open(nome), pronta = await c.match(req);
  if (pronta) return pronta;
  const r = await fetch(req);
  if (r.status === 200) c.put(req, r.clone()).catch(() => {});
  return r;
};

// la pagina: prima la rete, così gli aggiornamenti arrivano subito; se tarda o manca, la copia salvata
const pagina = async req => {
  const c = await caches.open(VERSIONE), salvata = await c.match("./");
  const rete = fetch(req).then(r => { if (r.status === 200) c.put("./", r.clone()).catch(() => {}); return r; });
  if (!salvata) return rete;
  rete.catch(() => {});
  return Promise.race([rete.catch(() => salvata), new Promise(ok => setTimeout(() => ok(salvata), 3500))]);
};

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;   // i percorsi passano sempre dalla rete
  e.respondWith(e.request.mode === "navigate" ? pagina(e.request) : dallaCache(u.searchParams.has("v") ? DATI : VERSIONE, e.request));
});

// app installata: la pagina manda l'elenco completo e qui si scarica ciò che manca
self.addEventListener("message", e => {
  if (!e.data?.scarica) return;
  e.waitUntil((async () => {
    const c = await caches.open(DATI), tutti = e.data.scarica.map(u => new URL(u, self.registration.scope).href), voluti = new Set(tutti);
    const ho = new Set();
    for (const r of await c.keys()) voluti.has(r.url) ? ho.add(r.url) : await c.delete(r);
    const mancano = tutti.filter(u => !ho.has(u)); let errori = 0;
    const lavora = async () => { for (let u; (u = mancano.shift());) try { const r = await fetch(u); if (r.status !== 200) throw 0; await c.put(u, r); } catch { errori++; } };
    const nuovi = mancano.length;
    await Promise.all([1, 2, 3, 4].map(lavora));
    e.source?.postMessage({ offline: !errori, nuovi });
  })());
});
