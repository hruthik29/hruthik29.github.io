import { defineConfig } from 'astro/config';

// One page: styles and script are inlined and assets use relative URLs, so it runs on any static host.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 20000 } },
});
