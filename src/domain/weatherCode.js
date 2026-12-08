/**
 * Mapping dei codici WMO di Open-Meteo, sul modello dell'enum
 * WeatherCode di Breezy Weather. `icon` è la chiave dell'SVG in
 * components/WeatherIcon.jsx (niente emoji: su alcuni font di sistema
 * appaiono come quadrati).
 */
const WMO_CODES = {
  0: { id: 'clear', text: 'Sereno', icon: 'sun' },
  1: { id: 'partly_cloudy', text: 'Prevalentemente sereno', icon: 'sun-cloud' },
  2: { id: 'partly_cloudy', text: 'Parzialmente nuvoloso', icon: 'sun-cloud' },
  3: { id: 'cloudy', text: 'Nuvoloso', icon: 'cloud' },
  45: { id: 'fog', text: 'Nebbia', icon: 'fog' },
  48: { id: 'fog', text: 'Nebbia con brina', icon: 'fog' },
  51: { id: 'rain', text: 'Pioviggine leggera', icon: 'rain' },
  53: { id: 'rain', text: 'Pioviggine', icon: 'rain' },
  55: { id: 'rain', text: 'Pioviggine intensa', icon: 'rain' },
  56: { id: 'sleet', text: 'Pioviggine congelante', icon: 'rain' },
  57: { id: 'sleet', text: 'Pioviggine congelante intensa', icon: 'rain' },
  61: { id: 'rain', text: 'Pioggia leggera', icon: 'rain' },
  63: { id: 'rain', text: 'Pioggia', icon: 'rain' },
  65: { id: 'rain', text: 'Pioggia intensa', icon: 'rain' },
  66: { id: 'sleet', text: 'Pioggia congelante', icon: 'rain' },
  67: { id: 'sleet', text: 'Pioggia congelante intensa', icon: 'rain' },
  71: { id: 'snow', text: 'Neve leggera', icon: 'snow' },
  73: { id: 'snow', text: 'Neve', icon: 'snow' },
  75: { id: 'snow', text: 'Neve intensa', icon: 'snow' },
  77: { id: 'snow', text: 'Granelli di neve', icon: 'snow' },
  80: { id: 'rain', text: 'Rovesci leggeri', icon: 'rain' },
  81: { id: 'rain', text: 'Rovesci', icon: 'rain' },
  82: { id: 'rain', text: 'Rovesci violenti', icon: 'rain' },
  85: { id: 'snow', text: 'Rovesci di neve leggeri', icon: 'snow' },
  86: { id: 'snow', text: 'Rovesci di neve intensi', icon: 'snow' },
  95: { id: 'thunder', text: 'Temporale', icon: 'thunder' },
  96: { id: 'thunderstorm', text: 'Temporale con grandine', icon: 'thunder' },
  99: { id: 'thunderstorm', text: 'Temporale forte con grandine', icon: 'thunder' },
}

export function wmoToCode(wmo) {
  return WMO_CODES[wmo] ?? null
}
