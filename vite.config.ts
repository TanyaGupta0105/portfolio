import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths, so the build works at username.github.io/portfolio/ and on a custom domain.
  base: './',
  plugins: [react(), tailwindcss()],
})
