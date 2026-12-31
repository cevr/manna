import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

import { recordsCut } from '@manna/reckonings/vite';

export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [recordsCut(command === 'build'), solid()],
  server: { port: 5291 },
  build: { target: 'esnext', outDir: 'dist' },
}));
