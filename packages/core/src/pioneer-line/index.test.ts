import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { itemDate, listCoverage, paragraphKept, type PioneerBook } from './index.js';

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
        const sketches = row(934, 'HSFM', {
          overlap: { code: 'HS', pages: [[119, 249]], note: 'her pages, held by HS' },
        });
        expect(paragraphKept(sketches, 'HSFM 150.1', 150)).toBe(false);
        expect(paragraphKept(sketches, 'HSFM 300.1', 300)).toBe(true);
        expect(paragraphKept(row(2, 'X', { ruling: 'out' }), 'X 1.1', 1)).toBe(false);
      }),
  );
});
