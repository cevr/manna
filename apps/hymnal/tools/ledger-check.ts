/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noNullish -- a repo tool at a host boundary: it reads the app's files and the ledger synchronously, prints its report, and exits with a code. */

/**
 * The One 3 ledger's completeness check: it extracts every item of seven
 * classes from the v2 hymnal's sources, each with its file and line, and
 * exits 0 only when each is covered by the conversion ledger: a row whose v2
 * cell cites the item's file with a line or line range holding it, or an
 * entry of the ledger's "Not a behaviour" section citing it, with a reason.
 *
 * Sources, under the hymnal's root: `app/**` and `src/**` (`.ts`, `.tsx`;
 * not `*.test.*`, `src/test/**` or `.d.ts`), `native/<dir>/*.swift`,
 * `vite/app.ts` and `public/manifest.webmanifest`.
 *
 * What each class sees, and does not, is `@manna/sim/ledger`'s to say; the
 * reading is shared with Heartseed's check (`apps/heartseed/tools`).
 *
 * `bun tools/ledger-check.ts [<ledger>]` from `apps/hymnal`; the ledger
 * defaults to the run's `one3-ledger.md`. It prints each item no row covers
 * as `uncovered <class> <file>:<line> <text>`, and each "Not a behaviour"
 * entry with no reason as `unreasoned <entry>`.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  type Item,
  type Report,
  extractManifest,
  extractSwift,
  extractTs,
  report,
} from '@manna/sim/ledger';

const glob = (root: string, pattern: string): ReadonlyArray<string> =>
  Array.from(new Bun.Glob(pattern).scanSync({ cwd: root, onlyFiles: true }));

/** The v2 sources under `root`, relative to it, sorted. */
export const sources = (root: string): ReadonlyArray<string> =>
  [
    ...glob(root, 'src/**/*.{ts,tsx}'),
    ...glob(root, 'app/**/*.{ts,tsx}'),
    ...glob(root, 'native/*/*.swift'),
    ...glob(root, 'vite/app.ts'),
    ...glob(root, 'public/manifest.webmanifest'),
  ]
    .filter((file) => !/\.test\.|\.d\.ts$|^src\/test\//.test(file))
    .sort();

/** Every item of every source under `root`. */
export const extract = (root: string): ReadonlyArray<Item> =>
  sources(root).flatMap((file) => {
    const source = readFileSync(join(root, file), 'utf8');
    if (file.endsWith('.swift')) return extractSwift(file, source);
    if (file.endsWith('.webmanifest')) return extractManifest(file, source);
    return extractTs(file, source);
  });

/** The check's report lines and whether it passed. */
export const check = (root: string, ledgerText: string): Report =>
  report(extract(root), ledgerText);

if (import.meta.main) {
  const root = join(import.meta.dir, '..');
  const ledgerPath =
    process.argv[2] ?? '/Users/cvr/Developer/personal/manna/tmp/orchestrate/hymnapp/one3-ledger.md';
  const result = check(root, readFileSync(ledgerPath, 'utf8'));
  for (const line of result.lines) console.log(line);
  console.log(
    `ledger-check: ${result.lines.length} findings over ${sources(root).length} sources against ${ledgerPath}`,
  );
  process.exit(Number(!result.ok));
}
