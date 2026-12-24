import { Database } from 'bun:sqlite';
import { verseKey } from '@manna/core/find';
import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { bothReadings } from './bible-readings.ts';
import { diffLines, indexDiff } from './index-diff.ts';

type Para = readonly [
  id: number,
  book: number,
  ref: string,
  text: string,
  verses: readonly number[],
];

const JOHN = verseKey(43, 3, 16);
const ROMANS = verseKey(45, 6, 23);
const LOCAL = 9;

const index = (paras: readonly Para[]) => {
  const db = new Database(':memory:');
  db.run('CREATE TABLE books (id INTEGER, code TEXT)');
  db.run("INSERT INTO books VALUES (1, 'DAR'), (2, 'GC'), (9, 'MINE')");
  db.run('CREATE TABLE paras (id INTEGER, book INTEGER, ref TEXT, text TEXT)');
  db.run('CREATE TABLE refs (para INTEGER, verse INTEGER)');
  for (const [id, book, ref, text, verses] of paras) {
    db.run('INSERT INTO paras VALUES (?, ?, ?, ?)', [id, book, ref, text]);
    for (const verse of verses) db.run('INSERT INTO refs VALUES (?, ?)', [id, verse]);
  }
  return db;
};

describe('the index comparison', () => {
  it.effect('counts what each book gained, lost and changed, and names no book that kept all', () =>
    Effect.sync(() => {
      const old = index([
        [1, 1, 'DAR 1.1', 'grace', [JOHN, ROMANS]],
        [2, 1, 'DAR 1.2', 'law', [JOHN]],
        [3, 2, 'GC 1.1', 'light', [JOHN]],
      ]);
      const next = index([
        [1, 1, 'DAR 1.1', 'grace and truth', [JOHN]],
        [3, 2, 'GC 1.1', 'light', [JOHN]],
        [4, 9, 'MINE 1.1', 'rest', [JOHN, ROMANS]],
      ]);
      const none = { paragraphsAdded: 0, paragraphsRemoved: 0, textsChanged: 0, pairsRemoved: 0 };
      expect(indexDiff(old, next, new Set())).toEqual([
        {
          book: 1,
          code: 'DAR',
          paragraphsAdded: 0,
          paragraphsRemoved: 1,
          textsChanged: 1,
          pairsAdded: 0,
          pairsRemoved: 2,
        },
        { ...none, book: LOCAL, code: 'MINE', paragraphsAdded: 1, pairsAdded: 2 },
      ]);
      expect(diffLines(indexDiff(old, next, new Set()))[1]).toBe(
        '  all: paragraphs +1 -1, texts changed 1, pairs +2 -2',
      );
      expect(diffLines(indexDiff(old, old, new Set()))).toEqual([
        'no difference: the same paragraphs, texts and pairs',
      ]);
    }),
  );

  it.effect('reads a local book by its refs, since adding it again gives its rows new ids', () =>
    Effect.sync(() => {
      const old = index([
        [4, LOCAL, 'MINE 1', 'one', [JOHN]],
        [5, LOCAL, 'MINE 1', 'two', [JOHN]],
      ]);
      const again = index([
        [14, LOCAL, 'MINE 1', 'one', [JOHN]],
        [15, LOCAL, 'MINE 1', 'two', [ROMANS]],
      ]);
      const [diff] = indexDiff(old, again, new Set([LOCAL]));
      expect(diff).toEqual({
        book: LOCAL,
        code: 'MINE',
        paragraphsAdded: 0,
        paragraphsRemoved: 0,
        textsChanged: 0,
        pairsAdded: 1,
        pairsRemoved: 1,
      });
    }),
  );
});

describe('the second table', () => {
  it.effect("leaves out the rows of his three Bible Readings teachings and no other's", () =>
    Effect.sync(() => {
      const at = 'packages/cli/outputs/teachings';
      const rows = [
        `${at}/great-controversy/reading-102-origin-history-destiny-of-satan.md`,
        `${at}/state-of-the-dead/reading-105-the-two-resurrections.md`,
        `${at}/great-controversy/reading-115-the-ministration-of-good-angels.md`,
        `${at}/great-controversy/another.md`,
      ].map((file, id) => ({ id, file }));
      expect(bothReadings(rows, (shown) => [shown.map((row) => row.id).join()])).toEqual([
        '0,1,2,3',
        '\n[the same ranks without the three Bible Readings teachings: 1 of 4 rows]',
        '3',
      ]);
    }),
  );
});
