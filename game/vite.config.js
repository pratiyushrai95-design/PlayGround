import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  base: './',
  build: { outDir: '../dist', emptyOutDir: true },
  preview: { allowedHosts: true },
  server: { allowedHosts: true }
});
