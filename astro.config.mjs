// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import fenviLocales from './scripts/i18n/build.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://fenvi.fun',
  integrations: [fenviLocales()],
  vite: {
    plugins: [tailwindcss()],
  },
});

