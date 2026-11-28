# Mappa dei Quartieri di Torino

Applicazione web **single-file** (`quartieri_torino.html`, ~390 KB): mappa interattiva
dei 23 quartieri storici di Torino con layer OSM, luoghi salvati, percorsi, isocrone,
heatmap e meteo. Nata come visualizzatore del dataset aperTO, evoluta in un
"Proximity personale" per orientarsi nei quartieri.

## Vincolo architetturale fondamentale

**Tutto vive in un unico file HTML**: CSS, JS, GeoJSON dei quartieri (inline, ~290 KB),
icone PWA (base64) e manifest (data-URI). Nessuna build, nessuna dipendenza locale.
Va mantenuto così salvo decisione esplicita contraria. Librerie esterne solo via CDN
(cdnjs): Leaflet 1.9.4 + leaflet.heat 0.2.0. Font da Google Fonts (Fraunces + Archivo).

## Dati e servizi esterni (tutti gratuiti, senza API key)

| Servizio | Uso | Endpoint |
|---|---|---|
| Esri / OSM | tile basemap (5 varianti). **Niente CARTO**: da settembre 2026 stampa "API KEY REQUIRED" su ogni tile servita senza chiave. Chiara/Scura usano le Esri Canvas (stile equivalente, senza chiave) che si fermano a z16 → `maxNativeZoom:16` | server.arcgisonline.com, tile.openstreetmap.org |
| Overpass API | tutti i layer POI/linee OSM | overpass-api.de/api/interpreter (POST) |
| Nominatim | geocoding indirizzi (bounded su Torino) + reverse per gli indirizzi dei marcatori tappa (1 req/s, cache di sessione `cacheIndirizzi`) | nominatim.openstreetmap.org |
| OSRM (FOSSGIS) | percorsi multi-tappa piedi/bici/auto | routing.openstreetmap.de/routed-{foot,bike,car} |
| RainViewer | radar precipitazioni (tile overlay) | api.rainviewer.com + tilecache.rainviewer.com |
| Open-Meteo | condizioni attuali (card) | api.open-meteo.com |

Bounding box Torino usato ovunque: `(44.99,7.52,45.15,7.79)` (costante `BBOX`).

## Pattern e convenzioni del codice

- **Lingua**: identificatori, commenti e UI in italiano (`aggiungiLuogo`, `ridisegnaLuoghi`...).
- **`livelloOsm(cfg)`**: loader generico per ogni layer OSM. Gestisce checkbox, download
  Overpass, cache localStorage 30 giorni, timestamp `osm3s.timestamp_osm_base` mostrato
  nel toast, costruzione layer (default `layerGroup` di marker; override con `cfg.costruisci`,
  usato dalle heatmap). I ~30 layer puntuali sono registrati in forma tabellare
  (array di config → `forEach(livelloOsm)`); aggiungere un layer = una riga.
- **Helper**: `estraiPunti(fallback)` (nwr + `out center`), `estraiLinee` (way + `out geom`),
  `estraiLineeRel` (membri di relation), `markerPunto`, `markerLinea`, `creaHeatmap(gradiente)`,
  `coordCentro`. Rendering POI su canvas condiviso `rendOsm`.
- **localStorage** (chiavi principali): `torino_quartieri_luoghi`, `torino_quartieri_liste`,
  `torino_quartieri_gpx`, `toret_osm` e simili per cache layer, `elenco_linee_*`, `linea2_*_*`.
  Ogni scrittura è in try/catch: se la quota sfora, si degrada silenziosamente (rifetch).
- **Coordinate**: quartieri a 6 decimali; linee/GPX a 5. GPX semplificati a ~3000 punti max.
- **Heatmap**: opacità .78 + `mix-blend-mode:multiply` (→ `screen` su basemap scure via
  `body.base-scura`), raggio adattivo allo zoom in `creaHeatmap`, `saturate(1.25)`.
- **Stato di avvio**: nessun filtro attivo (quartieri nascosti, liste spente, gruppoLuoghi
  vuoto sulla mappa). Aggiungere un luogo attiva automaticamente la visibilità della sua lista.

## Struttura UI (shell riscritta, stile app nativa)

- Mappa fullscreen, **niente header né zoom control** (solo gesture). Leaflet vive nel
  div interno `#tela` (non in `#mappa`, che contiene anche FAB/toast/legende): serve per
  la rotazione bussola — `#tela.ruotata` diventa un quadrato 145vmax centrato e ruota via
  CSS `transform` (Leaflet non ruota nativamente). I gesti vengono riportati nel sistema
  locale con `versoLocale` (rotazione inversa): hook `predrag` sul Draggable della mappa
  per la direzione del drag e override di `L.DomEvent.getMousePosition` per pinch/tocchi.
  Restano ruotate le etichette dei marker e l'attribution — compromesso accettato.
