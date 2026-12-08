import { createContext, useContext } from 'react'
import useLocations from '../hooks/useLocations'

/**
 * Context per lo stato globale delle località: creato una volta qui,
 * consumato ovunque serva senza passarlo per props lungo l'albero.
 * I componenti di presentazione continuano a ricevere tutto per props:
 * il Context serve solo ai "contenitori" (App).
 */
const LocationsContext = createContext(null)

export function LocationsProvider({ children }) {
  const value = useLocations()
  return <LocationsContext.Provider value={value}>{children}</LocationsContext.Provider>
}

export function useLocationsContext() {
  const context = useContext(LocationsContext)
  if (!context) {
    throw new Error('useLocationsContext va usato dentro <LocationsProvider>')
  }
  return context
}
