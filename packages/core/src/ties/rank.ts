import { Option } from 'effect';

import { referenceOf } from '../find/rank.js';
import { shownYear, type PioneerBook } from '../pioneer-line/index.js';
import { excerptOf, type Excerpt } from './excerpt.js';

/** How many sources a tie shows. */
export const TIES_SHOWN = 3;

/** The kinds of tie; this version knows one: two verses cited in one pioneer paragraph. */
export type TieKind = 'together';

/** A kept pioneer paragraph that cites one of the asked verses: its index row, its book's row,
 *  its ref code, its text and every verse it cites. */
export interface CitingParagraph {
  readonly id: number;
  readonly book: number;
  readonly ref: string;
  readonly text: string;
  readonly verses: readonly number[];
}

/** What the ties read from the built indexes. */
export interface TiesReader {
  readonly citing: (verses: readonly number[]) => readonly CitingParagraph[];
  readonly verseText: (key: number) => string;
}

/** One book a source is filed under: its code, title and author. */
export interface TieFiling {
  readonly code: string;
  readonly title: string;
  readonly author: string;
}

/** A paragraph that makes a tie: its ref code, the books it is filed under (one, or more when a
 *  periodical's page is filed under each author's corpus book), its year as `shownYear` gives it,
 *  and the sentences holding the two citations, in its own words. */
export interface TieSource {
  readonly ref: string;
  readonly filed: readonly TieFiling[];
  readonly year: Option.Option<string>;
  readonly excerpt: string;
}

/** A verse the pioneers cite beside the asked one: how many paragraphs and distinct authors make
 *  the tie, and its best sources. */
export interface Tie {
  readonly key: number;
  readonly reference: string;
  readonly text: string;
  readonly kind: TieKind;
  readonly paragraphs: number;
  readonly authors: readonly string[];
  readonly sources: readonly TieSource[];
}

/** What one ties query asks: the verses (one, or a range's), how many ties, and only the
 *  paragraphs of an author whose name holds this text. */
export interface TiesQuery {
  readonly verses: readonly number[];
  readonly limit: number;
  readonly author: Option.Option<string>;
}

interface Unit {
  readonly ref: string;
  readonly text: string;
  readonly books: readonly PioneerBook[];
  readonly verses: ReadonlySet<number>;
}

/** Whether an author's name holds the asked text, case-insensitive, as the CLI matches authors. */
export const authorMatches = (author: string, asked: string): boolean =>
  author.toLowerCase().includes(asked.toLowerCase());

/** The citing paragraphs as sources: one per ref code and text, so a periodical page filed under
 *  two corpus books counts once, filed under both; only paragraphs of kept rows, and of the
 *  asked author when one is asked. */
export const foldedParagraphs = (
  citing: readonly CitingParagraph[],
  bookOf: (id: number) => Option.Option<PioneerBook>,
  author: Option.Option<string>,
): readonly Unit[] => {
  const units = new Map<
    string,
    { ref: string; text: string; books: PioneerBook[]; verses: Set<number> }
  >();
  for (const paragraph of citing) {
    const book = Option.filter(bookOf(paragraph.book), (row) => row.ruling === 'kept');
    if (Option.isNone(book)) continue;
    if (Option.isSome(author) && !authorMatches(book.value.author, author.value)) continue;
    const key = `${paragraph.ref}\t${paragraph.text}`;
    const unit = units.get(key) ?? {
      ref: paragraph.ref,
      text: paragraph.text,
      books: [],
      verses: new Set(),
    };
    if (!unit.books.some((row) => row.id === book.value.id)) unit.books.push(book.value);
    for (const verse of paragraph.verses) unit.verses.add(verse);
    units.set(key, unit);
  }
  return [...units.values()];
};

/** The verses cited beside the asked ones, most paragraphs first, ties in canonical order; the
 *  asked verses left out. Each folded paragraph counts once. */
export const rankedTies = (
  asked: readonly number[],
  units: readonly { readonly verses: ReadonlySet<number> }[],
): readonly { readonly key: number; readonly paragraphs: number }[] => {
  const skip = new Set(asked);
  const counts = new Map<number, number>();
  for (const unit of units) {
    for (const other of unit.verses) {
      if (!skip.has(other)) counts.set(other, (counts.get(other) ?? 0) + 1);
    }
  }
  return [...counts]
    .toSorted((a, b) => b[1] - a[1] || a[0] - b[0])
    .map(([key, paragraphs]) => ({ key, paragraphs }));
};

const authorsOf = (books: readonly PioneerBook[]): readonly string[] => [
  ...new Set(books.map((row) => row.author)),
];

/** A tie's sources, best first: both verses printed as two citations, then as one citation
 *  naming both, then not both printed; the two citations closest (in one sentence before
 *  sentences apart), earlier years first, then by ref code; a new author taken
 *  before a second paragraph of one already shown. */
const bestSources = (
  asked: readonly number[],
  other: number,
  units: readonly Unit[],
): readonly TieSource[] => {
  const read = units.map((unit) => {
    const excerpt = excerptOf(unit.text, asked, other);
    const first = unit.books[0];
    const year = Option.flatMap(Option.fromUndefinedOr(first), (row) => shownYear(row, unit.ref));
    return { unit, excerpt, year };
  });
  const tier = (excerpt: Excerpt) =>
    2 * Number(Option.isNone(excerpt.gap)) + Number(excerpt.oneCitation);
  const ordered = read.toSorted(
    (a, b) =>
      tier(a.excerpt) - tier(b.excerpt) ||
      Option.getOrElse(a.excerpt.gap, () => Number.MAX_SAFE_INTEGER) -
        Option.getOrElse(b.excerpt.gap, () => Number.MAX_SAFE_INTEGER) ||
      Option.getOrElse(a.year, () => '9999').localeCompare(
        Option.getOrElse(b.year, () => '9999'),
      ) ||
      a.unit.ref.localeCompare(b.unit.ref),
  );
  const seen = new Set<string>();
  const fresh = ordered.filter((one) => {
    const authors = authorsOf(one.unit.books);
    const isNew = authors.some((name) => !seen.has(name));
    for (const name of authors) seen.add(name);
    return isNew;
  });
  return [...fresh, ...ordered.filter((one) => !fresh.includes(one))]
    .slice(0, TIES_SHOWN)
    .map(({ unit, excerpt, year }) => ({
      ref: unit.ref,
      filed: unit.books.map((row) => ({ code: row.code, title: row.title, author: row.author })),
      year,
      excerpt: excerpt.text,
    }));
};

/** The verses the pioneers cite in one paragraph with the asked verses, most paragraphs first
 *  (ties in canonical order), each with the distinct authors who make it and its best sources;
 *  `bookOf` gives a paragraph's pioneer-line row. */
export const tiesIn = (
  reader: TiesReader,
  ask: TiesQuery,
  bookOf: (id: number) => Option.Option<PioneerBook>,
): readonly Tie[] => {
  const units = foldedParagraphs(reader.citing(ask.verses), bookOf, ask.author);
  return rankedTies(ask.verses, units)
    .slice(0, Math.max(0, ask.limit))
    .map(({ key, paragraphs }) => {
      const making = units.filter((unit) => unit.verses.has(key));
      return {
        key,
        reference: referenceOf(key),
        text: reader.verseText(key),
        kind: 'together',
        paragraphs,
        authors: authorsOf(making.flatMap((unit) => unit.books)),
        sources: bestSources(ask.verses, key, making),
      };
    });
};
