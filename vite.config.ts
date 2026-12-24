import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is served from gerirosenberg.github.io/portfolio/ until a custom
// domain is connected. Change base to '/' at that point.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
