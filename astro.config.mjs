// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://shaofeng.page',
  // Actions uploads only dist. A local gallery proof never replaces it.
  outDir: process.env.GALLERY_PREVIEW === '1' && !process.env.CI ? './.gallery-preview' : './dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
