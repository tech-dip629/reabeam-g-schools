import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  input: {
    home: resolve(projectRoot, 'index.html'),
    about: resolve(projectRoot, 'about/index.html'),
    staff: resolve(projectRoot, 'staff/index.html'),
    gallery: resolve(projectRoot, 'gallery/index.html'),
    contact: resolve(projectRoot, 'contact/index.html'),
  },
})
