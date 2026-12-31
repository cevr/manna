import { Option } from 'effect';

import { getBibleBook } from '../bible/canon.js';
import { shownYear, type PioneerBook } from '../pioneer-line/index.js';
import { fuse } from '../search/fusion.js';
import { contentWords } from './words.js';

/** How many verses each leg hands to the fusion. */
const FIND_POOL = 50;

/** How many pioneer paragraphs the word search returns for co-citation. */
const FIND_PARAGRAPHS = 200;

/** How many of the texts those paragraphs print co-citation reads (tuned on dev). */
const FIND_DEPTH = 25;

/** The width of the verse vectors: the current model's first 256 dimensions as int8. */
export const FIND_WIDTH = 256;

/** The fusion's weights, in the order the legs fuse: loose words, verse vectors, co-citation
 *  (tuned on dev by the ties eval). */
export const FIND_WEIGHTS = { loose: 1, vectors: 3, cocite: 3 } as const;

/** How many pioneer texts a result shows. */
const FIND_SHOWN = 3;

/** A verse as one number: book, chapter and verse packed so the order is canonical. */
export const verseKey = (book: number, chapter: number, verse: number): number =>
  book * 1_000_000 + chapter * 1000 + verse;

/** How a paragraph cites a verse: the publisher links it, the paragraph prints its reference, or the
 *  paragraph has its words in quotation marks and names it nowhere. */
export type CitationKind = 'linked' | 'printed' | 'quoted';

/** The book, chapter and verse a key packs. */
export const keyVerse = (key: number): readonly [book: number, chapter: number, verse: number] => [
  Math.floor(key / 1_000_000),
  Math.floor(key / 1000) % 1000,
  key % 1000,
];

/** Whether a verse key lies in the book, or no book is asked. */
const inBook = (key: number, book: Option.Option<number>): boolean =>
  Option.match(book, { onNone: () => true, onSome: (want) => keyVerse(key)[0] === want });

/** How a paragraph's place in the word search weighs the verses it cites: each paragraph
 *  once (`count`), or by reciprocal rank (`rank`, `1 / (60 + rank)`). */
export type Weighing = 'count' | 'rank';

const weightOf = (weighing: Weighing, rank: number): number => {
  if (weighing === 'count') return 1;
  return 1 / (60 + rank);
};

/** The verses the first `depth` paragraphs cite, best first: each verse scored by the
 *  paragraphs citing it, ties broken in canonical order. */
export const citedVerses = <P>(input: {
  readonly paragraphs: readonly P[];
  readonly refsOf: (paragraph: P) => readonly number[];
  readonly depth: number;
  readonly weighing: Weighing;
}): readonly number[] => {
  const scores = new Map<number, number>();
  input.paragraphs.slice(0, input.depth).forEach((paragraph, index) => {
    for (const verse of new Set(input.refsOf(paragraph))) {
      scores.set(verse, (scores.get(verse) ?? 0) + weightOf(input.weighing, index + 1));
    }
  });
  return [...scores].toSorted((a, b) => b[1] - a[1] || a[0] - b[0]).map(([verse]) => verse);
};

/** The repo's reciprocal-rank fusion (core `fuse`, k 60) of verse lists at the given weights,
 *  best first, each verse with its fused score. */
export const fusedKeys = (
  lists: readonly (readonly number[])[],
  weights: readonly number[],
): readonly { readonly key: number; readonly score: number }[] =>
  fuse(lists.map((ids, at) => ({ ids: ids.map(String), weight: weights[at] ?? 1 }))).map((hit) => ({
    key: Number(hit.id),
    score: hit.score,
  }));

/** The rows of the `k` best dot products with `query`, best first; row `skip` left out, and
 *  only rows from `from` up to `to` scanned. */
