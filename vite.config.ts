// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    proxy: {
      '/store': {
        target: 'http://15.206.223.0:7000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/store/, '/store'),
      }
    }
  }
})
