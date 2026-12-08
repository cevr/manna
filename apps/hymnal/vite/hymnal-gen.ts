/* oxlint-disable effect/noNodeBuiltinImport -- a build-time host script like words.ts: One 3 reads its files through `alias` in one.config.ts, since any `bun.plugins` entry makes One 3.2.0 bundle its own react-dom 19.3.0 beside the app's react 19.3.1, and the page fails to hydrate (React error 527). */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The four virtual modules `vite/hymnal.ts` gives v2, as the scripts that make them and the files One 3 reads. */
export const generated = {
  'virtual:hymnal': ['words.ts', 'hymnal.js'],
  'virtual:hymnal-chords': ['chords.ts', 'hymnal-chords.js'],
  'virtual:hymnal-timing': ['timing.ts', 'hymnal-timing.js'],
  'virtual:hymnal-indexes': ['indexes.ts', 'hymnal-indexes.js'],
} as const;

export const outDir = fileURLToPath(new URL('../.one-hymnal/', import.meta.url));

if (import.meta.main) {
  mkdirSync(outDir, { recursive: true });
  for (const [script, file] of Object.values(generated)) {
    const json = execFileSync('bun', [fileURLToPath(new URL('./' + script, import.meta.url))], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    });
    writeFileSync(outDir + file, `export default ${json};\n`);
  }
}
