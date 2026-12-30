import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import {
  type BookParagraph,
  datedItems,
  pioneerBook,
  pioneerLine,
  readBook,
  shownYear,
} from './index.js';

const para = (order: number, ref: string, text: string, page = 0): BookParagraph => ({
  code: `${order}`,
  ref,
  order,
  page,
  text,
});

const read = (code: string, paragraphs: readonly BookParagraph[]) =>
  pioneerLine()
    .books.filter((book) => book.code === code)
    .map((book) => {
      const { kept, left } = readBook(book, paragraphs);
      return { kept: [...kept.keys()], left: Object.fromEntries(left) };
    });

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
        expect(ids.length).toBe(1487);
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
      expect(ruled('CIS')).toEqual(["kept: the author's own preface; no year shown"]);
      for (const code of ['FP1889', 'HSFM', 'EGWARGC']) {
        expect(ruled(code)).toEqual(['kept: pioneer-era item (owner, q228)']);
      }
      expect(ruled('DAAR')).toEqual(['out: an author off the line']);
    }),
  );

  it.effect(
    "keeps the 1889 Bible Readings by the owner's ruling on it, which lets no other in",
    () =>
      Effect.sync(() => {
        const items = pioneerLine().books.filter((book) =>
          book.rule.startsWith('pioneer-era item'),
        );
        expect(items.map((book) => `${book.code}: ${book.rule}`)).toEqual([
          'EGWARGC: pioneer-era item (owner, q228)',
          'FP1889: pioneer-era item (owner, q228)',
          'HSFM: pioneer-era item (owner, q228)',
          'BRHC89: pioneer-era item (owner, q267)',
        ]);
        const [readings] = items.slice(-1);
        expect(readings?.author).toContain('Review and Herald');
        expect(
          Option.flatMap(Option.fromUndefinedOr(readings), (book) =>
            shownYear(book, 'BRHC89 1.11'),
          ),
        ).toEqual(Option.some('1889'));
        expect(
          pioneerLine()
            .books.filter((book) => book.local)
            .map((book) => book.code),
        ).toEqual(['BRHC89']);
        expect(ruled('PH116')).toEqual([
          'out: a compilation: another hand frames her words in its text',
        ]);
        expect(ruled('BRHC99')[0]).toMatch(/^doubtful-out/u);
        expect(
          pioneerLine()
            .books.filter((book) => book.ruling === 'kept' && book.rule.includes('compilation'))
            .map((book) => book.code),
        ).toEqual([]);
      }),
  );

  it.effect(
    "keeps Jones's Consecrated Way by its lifetime year and Lessons on Faith by the owner's ruling on it alone",
    () =>
      Effect.sync(() => {
        expect(ruled('CWCP')).toEqual([
          "kept: a year an outside source states, in the author's lifetime",
        ]);
        expect(ruled('LOF_ATJ')).toEqual([
          'kept: articles of the line, gathered later (owner, 2026-12-30)',
        ]);
        const books = pioneerLine().books;
        expect(
          books
            .filter((book) => book.rule.startsWith('articles of the line, gathered later'))
            .map((book) => book.code),
        ).toEqual(['LOF_ATJ']);
        expect(
          books.filter((book) => book.citations === 'printed').map((book) => book.code),
        ).toEqual(['LOF_ATJ']);
        const shown = (code: string) =>
          books.filter((book) => book.code === code).map((book) => shownYear(book, ''));
        expect(shown('CWCP')).toEqual([Option.some('1905')]);
        expect(shown('LOF_ATJ')).toEqual([Option.some('1889–1900')]);
        const lessons = [
          para(4, 'LOF_ATJ 4', 'Ellen White’s Support'),
          para(5, 'LOF_ATJ 6.1', 'the compiler quotes her'),
          para(6, 'LOF_ATJ 7.1', 'The just shall live by faith.'),
        ].map((each) => ({ ...each, code: each.ref }));
        expect(read('LOF_ATJ', lessons)).toEqual([
          { kept: [6], left: { 4: 'apparatus', 5: 'apparatus' } },
        ]);
      }),
  );

  it.effect(
    "keeps a book by an outside source's year only with that year quoted, its publisher quoted or said to be missing, and the year before its author's death",
    () =>
      Effect.sync(() => {
        const rule = "a year an outside source states, in the author's lifetime";
        for (const code of ['COML', 'WWSJ', 'LCA']) expect(ruled(code)).toEqual([`kept: ${rule}`]);
        const { books, lineAuthorsDied } = pioneerLine();
        const rows = books.filter((book) => book.rule === rule);
        expect(
          rows.filter((book) => book.ruling !== 'kept' || book.yearBasis !== 'external'),
        ).toEqual([]);
        expect(
          rows
            .filter(
              ({ year, yearFrom }) =>
                !yearFrom.includes(`"Pub-Year ${year}"`) ||
                !/, read \d{4}-\d{2}-\d{2}\)/u.test(yearFrom) ||
                /"Publisher [^"]+"/u.test(yearFrom) ===
                  yearFrom.includes('the page names no publisher'),
            )
            .map((book) => book.code),
        ).toEqual([]);
        expect(
          rows
            .filter(
              ({ author, year }) =>
                !((year ?? Infinity) < Number(lineAuthorsDied[author]?.date.slice(0, 4))),
            )
            .map((book) => book.code),
        ).toEqual([]);
        for (const code of ['TFC', 'PNR', 'OGSO', 'LIWE', 'MWV1', 'MIRP', 'PH168', 'PH129']) {
          expect(ruled(code)).toEqual(['doubtful-out: lifetime first publication not shown']);
        }
      }),
  );

  it.effect(
    "holds out the leaflets strung together from excerpts of Ellen White's writings, whatever year their page gives",
    () =>
      Effect.sync(() => {
        const rule = 'doubtful-out: lifetime first publication not shown';
        expect(['PH022', 'PH037', 'PH029'].map((code) => [code, ruled(code)])).toEqual([
          ['PH022', [rule]],
          ['PH037', [rule]],
          ['PH029', [rule]],
        ]);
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
          ['GCDB', '1665.5..1665.22'],
          ['GCB', '1670.5..1670.21'],
          ['GCDB', '1663.5..1663.12'],
          ['GCB', '1669.5..1669.6'],
          ['PGGC', 'PGGC 2..PGGC 2.5'],
          ['AdEx', '730.265..730.266'],
          ['BEST', '1363.20..1363.20'],
          ['PBE', '1152.3..1152.4'],
        ].filter(([code = '', range = '']) => !opening(code).includes(range)),
      ).toEqual([]);
      expect(books.filter((book) => opening(book.code).includes('1680.2257..1680.2257'))).toEqual(
        [],
      );
      expect(ruled('DHF')).toEqual(["doubtful-out: a later hand: the edition adds others' words"]);
      expect(ruled('PH149')).toEqual([
        "out: a compilation in the author's lifetime (front matter states it)",
      ]);
    }),
  );

  it.effect(
    "gives every kept row a year basis, a text year no later than its author's death, a series row its span",
    () =>
      Effect.sync(() => {
        const line = pioneerLine();
        const kept = line.books.filter((book) => book.ruling === 'kept');
        const died = (author: string) =>
          Number((line.lineAuthorsDied[author]?.date ?? '').slice(0, 4));
        expect(
          kept
            .filter(
              (book) =>
                (book.yearBasis === 'text' &&
                  died(book.author) > 0 &&
                  (book.year ?? 0) > died(book.author)) ||
                (book.yearBasis !== 'none' && book.yearBasis !== 'series' && !('year' in book)) ||
                (book.yearBasis === 'series' && !('year' in book) && !('yearRange' in book)) ||
                (book.printing ?? book.year ?? 0) < (book.year ?? 0),
            )
            .map((book) => `${book.code} ${book.yearBasis} ${book.year ?? 'no year'}`),
        ).toEqual([]);
        const shown = (code: string) =>
          kept.filter((book) => book.code === code).map((book) => shownYear(book, ''));
        expect(shown('RWOI')).toEqual([Option.some('1888')]);
        expect(shown('TDOC')).toEqual([Option.some('1920')]);
        expect(shown('SpTB01')).toEqual([Option.some('1903')]);
        expect(shown('SpTB13')).toEqual([Option.some('1903–1913')]);
        expect(shown('CIS')).toEqual([Option.none()]);
        expect(shown('SDP')).toEqual([Option.none()]);
        expect(ruled('JEO')).toEqual(['doubtful-out: lifetime first publication not shown']);
        expect(ruled('PH012')).toEqual(['doubtful-out: lifetime first publication not shown']);
      }),
  );

  it.effect(
    'reads a dated-items row item by item, and leaves out the later notes of its corpus copy',
    () =>
      Effect.sync(() => {
        expect(
          read('ST', [
            para(
              1,
              'ST, par. 5',
              'the E.G. White articles published until shortly after Mrs. White’s death in 1915',
            ),
            para(2, 'ST January 1, 1880, par. 1', 'her article'),
            para(3, 'ST, par. 9', 'her signature'),
          ]),
        ).toEqual([{ kept: [2, 3], left: { 1: 'undated' } }]);
        expect(
          read('ADRE', [
            para(
              1,
              '1640.4',
              '[CD-ROM Editor’s Note: The Advent Review was published the latter part of 1850.',
            ),
            para(2, '1640.5', 'No. 1 (August): Paging = pp. 1-16'),
            para(3, '1640.11', 'No. 5 (November): published in Paris, Maine.]'),
            para(4, '1640.2000012', '1850'),
            para(5, 'ADRE August 1850, page 1', 'THE ADVENT REVIEW'),
          ]),
        ).toEqual([{ kept: [4, 5], left: { 1: 'later-note', 2: 'later-note', 3: 'later-note' } }]);
      }),
  );

  it.effect(
    'gives a kept row a single text year only by a rule it records, and a text bound within the lifetime',
    () =>
      Effect.sync(() => {
        const line = pioneerLine();
        const kept = line.books.filter((book) => book.ruling === 'kept');
        expect(
          kept
            .filter((book) => book.yearBasis === 'text')
            .filter(
              (book) =>
                (book.year ?? 0) === 0 ||
                (book.yearRule === 'item') !== datedItems(book) ||
                (book.yearRule !== 'item' && (book.yearQuote ?? '') === ''),
            )
            .map((book) => `${book.code} ${book.yearRule ?? 'no rule'}`),
        ).toEqual([]);
        expect(
          kept
            .filter((book) => book.yearBasis === 'text' && (book.yearRule ?? 'none') === 'none')
            .map((book) => book.code),
        ).toEqual([]);
        expect(
          kept
            .filter(
              (book) =>
                book.yearBasis === 'text-bound' ||
                (book.yearBasis === 'text' && book.yearRule !== 'item'),
            )
            .filter(
              (book) =>
                (book.textYear ?? 0) === 0 ||
                (book.year ?? 0) < (book.textYear ?? 0) ||
                (book.yearBasis === 'text-bound' && book.year !== book.textYear) ||
                (['dateline', 'present'].includes(book.yearRule ?? '') &&
                  (book.textYear ?? 0) > (book.year ?? 0)),
            )
            .map(
              (book) =>
                `${book.code} ${book.yearBasis} ${book.year ?? 'no year'} text ${book.textYear ?? 'none'}`,
            ),
        ).toEqual([]);
        const died = (book: (typeof kept)[number]) =>
          Number((book.until ?? line.lineAuthorsDied[book.author]?.date ?? '9999').slice(0, 4));
        const bounds = kept.filter((book) => book.yearBasis === 'text-bound');
        expect(bounds.length).toBeGreaterThan(100);
        expect(
          bounds
            .filter((book) => (book.year ?? 9999) > died(book))
            .map((book) => `${book.code} ${book.year ?? 'no year'}`),
        ).toEqual([]);
        const shown = (code: string) =>
          line.books.filter((book) => book.code === code).map((book) => shownYear(book, ''));
        expect(shown('ASLD')).toEqual([Option.some('1885 or later')]);
        expect(shown('EAAP')).toEqual([Option.some('1873 or later')]);
        expect(shown('SASW')).toEqual([Option.none()]);
        expect(shown('SSTR')).toEqual([Option.some('1841 or later')]);
        expect(shown('SpTB14')).toEqual([Option.some('1908 or later')]);
        expect(shown('MRSH')).toEqual([Option.some('1842')]);
        expect(shown('FRGC')).toEqual([Option.some('1840')]);
        expect(shown('AWMW')).toEqual([Option.some('1872')]);
        expect(shown('BEARF')).toEqual([Option.some('1851 or later')]);
        expect(shown('BMDN')).toEqual([Option.none()]);
        expect(shown('SpTB04')).toEqual([Option.some('1905')]);
        expect(shown('SpTB09')).toEqual([Option.some('1907')]);
        expect(shown('HSFD')).toEqual([Option.some('1873')]);
        expect(shown('PBE')).toEqual([Option.some('1903')]);
        expect(
          line.books
            .filter((book) => ['CGRRLL', 'PBE', 'S23D', 'PH116'].includes(book.code))
            .map((book) => `${book.code} ${book.ruling} ${book.yearBasis}`),
        ).toEqual([
          'PH116 out text-bound',
          'CGRRLL kept text',
          'PBE kept external',
          'S23D kept text',
        ]);
      }),
  );

  it.effect('counts the pages Historical Sketches shares with her book HS under HS only', () =>
    Effect.sync(() => {
      const sketches = pioneerBook(934);
      expect(Option.map(sketches, (book) => book.overlap?.code)).toEqual(Option.some('HS'));
      expect(
        read('HSFM', [para(1, 'HSFM 150.1', 'hers', 150), para(2, 'HSFM 300.1', 'his', 300)]),
      ).toEqual([{ kept: [2], left: { 1: 'overlap' } }]);
    }),
  );
});
