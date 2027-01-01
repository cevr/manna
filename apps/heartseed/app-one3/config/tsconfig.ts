/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noNullish -- a script run by hand that reads One's preset and writes the app's tsconfig.json, plain JSON in and out. */

/**
 * Writes `tsconfig.json`: One's app preset (`.one/types/tsconfig/app.json`,
 * which `one check` and `one build` keep current) with the app's own paths
 * added. A tsconfig's `paths` replaces its base's rather than merging, so
 * the preset's paths are copied here, rebased from the preset's folder to the
 * app's, beside `~/*` (the v2 sources the app reuses) and `bun`'s types for
 * the tests. Run `bun config/tsconfig.ts` after a One upgrade.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { tsconfigOf } from './tsconfig-of';

const root = join(import.meta.dir, '..');
const preset = JSON.parse(readFileSync(join(root, '.one/types/tsconfig/app.json'), 'utf8'));
writeFileSync(join(root, 'tsconfig.json'), `${JSON.stringify(tsconfigOf(preset), null, 2)}\n`);