export const nearest = (input: {
  readonly matrix: Float32Array | Int8Array;
  readonly dims: number;
  readonly query: Float32Array | Int8Array;
  readonly k: number;
  readonly skip?: number;
  readonly from?: number;
  readonly to?: number;
}): readonly number[] => {
  const { matrix, dims, query, k } = input;
  const best: Array<{ readonly row: number; readonly score: number }> = [];
  const count = input.to ?? matrix.length / dims;
  for (let row = input.from ?? 0; row < count; row += 1) {
    if (row === input.skip) continue;
    let score = 0;
    const base = row * dims;
    for (let axis = 0; axis < dims; axis += 1) {
      score += (matrix[base + axis] ?? 0) * (query[axis] ?? 0);
    }
    if (best.length === k && score <= (best.at(-1)?.score ?? 0)) continue;
    const at = best.findIndex((entry) => entry.score < score);
    if (at === -1) best.push({ row, score });
    else best.splice(at, 0, { row, score });
    if (best.length > k) best.pop();
  }
  return best.map((entry) => entry.row);
};

/** A pioneer paragraph as printed in one place: its ref, its book's code and title, who wrote it,
 *  and the year `shownYear` gives for it (none when the book shows no year). */
export interface Printing {
  readonly ref: string;
  readonly code: string;
  readonly title: string;
  readonly author: string;
  readonly year: Option.Option<string>;
}

/** A pioneer text a result shows, in its earliest printing that cites the verse, with its other
 *  printings, the earliest first; `quoted` where that printing quotes the verse and does not name it. */
interface FindPioneer extends Printing {
  readonly quoted: boolean;
  readonly reprints: readonly Printing[];
}

/** A pioneer paragraph as the index holds it: its ref, its book, and who wrote it where the book's
 *  row names another than its author. */
export interface IndexedParagraph {
  readonly ref: string;
  readonly book: number;
  readonly writer: Option.Option<string>;
}

/** An indexed paragraph as a printing to show, none when its book has no row. */
export const printingOf = (
  paragraph: IndexedParagraph,
  bookOf: (id: number) => Option.Option<PioneerBook>,
): Option.Option<Printing> =>
  Option.map(bookOf(paragraph.book), (row) => ({
    ref: paragraph.ref,
    code: row.code,
    title: row.title,
    author: Option.getOrElse(paragraph.writer, () => row.author),
    year: shownYear(row, paragraph.ref),
  }));

/** The printings beside a shown one, each ref and author once: a page filed under two authors' books
 *  is named under each. */
const reprintsOf = (shown: Printing, printings: readonly Printing[]): readonly Printing[] => {
  const nameOf = ({ ref, author }: Printing) => `${ref}\t${author}`;
  const named = new Set([nameOf(shown)]);
  return printings.filter((one) => {
    const isNew = !named.has(nameOf(one));
    named.add(nameOf(one));
    return isNew;
  });
};

/** One verse `manna find` returns, with why: the query words the loose leg matched in it, and
 *  the pioneer texts that use the query's words beside it. */
export interface FindResult {
  readonly key: number;
  readonly reference: string;
  readonly text: string;
  readonly score: number;
  readonly words: readonly string[];
  readonly pioneers: readonly FindPioneer[];
}

/** What the search reads from the built indexes. */
export interface FindReader {
  readonly loose: (query: string, limit: number, book: Option.Option<number>) => readonly number[];
  readonly nearest: (
    vector: Int8Array,
    limit: number,
    book: Option.Option<number>,
  ) => readonly number[];
  readonly paragraphs: (query: string, limit: number) => readonly number[];
  readonly refsOf: (paragraph: number) => readonly number[];
  /** The verses a paragraph cites by quoting them alone, each with where its words start. */
  readonly quotedOf: (paragraph: number) => ReadonlyMap<number, number>;
  readonly printingsOf: (paragraph: number) => readonly number[];
  readonly matches: (word: string, key: number) => boolean;
  readonly verseText: (key: number) => string;
  readonly paragraph: (id: number) => Option.Option<IndexedParagraph>;
}

/** What one search asks. */
interface FindQuery {
  readonly query: string;
  readonly vector: Int8Array;
  readonly limit: number;
  readonly book: Option.Option<number>;
}

