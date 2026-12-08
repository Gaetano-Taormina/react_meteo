import {
  WiDaySunny,
  WiDayCloudy,
  WiCloudy,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from 'react-icons/wi'

/**
 * Icone meteo dalla collezione Weather Icons di react-icons (SVG
 * inline, niente emoji: i glifi come 🌤️/🌨️ mancano in alcuni font di
 * sistema e appaiono come quadrati). Le chiavi sono le stesse usate
 * dal mapping WMO in weatherCode.js. La dimensione arriva dalle
 * utility Tailwind passate in className (es. "size-14"), il colore
 * dalla palette della condizione.
 */
const ICONS = {
  sun: { Glyph: WiDaySunny, color: '#f6c344' },
  'sun-cloud': { Glyph: WiDayCloudy, color: '#f6c344' },
  cloud: { Glyph: WiCloudy, color: '#b8c0cc' },
  fog: { Glyph: WiFog, color: '#9aa0aa' },
  rain: { Glyph: WiRain, color: '#6ea8fe' },
  snow: { Glyph: WiSnow, color: '#9fd0ff' },
  thunder: { Glyph: WiThunderstorm, color: '#f6c344' },
}

export default function WeatherIcon({ code, className }) {
  const { Glyph, color } = ICONS[code?.icon] ?? ICONS.cloud
  return (
    <span
      className={`inline-flex shrink-0 ${className ?? 'size-6'}`}
      style={{ color }}
      aria-hidden="true"
    >
      <Glyph className="h-full w-full" />
    </span>
  )
}
