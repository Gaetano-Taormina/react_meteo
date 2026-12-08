# React Meteo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Click_Here-0078D4?style=for-the-badge&logo=render&logoColor=white)](https://react-meteo.onrender.com)
[![Node](https://img.shields.io/badge/node-runtime-informational?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-package_manager-orange?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Express](https://img.shields.io/badge/express-backend-lightgrey?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/react-frontend-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/vite-bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/tailwind-styling-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Open Meteo](https://img.shields.io/badge/Open_Meteo-Weather_API-teal?style=for-the-badge&logo=openweather&logoColor=white)](https://open-meteo.com/)

**Choose your language / Scegli la tua lingua:**

- [English Version](#english-version)
- [Versione Italiana](#versione-italiana)

---

## English Version

React Meteo is a modern full-stack web application that provides current weather conditions and up to 14-day forecasts for any city in the world.
The data shown is real and comes from the free, keyless [Open-Meteo](https://open-meteo.com) APIs, with integrated geocoding search.

### Key Features

- **City Search with Debounce:** Instant location suggestions while typing, powered by Open-Meteo Geocoding with 300 ms debounce, explicit states for in-progress, network error and no results.
- **Current Weather & 14-Day Forecast:** Current conditions card plus a two-column daily list (next 7 days / up to day 14) with expandable day/night detail per row.
- **Structural Loading Skeletons:** Animated placeholders that replicate the real page layout (current card + daily grid) instead of plain loading text.
- **Saved Locations REST API:** Full CRUD under `/api/locations` returning the `{ success, message, data }` envelope, with input validation, duplicate detection (`409`) and file-based JSON persistence.
- **Offline Resilience:** Saved locations live on the server with a `localStorage` mirror; if the API is unreachable the app keeps working on the cached list.
- **In-Memory Weather Cache:** A location does not hit the weather API again for 30 minutes (TTL cache per coordinates, with request cleanup on unmount).
- **Real URLs per City:** Client-side routing with the History API + `popstate`: every city has a real path (`/citta/<name>`) navigable with browser back/forward and shareable.
- **Per-Page SEO:** The Express server injects dedicated `title`, `description`, Open Graph and `canonical` tags into the HTML for home and each city page, reading the city name from the URL.
- **Dynamic Weather Theming:** Icons and accent colors adapt to the current condition (WMO codes mapped to text, icons and color styles by a pure domain layer).
- **Dark Themed Responsive UI:** React + TailwindCSS v4 with a night palette, CSS-first theme tokens and a mobile-first layout.
- **React Context State Management:** A single `LocationsProvider` exposes the saved-locations state; presentational components receive everything via props.

### Scripts and Commands

All commands are powered by `pnpm`:

```bash
# Start development environment (Vite dev server with /api proxied to Express)
pnpm dev

# Build the production bundle into dist/
pnpm build

# Start the Express server (serves dist/ and the REST API)
pnpm start

# Build and start together
pnpm preview
```

**Prerequisites:** Node.js (see `package.json`) and pnpm.

### Architecture and Structure

The project is a decoupled full-stack application:

- **Frontend (Client):** Located in `src/`, powered by React 19 and Vite with TailwindCSS: `context/` for global state, `hooks/` for data fetching, `api/` for endpoint abstraction, `domain/` for pure model functions and `components/` split by feature.
- **Backend (API):** Located in `server/`, powered by Node.js and Express: static asset serving with long-lived caching, per-page SEO meta injection, the `/api/locations` router with its own JSON error handler, and a JSON file as persistence (`server/data/locations.json`).
- **Data Source:** [Open-Meteo](https://open-meteo.com) forecast + geocoding APIs (free, no API key), configurable via `.env` (`VITE_OPEN_METEO_*` variables).

---

## Versione Italiana

React Meteo è un'applicazione web full-stack moderna che fornisce il meteo attuale e le previsioni fino a 14 giorni per qualsiasi città del mondo.
I dati mostrati sono reali e provengono dalle API gratuite e senza chiave di [Open-Meteo](https://open-meteo.com), con ricerca geocoding integrata.

### Caratteristiche Principali

- **Ricerca Città con Debounce:** Suggerimenti istantanei durante la digitazione tramite Open-Meteo Geocoding, con debounce di 300 ms e stati espliciti per ricerca in corso, errore di rete e nessun risultato.
- **Meteo Attuale e Previsioni a 14 Giorni:** Card delle condizioni attuali più lista giornaliera su due colonne (prossimi 7 giorni / fino al 14° giorno) con dettaglio giorno/notte espandibile per ogni riga.
- **Skeleton di Caricamento Strutturali:** Placeholder animati che replicano il layout reale della pagina (card attuale + griglia giorni) al posto del semplice testo "Caricamento…".
- **API REST delle Località Salvate:** CRUD completo su `/api/locations` con busta standard `{ success, message, data }`, validazione degli input, rilevamento duplicati (`409`) e persistenza su file JSON.
- **Resilienza Offline:** Le località salvate vivono sul server con specchio in `localStorage`; se l'API non risponde l'app continua a funzionare sulla lista in cache.
- **Cache Meteo in Memoria:** Una posizione non richiama l'API del meteo per 30 minuti (cache TTL per coordinate, con pulizia delle richieste allo smontaggio).
- **URL Reali per Città:** Routing lato client con History API + `popstate`: ogni città ha un percorso vero (`/citta/<nome>`), navigabile con indietro/avanti del browser e condivisibile.
- **SEO per Pagina:** Il server Express inietta nell'HTML `title`, `description`, Open Graph e `canonical` dedicati per home e pagina di ogni città, leggendo il nome della città dall'URL.
- **Tema Dinamico del Meteo:** Icone e colori si adattano alla condizione corrente (codici WMO mappati in testo, icone e stili da un layer di dominio di funzioni pure).
- **UI Notturna e Responsiva:** React + TailwindCSS v4 con palette notturna, token di tema CSS-first e layout mobile-first.
- **Gestione di Stato con React Context:** Un unico `LocationsProvider` espone lo stato delle località salvate; i componenti di presentazione ricevono tutto via props.

### Script e Comandi

Tutti i comandi sono gestiti tramite `pnpm`:

```bash
# Avvia l'ambiente di sviluppo (Vite con /api in proxy verso Express)
pnpm dev

# Compila la build di produzione in dist/
pnpm build

# Avvia il server Express (serve dist/ e l'API REST)
pnpm start

# Compila e avvia insieme
pnpm preview
```

**Prerequisiti:** Node.js (vedi `package.json`) e pnpm.

### Architettura e Struttura

Il progetto è un'applicazione full-stack disaccoppiata:

- **Frontend (Client):** Collocato in `src/`, basato su React 19 e Vite con TailwindCSS: `context/` per lo stato globale, `hooks/` per il data fetching, `api/` per l'astrazione degli endpoint, `domain/` per le funzioni pure del modello e `components/` divisi per feature.
- **Backend (API):** Collocato in `server/`, gestito da Node.js con Express: serving degli asset statici con cache di lunga durata, iniezione dei meta tag SEO per pagina, router `/api/locations` con error handler JSON dedicato e file JSON come persistenza (`server/data/locations.json`).
- **Fonte Dati:** API [Open-Meteo](https://open-meteo.com) di forecast + geocoding (gratuite, senza API key), configurabili via `.env` (variabili `VITE_OPEN_METEO_*`).
