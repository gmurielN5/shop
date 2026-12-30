/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    VitePWA({
      // Build our own service worker from src/service-worker.ts
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'service-worker.ts',
      // public/manifest.json is used as is, and main.jsx registers the worker
      manifest: false,
      injectRegister: false,
    }),
  ],
  build: {
    // Netlify publishes this folder
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: false,
  },
});
