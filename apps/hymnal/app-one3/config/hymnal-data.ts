/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it checks the generated hymnal files on disk and runs their generator, a host script, when one is missing. */

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { generated, outDir } from '../../vite/hymnal-gen';

const generator = fileURLToPath(new URL('../../vite/hymnal-gen.ts', import.meta.url));

/** The generated files the build aliases in place of v2's virtual modules, as paths. */
export const hymnalFiles = Object.values(generated).map(([, file]) => outDir + file);

/**
 * Writes the hymnal's generated files (`vite/hymnal-gen.ts`) when any is
 * missing, so a build or a dev server from a clean checkout finds them; the
 * build scripts (`build:app-one3`, `build:app-one3:ios`) write them afresh.
 */
export const ensureHymnalData = (): void => {
  if (hymnalFiles.every((file) => existsSync(file))) return;
  execFileSync('bun', [generator], { stdio: 'inherit' });
};
