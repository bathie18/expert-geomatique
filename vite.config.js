import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Site servi à la racine du domaine personnalisé https://expert-geomatique.fr
export default defineConfig({
  plugins: [react()],
  base: '/',
})
