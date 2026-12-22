/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals -- a repo tool at a host boundary: it reads the app's files and the ledger synchronously, prints its report, and exits with a code. */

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
 * Beside them, `./held.ts` compares the ledger's own list of its rows with
 * the rows it has and the lines they cite, so a row taken out is named even
 * when other rows cite all it cited, a cited line that reads otherwise names
 * its row, and a row that cites a line that is not there is red. `leftover` is what the ended move to another framework left:
 * each file under `exact/`, each `scripts/exact-*` file, each line of
 * `package.json` naming `exact/`, and each line of a source or of `vite/**`
 * naming that port.
 *
 * `bun tools/ledger-check.ts [<ledger>] [--stamp]` from `apps/heartseed`; the
 * ledger defaults to `one3-ledger.md`, and `--stamp` writes its `Rows held`
 * anew, prints each row whose digest that changed, then checks; it writes
 * nothing while a row cites a line that is not there. The check prints each item no row covers as
 * `uncovered <class> <file>:<line> <text>`, and each "Not a behaviour"
 * entry with no reason as `unreasoned <entry>`. A line added above a cited
 * one moves it, so a change to a v2 source moves its citations too.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { type Item, type Report, readLedger, report, squeeze, uncovered } from '@manna/sim/ledger';

import { stamp, unheld } from './held.ts';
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
    ...glob(root, 'vite/**/*.ts')
      .filter((file) => file !== 'vite/app.ts')
      .sort()
      .flatMap((file) => matching(file, readFileSync(join(root, file), 'utf8'), LEFTOVER)),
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

const removing = (ledgerText: string): string =>
  ledgerText
    .split('\n')
    .filter((line) => !/^\| *[A-Z]\d/.test(line) || /\| *remove *\|$/.test(line))
    .join('\n');

/** The check's report lines and whether it passed. A `leftover` is held by a row marked `remove` alone. */
export const check = (root: string, ledgerText: string): Report => {
  const items = extract(root);
  const parts = items.filter((item) => item.cls !== 'leftover');
  const left = items.filter((item) => item.cls === 'leftover');
  const lines = [
    ...report(parts, ledgerText).lines,
    ...uncovered(left, readLedger(removing(ledgerText))).map(
      (item) => `uncovered leftover ${item.file}:${item.line} ${item.text}`,
    ),
    ...unheld(root, ledgerText),
  ];
  return { ok: lines.length === 0, lines };
};

if (import.meta.main) {
  const root = join(import.meta.dir, '..');
  const asked = process.argv.slice(2);
  const ledgerPath =
    asked.find((argument) => !argument.startsWith('--')) ?? join(root, 'one3-ledger.md');
  if (asked.includes('--stamp')) {
    const made = stamp(root, readFileSync(ledgerPath, 'utf8'));
    for (const line of made.stamped) console.log(line);
    if (made.refused.length > 0) console.log('ledger-check: no stamp, the ledger is as it was');
    else writeFileSync(ledgerPath, made.ledger);
  }
  const result = check(root, readFileSync(ledgerPath, 'utf8'));
  for (const line of result.lines) console.log(line);
  console.log(
    `ledger-check: ${result.lines.length} findings over ${sources(root).length} sources against ${ledgerPath}`,
  );
  process.exit(Number(!result.ok));
}
