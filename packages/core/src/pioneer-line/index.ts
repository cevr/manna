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
const PioneerRuling = Schema.Literals(['kept', 'out', 'doubtful-out']);
type PioneerRuling = typeof PioneerRuling.Type;

/** A run of a later printing's added matter (a foreword, prologue, sketch, appendix, notes or
 *  index), from the paragraph with corpus ref code `from` to the one with `to` in corpus order. */
const LaterApparatus = Schema.Struct({
  from: Schema.String,
  to: Schema.String,
  what: Schema.String,
});
type LaterApparatus = typeof LaterApparatus.Type;

/** A run of a book that another than its author wrote (a chapter, or several), from the paragraph
 *  with corpus ref code `from` to the one with `to` in corpus order. */
const WrittenBy = Schema.Struct({
  from: Schema.String,
  to: Schema.String,
  author: Schema.String,
});

/** Where a row's year comes from: the book's own imprint (title page, copyright line, its own
 *  dateline), its text dating itself by one of the four rules of `YearRule`, only the latest year
 *  its text carries (a floor: the work is of that year or later), only a bound from the series it
 *  belongs to, a named outside source, or nowhere. */
const YearBasis = Schema.Literals(['imprint', 'text', 'text-bound', 'series', 'external', 'none']);
type YearBasis = typeof YearBasis.Type;

/** How a text dates itself: a dateline or signature date opening or closing the work or its
 *  preface, words naming its present year ("at the present time"), a credit line of its first
 *  printing or reading, or each item's own date in a row read item by item. */
const YearRule = Schema.Literals(['dateline', 'present', 'credit', 'item']);
type YearRule = typeof YearRule.Type;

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
  yearRule: Schema.optionalKey(YearRule),
  yearQuote: Schema.optionalKey(Schema.String),
  textYear: Schema.optionalKey(Schema.Int),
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
  /** The runs of the book another than `author` wrote, each under its writer's name. */
  writers: Schema.optionalKey(Schema.Array(WrittenBy)),
  /** The corpus's copy prints its verse citations as plain text, with no link to read them from, so
   *  the index reads them from the text. */
  citations: Schema.optionalKey(Schema.Literal('printed')),
  /** The book is in a corpus only where someone added it (`manna egw add`), so a corpus may lack it. */
  local: Schema.optionalKey(Schema.Literal(true)),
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
interface CorpusBookRow {
  readonly id: number;
  readonly code: string;
}

/** The corpus books the list has no row for, and the list rows whose book the corpus no longer
 *  holds; a `local` row's book is not missed, since only a corpus it was added to holds it. */
