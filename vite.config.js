import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // each lesson is its own page: a missing file should be a real 404, not index.html
  appType: 'mpa',
})
