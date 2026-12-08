import useWeather from '../../hooks/useWeather'
import WeatherIcon from '../ui/WeatherIcon'
import { weatherStyle } from '../../domain/weatherStyle'
import { cityPath } from '../../domain/slug'

/**
 * Una flashcard della home: nome della città, temperatura attuale e
 * simbolo del clima (usa useWeather, quindi condivide la cache per
 * coordinate con la pagina di dettaglio). La barra superiore prende
 * il colore della condizione meteo. È un <a> vero: il percorso della
 * pagina città finisce nell'HTML ed è seguito dai motori di ricerca.
 */
export default function CityCard({ location, selected, onOpen, onRemove }) {
  const { status, weather } = useWeather(location)
  const current = weather?.current
  const wx = weatherStyle(current?.weatherCode?.icon)

  return (
    <div
      className={`relative flex min-h-22 w-40 snap-start flex-col justify-center gap-1 rounded-xl border border-line bg-surface px-4 py-4 pr-9 transition-colors hover:bg-raised sm:w-48 ${
        current ? `border-t-3 ${wx.top}` : ''
      } ${selected ? 'ring-1 ring-tealwx/70' : ''}`}
    >
      <a
        href={cityPath(location)}
        onClick={(event) => {
          event.preventDefault()
          onOpen(location)
        }}
        aria-label={`Meteo a ${location.name}`}
        className="absolute inset-0 rounded-xl"
      />
      <span className="max-w-full truncate font-semibold text-[1.0625rem]">{location.name}</span>
      {status === 'loading' && <span className="text-xs text-muted">…</span>}
      {current && (
        <span className="mt-1 flex items-center gap-2">
          <WeatherIcon code={current.weatherCode} className="size-7" />
          <span className={`text-3xl font-semibold tabular-nums ${wx.accent}`}>
            {Math.round(current.temperature)}°
          </span>
        </span>
      )}
      {status === 'error' && <span className="text-xs text-muted">Meteo non disponibile</span>}
      <button
        type="button"
        aria-label={`Rimuovi ${location.name}`}
        onClick={() => onRemove(location.id)}
        className="absolute right-1.5 top-1.5 z-10 rounded-md px-1.5 py-1 text-[0.8125rem] text-muted hover:bg-[#32363f] hover:text-red-300"
      >
        ✕
      </button>
    </div>
  )
}
