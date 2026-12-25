/* oxlint-disable effect/noNodeBuiltinImport -- the test reads the committed ledger and looks for the check files it names on disk. */

/**
 * The One 3 ledger (`one3-ledger.md`) held true to itself and to the tree:
 * its Totals line counts its rows by state, each row has one of the four
 * states, a verified row names a committed check, and every source file a
 * row's check names exists under `apps/hymnal`. A path under
 * `tmp/orchestrate/` is a run's record, not committed, and is no check.
 *
 * It does not run the checks a row names: whether a verified row's check
 * passes is the run's to show. That the rows cover v2 is
 * `tools/ledger-check.ts`'s to say.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import { oneOptions } from './config/options';
import { generated, outDir } from '../vite/hymnal-gen';

const root = join(import.meta.dir, '..');
const committed = readFileSync(join(root, 'one3-ledger.md'), 'utf8');

const STATES = ['verified', 'converted', 'open', 'dropped'];
const ROW = /^\| ([A-Z]\d+[a-z]?) \|/;
const SOURCE = /[\w.][\w./()+-]*\.(?:tsx?|js|swift|sh)\b/g;
const CHECK =
  /^(?:tools\/(?:ios-steps|parity-steps)\/[\w-]+\.ts|tools\/(?:ios-pilot|web-parity)\.ts|[\w./()+-]+\.test\.tsx?)$/;

const told = (untrue: boolean, finding: string) => [finding].filter(() => untrue);

/** What is untrue in `ledger`: a line for each finding, none when it holds. */
const findings = (ledger: string): ReadonlyArray<string> => {
  const lines = ledger.split('\n');
  const rows = lines
    .filter((line) => ROW.test(line))
    .map((line) => line.split(/(?<!\\)\|/).map((cell) => cell.trim()));
  const ids = rows.map((cells) => cells[1] ?? '');
  const stateOf = (cells: ReadonlyArray<string>) => /^\w*/.exec(cells[6] ?? '')?.[0] ?? '';
  const totals = [
    `Totals: ${rows.length} rows`,
    ...STATES.map((state) => `${state} ${rows.filter((r) => stateOf(r) === state).length}`),
  ].join(', ');
  return [
    ...told(!lines.includes(`${totals}.`), `the Totals line is not "${totals}."`),
    ...ids.filter((id, i) => ids.indexOf(id) !== i).map((id) => `${id} has two rows`),
    ...rows.flatMap((cells) => {
      const [id, check] = [cells[1] ?? '', cells[5] ?? ''];
      const files = (check.match(SOURCE) ?? []).filter((f) => !f.startsWith('tmp/orchestrate/'));
      return [
        ...told(cells.length !== 8, `${id} has ${cells.length - 2} cells, not 6`),
        ...told(!STATES.includes(stateOf(cells)), `${id} has no state: "${cells[6] ?? ''}"`),
        ...told(
          stateOf(cells) === 'verified' && !files.some((f) => CHECK.test(f)),
          `${id} is verified and names no committed check`,
        ),
        ...files
          .filter((f) => !existsSync(join(root, f)))
          .map((f) => `${id} names ${f}, which does not exist`),
      ];
    }),
  ];
};

const small = `Totals: 4 rows, verified 1, converted 1, open 1, dropped 1.

| id | behaviour | v2 | unit | check on One 3 | state |
| --- | --- | --- | --- | --- | --- |
| A1 | a | \`src/link.ts:1\` | u | \`tools/ios-steps/press.ts\` \`a \\| b\`, red in \`tmp/orchestrate/u/gone.ts\` | verified |
| A2 | b | \`src/link.ts:2\` | u | source read | converted: no step |
| B1 | c | \`src/link.ts:3\` | u | to write | open |
| B2 | d | \`src/link.ts:4\` | u | not drawn | dropped |
`;

describe('the One 3 ledger', () => {
  test('the committed ledger is true to its rows and to the tree', () => {
    expect(findings(committed)).toEqual([]);
  });

  test('a true ledger has no finding', () => {
    expect(findings(small)).toEqual([]);
  });

  test.each([
    [
      'a wrong total',
      ['verified 1,', 'verified 2,'],
      'the Totals line is not "Totals: 4 rows, verified 1, converted 1, open 1, dropped 1."',
    ],
    [
      'a check file that does not exist',
      ['ios-steps/press.ts', 'ios-steps/gone.ts'],
      'A1 names tools/ios-steps/gone.ts, which does not exist',
    ],
    [
      'a verified row with no check',
      ['`tools/ios-steps/press.ts`', 'seen by hand'],
      'A1 is verified and names no committed check',
    ],
    ['a pipe that cuts a cell', ['a \\| b', 'a | b'], 'A1 has 7 cells, not 6'],
    ['a row told twice', ['| A2 |', '| A1 |'], 'A1 has two rows'],
  ])('%s is told', (_, [from = '', to = ''], told) => {
    expect(findings(small.replace(from, to))).toContain(told);
  });

  test('a state that is none of the four is told', () => {
    expect(findings(small.replace('| open |', '| done |'))).toContain('B1 has no state: "done"');
  });
});

describe('what both apps are built from', () => {
  test("the microphone prompt gives v2's reason", () => {
    const reason = /microphone: '([^']+)'/.exec(
      readFileSync(join(root, 'vite/app.ts'), 'utf8'),
    )?.[1];
    expect(reason).toBeDefined();
    expect(oneOptions({ name: 'n', bundleId: 'b', argv: [] })).toMatchObject({
      native: { app: { audio: { microphone: reason } } },
    });
  });

  test("the One 3 app reads the four modules v2's scripts make, on the web and on the phone", () => {
    const { alias } = oneOptions({ name: 'n', bundleId: 'b', argv: [] });
    for (const platform of ['web', 'native'] as const)
      for (const [module, [, file]] of Object.entries(generated))
        expect(join(root, 'app-one3', String(alias?.[platform]?.[module]))).toBe(
          join(outDir, file),
        );
  });
});
