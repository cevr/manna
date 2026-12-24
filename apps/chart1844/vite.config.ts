/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noGlobals -- the build's host adapter: Vite's load hook reads and writes files on disk, answers null for every id it leaves alone, and hands back module source text. */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { defineConfig, type Plugin } from 'vite';
import solid from 'vite-plugin-solid';

import { STOP_IDS } from './src/data/stops/ids.ts';
import { filesOf } from './src/records/bodies.ts';
import { drawn } from './src/records/drawn.ts';
import { stopFileOf } from './src/stops/words.ts';

const FILES = 'virtual:record-files';
const STOP_FILES = 'virtual:stop-files';
const UNWRITTEN = 'virtual:stops-unwritten';
const VIRTUAL = [FILES, STOP_FILES, UNWRITTEN];
const DRAWN = join(import.meta.dirname, 'src/records/drawn.ts');
const TRANSCRIPTION = join(import.meta.dirname, 'sources/charts/1850.transcription.md');
const CUT = join(import.meta.dirname, 'node_modules/.cache/records');

/**
 * The records cut in two. `src/records/drawn.ts` becomes the value it comes to, so the opening
 * script carries what the page draws and neither the data nor what cuts it; and each file of
 * `src/records/bodies.ts` is written out to be served by its address, as a source is. The addresses
 * of the stops' files are a rule the opening script has, one mark of what they all hold with the
 * stop's id put before it; that and the stops not written are all it has, so it does not grow with
 * the tour.
 */
const recordsCut = (building: boolean): Plugin => ({
  name: 'records-cut',
  enforce: 'pre',
  resolveId: (id) => {
    if (VIRTUAL.includes(id)) return `\0${id}`;
    return null;
  },
  load(id) {
    if (id === DRAWN)
      return `export const drawn = JSON.parse(${JSON.stringify(JSON.stringify(drawn))});`;
    if (!VIRTUAL.some((name) => id === `\0${name}`)) return null;
    const files = filesOf(readFileSync(TRANSCRIPTION, 'utf8'));
    if (id === `\0${UNWRITTEN}`)
      return `export default ${JSON.stringify(STOP_IDS.filter((stop) => !files.has(stopFileOf(stop))))};`;
    mkdirSync(CUT, { recursive: true });
    const told = new Set<string>(STOP_IDS.map(stopFileOf));
    for (const [name, text] of files) writeFileSync(join(CUT, `${name}.json`), text);
    if (id === `\0${STOP_FILES}`) {
      const stops = [...files].filter(([name]) => told.has(name));
      const mark = createHash('sha256').update(JSON.stringify(stops)).digest('hex').slice(0, 8);
      const rule = (before: string, after: string) =>
        `export default { get: (id) => ${JSON.stringify(before + stopFileOf(''))} + id + ${JSON.stringify(after)} };`;
      if (!building) return rule(`/@fs${CUT}/`, `.json?${mark}`);
      for (const [name, source] of stops)
        this.emitFile({ type: 'asset', fileName: `assets/${name}-${mark}.json`, source });
      return rule('/assets/', `-${mark}.json`);
    }
    const names = [...files.keys()].filter((name) => !told.has(name));
    return [
      ...names.map(
        (name, at) =>
          `import file${String(at)} from ${JSON.stringify(`${join(CUT, name)}.json?url&no-inline`)};`,
      ),
      `export default [${names.map((name, at) => `[${JSON.stringify(name)}, file${String(at)}]`).join(', ')}];`,
    ].join('\n');
  },
});

export default defineConfig(({ command }) => ({
  base: '/',
  plugins: [recordsCut(command === 'build'), solid()],
  server: { port: 5291 },
  build: { target: 'esnext', outDir: 'dist' },
}));
