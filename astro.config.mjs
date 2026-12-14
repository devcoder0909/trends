import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://odisha.collegesdirectory.in';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
