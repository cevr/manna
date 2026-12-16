/**
 * The pioneer line: every book of the paragraph corpus ruled in or out of the
 * owner's line ("Ellen White, U. Smith, Haskell, J. N. Andrews, James White,
 * J. H. Waggoner, Loughborough, Bates, A. T. Jones, E. J. Waggoner, Prescott,
 * William Miller, Samuel Snow and the other Millerite writers; every lifetime
 * edition"), each from its own front matter. `README.md` says how a row reads.
 */

import { Option, Schema } from 'effect';

import data from './books.json';

/** Whether a book is on the line, off it, or left off because its front matter does not settle it. */
export const PioneerRuling = Schema.Literals(['kept', 'out', 'doubtful-out']);
export type PioneerRuling = typeof PioneerRuling.Type;

/** A run of a later printing's added matter (a foreword, prologue, sketch, appendix, notes or
 *  index), from the paragraph with corpus ref code `from` to the one with `to` in corpus order. */
export const LaterApparatus = Schema.Struct({
  from: Schema.String,
  to: Schema.String,
  what: Schema.String,
});
export type LaterApparatus = typeof LaterApparatus.Type;

/** Where a row's year comes from: the book's own imprint (title page, copyright line, its own
 *  dateline), the latest date its text gives as its own present (a dateline, "at the present
 *  time", a signature date, a credit line naming where it was first printed), only a bound from
 *  the series it belongs to, a named outside source, or nowhere. */
export const YearBasis = Schema.Literals(['imprint', 'text', 'series', 'external', 'none']);
export type YearBasis = typeof YearBasis.Type;

/** One corpus book's row in the list (`README.md`, "A row"). */
export const PioneerBook = Schema.Struct({
  id: Schema.Int,
  code: Schema.String,
  title: Schema.String,
  author: Schema.String,
  kind: Schema.String,
  ruling: PioneerRuling,
  rule: Schema.String,
  year: Schema.optionalKey(Schema.Int),
  yearFrom: Schema.String,
  yearBasis: YearBasis,
  yearRange: Schema.optionalKey(Schema.Tuple([Schema.Int, Schema.Int])),
  printing: Schema.optionalKey(Schema.Int),
  evidence: Schema.optionalKey(Schema.String),
  attribution: Schema.optionalKey(Schema.String),
  until: Schema.optionalKey(Schema.String),
  overlap: Schema.optionalKey(
    Schema.Struct({
      code: Schema.String,
      pages: Schema.Array(Schema.Tuple([Schema.Int, Schema.Int])),
      note: Schema.String,
    }),
  ),
  apparatus: Schema.optionalKey(Schema.Array(LaterApparatus)),
});
export type PioneerBook = typeof PioneerBook.Type;

/** The list as committed: the corpus it was read from, the line authors' deaths and every book's row. */
export const PioneerLine = Schema.Struct({
  corpus: Schema.String,
  lineAuthorsDied: Schema.Record(
    Schema.String,
    Schema.Struct({ date: Schema.String, source: Schema.String }),
  ),
  books: Schema.Array(PioneerBook),
});
export type PioneerLine = typeof PioneerLine.Type;

const decodeLine = Schema.decodeUnknownSync(PioneerLine);
const decoded: PioneerLine[] = [];

/** The committed list, decoded once on first use, so a module that only imports this one pays nothing. */
export const pioneerLine = (): PioneerLine => {
  const line = decoded[0] ?? decodeLine(data);
  if (decoded.length === 0) decoded.push(line);
  return line;
};

/** A book's row by its corpus book id, if the list has one. */
export const pioneerBook = (id: number): Option.Option<PioneerBook> =>
  Option.fromUndefinedOr(pioneerLine().books.find((book) => book.id === id));

/** A corpus book as its books table gives it. */
export interface CorpusBookRow {
  readonly id: number;
  readonly code: string;
}

