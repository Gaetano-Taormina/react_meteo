import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataFile = path.join(__dirname, '..', 'data', 'locations.json')

/** Lo stesso default del client: all'avvio del DB "file" c'è Roma. */
const DEFAULT_LOCATIONS = [
  {
    id: '41.9028,12.4964',
    name: 'Roma',
    country: 'Italia',
    admin1: 'Lazio',
    latitude: 41.9028,
    longitude: 12.4964,
    timezone: 'Europe/Rome',
  },
]

// Il "database" qui è un file JSON: persistente e ispezionabile, senza
// dipendenze. La sostituzione con Prisma/MySQL cambierebbe solo questo modulo.
async function readLocations() {
  try {
    const raw = await fs.readFile(dataFile, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : DEFAULT_LOCATIONS
  } catch {
    // File mancente o corrotto: si riparte dai default
    return DEFAULT_LOCATIONS
  }
}

async function writeLocations(locations) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true })
  await fs.writeFile(dataFile, JSON.stringify(locations, null, 2), 'utf8')
}

const router = express.Router()

// GET /api/locations — la lista delle località salvate.
router.get('/', async (req, res, next) => {
  try {
    const locations = await readLocations()
    res.json({ success: true, message: 'Località recuperate', data: locations })
  } catch (error) {
    next(error)
  }
})

// POST /api/locations — aggiunge una località (dal form di ricerca).
router.post('/', async (req, res, next) => {
  try {
    const { name, latitude, longitude, timezone, admin1, country } = req.body ?? {}

    // Validazione: i campi che il client invia sempre devono esserci.
    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Il campo "name" è obbligatorio',
        data: null,
      })
    }
    const lat = Number(latitude)
    const lon = Number(longitude)
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      return res.status(400).json({
        success: false,
        message: '"latitude" e "longitude" devono essere numeri',
        data: null,
      })
    }

    const location = {
      id: `${lat},${lon}`,
      name: name.trim(),
      admin1: typeof admin1 === 'string' ? admin1 : null,
      country: typeof country === 'string' ? country : null,
      latitude: lat,
      longitude: lon,
      timezone: typeof timezone === 'string' ? timezone : 'auto',
    }

    const locations = await readLocations()
    if (locations.some((l) => l.id === location.id)) {
      return res.status(409).json({
        success: false,
        message: `${location.name} è già tra le località salvate`,
        data: null,
      })
    }

    const updated = [...locations, location]
    await writeLocations(updated)
    res.status(201).json({ success: true, message: `${location.name} aggiunta`, data: updated })
  } catch (error) {
    next(error)
  }
})

// DELETE /api/locations/:id — rimuove una località per id ("lat,lon").
router.delete('/:id', async (req, res, next) => {
  try {
    const id = decodeURIComponent(req.params.id)
    const locations = await readLocations()
    const updated = locations.filter((l) => l.id !== id)

    if (updated.length === locations.length) {
      return res.status(404).json({
        success: false,
        message: `Nessuna località con id "${id}"`,
        data: null,
      })
    }
    // La lista non resta mai vuota: come il client, si torna ai default.
    const final = updated.length > 0 ? updated : DEFAULT_LOCATIONS
    await writeLocations(final)
    res.json({ success: true, message: 'Località rimossa', data: final })
  } catch (error) {
    next(error)
  }
})

// Error handler del router: per le API risponde in JSON, non in HTML
// come quello globale di index.js. La firma a 4 argomenti è come Express
// riconosce un error handler: _next resta dichiarato anche se non usato.
router.use((error, req, res, _next) => {
  console.error(error)
  res.status(500).json({ success: false, message: 'Errore interno del server', data: null })
})

export default router
