import { useState, useEffect } from 'react'
import { searchLocations } from '../../api/geocoding'

/**
 * Equivalente del flusso di ricerca di Breezy: query → candidati di
 * geocoding → la selezione aggiunge la località alla lista.
 * Ogni esito visibile ha un messaggio: ricerca in corso, errore di rete
 * o nessun risultato — la ricerca non fallisce mai in silenzio.
 */
export default function LocationSearch({ onAdd, inputRef }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState(null)
  const [noResults, setNoResults] = useState(false)

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      setError(null)
      setNoResults(false)
      return
    }
    let cancelled = false
    const timer = setTimeout(() => {
      setSearching(true)
      setError(null)
      setNoResults(false)
      searchLocations(query)
        .then((found) => {
          if (cancelled) return
          setResults(found)
          setNoResults(found.length === 0)
        })
        .catch(() => {
          if (cancelled) return
          setResults([])
          setError('Ricerca non disponibile: controlla la connessione e riprova')
        })
        .finally(() => {
          if (!cancelled) setSearching(false)
        })
    }, 300)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query])

  const add = (loc) => {
    onAdd(loc)
    setQuery('')
    setResults([])
  }

  return (
    <div className="relative mx-auto mb-4 w-full max-w-[34rem]">
      <input
        ref={inputRef}
        type="search"
        placeholder="Cerca una città…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-lg bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-ink"
      />
      {searching && <p className="mx-1 mt-1.5 text-[0.8125rem] text-muted">Ricerca…</p>}
      {error && <p className="mx-1 mt-1.5 text-[0.8125rem] text-red-300">{error}</p>}
      {noResults && !searching && (
        <p className="mx-1 mt-1.5 text-[0.8125rem] text-muted">
          Nessun risultato per “{query.trim()}”
        </p>
      )}
      {results.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-10 mt-1.5 rounded-xl border border-line bg-surface p-1 shadow-2xl shadow-black/45">
          {results.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => add(r)}
                className="flex w-full flex-col items-start rounded-lg px-3 py-2 text-left hover:bg-raised"
              >
                {r.name}
                <span className="text-xs text-muted">
                  {[r.admin1, r.country].filter(Boolean).join(', ')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
