/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's load hook reads a file from disk, answers null for every id it leaves alone, and hands back module source text. */
import { readFileSync } from 'node:fs';

import { defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

const ITEMS = '?items';

/**
 * `<chart>.transcription.md?items`: the printed items of a chart's transcription, each its id and
 * its words, and nothing else of the file, so the page carries no note of where the scan was read.
 */
const transcriptionItems = (): Plugin => ({
  name: 'transcription-items',
  enforce: 'pre',
  load: (id) => {
    if (!id.endsWith(`.transcription.md${ITEMS}`)) return null;
    const text = readFileSync(id.slice(0, -ITEMS.length), 'utf8');
    const items = [...text.matchAll(/^- (c50-[a-z0-9-]+) \| (.+)$/gm)].map(([, item, words]) => [
      item,
      words,
    ]);
    return `export default ${JSON.stringify(items)};`;
  },
});

export default defineConfig({
  base: './',
  plugins: [transcriptionItems(), solid()],
  server: { port: 5291 },
  build: { target: 'esnext', outDir: 'dist' },
});
