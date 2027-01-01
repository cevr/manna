/* oxlint-disable effect/noNodeBuiltinImport -- a build-time host script's test: it runs the whole generator under Bun and reads what it wrote. */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'bun:test';

import { generated, outDir } from './one3-gen';
import { passage } from './plugin';

const plugin = passage();

/** What deriving the four texts twice may take, the whole KJV among them (effect/requireSpawnBudget). */
const SPAWNS_MS = 60_000;

test(
  'every text One 3 is given is v2’s, byte for byte',
  () => {
    execFileSync('bun', [fileURLToPath(new URL('./one3-gen.ts', import.meta.url))]);
    const differing = Object.entries(generated).filter(
      ([module, [, file]]) => readFileSync(outDir + file, 'utf8') !== plugin.load(`\0${module}`),
    );
    expect(differing).toEqual([]);
  },
  SPAWNS_MS,
);
