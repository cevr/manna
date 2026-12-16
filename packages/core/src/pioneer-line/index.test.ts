import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import {
  apparatusSpans,
  inApparatus,
  itemDate,
  listCoverage,
  type BookParagraph,
  cutLaterNotes,
  type PioneerBook,
  readBook,
  shownYear,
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
  yearBasis: 'none',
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
    'keeps a paragraph of a kept book unless dated after its until, on a page another book holds, or undated in a book read item by item',
    () =>
      Effect.sync(() => {
        const para = (order: number, ref: string, text = 'text', page = 0): BookParagraph => ({
          code: `${order}`,
          ref,
          order,
          page,
          text,
        });
        const read = (book: PioneerBook, paragraphs: readonly BookParagraph[]) => {
          const { kept, left } = readBook(book, paragraphs);
          return { kept: [...kept.keys()], left: Object.fromEntries(left) };
        };
        const periodical = row(1, 'ST', {
          kind: 'periodical',
          rule: 'her periodical articles, each dated',
          until: '1915-07-16',
        });
        expect(
          read(periodical, [
            para(1, 'ST, par. 1', 'the Estate introduces the volume'),
            para(2, 'ST July 15, 1915, par. 1'),
            para(3, 'ST, par. 9', 'her signature, dated by the item before it'),
            para(4, 'ST August 20, 1959, par. 1'),
          ]),
        ).toEqual({ kept: [2, 3], left: { 1: 'undated', 4: 'after-death' } });
        const paper = row(2, 'GCDB', { rule: 'paper of the pioneer line (owner, q227)' });
        expect(
          read(paper, [
            para(1, 'GCDB, page 1', 'Glory to God in the highest'),
            para(2, '2', '1899'),
            para(3, '3', 'the first issue'),
          ]),
        ).toEqual({ kept: [2, 3], left: { 1: 'undated' } });
        expect(
          read({ ...paper, yearBasis: 'imprint', year: 1872 }, [para(1, 'FP 1', 'a principle')]),
        ).toEqual({ kept: [1], left: {} });
        const sketches = row(934, 'HSFM', {
          overlap: { code: 'HS', pages: [[119, 249]], note: 'her pages, held by HS' },
        });
        expect(
          read(sketches, [para(1, 'HSFM 150.1', 'x', 150), para(2, 'HSFM 300.1', 'x', 300)]),
        ).toEqual({ kept: [2], left: { 1: 'overlap' } });
        expect(read(row(3, 'X', { ruling: 'out' }), [para(1, 'X 1.1')])).toEqual({
          kept: [],
          left: {},
        });
      }),
  );

  it.effect(
    'leaves out a paragraph that is wholly a later bracketed note, to its closing bracket, and cuts one from lifetime text',
    () =>
      Effect.sync(() => {
        const para = (order: number, text: string): BookParagraph => ({
          code: `${order}`,
          ref: `ADRE ${order}`,
          order,
          page: 0,
          text,
        });
        const { kept, left } = readBook(row(1640, 'ADRE'), [
          para(
            1,
            '[CD-ROM Editor’s Note: The Advent Review was published the latter part of 1850.',
          ),
          para(2, 'No. 1 (August): Paging = pp. 1-16'),
          para(3, 'No. 5 (November): published in Paris, Maine.]'),
          para(4, 'August 1850'),
          para(
            5,
            '[We give the following letters.—Ed.] [CD-ROM Editor’s Note: See the Ellen G. White CD-ROM.]',
          ),
          para(
            6,
            '[This article is also found in the compiled book “Lessons on Faith,” pp. 75-78.]',
          ),
          para(7, 'Ellen G. White Estate Silver Spring, Maryland'),
        ]);
        expect(Object.fromEntries(left)).toEqual({
          1: 'later-note',
          2: 'later-note',
          3: 'later-note',
          6: 'later-note',
        });
        expect(Object.fromEntries(kept)).toEqual({
          4: 'August 1850',
          5: '[We give the following letters.—Ed.]',
          7: 'Ellen G. White Estate Silver Spring, Maryland',
        });
        const letters = readBook(
          row(14053, '3LtMs', { rule: 'her letters and manuscripts, each dated' }),
          [
            {
              code: 'a',
              ref: 'Lt 64, 1876, par. 7',
              order: 1,
              page: 0,
              text: '[In 1973, the White Estate acquired the letters.',
            },
            {
              code: 'b',
              ref: 'Lt 64, 1876, par. 8',
              order: 2,
              page: 0,
              text: 'The setting of the letters.',
            },
            { code: 'c', ref: 'Lt 65, 1876', order: 3, page: 0, text: 'Lt 65, 1876' },
            { code: 'd', ref: 'Lt 65, 1876, par. 1', order: 4, page: 0, text: 'Dear Lucinda,' },
          ],
        );
        expect([...letters.kept.keys()]).toEqual([3, 4]);
        expect(cutLaterNotes('JWe [CD-ROM Editor’s Note: See EGW CD-ROM.]', false)).toEqual({
          text: 'JWe',
          whole: false,
          runsOn: false,
        });
        expect(cutLaterNotes('[Retyped November 4, 1993]', false).whole).toBe(true);
        expect(cutLaterNotes('[Retyped 1880 by the author]', false).whole).toBe(false);
      }),
  );

  it.effect('shows a year by its basis: an item its own, a series its span, none none', () =>
    Effect.sync(() => {
      expect(shownYear(row(1, 'GC', { year: 1888, yearBasis: 'imprint' }), 'GC 1.1')).toEqual(
        Option.some('1888'),
      );
      expect(shownYear(row(2, 'CIS', { year: 1848, yearBasis: 'none' }), 'CIS 363.2')).toEqual(
        Option.none(),
      );
      expect(
        shownYear(row(3, 'SpTB13', { yearBasis: 'series', yearRange: [1903, 1913] }), 'SpTB13 1'),
      ).toEqual(Option.some('1903–1913'));
      expect(
        shownYear(
          row(4, 'RH', {
            rule: 'her periodical articles, each dated',
            year: 1880,
            yearBasis: 'text',
          }),
          'RH July 16, 1895, par. 3',
        ),
      ).toEqual(Option.some('1895'));
    }),
  );

  it.effect(
    "places a later printing's apparatus by its ref codes and names the codes the book lacks",
    () =>
      Effect.sync(() => {
        const book = row(28, 'EW', {
          rule: 'later printing, later apparatus set apart',
          apparatus: [
            { from: 'EW vii', to: 'EW xxxii.1', what: 'the Historical Prologue' },
            { from: 'EW 297', to: 'EW 999', what: 'an appendix' },
          ],
        });
        const paragraphs = [
          { code: 'EW vii', order: 28 },
          { code: 'EW xxxii.1', order: 120 },
          { code: 'EW 11', order: 125 },
          { code: 'EW 297', order: 826 },
        ];
        const { spans, missing } = apparatusSpans(book, paragraphs);
        expect(spans).toEqual([[28, 120]]);
        expect(missing).toEqual(['EW 999']);
        expect(inApparatus(spans, 60)).toBe(true);
        expect(inApparatus(spans, 125)).toBe(false);
      }),
  );
});