/** A verse's reference as the CLI prints it, e.g. `John 3:16`. */
export const referenceOf = (key: number): string => {
  const [book, chapter, verse] = keyVerse(key);
  const name = Option.getOrElse(
    Option.map(getBibleBook(book), (row) => row.name),
    () => `Book ${book}`,
  );
  return `${name} ${chapter}:${verse}`;
};

/** One pioneer text the word search found: each printing of it, the earliest first, with the verses
 *  it cites. */
interface PioneerText {
  readonly printings: readonly { readonly id: number; readonly verses: readonly number[] }[];
}

/** The first `FIND_DEPTH` texts that found paragraphs print, best first. */
const textsOf = (reader: FindReader, found: readonly number[]): readonly PioneerText[] => {
  const seen = new Set<number>();
  const texts: PioneerText[] = [];
  for (const id of found) {
    if (texts.length === FIND_DEPTH) break;
    if (seen.has(id)) continue;
    const printings = reader.printingsOf(id);
    for (const one of printings) seen.add(one);
    texts.push({ printings: printings.map((one) => ({ id: one, verses: reader.refsOf(one) })) });
  }
  return texts;
};

/** The three legs fused, best first, each verse with why. The loose and vector legs hand their
 *  first `FIND_POOL` verses; co-citation counts the verses the first `FIND_DEPTH` pioneer texts cite,
 *  weighed by rank, a text printed more than once standing once, at its best printing's place, for
 *  every verse a printing of it cites; `bookOf` gives a paragraph's book row. */
export const findIn = (
  reader: FindReader,
  ask: FindQuery,
  bookOf: (id: number) => Option.Option<PioneerBook>,
): readonly FindResult[] => {
  const loose = reader.loose(ask.query, FIND_POOL, ask.book);
  const vectors = reader.nearest(ask.vector, FIND_POOL, ask.book);
  const found = reader.paragraphs(ask.query, FIND_PARAGRAPHS);
  const read = textsOf(reader, found);
  const cocite = citedVerses({
    paragraphs: read,
    refsOf: ({ printings }) => printings.flatMap(({ verses }) => verses),
    depth: FIND_DEPTH,
    weighing: 'rank',
  })
    .filter((key) => inBook(key, ask.book))
    .slice(0, FIND_POOL);
  const fused = fusedKeys(
    [loose, vectors, cocite],
    [FIND_WEIGHTS.loose, FIND_WEIGHTS.vectors, FIND_WEIGHTS.cocite],
  ).slice(0, Math.max(0, ask.limit));
  const looseSet = new Set(loose);
  const citeSet = new Set(cocite);
  const words = contentWords(ask.query);
  const shown = (id: number) =>
    Option.flatMap(reader.paragraph(id), (paragraph) => printingOf(paragraph, bookOf));
  const pioneerOf = (text: PioneerText, key: number): Option.Option<FindPioneer> =>
    Option.fromUndefinedOr(text.printings.find(({ verses }) => verses.includes(key))).pipe(
      Option.flatMap(({ id }) =>
        Option.map(shown(id), (first) => ({ ...first, quoted: reader.quotedOf(id).has(key) })),
      ),
      Option.map((first) => ({
        ...first,
        reprints: reprintsOf(
          first,
          text.printings.flatMap(({ id }) => Option.toArray(shown(id))),
        ),
      })),
    );
  return fused.map(({ key, score }) => {
    let matched: readonly string[] = [];
    if (looseSet.has(key)) matched = words.filter((word) => reader.matches(word, key));
    let pioneers: readonly FindPioneer[] = [];
    if (citeSet.has(key)) {
      pioneers = read.flatMap((text) => Option.toArray(pioneerOf(text, key))).slice(0, FIND_SHOWN);
    }
    return {
      key,
      reference: referenceOf(key),
      text: reader.verseText(key),
      score,
      words: matched,
      pioneers,
    };
  });
};
