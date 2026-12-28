import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base ensures assets resolve cleanly on GitHub Pages (/TOUCHWOOD/),
// Vercel, Netlify, custom domains, and local preview.
export default defineConfig({
  base: './',
  plugins: [react()],
})
