import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // In dev le chiamate a /api vengono girate al server Express sulla 3000,
  // così il frontend usa percorsi relativi sia in dev che in produzione.
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
