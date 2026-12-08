import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LocationsProvider } from './context/LocationsContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocationsProvider>
      <App />
    </LocationsProvider>
  </StrictMode>,
)
