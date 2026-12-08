import { useEffect, useRef, useState } from 'react'
import { useLocationsContext } from './context/LocationsContext'
import { citySlug, cityPath } from './domain/slug'
import LocationSearch from './components/home/LocationSearch'
import CityStrip from './components/home/CityStrip'
import CityPage from './components/city/CityPage'

/** La città aperta vive nel percorso (/citta/<nome>): pagine vere per
    indietro/avanti del browser e per i motori di ricerca. */
function citySlugFromPath() {
  const match = window.location.pathname.match(/^\/citta\/([^/]+)\/?$/)
  return match ? decodeURIComponent(match[1]) : null
}

export default function App() {
  const { locations, addLocation, removeLocation } = useLocationsContext()
  const [selectedSlug, setSelectedSlug] = useState(citySlugFromPath)
  const searchRef = useRef(null)
  // Vero se la città corrente è stata aperta dall'app: in quel caso
  // "←" torna indietro nella cronologia invece di aggiungere un entry.
  const openedInApp = useRef(false)

  useEffect(() => {
    const sync = () => setSelectedSlug(citySlugFromPath())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const selected = locations.find((location) => citySlug(location) === selectedSlug) ?? null

  useEffect(() => {
    document.title = selected
      ? `Meteo ${selected.name} — React Meteo`
      : 'React Meteo — le tue località'
  }, [selected])

  const navigate = (path) => {
    window.history.pushState({}, '', path)
    setSelectedSlug(citySlugFromPath())
  }

  const openCity = (location) => {
    openedInApp.current = true
    navigate(cityPath(location))
  }

  const backHome = () => {
    if (openedInApp.current) {
      window.history.back()
    } else {
      navigate('/')
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-8">
      {selected ? (
        <CityPage location={selected} onBack={backHome} />
      ) : (
        <div className="flex min-h-[calc(100svh-4rem)] flex-col justify-center">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold sm:text-5xl">
              React <span className="text-ink">Meteo</span>
            </h1>
            <p className="mt-2 text-muted">Cerca una città e aggiungila alle tue località</p>
          </header>
          <LocationSearch onAdd={addLocation} inputRef={searchRef} />
          {locations.length > 0 ? (
            <section className="mt-10">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
                <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
                Le tue città
              </h2>
              <CityStrip
                locations={locations}
                selectedSlug={selectedSlug}
                onOpen={openCity}
                onRemove={removeLocation}
                onAddClick={() => searchRef.current?.focus()}
              />
            </section>
          ) : (
            <p className="py-8 text-center text-muted">
              Nessuna località salvata: cerca qui sopra per aggiungerne una.
            </p>
          )}
        </div>
      )}
    </main>
  )
}
