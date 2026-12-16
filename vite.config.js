import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// base = nome do repositório, necessário para o GitHub Pages
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
    unstubGlobals: true,
    coverage: { provider: 'v8', include: ['src/**/*.{js,jsx}'], exclude: ['src/main.jsx', 'src/test/**'] },
  },
})
