/* oxlint-disable effect/noNullish -- a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/**
 * The nine books to read, from the records `scripts/export-books.ts` writes: the index of their
 * chapters, each chapter as the page reads it, and the verses their links open. A record that does
 * not decode, a chapter out of its place, a reference said twice or out of order, and a link to a
 * verse that is not here are each refused by the file they stand in.
 */
import { Effect, Option } from 'effect';

import {
  ChapterHead,
  CitedChapter,
  type IndexedBook as Indexed,
  type IndexedChapter,
  IndexedBook,
  RecordBlock,
  recordFile,
} from '../content/record.ts';
import type { Block, BookId, ChapterRef, Target, Verse } from '../content/schema.ts';
import { passagesOf, slugOf } from './blocks.ts';
import { BOOKS } from './books.ts';
import { set, targetsOf } from './links.ts';
import type { Content } from './site.ts';
import { decodeJson, decodeJsonl, type Line, linesOf, refuse } from './source.ts';

/** A printed place as two numbers that compare: a page alone is all of that page. */
const placeOf = (place: string, whole: number) => {
  const [page = '', paragraph] = place.split('.');
  return Number(page) * 1000 + Number(paragraph ?? whole);
};
const opens = (place: string) => placeOf(place, 0);
const closes = (place: string) => placeOf(place, 999);

/** Whether some printed places come each after the one before it; a table, known by its page alone, stands anywhere on it. */
const strayIn = (places: ReadonlyArray<string>) =>
  places.find((place, at) => {
    const before = places[at - 1];
    if (before === undefined) return false;
    if (place.includes('.') && before.includes('.')) return opens(place) <= opens(before);
    return place === before || closes(place) < opens(before);
  });

/** A chapter a printed reference names, in a book that is here. */
export interface Cited {
  readonly book: BookId;
  readonly n: number;
}

export const targetOf = ({ book, n }: Cited): Target => ({
  kind: 'chapter',
  id: `${book}-${String(n)}`,
});

export const refOf = ({ n, printed, title }: IndexedChapter): ChapterRef => ({ n, printed, title });

/** Every chapter of the nine books, in order, held to run from 1 with none missing. */
export const libraryOf = Effect.fn('library')(function* (content: Content) {
  const file = recordFile.index;
  const records = yield* decodeJsonl(file, content.get(file) ?? '', IndexedBook);
  for (const { at, record } of records) {
    const gap = record.chapters.findIndex((chapter, order) => chapter.n !== order + 1);
    if (gap >= 0)
      return yield* refuse(
        at,
        `${record.id} has no chapter ${String(gap + 1)} where it should stand`,
      );
    const stray = strayIn(record.chapters.flatMap(({ first, last }) => [first, last]));
    if (stray !== undefined)
      return yield* refuse(at, `${record.id} has a chapter out of its place at ${stray}`);
  }
  const books = new Map(records.map(({ record }) => [record.id, record]));
  for (const { id } of BOOKS)
    if (!books.has(id)) return yield* refuse({ file, line: 1 }, `there is no book "${id}"`);
  const spans = new Map(
    records.map(({ record }) => [
      record.id,
      record.chapters.map(({ n, first, last }) => {
        const [page = last] = last.split('.');
        return { cited: { book: record.id, n }, from: opens(first), to: closes(page) };
      }),
    ]),
  );
  return {
    book: (id: BookId): Indexed => books.get(id) ?? { id, corpus: 0, edition: '', chapters: [] },
    chapter: (id: BookId, n: number) => Option.fromUndefinedOr(books.get(id)?.chapters[n - 1]),
    /** The chapters that some printed pages, `126-131` or `99.2-103`, lie in. */
    citedIn: (id: BookId, pages: string): ReadonlyArray<Cited> => {
      const [first = '', last = first] = pages.split('-');
      const [start, end] = [opens(first), closes(last)];
      return (spans.get(id) ?? [])
        .filter(({ from, to }) => from <= end && start <= to)
        .map(({ cited }) => cited);
    },
  };
});
export type Library = Effect.Success<ReturnType<typeof libraryOf>>;

