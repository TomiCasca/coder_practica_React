import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // El SDK de Firebase pesa bastante; subimos el límite del aviso de tamaño
    chunkSizeWarningLimit: 1000
  }
})
