import { defineConfig } from 'astro/config';

// SITE and BASE_PATH are set by the deploy workflow.
// GitHub Pages project site: SITE=https://<user>.github.io BASE_PATH=/<repo>
// Cloudflare Pages / custom domain: leave BASE_PATH empty.
export default defineConfig({
  site: process.env.SITE || 'https://brahimfilali758.github.io',
  base: process.env.BASE_PATH || '/',
});
