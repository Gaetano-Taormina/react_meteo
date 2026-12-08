/**
 * Equivalente di RefreshHelper.requestSearchLocations: ricerca
 * località via geocoding Open-Meteo (niente API key).
 */
export async function searchLocations(query) {
  if (query.trim().length < 2) return []
  const params = new URLSearchParams({
    name: query.trim(),
    count: '5',
    language: 'it',
    format: 'json',
  })
  const res = await fetch(
    `${import.meta.env.VITE_OPEN_METEO_GEOCODING_URL ?? 'https://geocoding-api.open-meteo.com/v1/search'}?${params}`,
  )
  if (!res.ok) throw new Error(`Geocoding ha risposto ${res.status}`)
  const json = await res.json()
  return (json.results ?? []).map((r) => ({
    id: `${r.latitude},${r.longitude}`,
    name: r.name,
    admin1: r.admin1 ?? null,
    country: r.country ?? null,
    countryCode: r.country_code ?? null,
    timezone: r.timezone,
    latitude: r.latitude,
    longitude: r.longitude,
  }))
}
