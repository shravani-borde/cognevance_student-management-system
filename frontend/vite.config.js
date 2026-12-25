import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Used only if VITE_API_BASE_URL=/api/students (avoids CORS during development)
    proxy: { '/api': 'http://localhost:8080' },
  },
})