- **Posizione e orientamento sono comandi separati.** `btnGps` (in basso a destra) accende
  la posizione live (`watchPosition` ~1 fix/s) e centra la mappa sul punto; se è già attiva
  ricentra soltanto; tocco lungo (`contextmenu`) la spegne. `btnOrienta` (in alto a destra)
  alterna **nord** ↔ **direzione** (`impostaOrientamento`): in direzione la mappa ruota con
  la bussola e compare il badge "N" (`#puntaNord`) lungo i bordi. Bussola:
  `webkitCompassHeading` su iOS (con `requestPermission` da gesto),
  `deviceorientationabsolute` su Android, heading=360−alpha; se non disponibile si torna a
  nord. `sincronizzaBussola()` la tiene accesa se serve a uno dei due (rotazione o freccia).
  La freccia sul punto blu (`.gps-freccia`) è sempre visibile: vive dentro `#tela`, dove il
  nord è sempre in alto, quindi basta ruotarla di `headingCorrente`.
- **Angolo della mappa** = `angoloMappa()`: `rotManuale − heading` in direzione, `rotManuale`
  altrimenti. `rotManuale` viene dalla rotazione a due dita (twist sui touch di `#tela`,
  snap a 0 sotto i 6°); `sincronizzaTela()` accende/spegne `#tela.ruotata` quando serve.
  Il gesto a due dita è **esclusivo**: la prima soglia superata (28 px di pizzico o 11° di
  twist) decide il modo per tutto il gesto; se vince la rotazione, il pinch di Leaflet già
  avviato viene neutralizzato con `mappa.touchZoom._zooming=false` (il suo `_onTouchMove`
  esce subito). Il listener su `#tela` gira prima di quello di Leaflet, che è su `document`.
- **Testo sulla mappa**: etichette e tooltip stanno dentro `#tela` e ruotano con essa, ma
  oltre 90° di rotazione si capovolgono una volta sola (`#tela.capovolta .gira`) per restare
  leggibili. Il flip NON può stare sull'elemento posizionato da Leaflet (né via `transform`,
  che verrebbe sovrascritto, né via la proprietà `rotate`, che compone male con il
  `translate3d` e sposta l'elemento): serve un figlio `.gira`. Per i tooltip lo aggiunge
  un patch di `L.Tooltip.prototype._initLayout` che ridireziona `_contentNode`.
