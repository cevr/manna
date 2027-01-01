/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it checks the generated text modules on disk and runs their generator, a host script, when one is missing. */

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { generated, outDir } from '../../vite/one3-gen';

const generator = fileURLToPath(new URL('../../vite/one3-gen.ts', import.meta.url));

/**
 * Writes the bundled texts (`vite/one3-gen.ts`) when any is missing, so a
 * build or a dev server from a clean checkout finds them; the build scripts
 * write them afresh.
 */
export const ensureHeartseedData = (): void => {
  if (Object.values(generated).every(([, file]) => existsSync(outDir + file))) return;
  execFileSync('bun', [generator], { stdio: 'inherit' });
};