/** The chapters a printed reference such as `SDP 37.2` or `DAR 117, 126-131` names, each with the part of it that does. */
export const chaptersCited = (library: Library, ref: string) => {
  const [, code, pages = ''] = /\b([A-Z]{2,3}) (\d[\d.,\s–-]*)$/.exec(ref) ?? [];
  const book = BOOKS.find((each) => each.code === code);
  if (book === undefined) return [];
  const parts = pages
    .replaceAll('–', '-')
    .split(',')
    .map((part) => part.trim());
  const cited = parts.flatMap((part) =>
    library.citedIn(book.id, part).map(({ n }) => ({ part, n })),
  );
  return [...Map.groupBy(cited, ({ n }) => n)].map(([n, all]) => ({
    book: book.id,
    n,
    ref: `${book.code} ${all.map(({ part }) => part).join(', ')}`,
  }));
};

/** A chapter as a sentence names it; a book that begins its numbers again says in which part. */
export const nameOf = (library: Library, { book, n }: Cited) => {
  const { chapters } = library.book(book);
  const { printed = n, section = '' } = chapters[n - 1] ?? {};
  const isTwice = chapters.some((chapter) => chapter.printed !== chapter.n);
  return `${[`${section}, `].filter(() => isTwice).join('')}chapter ${String(printed)}`;
};

/** A book's contents: its chapters under its sections. */
export const contentsOf = (library: Library, book: BookId) => {
  const sections: Array<{ readonly title: string; readonly chapters: Array<ChapterRef> }> = [];
  for (const chapter of library.book(book).chapters) {
    const title = chapter.section ?? '';
    if (sections.at(-1)?.title !== title) sections.push({ title, chapters: [] });
    sections.at(-1)?.chapters.push(refOf(chapter));
  }
  return sections;
};

/** The words of the verses that are here, by the names links give them. */
export const versesOf = (content: Content) => {
  const file = recordFile.verses;
  const lines = new Map(
    linesOf(file, content.get(file) ?? '').map((line) => [
      /^\{"id":"([^"]+)"/.exec(line.text)?.[1] ?? '',
      line.text,
    ]),
  );
  const read = new Map<string, CitedChapter>();
  const chapterOf = Effect.fn('library.cited')(function* (id: string) {
    const known = read.get(id);
    if (known !== undefined) return Option.some(known);
    const line = lines.get(id);
    if (line === undefined) return Option.none();
    const chapter = yield* decodeJson(file, line, CitedChapter);
    read.set(id, chapter);
    return Option.some(chapter);
  });
  /** What a link to `id` opens (`john-2-19`, `luke-22-15-16_22-18`, `isaiah-55`), none where a verse of it is not here. */
  return Effect.fn('library.verse')(function* (id: string) {
    const [, book = '', rest = ''] = /^((?:\d-)?[a-z-]+)-(\d.*)$/.exec(id) ?? [];
    const found: Array<Verse['verses'][number]> = [];
    const said: Array<string> = [];
    let at = 0;
    for (const piece of rest.split('_')) {
      const [chapter = 0, from = 0, to = from] = piece.split('-').map(Number);
      const cited = Option.getOrUndefined(yield* chapterOf(`${book}-${String(chapter)}`));
      if (cited === undefined || (from === 0 && !cited.whole)) return Option.none<Verse>();
      const verses = cited.verses.filter(({ n }) => from === 0 || (n >= from && n <= to));
      if (from > 0 && verses.length !== to - from + 1) return Option.none<Verse>();
      const span = [...new Set([from, to])].filter((n) => n > 0).join('–');
      const name = [cited.name, String(chapter)][Number(at > 0)] ?? '';
      if (chapter === at && span !== '') said.push(`, ${span}`);
      else
        said.push(
          `${['', '; '][Number(at > 0)] ?? ''}${[name, span].filter((part) => part !== '').join(':')}`,
        );
      const isLater = at > 0 && chapter !== at;
      found.push(
        ...verses.map(({ n, text }, order) => ({
          n,
          text: set(text),
          ...[{ chapter }].find(() => isLater && order === 0),
        })),
      );
      at = chapter;
    }
    return Option.some<Verse>({ ref: said.join(''), verses: found });
  });
};

