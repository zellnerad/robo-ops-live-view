import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages, set base to /<repo-name>/ so asset paths resolve.
// Override with `--base /` for Netlify/Vercel/local preview.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/robo-ops-live-view/',
  plugins: [react()],
})