export const listCoverage = (list: readonly PioneerBook[], corpus: readonly CorpusBookRow[]) => {
  const listed = new Set(list.map((book) => book.id));
  const held = new Set(corpus.map((book) => book.id));
  return {
    unlisted: corpus.filter((book) => !listed.has(book.id)),
    gone: list.filter((book) => !held.has(book.id) && !book.local),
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

const MONTH_FORMS = [
  ...MONTHS,
  ...MONTHS.map((month) => month.toUpperCase()),
  ...['Jan', 'Feb', 'Mar', 'Apr', 'Jun', 'Jul', 'Aug', 'Sep', 'Sept', 'Oct', 'Nov', 'Dec'],
];
const DAY = String.raw`\[?\d{1,2}(?:st|nd|rd|th|d)?\]?(?:\s*\[[^\]]{0,12}\])?`;
const A_YEAR = String.raw`(1[7-9]\d\d)(?!\d)`;
const NOT_A_COUNT = String.raw`(?!\s*(?:years?|days?|pages?|verses?|miles?|men|persons|copies|souls)\b)`;

/** The years a text carries as dates: a month, in capitals or not, with or without its day or days
 *  and a year, the year bare or in parentheses or brackets ("Sept. 11, 1844", "Nov. 22nd, 1851",
 *  "September 6 to 8, 1905", "March, 1885", "May [31], 1896", "JULY 13, 1865", "August (1908)"), or
 *  a year after "in", "of", "since", "during", "the year" or "A. D.", from 1700 to 1999. A number
 *  that counts (1260 days, 2300 days), a verse or a page is no year. */
export const YEAR_PATTERNS: readonly RegExp[] = [
  new RegExp(
    String.raw`(?<![A-Za-z])(?:${MONTH_FORMS.join('|')})\.?,?\s+(?:${DAY}(?:\s*(?:to|-|–|and)\s*${DAY})?\.?,?\s+)?[([]?${A_YEAR}${NOT_A_COUNT}`,
    'gu',
  ),
  new RegExp(
    String.raw`\b(?:[Ii]n|[Oo]f|[Ss]ince|[Dd]uring|[Tt]he year|A\.\s?D\.)\s+(?:the\s+(?:year|spring|summer|autumn|fall|winter)\s+(?:of\s+)?)?${A_YEAR}${NOT_A_COUNT}`,
    'gu',
  ),
];

/** Words that make a sentence a prediction, a plan or a target rather than a date the text carries
 *  as past or present: "will", "shall", "would", "should", "must", "let", "ought", "to come", "end",
 *  "terminate", "expire", "run out", "down to", "until", "till", "before", "occurs", "fulfil",
 *  "expect", "look for". */
export const PREDICTION =
  /\b(?:will|shall|would|should|must|let|ought|to come|ends?|ending|terminat\w*|expir\w*|run(?:s)? out|down to|until|till|before|occurs?|fulfil\w*|expect\w*|look(?:ing)? for)\b/iu;

/** Words that, governing a full date in its own phrase, make it a target or the bound of a
 *  reckoning ("before January 1873", "until March 21, 1844", "before the first day of January,
 *  1874", "by the first of May, 1875", "between March 21, 1843, and March 21, 1844"). */
const TARGET =
  /\b(?:before|until|till|by|between|and|to|end\w*|terminat\w*|expir\w*)(?:\s+(?:the|first|last|close|end|middle|beginning|day|days|week|month|part|of|on|or))*\s+$/iu;

/** A lesson's heading: a "LESSON <numeral>" line, or a short paragraph of a date and the Scripture
 *  it sets ("JANUARY 11, 1890. Hebrews 8:2-6"). Its date is the day the lesson is appointed for,
 *  printed before it, so it is no date of the text. */
const LESSON_HEADING =
  /\bLESSON\s+[IVXLC\d]+\b|^[^.]{0,30}\d{4}[.,]?\s+(?:[1-3]\s?)?[A-Z][a-z]+\.?\s+\d+:\d+(?:\s*[-–,]\s*\d+)*\.?\s*$/u;

/** The sentence around a place in a text: from the end of the sentence before (a stop after a word
 *  of two letters or more, so "A. D." and initials do not end one, or before the dash of a credit
 *  line, "souls.—Written in 1904.") to the end of its own. */
const sentenceAt = (text: string, at: number) => {
  const stops = Array.from(
    text.matchAll(/(?<=[a-z]{2}[.!?]["”’)]?)(?:\s+|(?=[—–][A-Z]))/gu),
    (stop) => stop.index ?? 0,
  );
  const start = stops.filter((stop) => stop < at).at(-1) ?? 0;
  const end = stops.find((stop) => stop > at) ?? text.length;
  return text.slice(start, end);
};

/** Whether a date at a place is one the text carries as past or present: a full date unless a
 *  target word governs it in its phrase (`TARGET`) or it heads a lesson (`LESSON_HEADING`), a bare year unless its sentence is a prediction
 *  or a target (`PREDICTION`). In doubt a year does not count, which only lowers a floor. */
const asPastOrPresent = [
  (text: string, at: number) =>
    !TARGET.test(text.slice(Math.max(0, at - 50), at)) &&
    !(text.length <= 80 && LESSON_HEADING.test(text)),
  (text: string, at: number) => !PREDICTION.test(sentenceAt(text, at)),
];

/** Each year a text carries as a date it gives as past or present, by `YEAR_PATTERNS` and
 *  `asPastOrPresent`, in no order, so a floor read from them is never later than the text's own
 *  time. */
export const textYears = (text: string): readonly number[] =>
  YEAR_PATTERNS.flatMap((pattern, kind) =>
    Array.from(text.matchAll(pattern))
      .filter((match) => asPastOrPresent[kind]?.(text, match.index ?? 0) ?? false)
      .map((match) => Number(match[1] ?? 0)),
  );

/** A paragraph of a book as the corpus orders it: its ref code and its place. */
export interface CorpusParagraph {
  readonly code: string;
  readonly order: number;
}

/** The places of ranges of ref codes in a book, and the codes its paragraphs lack. */
export const spansOf = (
  ranges: readonly { readonly from: string; readonly to: string }[],
  paragraphs: readonly CorpusParagraph[],
) => {
  const orderOf = new Map(paragraphs.map((paragraph) => [paragraph.code, paragraph.order]));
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

/** The places of a book's later apparatus, each range from its `from` paragraph to its `to` in
 *  corpus order, and the ref codes the book's paragraphs lack. */
export const apparatusSpans = (book: PioneerBook, paragraphs: readonly CorpusParagraph[]) =>
  spansOf(book.apparatus ?? [], paragraphs);

/** Who wrote each paragraph of a book that its row gives another writer than its author, by the
 *  paragraph's place, and the ref codes the book's paragraphs lack. */
export const writersOf = (book: PioneerBook, paragraphs: readonly CorpusParagraph[]) => {
  const runs = (book.writers ?? []).map(({ author, ...range }) => ({
    author,
    ...spansOf([range], paragraphs),
  }));
  return {
    writers: new Map(
      runs.flatMap(({ author, spans }) =>
        paragraphs
          .filter(({ order }) => inApparatus(spans, order))
          .map(({ order }) => [order, author] as const),
      ),
    ),
    missing: runs.flatMap((run) => run.missing),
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

/** A bracketed note naming a later product: the CD-ROM, a compiled book, the White Estate or its
 *  document files, a collection's editors, or a retyping after 1944, when the last author of the
 *  line had died. */
export const LATER_NOTE =
  /CD-ROM|compiled book|White Estate|Document File|Not included in this collection|Retyped[^\]]*?\b(?:19[4-9]\d|20\d\d)\b/iu;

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
 *  later note was all it held, and whether a later note runs on into the next paragraph. A note
 *  left open at its end is later when `opensLater`: its whole bracket, read on to its close, names
 *  a later product. */
export const cutLaterNotes = (text: string, carried: boolean, opensLater = false) => {
  const runs = segments(text, carried);
  const later = (run: Segment, index: number) =>
    run.bracketed &&
    ((carried && index === 0) ||
      (opensLater && index === runs.length - 1) ||
      LATER_NOTE.test(run.text));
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

/** The longest run of paragraphs one bracketed note is read over for its marker. */
const NOTE_SPAN = 16;

/** The places of the paragraphs that open a bracket a later paragraph of the same item closes,
 *  within `NOTE_SPAN` paragraphs, when the whole bracket names a later product: a note whose
 *  marker stands only in its last paragraph is later from its first. A bracket never closed is
 *  read in its opening paragraph alone. */
const laterOpenings = (paragraphs: readonly BookParagraph[]) => {
  const openings = new Set<number>();
  const open = { order: -1, text: '', span: 0 };
  let item = '';
  const drop = () => {
    open.order = -1;
    open.text = '';
    open.span = 0;
  };
  for (const paragraph of paragraphs) {
    const itemNow = ITEM.exec(paragraph.ref)?.[1] ?? item;
    if (itemNow !== item || open.span >= NOTE_SPAN) drop();
    item = itemNow;
    const carried = open.order >= 0;
    const runs = segments(paragraph.text, carried);
    const last = runs[runs.length - 1] ?? { text: '', bracketed: false };
    if (carried) {
      open.text += ` ${runs[0]?.text ?? ''}`;
      open.span += 1;
    }
    if (carried && runs.length > 1 && LATER_NOTE.test(open.text)) openings.add(open.order);
    if (carried && runs.length > 1) drop();
    if (last.bracketed && (runs.length > 1 || !carried)) {
      open.order = paragraph.order;
      open.text = last.text;
    }
  }
  return openings;
};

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
  const ordered = paragraphs.toSorted((a, b) => a.order - b.order);
  const openings = laterOpenings(ordered);
  for (const paragraph of ordered) {
    const itemNow = ITEM.exec(paragraph.ref)?.[1] ?? item;
    carried = carried && itemNow === item;
    item = itemNow;
    date = Option.orElse(itemDate(paragraph.ref), () =>
      Option.filter(
        Option.orElse(headingDate(paragraph.text.trim()), () => date),
        () => byItem,
      ),
    );
    const note = cutLaterNotes(paragraph.text, carried, openings.has(paragraph.order));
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

const BOUND_WORDS: Partial<Record<YearBasis, string>> = { 'text-bound': ' or later' };

/** The year a consumer may show beside a tie from a book's paragraph, in words it can print: the
 *  item's own year when the book is read item by item and the ref names one; else the row's year
 *  when it comes from the imprint, the text dating itself or a named outside source; the latest
 *  year the text carries as a floor ("1885 or later") when that is all the text gives; the
 *  number's own year or the series' span when only the series bounds it; and nothing when the
 *  book shows no year. */
export const shownYear = (book: PioneerBook, ref: string): Option.Option<string> =>
  Option.filter(itemDate(ref), () => datedItems(book)).pipe(
    Option.map((date) => date.slice(0, 4)),
    Option.orElse(() =>
      Option.filter(Option.some(book), (row) => row.yearBasis !== 'none').pipe(
        Option.flatMap((row) =>
          Option.orElse(
            Option.map(
              Option.fromUndefinedOr(row.year),
              (year) => `${year}${BOUND_WORDS[row.yearBasis] ?? ''}`,
            ),
            () =>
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
