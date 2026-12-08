import { wmoToCode } from './weatherCode'

/**
 * Calco di completeDailyListFromHourlyList/CommonConverter: trasforma
 * la risposta Open-Meteo nel modello Weather (current + dailyForecast
 * con mezza-giornata giorno/notte).
 */
export function buildWeather(json) {
  return {
    current: buildCurrent(json.current),
    dailyForecast: buildDaily(json),
    todayIndex: getTodayIndex(json.daily.time, json.timezone),
  }
}

function buildCurrent(current) {
  if (!current) return null
  return {
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    weatherCode: wmoToCode(current.weather_code),
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
  }
}

function buildDaily(json) {
  const { time, weather_code, temperature_2m_max, temperature_2m_min } = json.daily
  const {
    apparent_temperature_max,
    apparent_temperature_min,
    precipitation_probability_max,
    precipitation_sum,
    sunrise,
    sunset,
  } = json.daily

  return time.map((date, i) => ({
    date,
    day: {
      weatherCode: wmoToCode(weather_code[i]),
      temperature: { temperature: temperature_2m_max[i], feelsLike: apparent_temperature_max[i] },
      precipitationProbability: precipitation_probability_max[i],
      precipitationTotal: precipitation_sum[i],
    },
    night: {
      weatherCode: wmoToCode(weather_code[i]),
      temperature: { temperature: temperature_2m_min[i], feelsLike: apparent_temperature_min[i] },
      precipitationProbability: precipitation_probability_max[i],
      precipitationTotal: precipitation_sum[i],
    },
    sunrise: sunrise[i],
    sunset: sunset[i],
  }))
}

/**
 * Equivalente di Weather.todayIndex: "oggi" è deciso nel fuso orario
 * della location (json.timezone, IANA), non in quello del dispositivo.
 * Open-Meteo restituisce daily.time già in quel fuso (timezone=auto).
 */
export function getTodayIndex(dates, timeZone) {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone })
  const now = Date.now()
  const todayIso = fmt.format(now)
  const index = dates.findIndex((d) => d === todayIso)
  if (index !== -1) return index
  // Oggi assente (dato raro ma possibile): primo giorno futuro
  return Math.max(0, dates.findIndex((d) => d > todayIso))
}

/**
 * Equivalente di Daily.getFullLabel, ma con la data del mese: Ieri /
 * Oggi / Domani seguiti dal numero del giorno; per gli altri, "13 mar".
 * Mezzogiorno UTC: la data non dipende dal fuso del dispositivo.
 */
export function dayLabel(daily, todayIndex, index) {
  const diff = index - todayIndex
  const day = new Date(`${daily.date}T12:00:00Z`).toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
  if (diff === -1) return `Ieri · ${day}`
  if (diff === 0) return `Oggi · ${day}`
  if (diff === 1) return `Domani · ${day}`
  return day
}
