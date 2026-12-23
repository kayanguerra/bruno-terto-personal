import { defineConfig } from 'astro/config';

// Defina SITE_URL na hospedagem (ex.: https://www.seudominio.com.br).
// Ela alimenta canonical, Open Graph, sitemap e robots.txt.
// BASE_PATH só é preciso em subpasta, como /nome-do-repositorio no GitHub Pages.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
