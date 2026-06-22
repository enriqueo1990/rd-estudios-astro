// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Dominio final del sitio. Cambialo cuando esté el dominio real:
  // afecta canonical, og:url y un eventual sitemap.
  site: 'https://ricardodaglio.com.ar',
  // URLs con barra final (/salmo-119/), como en WordPress → no rompe enlaces.
  trailingSlash: 'always',
  build: { format: 'directory' },
});
