/* oxlint-disable effect/noNodeBuiltinImport -- a build-time host script, as plugin.ts: it runs each derivation under Bun and writes the module One 3 reads through `alias` in app-one3's config. */

/**
 * The app's four bundle-time texts as files for One 3, which takes no Vite
 * plugin: each derivation `plugin.ts` serves v2 as a virtual module, run
 * once and written as the same module under `.one-heartseed`.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Each virtual module, as the script that derives it and the file One 3 reads. */
export const generated = {
  'virtual:heartseed-passage': ['passage.ts', 'passage.js'],
  'virtual:heartseed-kjv': ['kjv.ts', 'kjv.js'],
  'virtual:heartseed-lexicon': ['lexicon.ts', 'lexicon.js'],
  'virtual:heartseed-licence': ['licence.ts', 'licence.js'],
} as const;

/** The folder the files are written to, untracked. */
export const outDir = fileURLToPath(new URL('../.one-heartseed/', import.meta.url));

/** The module over a derivation's JSON, the source `plugin.ts` serves v2 for it. */
export const moduleOf = (json: string) => `export default ${json};`;

if (import.meta.main) {
  mkdirSync(outDir, { recursive: true });
  for (const [script, file] of Object.values(generated))
    writeFileSync(
      outDir + file,
      moduleOf(
        execFileSync('bun', [fileURLToPath(new URL(script, import.meta.url))], {
          encoding: 'utf8',
          maxBuffer: 16 * 1024 * 1024,
        }),
      ),
    );
}
