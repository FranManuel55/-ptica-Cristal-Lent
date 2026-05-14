// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://optica_cristal_lent.com',
  integrations: [
    sitemap()
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
    routing: {
      prefix: false
    }
  },
  vite: {
    css: {
      postcss: './postcss.config.mjs'
    }
  }
});