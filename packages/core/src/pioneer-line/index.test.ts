import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import {
  itemDate,
  listCoverage,
  paragraphKept,
  pioneerBook,
  pioneerLine,
  type PioneerBook,
} from './index.js';

const row = (id: number, code: string, extra: Partial<PioneerBook> = {}): PioneerBook => ({
  id,
  code,
  title: code,
  author: 'Uriah Smith',
  kind: 'book',
  ruling: 'kept',
  rule: 'lifetime edition',
  yearFrom: 'none in the book',
  ...extra,
});

const ruled = (code: string) =>
  pioneerLine.books
    .filter((book) => book.code === code)
    .map((book) => `${book.ruling}: ${book.rule}`);

describe('the pioneer line', () => {
  it.effect('names the corpus books it has no row for, and the rows whose book is gone', () =>
    Effect.sync(() => {
      const corpus = [
        { id: 1, code: 'DAR' },
        { id: 2, code: 'SL' },
      ];
      expect(listCoverage([row(1, 'DAR'), row(3, 'LTQ')], corpus)).toEqual({
        unlisted: [{ id: 2, code: 'SL' }],
        gone: [row(3, 'LTQ')],
      });
    }),
  );

  it.effect(
    'gives every book one row, with its year, the place it was read, a ruling and a rule',
    () =>
      Effect.sync(() => {
        const ids = pioneerLine.books.map((book) => book.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.length).toBe(1486);
        const incomplete = pioneerLine.books.filter(
          (book) =>
            book.code === '' ||
            book.title === '' ||
            book.yearFrom === '' ||
            book.rule === '' ||
            !['kept', 'out', 'doubtful-out'].includes(book.ruling),
        );
        expect(incomplete).toEqual([]);
        expect(
          pioneerLine.books.filter((book) => book.ruling === 'kept' && !('evidence' in book)),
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

  it.effect('dates an item from its ref code: a day where it gives one, a letter by its year', () =>
    Effect.sync(() => {
      expect(itemDate('RH July 16, 1915, par. 3')).toEqual(Option.some('1915-07-16'));
      expect(itemDate('ST August 5,  1880, par. 1')).toEqual(Option.some('1880-08-05'));
      expect(itemDate('Lt 12, 1915, par. 1')).toEqual(Option.some('1915'));
      expect(itemDate('GCB/GCDB 1895, page 30.8')).toEqual(Option.some('1895'));
      expect(itemDate('ASHL October-December 1894, page 87.1')).toEqual(Option.some('1894'));
      expect(itemDate('GC 413.2')).toEqual(Option.none());
      expect(itemDate('SSP 1900.1')).toEqual(Option.none());
    }),
  );

  it.effect(
    'keeps a paragraph of a kept book unless dated after its until or on a page another book holds',
    () =>
      Effect.sync(() => {
        const periodical = row(1, 'RH', { kind: 'periodical', until: '1915-07-16' });
        expect(paragraphKept(periodical, 'RH July 15, 1915, par. 1', 0)).toBe(true);
        expect(paragraphKept(periodical, 'RH August 20, 1959, par. 1', 0)).toBe(false);
        expect(paragraphKept(periodical, 'Lt 12, 1915, par. 1', 0)).toBe(true);
        expect(paragraphKept(periodical, 'RH, par. 1', 0)).toBe(true);
        const sketches = pioneerBook(934);
        expect(Option.map(sketches, (book) => book.overlap?.code)).toEqual(Option.some('HS'));
        expect(Option.map(sketches, (book) => paragraphKept(book, 'HSFM 150.1', 150))).toEqual(
          Option.some(false),
        );
        expect(Option.map(sketches, (book) => paragraphKept(book, 'HSFM 300.1', 300))).toEqual(
          Option.some(true),
        );
        expect(paragraphKept(row(2, 'X', { ruling: 'out' }), 'X 1.1', 1)).toBe(false);
      }),
  );
});
