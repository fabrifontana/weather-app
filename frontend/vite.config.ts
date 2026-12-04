import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In development, send /api calls to the local Express server
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
