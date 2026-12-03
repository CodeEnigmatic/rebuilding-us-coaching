import { defineConfig } from 'vite'

export default defineConfig({
  css: {
    // The site uses plain CSS and does not need to search parent directories for PostCSS configuration.
    postcss: { plugins: [] },
  },
})
