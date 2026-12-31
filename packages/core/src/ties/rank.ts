import { Option } from 'effect';
import { printingOf, referenceOf, type IndexedParagraph, type Printing } from '../find/rank.js';
import { shownYear, type PioneerBook } from '../pioneer-line/index.js';
import { excerptOf, isBare, type Excerpt } from './excerpt.js';
import { type Unit, rankedTies } from './ranked.js';

/** How many sources a tie shows. */
const TIES_SHOWN = 3;

/** The kinds of tie; this version knows one: two verses cited in one pioneer paragraph. */
type TieKind = 'together';

/** A kept pioneer paragraph that cites one of the asked verses: its index row, its book's row,
 *  its ref code, who wrote it where that is not its book's author, its text, every verse it cites,
 *  and its place among the printings of that text. */
export interface CitingParagraph extends IndexedParagraph {
  readonly id: number;
  readonly text: string;
  readonly verses: readonly number[];
  /** The verses it cites by quoting them alone, each with where its words start in the text. */
  readonly quoted: ReadonlyMap<number, number>;
  readonly printing: Unit['printing'];
}

/** What the ties read from the built indexes. */
export interface TiesReader {
  readonly citing: (verses: readonly number[]) => readonly CitingParagraph[];
  /** Every printing of a text, the earliest first. */
  readonly printings: (witness: number) => readonly IndexedParagraph[];
  readonly verseText: (key: number) => string;
}

/** One book a source is filed under: its code, its title, and the paragraph's author. */
interface TieFiling {
  readonly code: string;
  readonly title: string;
  readonly author: string;
}

/** A paragraph that makes a tie: its ref code, the books it is filed under (one, or more when a
 *  periodical's page is filed under each author's corpus book), its year as `shownYear` gives it,
 *  the sentences holding the two citations, in its own words, and the text's other printings, the
 *  earliest first. */
export interface TieSource {
  readonly ref: string;
  readonly filed: readonly TieFiling[];
  readonly year: Option.Option<string>;
  readonly excerpt: string;
  /** The tie's verses it quotes and does not name, as references. */
  readonly quoted: readonly string[];
  readonly reprints: readonly TieReprint[];
}

/** Another printing of a source's text: its ref code, the books it is filed under and its year. */
type TieReprint = Pick<TieSource, 'ref' | 'filed' | 'year'>;

/** A verse the pioneers cite beside the asked one: how many paragraphs (a text
 *  printed more than once counting once) and distinct authors make the tie, whether it is in the asked verse's own passage, and its best sources. */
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
    {
      ref: string;
      text: string;
      books: PioneerBook[];
      verses: Set<number>;
      quoted: Map<number, number>;
      printing: Unit['printing'];
    }
  >();
  for (const paragraph of citing) {
    const book = Option.filter(bookOf(paragraph.book), (row) => row.ruling === 'kept').pipe(
      Option.map((row) => ({
        ...row,
        author: Option.getOrElse(paragraph.writer, () => row.author),
      })),
    );
    if (Option.isNone(book)) continue;
    if (Option.isSome(author) && !authorMatches(book.value.author, author.value)) continue;
    const key = `${paragraph.ref}\t${paragraph.text}`;
    const unit = units.get(key) ?? {
      ref: paragraph.ref,
      text: paragraph.text,
      books: [],
      verses: new Set(),
      quoted: new Map(paragraph.quoted),
      printing: paragraph.printing,
    };
    if (!unit.books.some((row) => row.id === book.value.id)) unit.books.push(book.value);
    for (const verse of paragraph.verses) {
      unit.verses.add(verse);
      if (!paragraph.quoted.has(verse)) unit.quoted.delete(verse);
    }
    units.set(key, unit);
  }
  return [...units.values()];
};

const authorsOf = (books: readonly PioneerBook[]): readonly string[] => [
  ...new Set(books.map((row) => row.author)),
];

const filingOf = ({ code, title, author }: Printing | PioneerBook): TieFiling => ({
  code,
  title,
  author,
});

/** The other printings of a source's text, one per ref code, filed under each of its books. */
const reprintsOf = (unit: Unit, printings: readonly Printing[]): readonly TieReprint[] =>
  [...Map.groupBy(printings, (one) => one.ref)]
    .filter(([ref]) => ref !== unit.ref)
    .map(([ref, filed]) => ({
      ref,
      filed: [
        ...new Map(
          filed.map((one) => [`${one.code}\t${one.author}`, filingOf(one)] as const),
        ).values(),
      ],
      year: Option.flatMap(Option.fromUndefinedOr(filed[0]), (one) => one.year),
    }));

/** A tie's sources, best first: an excerpt that is not bare (`isBare`), then both verses printed
 *  as two citations, then as one citation naming both, then not both printed; the two citations closest (in one sentence before
 *  sentences apart), earlier years first, then by ref code; a new author taken
 *  before a second paragraph of one already shown. */
const bestSources = (
  asked: readonly number[],
  other: number,
  units: readonly Unit[],
  printingsOf: (witness: number) => readonly Printing[],
): readonly TieSource[] => {
  const read = units.map((unit) => {
    const excerpt = excerptOf(unit.text, asked, other, unit.quoted);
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
      filed: unit.books.map(filingOf),
      year,
      excerpt: excerpt.text,
      quoted: [...asked, other].filter((key) => unit.quoted.has(key)).map(referenceOf),
      reprints: reprintsOf(unit, printingsOf(unit.printing.witness)),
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
  const printingsOf = (witness: number) =>
    reader.printings(witness).flatMap((paragraph) => Option.toArray(printingOf(paragraph, bookOf)));
  return rankedTies(ask.verses, units)
    .slice(0, Math.max(0, ask.limit))
    .map(({ key, paragraphs, passage, units: making }) => ({
      key,
      reference: referenceOf(key),
      text: reader.verseText(key),
      kind: 'together',
      passage,
      paragraphs,
      authors: authorsOf(making.flatMap((unit) => unit.books)),
      sources: bestSources(ask.verses, key, making, printingsOf),
    }));
};
