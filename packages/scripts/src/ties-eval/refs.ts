import { BIBLE_BOOK_ALIASES, BIBLE_BOOKS } from '@manna/core/bible';

/** One stretch of verses inside one chapter: book number, chapter, first and last verse. */
export type Span = readonly [book: number, chapter: number, verse: number, end: number];

/** One step a reader takes: the citation a book name opens, with any verses or chapters
 *  listed after it without a new book name (`Rev 2:9; 3:9`, `Isa 24:1, 22`). A hop that
 *  names a chapter and no verse carries no spans. */
export interface Hop {
  readonly book: number;
  readonly spans: readonly Span[];
  readonly offset: number;
}

/** Abbreviations the teaching files write that the core's alias table does not hold. */
const EXTRA_ALIASES: ReadonlyMap<string, number> = new Map([
  ['1 ki', 11],
  ['2 ki', 12],
  ['1 kin', 11],
  ['2 kin', 12],
  ['phm', 57],
  ['mat', 40],
  ['zec', 38],
  ['deu', 5],
  ['jas', 59],
  ['rv', 66],
]);

const BOOK_NAMES: ReadonlyMap<string, number> = new Map([
  ...BIBLE_BOOK_ALIASES,
  ...EXTRA_ALIASES,
  ...BIBLE_BOOKS.map((book): readonly [string, number] => [book.name.toLowerCase(), book.number]),
]);

const CHAPTERS: ReadonlyMap<number, number> = new Map(
  BIBLE_BOOKS.map((book): readonly [number, number] => [book.number, book.chapters]),
);

const BOOK_NAME: ReadonlyMap<number, string> = new Map(
  BIBLE_BOOKS.map((book): readonly [number, string] => [book.number, book.name]),
);

/** The book a written name means, if any: case-folded, a trailing dot dropped. */
export const bookOf = (written: string): number =>
  BOOK_NAMES.get(written.replace(/\.$/u, '').replace(/\s+/gu, ' ').toLowerCase()) ?? 0;

const HEAD =
  /(?<![A-Za-z0-9])((?:[1-3] ?)?[A-Z][a-z]+\.?(?: of [A-Z][a-z]+)?) (\d{1,3})(?::(\d{1,3})(?: ?[-–] ?(\d{1,3})(?!\d|:))?)?(?![\d.]\d)/gu;
const MORE_VERSES = /^,\s?(\d{1,3})(?: ?[-–] ?(\d{1,3}))?(?![\d:]| ?[A-Za-z])/u;
const MORE_CHAPTER = /^;\s?(\d{1,3}):(\d{1,3})(?: ?[-–] ?(\d{1,3}))?(?![\d:])/u;

const span = (book: number, chapter: number, verse: number, end = ''): Span => {
  const last = Math.max(verse, Number(end || verse));
  return [book, chapter, verse, last];
};

interface Tail {
  readonly spans: readonly Span[];
  readonly length: number;
}

/** The verses and chapters listed after a citation without a book name of their own. */
const tailOf = (book: number, chapter: number, rest: string): Tail => {
  const spans: Array<Span> = [];
  let at = 0;
  let current = chapter;
  for (;;) {
    const verses = MORE_VERSES.exec(rest.slice(at));
    if (verses) {
      spans.push(span(book, current, Number(verses[1]), verses[2]));
      at += verses[0].length;
      continue;
    }
    const next = MORE_CHAPTER.exec(rest.slice(at));
    if (!next) return { spans, length: at };
    current = Number(next[1]);
    spans.push(span(book, current, Number(next[2]), next[3]));
    at += next[0].length;
  }
};

/** Every citation in a line of prose, in reading order. */
export const hopsIn = (text: string): readonly Hop[] =>
  [...text.matchAll(HEAD)].flatMap((match): Hop[] => {
    const book = bookOf(match[1] ?? '');
    const chapter = Number(match[2]);
    const chapters = CHAPTERS.get(book) ?? 0;
    const offset = match.index;
    if (book === 0 || chapter < 1) return [];
    const verse = match[3] ?? '';
    if (verse === '' && chapters === 1) {
      return [{ book, spans: [[book, 1, chapter, chapter]], offset }];
    }
    if (chapter > chapters) return [];
    if (verse === '') return [{ book, spans: [], offset }];
    const first = span(book, chapter, Number(verse), match[4]);
    const tail = tailOf(book, chapter, text.slice(offset + match[0].length));
    return [{ book, spans: [first, ...tail.spans], offset }];
  });

/** A span as a reader writes it: `John 3:16`, `John 3:16-18`. */
export const spanLabel = ([book, chapter, verse, end]: Span): string => {
  const name = BOOK_NAME.get(book) ?? String(book);
  if (end === verse) return `${name} ${chapter}:${verse}`;
  return `${name} ${chapter}:${verse}-${end}`;
};

/** Whether a verse lies inside any of the spans. */
export const holds = (spans: readonly Span[], book: number, chapter: number, verse: number) =>
  spans.some(([b, c, v, e]) => b === book && c === chapter && verse >= v && verse <= e);
