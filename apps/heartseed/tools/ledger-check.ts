/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noNullish -- a repo tool at a host boundary: it reads the app's files and the ledger synchronously, prints its report, and exits with a code. */

/**
 * The One 3 ledger's completeness check for Heartseed: it extracts every
 * item of the v2 app's sources, each with its file and line, and exits 0
 * only when each is covered by the conversion ledger: a row whose v2 cell
 * cites the item's file with a line or line range holding it, or an entry
 * of the ledger's "Not a behaviour" section citing it, with a reason.
 *
 * Sources, under the app's root: `app/**` and `src/**` (`.ts`, `.tsx`; not
 * `*.test.*`, `src/test/**` or `.d.ts`), `native/**` (`.swift`, a
 * `Package.swift` excepted) and `vite/app.ts`. The items are those of
 * `@manna/sim/ledger`, shared with the hymnal's check, and those of
 * `./more.ts`; those two files say what each class sees and does not.
 *
 * Beside them, `leftover` is what the ended move to another framework left:
 * each file under `exact/`, each `scripts/exact-*` file, each line of
 * `package.json` naming `exact/`, and each source line naming that port.
 *
 * `bun tools/ledger-check.ts [<ledger>]` from `apps/heartseed`; the ledger
 * defaults to `one3-ledger.md`. It prints each item no row covers as
 * `uncovered <class> <file>:<line> <text>`, and each "Not a behaviour"
 * entry with no reason as `unreasoned <entry>`. A line added above a cited
 * one moves it, so a change to a v2 source moves its citations too.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { type Item, type Report, report, squeeze } from '@manna/sim/ledger';

import { extractAll } from './more.ts';

const LEFTOVER = /\bExact\b/;

const glob = (root: string, pattern: string): ReadonlyArray<string> =>
  Array.from(new Bun.Glob(pattern).scanSync({ cwd: root, onlyFiles: true }));

/** The v2 sources under `root`, relative to it, sorted. */
export const sources = (root: string): ReadonlyArray<string> =>
  [
    ...glob(root, 'src/**/*.{ts,tsx}'),
    ...glob(root, 'app/**/*.{ts,tsx}'),
    ...glob(root, 'native/**/*.swift'),
    ...glob(root, 'vite/app.ts'),
  ]
    .filter((file) => !/\.test\.|\.d\.ts$|^src\/test\/|\/\.build\/|\/Package\.swift$/.test(file))
    .sort();

const matching = (file: string, source: string, pattern: RegExp): ReadonlyArray<Item> =>
  source.split('\n').flatMap((text, i) => {
    if (!pattern.test(text)) return [];
    return [{ cls: 'leftover' as const, file, line: i + 1, text: squeeze(text) }];
  });

const leftovers = (root: string): ReadonlyArray<Item> => {
  const files = [...glob(root, 'exact/**/*'), ...glob(root, 'scripts/exact-*')].sort();
  return [
    ...files.map((file) => ({ cls: 'leftover' as const, file, line: 1, text: file })),
    ...glob(root, 'package.json').flatMap((file) =>
      matching(file, readFileSync(join(root, file), 'utf8'), /"\.\/exact\//),
    ),
  ];
};

/** Every item of every source under `root`, and every leftover. */
export const extract = (root: string): ReadonlyArray<Item> => [
  ...sources(root).flatMap((file) => {
    const source = readFileSync(join(root, file), 'utf8');
    return [...extractAll(file, source), ...matching(file, source, LEFTOVER)];
  }),
  ...leftovers(root),
];

/** The check's report lines and whether it passed. */
export const check = (root: string, ledgerText: string): Report =>
  report(extract(root), ledgerText);

if (import.meta.main) {
  const root = join(import.meta.dir, '..');
  const ledgerPath = process.argv[2] ?? join(root, 'one3-ledger.md');
  const result = check(root, readFileSync(ledgerPath, 'utf8'));
  for (const line of result.lines) console.log(line);
  console.log(
    `ledger-check: ${result.lines.length} findings over ${sources(root).length} sources against ${ledgerPath}`,
  );
  process.exit(Number(!result.ok));
}
