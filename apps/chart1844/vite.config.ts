/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's load hook reads and writes files on disk, answers null for every id it leaves alone, and hands back module source text. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

import { filesOf } from './src/records/bodies.ts';
import { drawn } from './src/records/drawn.ts';

const FILES = 'virtual:record-files';
const DRAWN = join(import.meta.dirname, 'src/records/drawn.ts');
const TRANSCRIPTION = join(import.meta.dirname, 'sources/charts/1850.transcription.md');
const CUT = join(import.meta.dirname, 'node_modules/.cache/records');

/**
 * The records cut in two. `src/records/drawn.ts` becomes the value it comes to, so the opening
 * script carries what the page draws and neither the data nor what cuts it; and each file of
 * `src/records/bodies.ts` is written out to be served by its address, as a source is.
 */
const recordsCut = (): Plugin => ({
  name: 'records-cut',
  enforce: 'pre',
  resolveId: (id) => {
    if (id === FILES) return `\0${FILES}`;
    return null;
  },
  load: (id) => {
    if (id === DRAWN)
      return `export const drawn = JSON.parse(${JSON.stringify(JSON.stringify(drawn))});`;
    if (id !== `\0${FILES}`) return null;
    const files = filesOf(readFileSync(TRANSCRIPTION, 'utf8'));
    mkdirSync(CUT, { recursive: true });
    const names = [...files.keys()];
    for (const [name, text] of files) writeFileSync(join(CUT, `${name}.json`), text);
    return [
      ...names.map(
        (name, at) =>
          `import file${String(at)} from ${JSON.stringify(`${join(CUT, name)}.json?url&no-inline`)};`,
      ),
      `export default [${names.map((name, at) => `[${JSON.stringify(name)}, file${String(at)}]`).join(', ')}];`,
    ].join('\n');
  },
});

export default defineConfig({
  base: './',
  plugins: [recordsCut(), solid()],
  server: { port: 5291 },
  build: { target: 'esnext', outDir: 'dist' },
});
