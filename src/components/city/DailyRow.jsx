import { useState } from 'react'
import { dayLabel } from '../../domain/aggregate'
import DailyDetail from './DailyDetail'
import WeatherIcon from '../ui/WeatherIcon'

export default function DailyRow({ daily, todayIndex, index }) {
  const [open, setOpen] = useState(false)
  const { weatherCode, temperature } = daily.day

  return (
    <div className="overflow-hidden rounded-lg bg-surface">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid w-full grid-cols-[minmax(0,1fr)_2rem_3.5rem_5.5rem] items-center px-3 py-2.5 text-left hover:bg-raised"
      >
        <span className="truncate">{dayLabel(daily, todayIndex, index)}</span>
        <WeatherIcon code={weatherCode} className="mx-auto size-[1.375rem]" />
        <span className="text-right text-[0.8125rem] text-tealwx">
          {daily.day.precipitationProbability != null ? `${daily.day.precipitationProbability}%` : '—'}
        </span>
        <span className="text-right tabular-nums">
          {Math.round(temperature.temperature)}° / {Math.round(daily.night.temperature.temperature)}°
        </span>
      </button>
      {open && <DailyDetail daily={daily} />}
    </div>
  )
}
