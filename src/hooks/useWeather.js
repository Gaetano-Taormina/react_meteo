import { useState, useEffect } from 'react'
import { buildWeather } from '../domain/aggregate'

const CACHE_TTL_MS = 30 * 60 * 1000

const cache = new Map()

async function request(location) {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    timezone: 'auto',
    current: 'temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,' +
      'precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max',
    hourly: 'temperature_2m,precipitation_probability,weather_code,is_day',
    forecast_days: '14',
    past_days: '1',
  })

  const baseUrl = import.meta.env.VITE_OPEN_METEO_FORECAST_URL ?? 'https://api.open-meteo.com/v1/forecast'
  const res = await fetch(`${baseUrl}?${params}`)
  if (!res.ok) throw new Error(`Open-Meteo ha risposto ${res.status}`)
  return res.json()
}

/**
 * Equivalente di Weather.isValid(pollingIntervalHours): il risultato
 * di una posizione resta valido per CACHE_TTL_MS, poi si ricarica.
 */
export default function useWeather(location) {
  const [state, setState] = useState({ status: 'idle', weather: null, error: null })

  useEffect(() => {
    const key = `${location.latitude},${location.longitude}`
    const cached = cache.get(key)
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      setState({ status: 'ready', weather: cached.weather, error: null })
      return
    }

    let cancelled = false
    setState({ status: 'loading', weather: null, error: null })
    request(location)
      .then((json) => {
        if (cancelled) return
        const weather = buildWeather(json)
        cache.set(key, { weather, fetchedAt: Date.now() })
        setState({ status: 'ready', weather, error: null })
      })
      .catch((error) => {
        if (cancelled) return
        setState({ status: 'error', weather: null, error })
      })
    return () => {
      cancelled = true
    }
  }, [location.latitude, location.longitude])

  return state
}
