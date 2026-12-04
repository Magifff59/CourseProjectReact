import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Окрема конфігурація тестів: devtools із vite.config.js тут не потрібні.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    env: { VITE_DATA_SOURCE: 'mock' },
    restoreMocks: true,
  },
})
