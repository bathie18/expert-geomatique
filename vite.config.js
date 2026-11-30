import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH : '/portfolio/' pour https://bathie18.github.io/portfolio/
// ou '/' pour un dépôt nommé bathie18.github.io
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? '/portfolio/',
})
