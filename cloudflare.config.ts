import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'scootercoop',
    compatibilityDate: '2026-12-01',
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
