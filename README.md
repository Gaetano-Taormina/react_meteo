# React Meteo

App meteo full-stack: frontend React + Vite, server Express che serve la SPA e
un'API REST per le località salvate. Previsioni da [Open-Meteo](https://open-meteo.com)
(API gratuite, senza chiave), geocoding incluso.

## Funzionalità

- Ricerca città con debounce (geocoding Open-Meteo) e messaggi espliciti per
  ricerca in corso, errore di rete e nessun risultato
- Meteo attuale + previsioni fino a 14 giorni, con dettaglio giorno/notte per
  ogni riga e skeleton di caricamento
- Località salvate: persistite via API (`/api/locations`) con cache offline in
  `localStorage`; se il server non risponde l'app continua a funzionare
- Routing lato client con History API + `popstate`: ogni città è un percorso
  vero (`/citta/<nome>`) navigabile con indietro/avanti del browser
- SEO: il server Express inietta `title`, `description`, Open Graph e
  `canonical` diversi per ogni pagina, leggendo il nome della città dall'URL

## Architettura

```
server/
  index.js                # Express: static, meta tag per pagina, 404, error handler
  routes/locations.js     # Router API /api/locations + "database" su file JSON
  data/locations.json     # persistenza delle località
src/
  main.jsx                # entry: avvolge l'app nel LocationsProvider
  App.jsx                 # routing manuale, titolo dinamico, layout
  context/
    LocationsContext.jsx  # Context dello stato delle località (useLocations)
  hooks/
    useLocations.js       # sync API + fallback localStorage
    useWeather.js         # fetch Open-Meteo, cache in memoria con TTL 30 min
  api/
    geocoding.js          # ricerca località (astrazione sull'endpoint)
  domain/
    aggregate.js          # risposta API → modello Weather (funzioni pure)
    weatherCode.js        # codici WMO → testo/icone
    weatherStyle.js       # tinte dinamiche per condizione meteo
    slug.js               # nome città ↔ percorso /citta/<slug>
  components/
    home/                 # ricerca, striscia di città, card città
    city/                 # pagina città, card attuale, lista giorni
    ui/                   # WeatherIcon, skeleton
```

## Scelte principali

- **localStorage + API, non un database**: il server persiste su file JSON;
  la sostituzione con Prisma/MySQL cambierebbe solo `routes/locations.js`
- **Routing a mano** (History API) invece di react-router: tre percorsi non
  giustificano una dipendenza, e il meccanismo `pushState`/`popstate` resta
  visibile e spiegabile
- **Context solo per lo stato globale** (località): i componenti di
  presentazione ricevono tutto per props
- **Cache meteo in memoria con TTL** (`useWeather`): una posizione non
  ricarica l'API per 30 minuti, come un polling interval di validità

## API

| Metodo | Percorso | Descrizione |
|---|---|---|
| GET | `/api/locations` | Lista località salvate |
| POST | `/api/locations` | Aggiunge una località (body JSON) |
| DELETE | `/api/locations/:id` | Rimuove una località (`id` = `lat,lon`) |

Tutte le risposte seguono lo standard `{ success, message, data }`; errori di
validazione → `400`, duplicato → `409`, id sconosciuto → `404`, errori interni
→ `500` in JSON (l'error handler del router, distinto da quello HTML globale).

## Avvio

```bash
pnpm install
pnpm dev      # sviluppo: Vite su 5173, proxy /api → 3000
pnpm build    # build di produzione in dist/
pnpm start    # server Express su 3000 (serve dist/ e le API)
pnpm preview  # build + start insieme
```

Variabili d'ambiente: copia `.env.example` in `.env` (endpoint Open-Meteo,
personalizzabili; i default funzionano senza configurazione).
