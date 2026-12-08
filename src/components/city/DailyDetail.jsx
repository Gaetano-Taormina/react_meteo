export default function DailyDetail({ daily }) {
  return (
    <div className="px-3.5 pb-3 pt-1 text-[0.8125rem] text-muted">
      <p className="my-1">
        Giorno: {daily.day.weatherCode?.text}, max {Math.round(daily.day.temperature.temperature)}°
        (percepita {Math.round(daily.day.temperature.feelsLike)}°)
      </p>
      <p className="my-1">
        Notte: {daily.night.weatherCode?.text}, min {Math.round(daily.night.temperature.temperature)}°
        (percepita {Math.round(daily.night.temperature.feelsLike)}°)
      </p>
      <p className="my-1">
        Precipitazioni: {daily.day.precipitationTotal ?? '—'} mm · Probabilità{' '}
        {daily.day.precipitationProbability ?? '—'}%
      </p>
      <p className="my-1">
        Sole: {daily.sunrise} → {daily.sunset}
      </p>
    </div>
  )
}
