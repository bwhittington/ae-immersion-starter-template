import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5286',
        changeOrigin: true,
        rewrite: (path) => {
          const stripped = path.replace(/^\/api/, '')
          return stripped === '' ? '/' : stripped
        },
      },
    },
  },
})
