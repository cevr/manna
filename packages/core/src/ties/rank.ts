import { Option } from 'effect';

import { keyVerse, referenceOf } from '../find/rank.js';
import { shownYear, type PioneerBook } from '../pioneer-line/index.js';
import { citationsIn, excerptOf, isBare, names, type Excerpt } from './excerpt.js';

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
 *  the tie, whether it is in the asked verse's own passage, and its best sources. */
export interface Tie {
  readonly key: number;
  readonly reference: string;
  readonly text: string;
  readonly kind: TieKind;
  readonly passage: boolean;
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

/** How many verses from an asked verse, in its chapter, a tie is in the asked verse's own passage:
 *  nine in ten of the pioneer index's citations naming more than one verse span nine or fewer. */
export const PASSAGE_SPAN = 9;

/** What a paragraph's vote for a tie is worth when it reaches the pair only through one printed
 *  citation naming both (a range such as "14:6-12"), beside a vote through separate citations. */
export const RANGE_VOTE = 0.25;

/** Whether the verse is in the asked verses' own passage: their book and chapter, at most
 *  `PASSAGE_SPAN` verses from one of them. */
export const inPassage = (asked: readonly number[], key: number): boolean => {
  const [book, chapter, verse] = keyVerse(key);
  return asked.some((one) => {
    const [askedBook, askedChapter, askedVerse] = keyVerse(one);
    return (
      askedBook === book && askedChapter === chapter && Math.abs(askedVerse - verse) <= PASSAGE_SPAN
    );
  });
};

/** Whether a tie is thin: one author or one paragraph makes it. */
export const isThin = (tie: { readonly paragraphs: number; readonly authors: number }): boolean =>
  tie.authors <= 1 || tie.paragraphs <= 1;

/** One verse cited beside the asked ones, as ranked: the paragraphs and distinct authors that make
 *  it, whether it is in the asked passage or thin, and its vote. */
export interface RankedTie {
  readonly key: number;
  readonly paragraphs: number;
  readonly authors: number;
  readonly passage: boolean;
  readonly thin: boolean;
  readonly vote: number;
}

/** A paragraph's vote for each verse it cites beside the asked ones: one over how many verses it
 *  cites, times `RANGE_VOTE` for a verse it prints only inside a citation that names an asked
 *  verse too. */
const votesOf = (asked: readonly number[], unit: Pick<Unit, 'text' | 'verses'>) => {
  const citations = citationsIn(unit.text);
  const withAsked = new Set(
    citations.filter((citation) => asked.some((key) => names(citation, key))),
  );
  const share = 1 / unit.verses.size;
  return (other: number) => {
    const naming = citations.filter((citation) => names(citation, other));
    const ranged = naming.length > 0 && naming.every((citation) => withAsked.has(citation));
    if (ranged) return share * RANGE_VOTE;
    return share;
  };
};

/** The verses cited beside the asked ones, the asked verses left out, each folded paragraph
 *  counted once. Thin ties come last, and before them the ties in the asked passage; within each,
 *  more distinct authors first, then the larger vote, then canonical order. */
export const rankedTies = (
  asked: readonly number[],
  units: readonly {
    readonly text: string;
    readonly verses: ReadonlySet<number>;
    readonly books: readonly { readonly author: string }[];
  }[],
): readonly RankedTie[] => {
  const skip = new Set(asked);
  const made = new Map<number, { paragraphs: number; authors: Set<string>; vote: number }>();
  for (const unit of units) {
    const vote = votesOf(asked, unit);
    for (const other of unit.verses) {
      if (skip.has(other)) continue;
      const tie = made.get(other) ?? { paragraphs: 0, authors: new Set<string>(), vote: 0 };
      tie.paragraphs += 1;
      tie.vote += vote(other);
      for (const book of unit.books) tie.authors.add(book.author);
      made.set(other, tie);
    }
  }
  const tier = (tie: RankedTie) => 2 * Number(tie.thin) + Number(tie.passage);
  return [...made]
    .map(([key, tie]) => {
      const counts = { paragraphs: tie.paragraphs, authors: tie.authors.size };
      return {
        key,
        ...counts,
        passage: inPassage(asked, key),
        thin: isThin(counts),
        vote: tie.vote,
      };
    })
    .toSorted(
      (a, b) => tier(a) - tier(b) || b.authors - a.authors || b.vote - a.vote || a.key - b.key,
    );
};

const authorsOf = (books: readonly PioneerBook[]): readonly string[] => [
  ...new Set(books.map((row) => row.author)),
];

/** A tie's sources, best first: an excerpt that is not bare (`isBare`), then both verses printed
 *  as two citations, then as one citation naming both, then not both printed; the two citations closest (in one sentence before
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
    return { unit, excerpt, year, bare: isBare(excerpt.text) };
  });
  const tier = (excerpt: Excerpt) =>
    2 * Number(Option.isNone(excerpt.gap)) + Number(excerpt.oneCitation);
  const ordered = read.toSorted(
    (a, b) =>
      Number(a.bare) - Number(b.bare) ||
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

/** The verses the pioneers cite in one paragraph with the asked verses, in `rankedTies`' order,
 *  each with the distinct authors who make it and its best sources;
 *  `bookOf` gives a paragraph's pioneer-line row. */
export const tiesIn = (
  reader: TiesReader,
  ask: TiesQuery,
  bookOf: (id: number) => Option.Option<PioneerBook>,
): readonly Tie[] => {
  const units = foldedParagraphs(reader.citing(ask.verses), bookOf, ask.author);
  return rankedTies(ask.verses, units)
    .slice(0, Math.max(0, ask.limit))
    .map(({ key, paragraphs, passage }) => {
      const making = units.filter((unit) => unit.verses.has(key));
      return {
        key,
        reference: referenceOf(key),
        text: reader.verseText(key),
        kind: 'together',
        passage,
        paragraphs,
        authors: authorsOf(making.flatMap((unit) => unit.books)),
        sources: bestSources(ask.verses, key, making),
      };
    });
};
