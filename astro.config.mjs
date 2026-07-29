import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://xilofono-online.com',
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }
  }
});
