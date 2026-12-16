import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { paragraphKept, pioneerBook, pioneerLine } from './index.js';

const ruled = (code: string) =>
  pioneerLine()
    .books.filter((book) => book.code === code)
    .map((book) => `${book.ruling}: ${book.rule}`);

describe('the committed pioneer list', () => {
  it.effect(
    'gives every book one row, with its year, the place it was read, a ruling and a rule',
    () =>
      Effect.sync(() => {
        const ids = pioneerLine().books.map((book) => book.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.length).toBe(1486);
        const incomplete = pioneerLine().books.filter(
          (book) =>
            book.code === '' ||
            book.title === '' ||
            book.yearFrom === '' ||
            book.rule === '' ||
            !['kept', 'out', 'doubtful-out'].includes(book.ruling),
        );
        expect(incomplete).toEqual([]);
        expect(
          pioneerLine().books.filter((book) => book.ruling === 'kept' && !('evidence' in book)),
        ).toEqual([]);
      }),
  );

  it.effect("rules the known posthumous and compiled books out, and the owner's items in", () =>
    Effect.sync(() => {
      expect(ruled('LTQ')).toEqual(["out: a first printing after the author's death"]);
      expect(ruled('SL')).toEqual(["out: a later hand: text added after the author's death"]);
      expect(ruled('CEv')).toEqual(["out: a compilation made after the author's death"]);
      expect(ruled('MML')).toEqual([
        "out: a later hand: edited by others after the author's death",
      ]);
      expect(ruled('DAR1909')).toEqual(["out: a later hand: text added after the author's death"]);
      expect(ruled('LS')).toEqual(['out: a later hand: completed by others after her death']);
      expect(ruled('PH048')[0]).toMatch(/^out: a compilation/u);
      expect(ruled('PH151')[0]).toMatch(/^out: a compilation/u);
      expect(ruled('LCFMC')).toEqual(['kept: lifetime edition']);
      expect(ruled('RWOI')).toEqual([
        'kept: later printing of a lifetime work, no later change stated',
      ]);
      for (const code of ['FP1889', 'HSFM', 'EGWARGC']) {
        expect(ruled(code)).toEqual(['kept: pioneer-era item (owner, q228)']);
      }
      expect(ruled('DAAR')).toEqual(['out: an author off the line']);
    }),
  );
  it.effect("dates a kept undated book by its text only within its author's life", () =>
    Effect.sync(() => {
      const died = pioneerLine().lineAuthorsDied;
      const late = pioneerLine().books.filter(
        (book) =>
          book.ruling === 'kept' &&
          book.rule.startsWith('text dated in the author') &&
          (book.year ?? 0) > Number((died[book.author]?.date ?? '1915').slice(0, 4)),
      );
      expect(late).toEqual([]);
      expect(ruled('PH144')).toEqual([
        'out: a compilation, undated (a string of credited quotations)',
      ]);
      expect(ruled('GSAM')).toEqual(["out: a later hand: text added after the author's death"]);
    }),
  );

  it.effect('counts the pages Historical Sketches shares with her book HS under HS only', () =>
    Effect.sync(() => {
      const sketches = pioneerBook(934);
      expect(Option.map(sketches, (book) => book.overlap?.code)).toEqual(Option.some('HS'));
      expect(Option.map(sketches, (book) => paragraphKept(book, 'HSFM 150.1', 150))).toEqual(
        Option.some(false),
      );
      expect(Option.map(sketches, (book) => paragraphKept(book, 'HSFM 300.1', 300))).toEqual(
        Option.some(true),
      );
    }),
  );
});