/** A record's blocks as the page's own, each heading with a name of its own. */
const blocksOf = (records: ReadonlyArray<RecordBlock>): ReadonlyArray<Block> => {
  const names = new Map<string, number>();
  return records.map((block): Block => {
    if (block._tag === 'Heading') {
      const name = slugOf(block.text);
      const count = (names.get(name) ?? 0) + 1;
      names.set(name, count);
      return { ...block, id: [name, ...[String(count)].filter(() => count > 1)].join('-') };
    }
    const id = slugOf(block.ref);
    if (block._tag === 'Table') return { ...block, id };
    return { ...block, id, gloss: [] };
  });
};

type Records = ReadonlyArray<{ readonly at: Line; readonly record: RecordBlock }>;

/** Holds the references of a chapter to its book, each said once and in order, from the first the index gives to the last. */
const heldPlaces = Effect.fn('library.places')(function* (
  file: string,
  code: string,
  { first, last }: IndexedChapter,
  records: Records,
) {
  const placed = records.flatMap(({ at, record }) => {
    if (record._tag === 'Heading' || record.ref === '') return [];
    return [{ at, ref: record.ref, place: record.ref.slice(code.length + 1) }];
  });
  const refs = placed.map(({ ref }) => ref);
  const alien = placed.find(({ ref }) => !ref.startsWith(`${code} `));
  if (alien !== undefined)
    return yield* refuse(alien.at, `"${alien.ref}" is not a place in ${code}`);
  const twice = placed.find(({ ref }, at) => refs.indexOf(ref) !== at);
  if (twice !== undefined) return yield* refuse(twice.at, `${twice.ref} is said twice`);
  const stray = strayIn(placed.map(({ place }) => place));
  if (stray !== undefined)
    return yield* refuse({ file, line: 1 }, `${code} ${stray} is out of its order`);
  if (placed[0]?.place !== first || placed.at(-1)?.place !== last)
    return yield* refuse(
      { file, line: 1 },
      'the record does not run from the first place to the last that the index gives',
    );
});

/** The verses the links of a chapter open; a link to one that is not here is refused by chapter and reference. */
const heldVerses = Effect.fn('library.verses')(function* (
  name: string,
  records: Records,
  verse: ReturnType<typeof versesOf>,
) {
  const verses: Record<string, Verse> = {};
  for (const { at, record } of records) {
    if (record._tag === 'Heading') continue;
    for (const { kind, id } of blocksOf([record]).flatMap(passagesOf).flatMap(targetsOf)) {
      if (kind !== 'verse') return yield* refuse(at, `a link leads to a ${kind}, not a verse`);
      const opened = Option.getOrUndefined(yield* verse(id));
      if (opened === undefined)
        return yield* refuse(
          at,
          `${name} links to verse "${id}" at ${record.ref}, and it is not here`,
        );
      verses[id] = opened;
    }
  }
  return verses;
});

/** A chapter's record, held to the index, to the order of its own references, and to the verses there are. */
export const chapterOf = Effect.fn('library.chapter')(function* (
  content: Content,
  library: Library,
  verse: ReturnType<typeof versesOf>,
  { book, n }: Cited,
) {
  const file = recordFile.chapter(book, n);
  if (!content.has(file)) return yield* refuse({ file, line: 1 }, 'the file is missing');
  const [first, ...lines] = linesOf(file, content.get(file) ?? '');
  const indexed = Option.getOrUndefined(library.chapter(book, n));
  const code = BOOKS.find((each) => each.id === book)?.code ?? '';
  const head = yield* decodeJson(file, first?.text ?? '', ChapterHead);
  if (head.book !== book || head.n !== n || indexed?.title !== head.title)
    return yield* refuse({ file, line: 1 }, 'the record is not the chapter the index names here');
  const records = yield* decodeJsonl(
    file,
    ['', ...lines.map((line) => line.text)].join('\n'),
    RecordBlock,
  );
  yield* heldPlaces(file, code, indexed, records);
  const verses = yield* heldVerses(`${code} chapter ${String(n)}`, records, verse);
  return { indexed, text: blocksOf(records.map(({ record }) => record)), verses };
});
