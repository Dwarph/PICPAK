import { defineConfig } from 'vite';

/** Serve repo root so mockup can load ../design-system/css/ */
export default defineConfig({
  root: '.',
  server: {
    port: 3456,
    strictPort: true,
    open: '/mockup/index.html',
    watch: {
      ignored: ['**/node_modules/**', '**/.git/**', '**/Refs/**'],
    },
  },
});
