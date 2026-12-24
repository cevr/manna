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
  textYears,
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

  it.effect('a book added locally may be absent, but still needs its row', () =>
    Effect.sync(() => {
      const list = [row(1, 'DAR'), row(9, 'LOCAL', { local: true })];
      expect(listCoverage(list, [{ id: 1, code: 'DAR' }])).toEqual({ unlisted: [], gone: [] });
      expect(listCoverage([row(1, 'DAR')], [{ id: 9, code: 'LOCAL' }])).toEqual({
        unlisted: [{ id: 9, code: 'LOCAL' }],
        gone: [row(1, 'DAR')],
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

  it.effect(
    'reads the years a text carries as dates, and no counted, prophetic or page number',
    () =>
      Effect.sync(() => {
        expect(textYears('And the same amounts should also be raised during 1875.')).toEqual([]);
        expect(
          textYears(
            'not less than $300,000 must be raised for our School during the years 1874 and 1875.',
          ),
        ).toEqual([]);
        expect(
          textYears('we must have the sum in hand before the first day of January, 1874.'),
        ).toEqual([]);
        expect(textYears('LESSON XV / JANUARY 11, 1890')).toEqual([]);
        expect(textYears('JANUARY 11, 1890. Hebrews 8:2-6')).toEqual([]);
        expect(textYears('let God work upon your hearts.—Written in 1904.')).toEqual([1904]);
        expect(
          textYears(
            'our article, Permanency of the Cause, which appeared in Review for July 8, 1873',
          ),
        ).toEqual([1873]);
        expect(
          textYears('At the August (1908) camp-meeting in Los Angeles, our brethren pledged'),
        ).toEqual([1908]);
        expect(textYears('published in the Missionary Herald, for April, 1841, p. 160')).toEqual([
          1841,
        ]);
        expect(
          textYears('Say not in your heart Christ will not come in 1843, lest he come'),
        ).toEqual([]);
        expect(textYears('the 2300 days, or years, cannot end till A. D. 1847.')).toEqual([]);
        expect(
          textYears('shall come up to four hundred on the Book Fund before January 1873.'),
        ).toEqual([]);
        expect(textYears('The Health Reformer now (June, 1872,) makes its monthly visits')).toEqual(
          [1872],
        );
        expect(
          textYears('The “Advent Herald” of Nov. 22nd, 1851, speaking of the advent cause'),
        ).toEqual([1851]);
        expect(textYears('the council called at College View, September 6 to 8, 1905.')).toEqual([
          1905,
        ]);
        expect(textYears('Battle Creek, Mich., March, 1885.')).toEqual([1885]);
        expect(
          textYears('From the Herald April 19 [18 sic.], 1912; JULY 13, 1865; May [31], 1896'),
        ).toEqual([1912, 1865, 1896]);
        expect(
          textYears('in 1844 the 2300 days ended, as during the year 1798 the 1260 days'),
        ).toEqual([1844, 1798]);
        expect(
          textYears('the 2300 days, the 1260 years, of 1810 years, page 1844, Daniel 8:14'),
        ).toEqual([]);
        expect(textYears('7February 27, 1900, Washington correspondence')).toEqual([1900]);
      }),
  );

  it.effect('reads a bracketed note over its whole bracket for its later marker', () =>
    Effect.sync(() => {
      const para = (order: number, text: string): BookParagraph => ({
        code: `${order}`,
        ref: `Ms 7, 1904, par. ${order}`,
        order,
        page: 0,
        text,
      });
      const letters = row(1, '19LtMs', {
        rule: 'her letters and manuscripts, each dated',
        until: '1915-07-16',
      });
      const { kept, left } = readBook(letters, [
        para(1, 'Report of an Interview, January 14, 1904'),
        para(2, '[Up to 1902 the needs of the children were met by the public school.'),
        para(3, 'Iram James, chairman of the school board'),
        para(4, 'The report has remained in the files (Document File #102).]'),
        para(5, 'Sister White: [aside] The school is to be a family school.'),
        para(6, '[An open aside the author never closes'),
        para(7, 'The White Estate holds this letter.'),
      ]);
      expect([...kept.keys()]).toEqual([1, 5, 6, 7]);
      expect(Object.fromEntries(left)).toEqual({
        2: 'later-note',
        3: 'later-note',
        4: 'later-note',
      });
    }),
  );

  it.effect(
    'shows a year by its basis: an item its own, a bound as a floor, a series its span, none none',
    () =>
      Effect.sync(() => {
        expect(
          shownYear(row(5, 'ASLD', { year: 1885, yearBasis: 'text-bound' }), 'ASLD 7.1'),
        ).toEqual(Option.some('1885 or later'));
        expect(
          shownYear(
            row(6, 'TDOC', { year: 1920, yearBasis: 'text', yearRule: 'present' }),
            'TDOC 1.1',
          ),
        ).toEqual(Option.some('1920'));
        expect(shownYear(row(7, 'PBE', { year: 1903, yearBasis: 'external' }), 'PBE 1.1')).toEqual(
          Option.some('1903'),
        );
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
