import WeatherIcon from '../ui/WeatherIcon'
import { weatherStyle } from '../../domain/weatherStyle'

export default function CurrentCard({ current }) {
  if (!current) return null
  const { weatherCode, temperature, feelsLike, humidity, windSpeed } = current
  const wx = weatherStyle(weatherCode?.icon)

  return (
    <section
      className={`mb-4 flex items-center gap-4 rounded-xl border border-line bg-gradient-to-br to-surface p-5 ${wx.from}`}
    >
      <WeatherIcon code={weatherCode} className="size-14" />
      <div>
        <p className={`text-5xl font-semibold ${wx.accent}`}>{Math.round(temperature)}°</p>
        <p className="mt-1 mb-0.5">{weatherCode?.text}</p>
        <p className="m-0 text-[0.8125rem] text-muted">
          Percepita {Math.round(feelsLike)}° · Umidità {humidity}% · Vento {windSpeed.toFixed(1)} m/s
        </p>
      </div>
    </section>
  )
}
