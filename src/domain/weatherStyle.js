/**
 * Stile Tailwind legato alla condizione meteo corrente (equivalente
 * delle variabili --accent/--tint del CSS precedente): classi statiche
 * in mappa così Tailwind le vede durante la scansione del codice.
 */
export const weatherStyles = {
  sun: { accent: 'text-sunwx', from: 'from-sunwx/15', top: 'border-t-sunwx' },
  'sun-cloud': { accent: 'text-suncloud', from: 'from-suncloud/12', top: 'border-t-suncloud' },
  cloud: { accent: 'text-slatewx', from: 'from-slatewx/13', top: 'border-t-slatewx' },
  fog: { accent: 'text-fogwx', from: 'from-fogwx/13', top: 'border-t-fogwx' },
  rain: { accent: 'text-tealwx', from: 'from-tealwx/15', top: 'border-t-tealwx' },
  snow: { accent: 'text-icewx', from: 'from-icewx/13', top: 'border-t-icewx' },
  thunder: { accent: 'text-ember', from: 'from-ember/15', top: 'border-t-ember' },
}

export function weatherStyle(iconKey) {
  return weatherStyles[iconKey] ?? { accent: '', from: 'from-white/5', top: '' }
}
