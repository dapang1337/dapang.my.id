import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Relative to the project root; includes 404.html so nginx can serve it
      input: ['index.html', '404.html'],
    },
  },
})
