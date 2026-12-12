import { defineConfig } from 'astro/config';

// Su GitHub Pages il sito vive in una sottocartella con il nome del repository.
// Per un dominio personalizzato basta impostare SITE_BASE="/" (o cambiare il valore qui sotto).
const base = process.env.SITE_BASE ?? '/corso_python_ai_data_science';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://gzileni.github.io',
  base,
  trailingSlash: 'always',
});
