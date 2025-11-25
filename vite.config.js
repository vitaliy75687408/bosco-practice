import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],

  base: 'bosco-practice',

  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
      }
    }
  }
})