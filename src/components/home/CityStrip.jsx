import CityCard from './CityCard'
import { citySlug } from '../../domain/slug'

/**
 * Striscia orizzontale di flashcard, una per località salvata:
 * scroll orizzontale con snap come il pager di Breezy Weather.
 * Ogni card è un link <a> alla pagina della città; in fondo lo slot "+".
 */
export default function CityStrip({ locations, selectedSlug, onOpen, onRemove, onAddClick }) {
  return (
    <nav aria-label="Località salvate" className="flex snap-x gap-3.5 overflow-x-auto pb-3 [scrollbar-width:thin]">
      {locations.map((location) => (
        <CityCard
          key={location.id}
          location={location}
          selected={citySlug(location) === selectedSlug}
          onOpen={onOpen}
          onRemove={onRemove}
        />
      ))}
      <button
        type="button"
        onClick={onAddClick}
        className="group flex min-h-22 w-40 snap-start flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line bg-transparent px-4 py-4 text-muted transition-colors hover:bg-surface hover:text-frost sm:w-48"
      >
        <span className="text-4xl leading-none transition-transform group-hover:scale-110" aria-hidden="true">
          +
        </span>
        <span className="font-semibold text-[1.0625rem]">Aggiungi città</span>
      </button>
    </nav>
  )
}
