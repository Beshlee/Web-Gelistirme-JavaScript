import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages siteyi /Web-Gelistirme-JavaScript/ alt yolunda yayınlar;
// yerelde ve Netlify gibi platformlarda kök yol (/) kullanılır.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/Web-Gelistirme-JavaScript/' : '/',
  plugins: [react(), tailwindcss()],
})
