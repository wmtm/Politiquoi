import { defineConfig } from 'astro/config';

// Site 100 % statique : aucun serveur, aucune base de données, aucun service payant.
export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', assets: 'fichiers' },
  devToolbar: { enabled: false },
});
