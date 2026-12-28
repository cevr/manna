/* oxlint-disable effect/noNullish -- a reader of text: a lookup answers undefined where nothing matches, and each is turned to a default on the spot. */
/**
 * The chapters of the nine source books out of the corpus on this machine, as the records the site
 * is compiled from. The corpus is opened to be read only; the same corpus gives the same bytes.
 */
import { EGWParagraphDatabase, SqlAtomic } from '@manna/core/egw-db';
import * as EgwDbBun from '@manna/core/egw-db/bun';
import { Config, Data, Effect, FileSystem, Layer, Option, Path, Schema, Stream } from 'effect';

import { recordFile } from '../src/content/record.ts';
import { chaptersOf, CORPUS_BOOKS, placesIn } from './book-chapters.ts';
import { Kjv, versesOf } from './book-verses.ts';

/** The corpus lacks what the export needs. */
export class CorpusLacks extends Data.TaggedError('CorpusLacks')<{ readonly what: string }> {}

/** Where the corpus of this machine is. */
export const corpusFile = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  return path.join(home, '.bible', 'egw-paragraphs.db');
});

const bibleText = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const file = yield* path.fromFileUrl(new URL(import.meta.resolve('@manna/core/assets/kjv.json')));
  return yield* Schema.decodeEffect(Schema.fromJsonString(Kjv))(yield* fs.readFileString(file));
});

const jsonOf = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
const linesOf = (records: ReadonlyArray<unknown>) =>
  `${records.map((record) => jsonOf(record)).join('\n')}\n`;

const exported = Effect.gen(function* () {
  const db = yield* EGWParagraphDatabase;
  const verses = versesOf(yield* bibleText);
  const books = yield* Effect.forEach(CORPUS_BOOKS, (book) =>
    Effect.gen(function* () {
      const { id, corpus, edition } = book;
      const row = Option.getOrUndefined(yield* db.getBookById(corpus));
      if (row === undefined)
        return yield* new CorpusLacks({ what: `book ${String(corpus)} (${id})` });
      const rows = yield* Stream.runCollect(db.getParagraphsByBook(corpus));
      const { read } = yield* db.linkReader(corpus, row.book_code);
      const chapters = chaptersOf(book, rows, verses.citeIn(read)).map(({ head, blocks }, at) => {
        const places = placesIn(blocks);
        const n = at + 1;
        return {
          indexed: { n, ...head, first: places[0] ?? '', last: places.at(-1) ?? '' },
          file: recordFile.chapter(id, n),
          text: linesOf([{ book: id, n, title: head.title }, ...blocks]),
        };
      });
      return {
        index: { id, corpus, edition, chapters: chapters.map((each) => each.indexed) },
        chapters,
      };
    }),
  );
  return {
    files: new Map([
      [recordFile.index, linesOf(books.map((book) => book.index))],
      [recordFile.verses, linesOf(verses.cited())],
      ...books.flatMap(({ chapters }) => chapters.map(({ file, text }) => [file, text] as const)),
    ]),
    unread: verses.unread(),
  };
});

/** The corpus in the file at `corpus`, to be read only. */
export const corpusLayer = (corpus: string) =>
  EGWParagraphDatabase.layerExisting.pipe(
    Layer.provide(SqlAtomic.layerTransaction),
    Layer.provideMerge(EgwDbBun.layerBunReadOnlyClient(corpus)),
  );

/** Every record of the books by its path under `content/`, read from the corpus at `corpus`. */
export const exportBooks = (corpus: string) => exported.pipe(Effect.provide(corpusLayer(corpus)));
