import type { FindGroup, FindItem, TiePair } from './extract.ts';
import { drawn } from './sample.ts';

/** How many items of each group, and how many ties, the owner's sheet shows. */
export const REVIEW_SIZE = 30;

const cell = (text: string) => text.replaceAll('|', '\\|');
const place = (file: string, line: number) =>
  `${file.replace(/^packages\/cli\/outputs\//u, '')}:${line}`;

const TITLE: Readonly<Record<FindGroup, string>> = {
  gloss: 'Find, gloss → its verse',
  map: 'Find, MAP phrase → its anchor verse',
  garbled: 'Find, garbled KJV wording → its verse',
};

const byPlace = <A extends { readonly file: string; readonly line: number }>(a: A, b: A) =>
  a.file.localeCompare(b.file) || a.line - b.line;

/** The owner's sheet: seeded samples in plain tables, each row with the id that strikes it. */
export const reviewText = (find: readonly FindItem[], ties: readonly TiePair[], seed: number) => {
  const groups = (['gloss', 'map', 'garbled'] as const).flatMap((group) => {
    const rows = drawn(
      find.filter((item) => item.group === group),
      (item) => `review:${item.id}`,
      seed,
      REVIEW_SIZE,
    ).toSorted(byPlace);
    return [
      `## ${TITLE[group]} (${rows.length} of ${find.filter((i) => i.group === group).length})`,
      '',
      '| id | query | verse | file:line |',
      '| --- | --- | --- | --- |',
      ...rows.map(
        (item) =>
          `| ${item.id} | ${cell(item.query)} | ${item.verse} | ${place(item.file, item.line)} |`,
      ),
      '',
    ];
  });
  const pairs = drawn(ties, (pair) => `review:${pair.id}`, seed, REVIEW_SIZE).toSorted(byPlace);
  return [
    '# The frozen find and ties test: what to strike',
    '',
    'Each row is one item of the test, drawn from your teaching files. Strike a row that is wrong',
    '(the query does not point to that verse, or the two verses are not a step you made) by adding',
    'its id, one per line, to packages/scripts/src/ties-eval/eval/exclude.txt, then run',
    '`bun run ties:eval --lock-excludes`: the lock records the new list.',
    '',
    ...groups,
    `## Ties, his hop → his next hop (${pairs.length} of ${ties.length})`,
    '',
    '| id | kind | from | to | file:line |',
    '| --- | --- | --- | --- | --- |',
    ...pairs.map(
      (pair) =>
        `| ${pair.id} | ${pair.kind} | ${pair.from} | ${pair.to} | ${place(pair.file, pair.line)} |`,
    ),
    '',
  ].join('\n');
};