/** The corpus books the list has no row for, and the list rows whose book the corpus no longer holds. */
export const listCoverage = (list: readonly PioneerBook[], corpus: readonly CorpusBookRow[]) => {
  const listed = new Set(list.map((book) => book.id));
  const held = new Set(corpus.map((book) => book.id));
  return {
    unlisted: corpus.filter((book) => !listed.has(book.id)),
    gone: list.filter((book) => !held.has(book.id)),
  };
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DATED = new RegExp(
  `(${MONTHS.join('|')})\\.?\\s+(\\d{1,2}),\\s*(1[6-9]\\d\\d|20\\d\\d)`,
  'u',
);
const YEAR = /(?:^|\s)(1[6-9]\d\d|20\d\d)(?=,|\s|$)/u;

/** An item's date from its ref code: "RH July 16, 1915, par. 3" gives 1915-07-16; a ref that
 *  names only a year ("Lt 12, 1915, par. 1", "GCB 1895, page 30.8") gives the year alone;
 *  none when the ref names no date. */
export const itemDate = (ref: string): Option.Option<string> =>
  Option.fromNullishOr(DATED.exec(ref)).pipe(
    Option.map(
      (day) =>
        `${day[3] ?? ''}-${String(MONTHS.indexOf(day[1] ?? '') + 1).padStart(2, '0')}-${(day[2] ?? '').padStart(2, '0')}`,
    ),
    Option.orElse(() =>
      Option.fromNullishOr(YEAR.exec(ref)).pipe(Option.map((year) => year[1] ?? '')),
    ),
  );

/** A paragraph of a book as the corpus orders it: its ref code and its place. */
export interface CorpusParagraph {
  readonly code: string;
  readonly order: number;
}

/** The places of a book's later apparatus, each range from its `from` paragraph to its `to` in
 *  corpus order, and the ref codes the book's paragraphs lack. */
export const apparatusSpans = (book: PioneerBook, paragraphs: readonly CorpusParagraph[]) => {
  const orderOf = new Map(paragraphs.map((paragraph) => [paragraph.code, paragraph.order]));
  const ranges = book.apparatus ?? [];
  return {
    spans: ranges.flatMap((range) =>
      Option.toArray(
        Option.all([
          Option.fromUndefinedOr(orderOf.get(range.from)),
          Option.fromUndefinedOr(orderOf.get(range.to)),
        ]),
      ),
    ),
    missing: ranges.flatMap((range) => [range.from, range.to]).filter((code) => !orderOf.has(code)),
  };
};

/** Whether a paragraph's place falls in one of a book's apparatus spans. */
export const inApparatus = (spans: readonly (readonly [number, number])[], order: number) =>
  spans.some(([from, to]) => order >= from && order <= to);

const DATED_ITEMS = new Set([
  'her periodical articles, each dated',
  "the author's articles in a periodical, each dated",
  'paper of the pioneer line (owner, q227)',
  'her letters and manuscripts, each dated',
  'a Millerite paper, its issues dated',
]);

/** Whether a row is read item by item, each paragraph dated by its item: a periodical, a paper or
 *  her letters, unless the row's year is its own imprint, which dates the whole book. */
export const datedItems = (book: PioneerBook) =>
  DATED_ITEMS.has(book.rule) && book.yearBasis !== 'imprint';

const DATE_LINE = new RegExp(
  `^[\\s\\W]*(?:(?:${MONTHS.join('|')})\\.?\\s+(?:\\d{1,2},?\\s*)?)?(?:1[6-9]\\d\\d)[\\s.\\]]*$`,
  'u',
);

/** The date a paragraph that is only a date line ("February 16, 1899", "August 1850", "1899")
 *  gives the item it heads. */
const headingDate = (text: string): Option.Option<string> =>
  Option.filter(Option.some(text), (line) => line.length <= 40 && DATE_LINE.test(line)).pipe(
    Option.flatMap(itemDate),
  );

/** A bracketed note naming a later product: the CD-ROM, a compiled book, the White Estate, a
 *  collection's editors, or a retyping after 1944, when the last author of the line had died. */
export const LATER_NOTE =
  /CD-ROM|compiled book|White Estate|Not included in this collection|Retyped[^\]]*?\b(?:19[4-9]\d|20\d\d)\b/iu;

interface Segment {
  readonly text: string;
  readonly bracketed: boolean;
}

/** A paragraph's text cut into its runs outside brackets and its top-level bracketed groups, the
 *  first a group already open when `carried`, the last a group still open at the end. */
const segments = (text: string, carried: boolean): readonly Segment[] => {
  const runs: Segment[] = [];
  let depth = Number(carried);
  let current = '';
  for (const char of text) {
    if (char === '[' && depth === 0) {
      runs.push({ text: current, bracketed: false });
      current = '';
    }
    const closing = char === ']' && depth > 0;
    current += char;
    depth += Number(char === '[') - Number(closing);
    if (closing && depth === 0) {
      runs.push({ text: current, bracketed: true });
      current = '';
    }
  }
  runs.push({ text: current, bracketed: depth > 0 });
  return runs;
};

/** One paragraph read for later notes: its text with each later bracketed note cut, whether a
 *  later note was all it held, and whether a later note runs on into the next paragraph. */
