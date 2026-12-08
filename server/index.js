import express from 'express'
import path from 'node:path'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import locationsRouter from './routes/locations.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, '..', 'dist')
const port = Number(process.env.PORT) || 3000

const app = express()

// --- Middleware applicativo -------------------------------------------------

// Log conciso di ogni richiesta: metodo, percorso e stato.
app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`)
  })
  next()
})

// --- API --------------------------------------------------------------------

// Le rotte API vanno prima degli asset statici e hanno il loro Router
// (separato in routes/locations.js) con error handler in JSON.
// express.json() popola req.body sui POST/DELETE con body JSON.
app.use(express.json())
app.use('/api/locations', locationsRouter)

// --- Pagina e asset statici --------------------------------------------------

// Asset statici senza index: l'HTML è servito solo dai route qui sotto,
// così ogni pagina porta i propri meta tag.
app.use(
  express.static(distDir, {
    index: false,
    maxAge: '1y',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache')
    },
  }),
)

// Legge index.html e vi inietta i meta per la pagina richiesta.
async function renderPage({ title, description, urlPath }) {
  const html = await fs.readFile(path.join(distDir, 'index.html'), 'utf8')
  const meta =
    `<title>${title}</title>` +
    `<meta name="description" content="${description}">` +
    `<meta property="og:title" content="${title}">` +
    `<meta property="og:description" content="${description}">` +
    `<meta property="og:type" content="website">` +
    `<link rel="canonical" href="${urlPath}">`
  return html.replace(/<title>[\s\S]*?<\/title>/, meta)
}

// Home: meta generici dell'app.
app.get('/', async (req, res, next) => {
  try {
    res.send(
      await renderPage({
        title: 'React Meteo — previsioni per le tue località',
        description: 'Meteo attuale e previsioni fino a 14 giorni per le città che scegli.',
        urlPath: '/',
      }),
    )
  } catch (error) {
    next(error)
  }
})

// Pagina città: titolo e descrizione col nome della città nell'URL.
app.get('/citta/:slug', async (req, res, next) => {
  try {
    const city = decodeURIComponent(req.params.slug).replace(/-/g, ' ')
    const cityTitle = city.charAt(0).toUpperCase() + city.slice(1)
    res.send(
      await renderPage({
        title: `Meteo ${cityTitle} oggi e prossimi 14 giorni — React Meteo`,
        description: `Previsioni meteo per ${cityTitle}: temperatura attuale, prossimi 7 giorni e fino al 14° giorno.`,
        urlPath: req.originalUrl,
      }),
    )
  } catch (error) {
    next(error)
  }
})

// 404: tutto il resto non esiste.
app.use((req, res) => {
  res.status(404).send('<h1>404 — pagina non trovata</h1><p><a href="/">Torna a React Meteo</a></p>')
})

// Gestione errori: 4 argomenti, firma richiesta da Express per riconoscere
// l'error handler; _next resta dichiarato anche se non usato.
app.use((error, req, res, _next) => {
  console.error(error)
  res.status(500).send('<h1>500 — errore del server</h1><p><a href="/">Torna a React Meteo</a></p>')
})

app.listen(port, () => {
  console.log(`React Meteo in ascolto su http://localhost:${port}`)
})
