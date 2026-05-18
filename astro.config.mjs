import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://manuelmejia.io',
  output: 'static',
  trailingSlash: 'never',
  outDir: './docs',
})
