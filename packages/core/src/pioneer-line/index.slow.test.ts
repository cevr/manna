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
      expect(ruled('RWOI')).toEqual(['kept: later printing, later apparatus set apart']);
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
    }),
  );

  it.effect("sets a later printing's apparatus apart only on a kept row that names it", () =>
    Effect.sync(() => {
      const books = pioneerLine().books;
      const setApart = books.filter(
        (book) => book.rule === 'later printing, later apparatus set apart',
      );
      expect(setApart.filter((book) => (book.apparatus ?? []).length === 0)).toEqual([]);
      expect(books.filter((book) => 'apparatus' in book && book.ruling !== 'kept')).toEqual([]);
      expect(ruled('EW')).toEqual(['kept: later printing, later apparatus set apart']);
      expect(ruled('GSAM')).toEqual(['kept: later printing, later apparatus set apart']);
      const opening = (code: string) =>
        books
          .filter((book) => book.code === code)
          .flatMap((book) => (book.apparatus ?? []).map((range) => `${range.from}..${range.to}`));
      expect(
        [
          ['AA', 'AA v..AA vi.3'],
          ['GC', 'GC iii..GC iv.5'],
          ['MH', 'MH 7..MH 8.3'],
          ['PP', 'PP 17..PP 28.3'],
          ['DA', 'DA 17..DA 17.9'],
          ['TDOC', '1387.10..1387.10'],
        ].filter(([code = '', range = '']) => !opening(code).includes(range)),
      ).toEqual([]);
      expect(ruled('DHF')).toEqual(["doubtful-out: a later hand: the edition adds others' words"]);
      expect(ruled('PH149')).toEqual([
        "out: a compilation in the author's lifetime (front matter states it)",
      ]);
    }),
  );

  it.effect(
    "gives every kept row a year no later than its author's death, its printing beside it",
    () =>
      Effect.sync(() => {
        const line = pioneerLine();
        const itemByItem = /each dated|issues dated|paper of the pioneer line|Millerite paper/u;
        const wrong = line.books.filter((book) => {
          const died = Number((line.lineAuthorsDied[book.author]?.date ?? '').slice(0, 4));
          const year = book.year ?? 0;
          return (
            book.ruling === 'kept' &&
            (year === 0 ||
              (died > 0 && year > died && !itemByItem.test(book.rule)) ||
              (book.printing ?? year) < year)
          );
        });
        expect(wrong.map((book) => `${book.code} ${book.year ?? 'no year'}`)).toEqual([]);
        expect(ruled('JEO')).toEqual(['doubtful-out: lifetime first publication not shown']);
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
