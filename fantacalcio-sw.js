/* L'app Asta Fantacalcio non c'è più. Questo file resta al posto del suo service
   worker solo per chi l'aveva aperta o installata: cancella le copie offline
   e si disinstalla da solo, così non trattiene pagine vecchie. */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomi => Promise.all(nomi.filter(n => n.startsWith("asta-fantacalcio-")).map(n => caches.delete(n))))
      .then(() => self.registration.unregister())
  );
});