- **Registrazione percorso** (`btnRegistra`, FAB play/stop sopra il FAB percorso):
  `watchPosition` con soglia anti-rumore di 4 m e polilinea rossa live; a stop diventa una
  traccia normale (`tracce`, con `tempi` e `inizio`) nell'elenco tracciati della vista Liste.
  Ogni traccia si esporta in GPX 1.1 con `esportaGpx` (tempi in `<time>`, round-trip
  verificato con l'importatore esistente).
- **Barra inferiore** (mobile: full-width; desktop: pillola flottante centrata) con 3 tab:
  Livelli (`btnMenu`), + Aggiungi (`btnAggiungi`, cerchio rialzato), Liste (`btnLuogo`).
  GPS: bottone flottante in basso a destra sulla mappa (`btnGps`, `.btn-gps-flottante`).
  La vista Percorso non ha un tab: si apre solo dal popup di un luogo (`apriPercorsoVerso`).
- **Scheda unica** `#menu` (mobile: bottom sheet ≤64dvh; desktop: pannello destro 352px)
  con quattro viste: `#vistaLivelli`, `#pannelloAggiungi` (aggiunta luoghi + import GPX),
  `#pannelloLuogo` (liste, export/condividi, righe GPX), `#pannelloRotta`.
  Shell: `apriVista/chiudiVista/toggleVista`, titolo in `#titoloScheda`. Niente X di
  chiusura: su mobile si chiude trascinando in basso testata/maniglia (>70px),
  su desktop ri-cliccando il tab attivo.
- Vista **Livelli**: reset filtri, sezioni richiudibili
  (pattern `.titolo-sez.collass` + `data-corpo` → `.corpo-sez.chiuso`): Quartieri, Mappe di
  densità, Luoghi e verde, Cibo, Negozi, Servizi, Cultura, Trasporti, Linee di trasporto
  (reti complete + linee singole per ref), Mappa base, Meteo.
- Vista **Aggiungi**: nuovo luogo (scelta lista → clic mappa o ricerca Nominatim),
  import GPX (`trkpt`/`rtept`, multi-segmento).
- Vista **Liste**: liste personalizzate con colori (`COLORI_LISTE`), export/import JSON,
  condivisione via URL hash `#dati=base64` (contiene solo i luoghi visibili; chi apre il
  link li vede in un layer temporaneo, senza scrittura in localStorage), righe dei GPX caricati.
- Vista **Percorso**: tappe dinamiche (max 10, OSRM multi-waypoint, dettaglio per tratta),
  profili foot/bike/driving; etichetta permanente a metà tracciato con mezzo, km e durata
  (`.etichetta-rotta`). Ogni tappa è un campo di ricerca incrementale sui luoghi salvati
  + opzione "Posizione attuale" (scelta in `riga.dataset.val`: 'gps' o id luogo).
  Si apre dal FAB percorso (`btnRottaFab`, sopra il GPS: prefill posizione → vuoto) o dal
  popup di un luogo ("Percorso fino a qui": prefill posizione → luogo). A calcolo riuscito
  la scheda si chiude da sola; sulla mappa compaiono marcatori A/B/C… (`.pin-tappa`) con
  etichetta permanente nome+indirizzo (reverse Nominatim asincrono) e il FAB diventa una X
  (`.annulla`) che rimuove tutto e libera le tappe (via `pulisciRotta`).
- Overlay su mappa: `#info` (quartiere selezionato), `#cartaMeteo`, `#pillAnnulla`
  (modalità clic-per-aggiungere), `#toast`.

## Insidie note (bug già pagati)

1. **Overlay su Leaflet**: ogni elemento sovrapposto alla mappa DEVE avere
   `L.DomEvent.disableClickPropagation/ScrollPropagation`, altrimenti rotella e tocchi
   vanno alla mappa (bug storico del menu che non scrollava).
2. **Etichette marker**: i divIcon non interattivi intercettano comunque i click →
   servono `pointer-events:none` (`.etichetta`, `.etichetta-luogo`).
3. **Mai aggiungere un handler `click` che chiama `openPopup()` su un marker con
   `bindPopup`**: l'handler interno di bindPopup interpreta il click come toggle e
   richiude il popup nello stesso frame (verificato con test jsdom in `test_click2.js`).
4. **Escape unicode**: il file contiene sia caratteri reali (…, “ ”) sia escape letterali
   `\u2026` in stringhe JS — attenzione facendo find&replace.
5. `checked=false` via JS non scatena `onchange`: usare `dispatchEvent(new Event('change'))`
   (così funziona il reset filtri).
6. Geolocalizzazione: richiede HTTPS o localhost (Chrome la blocca su `file://`).
7. Dopo modifiche al layout del contenitore mappa: `mappa.invalidateSize()`.
8. Gli id di liste e luoghi sono `Date.now()`: due creazioni nello stesso millisecondo
   collidono. Impossibile dalla UI, ma attenzione nei test programmatici.
9. Test nel Browser pane in background: `requestAnimationFrame` è sospeso e le transizioni
   CSS restano congelate al frame iniziale → `getComputedStyle` su proprietà transizionate
   dà valori "sbagliati" che NON sono bug (verificare con `transition:none`). Inoltre la
   pagina può inizializzarsi con viewport 0×0: Leaflet resta con size 0 (`flyTo` → NaN)
   finché non si chiama `mappa.invalidateSize()`.
10. Open-Meteo multi-località (se mai servisse di nuovo, es. overlay meteo su griglia —
   provati e rimossi perché non piacevano): mappare le risposte per `location_id`/ordine
   di richiesta, MAI per coordinate (vengono snappate alla griglia del modello e due punti
   possono collassare); un array indicizzato male diventa sparso e `some()`/`map()`
   saltano i buchi silenziosamente. leaflet.heat non va usata per campi scalari (è densità).

## Verifiche prima di consegnare

- Sintassi JS: estrarre l'ultimo `<script>` inline e passarlo a `node --check`.
- Cross-check id: ogni `getElementById`/`data-corpo` deve esistere nell'HTML
  (c'è uno script Python che lo fa; rifarlo dopo modifiche strutturali).
- Test click marker: `node test_click2.js` (jsdom + leaflet in node_modules).

## Idee discusse ma NON implementate (backlog)

- Statistiche per quartiere (point-in-polygon sui layer attivi) e classifiche.
- Registrazione traccia GPS live (watchPosition + Wake Lock; limite: niente background web).
- Ottimizzazione ordine tappe (OSRM `/trip`), profilo altimetrico, export GPX dei luoghi.
- Perimetri reali dei parchi (relation multipoligono) invece dei centroidi.
- Service worker per offline/install (richiede file separato → solo quando ospitata).
- Singola linea tram/bus preferita come filtro rapido; note testuali sui luoghi.

## Contesto utente

Luca, Torino. Usa la mappa soprattutto da mobile. Preferisce risposte tecniche concise,
spiegazioni dei trade-off, e capire il *perché* delle scelte. Progetto personale,
volumi di traffico irrisori: le usage policy dei servizi pubblici vanno riviste solo
se la pagina diventa pubblica.
