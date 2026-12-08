import DailyRow from './DailyRow'

/**
 * Un pannello di giorni (equivalente di Weather.dailyForecastStartingToday):
 * riceve già la lista di giorni e l'indice globale del primo, così la
 * pagina città può dividerla in due colonne (7 giorni / fino al 14°).
 */
export default function DailyList({ days, todayIndex, startIndex, title }) {
  return (
    <section>
      {title && (
        <h2 className="mb-2 text-[0.9375rem] font-semibold text-muted">{title}</h2>
      )}
      <div className="flex flex-col gap-1">
        {days.map((day, i) => (
          <DailyRow key={day.date} daily={day} todayIndex={todayIndex} index={startIndex + i} />
        ))}
      </div>
    </section>
  )
}
