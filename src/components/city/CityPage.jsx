import useWeather from '../../hooks/useWeather'
import CurrentCard from './CurrentCard'
import DailyList from './DailyList'
import CityPageSkeleton from './CityPageSkeleton'

/**
 * Pagina di una città: meteo attuale + previsioni, come la schermata
 * principale di Breezy Weather per la località selezionata.
 * Sotto la card attuale, in griglia: 7 giorni a sinistra,
 * gli altri 7 (fino al 14°) a destra, due colonne uguali.
 */
export default function CityPage({ location, onBack }) {
  const { status, weather, error } = useWeather(location)

  const fromToday = weather ? weather.dailyForecast.slice(weather.todayIndex) : []
  const firstWeek = fromToday.slice(0, 7)
  const rest = fromToday.slice(7, 14)

  return (
    <section>
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Torna alle località"
          className="size-10 shrink-0 rounded-lg bg-surface text-xl hover:bg-raised"
        >
          ←
        </button>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{location.name}</h1>
          {(location.admin1 || location.country) && (
            <span className="block text-[0.8125rem] font-normal text-muted">
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </span>
          )}
        </div>
      </header>
      {status === 'loading' && <CityPageSkeleton />}
      {status === 'error' && (
        <p className="py-8 text-center text-red-300">Errore: {error.message}</p>
      )}
      {weather && (
        <div className="grid gap-4">
          <CurrentCard current={weather.current} />
          <div className="grid items-start gap-4 md:grid-cols-2">
            <DailyList
              days={firstWeek}
              todayIndex={weather.todayIndex}
              startIndex={weather.todayIndex}
              title="Prossimi 7 giorni"
            />
            {rest.length > 0 && (
              <DailyList
                days={rest}
                todayIndex={weather.todayIndex}
                startIndex={weather.todayIndex + 7}
                title="Fino al 14° giorno"
              />
            )}
          </div>
        </div>
      )}
    </section>
  )
}
