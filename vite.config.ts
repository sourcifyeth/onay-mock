import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viewsPlugin } from './views.ts'

const root = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // relative asset paths, so the build works at the root of a domain and under a path
  base: './',
  plugins: [react(), tailwindcss(), viewsPlugin(root)],
  // six pages: the list of the views, the first mock, the simulation step alone to share, the review page with its cases, the app window with tabs, and the address badges
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        first: resolve(root, 'first.html'),
        simulation: resolve(root, 'simulation.html'),
        swap: resolve(root, 'swap.html'),
        frame: resolve(root, 'frame.html'),
        addresses: resolve(root, 'addresses.html'),
        pastes: resolve(root, 'pastes.html'),
      },
    },
  },
})