export const cutLaterNotes = (text: string, carried: boolean) => {
  const runs = segments(text, carried);
  const later = (run: Segment, index: number) =>
    run.bracketed && ((carried && index === 0) || LATER_NOTE.test(run.text));
  const kept = runs
    .filter((run, index) => !later(run, index))
    .map((run) => run.text)
    .join('')
    .trim();
  const cut = runs.some(later);
  return {
    text: kept,
    whole: cut && kept === '',
    runsOn:
      runs.length > 0 &&
      later(runs[runs.length - 1] ?? { text: '', bracketed: false }, runs.length - 1),
  };
};

/** The item a ref names when it ends in the item's year, with or without a paragraph number
 *  ("3LtMs, Lt 64, 1876, par. 7" and "3LtMs, Lt 64, 1876" both name "3LtMs, Lt 64, 1876"): a
 *  later note left open ends with its item. */
const ITEM = /^(.+, \d{4})(?:, par\. \d+)?$/u;

/** A paragraph of a book as the reader reads it: its corpus ref code, the ref it is cited by, its
 *  place, its printed page (0 when the corpus gives none) and its text. */
export interface BookParagraph extends CorpusParagraph {
  readonly ref: string;
  readonly page: number;
  readonly text: string;
}

/** Why the line leaves a paragraph of a kept book out. */
export type LeftOut = 'overlap' | 'after-death' | 'undated' | 'apparatus' | 'later-note';

/** One book read as the line reads it: each kept paragraph's place with its text (each later
 *  bracketed note cut), and why each other paragraph is left out. A paragraph is left out when
 *  another kept book holds its page, when its date passes the row's `until`, when it lies in a later
 *  apparatus range, when it is wholly a later bracketed note (to the note's closing bracket,
 *  however many paragraphs it runs, or to the end of its item when the bracket never closes), or when a dated-items row cannot date it (by its ref, or,
 *  item by item, the nearest dated heading or ref before it); the first of these names why. */
export const readBook = (book: PioneerBook, paragraphs: readonly BookParagraph[]) => {
  const kept = new Map<number, string>();
  const left = new Map<number, LeftOut>();
  if (book.ruling !== 'kept') return { kept, left };
  const { spans } = apparatusSpans(book, paragraphs);
  const byItem = datedItems(book);
  let date: Option.Option<string> = Option.none();
  let carried = false;
  let item = '';
  for (const paragraph of paragraphs.toSorted((a, b) => a.order - b.order)) {
    const itemNow = ITEM.exec(paragraph.ref)?.[1] ?? item;
    carried = carried && itemNow === item;
    item = itemNow;
    date = Option.orElse(itemDate(paragraph.ref), () =>
      Option.filter(
        Option.orElse(headingDate(paragraph.text.trim()), () => date),
        () => byItem,
      ),
    );
    const note = cutLaterNotes(paragraph.text, carried);
    carried = note.runsOn;
    const afterDeath = Option.all([Option.fromUndefinedOr(book.until), date]).pipe(
      Option.exists(([until, day]) => day.slice(0, until.length) > until),
    );
    const reasons: readonly (readonly [boolean, LeftOut])[] = [
      [
        (book.overlap?.pages ?? []).some(
          ([from, to]) => paragraph.page >= from && paragraph.page <= to,
        ),
        'overlap',
      ],
      [afterDeath, 'after-death'],
      [inApparatus(spans, paragraph.order), 'apparatus'],
      [note.whole, 'later-note'],
      [byItem && Option.isNone(date), 'undated'],
    ];
    Option.fromUndefinedOr(reasons.find(([hit]) => hit)).pipe(
      Option.map(([, reason]) => reason),
      Option.match({
        onNone: () => kept.set(paragraph.order, note.text),
        onSome: (reason) => left.set(paragraph.order, reason),
      }),
    );
  }
  return { kept, left };
};

/** The year a consumer may show beside a tie from a book's paragraph: the item's own year when
 *  the book is read item by item and the ref names one; else the row's year when it comes from
 *  the imprint, the text or a named outside source, the number's own year or the series' span
 *  when only the series bounds it, and nothing when the book shows no year. */
export const shownYear = (book: PioneerBook, ref: string): Option.Option<string> =>
  Option.filter(itemDate(ref), () => datedItems(book)).pipe(
    Option.map((date) => date.slice(0, 4)),
    Option.orElse(() =>
      Option.filter(Option.some(book), (row) => row.yearBasis !== 'none').pipe(
        Option.flatMap((row) =>
          Option.orElse(Option.map(Option.fromUndefinedOr(row.year), String), () =>
            Option.map(
              Option.filter(
                Option.fromUndefinedOr(row.yearRange),
                () => row.yearBasis === 'series',
              ),
              ([first, last]) => `${first}–${last}`,
            ),
          ),
        ),
      ),
    ),
  );
