import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

export default defineConfig({
  base: './',
  plugins: [solid()],
  server: { port: 5291 },
  build: { target: 'esnext', outDir: 'dist' },
});
