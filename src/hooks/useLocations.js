import { useState, useEffect } from 'react'

const STORAGE_KEY = 'react-meteo-locations'

/**
 * Prima esecuzione: Roma, come Breezy parte con la posizione corrente.
 * Il cache localStorage serve quando il server non risponde.
 */
const DEFAULT_LOCATIONS = [
  { id: '41.9028,12.4964', name: 'Roma', country: 'Italia', admin1: 'Lazio', latitude: 41.9028, longitude: 12.4964, timezone: 'Europe/Rome' },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // JSON corrotto: si riparte dai default
  }
  return DEFAULT_LOCATIONS
}

function persist(locations) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations))
  } catch {
    // localStorage pieno o non disponibile: non blocca l'app
  }
}

/** La lista secondo il server; lancia se l'API non risponde. */
async function requestLocations() {
  const res = await fetch('/api/locations')
  const json = await res.json()
  if (!res.ok || !json.success) throw new Error(json.message ?? `API ${res.status}`)
  return json.data
}

/**
 * Stato globale delle località, esposto tramite LocationsContext.
 * Il server è la fonte di verità: all'avvio la lista arriva da
 * GET /api/locations e ogni modifica passa da POST/DELETE; se il server
 * non risponde si lavora "offline" sul cache localStorage.
 */
export default function useLocations() {
  const [locations, setLocations] = useState(load)
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    let cancelled = false
    requestLocations()
      .then((list) => {
        if (cancelled || !Array.isArray(list) || list.length === 0) return
        setLocations(list)
        persist(list)
      })
      .catch(() => {
        if (!cancelled) setOffline(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Specchio locale: tiene il cache allineato a qualunque modifica.
  useEffect(() => {
    persist(locations)
  }, [locations])

  const addLocation = (loc) => {
    setLocations((prev) =>
      prev.some((l) => l.id === loc.id) ? prev : [...prev, loc],
    )
    if (offline) return
    fetch('/api/locations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loc),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) setLocations(json.data)
      })
      .catch(() => setOffline(true))
  }

  const removeLocation = (id) => {
    setLocations((prev) => {
      const next = prev.filter((l) => l.id !== id)
      return next.length > 0 ? next : DEFAULT_LOCATIONS
    })
    if (offline) return
    fetch(`/api/locations/${encodeURIComponent(id)}`, { method: 'DELETE' })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) setLocations(json.data)
      })
      .catch(() => setOffline(true))
  }

  return { locations, addLocation, removeLocation, offline }
}
