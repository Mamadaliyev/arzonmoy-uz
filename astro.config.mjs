import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://arzonmoy.uz',
  build: {
    // Sekin internetda qo‘shimcha CSS so‘rovi bo‘lmasligi uchun
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'uz',
    locales: ['uz', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
