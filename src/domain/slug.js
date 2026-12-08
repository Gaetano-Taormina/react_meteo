/**
 * Slug leggibile dal nome della città, per URL tipo /citta/roma.
 * Solo lettere e numeri, maiuscole e accenti ridotti, spazi → "-".
 */
export function citySlug(location) {
  return location.name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Percorso canonico della pagina città. */
export function cityPath(location) {
  return `/citta/${encodeURIComponent(citySlug(location))}`
}
