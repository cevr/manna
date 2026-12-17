import { Database } from 'bun:sqlite';
import { Clock, Config, Console, Effect, FileSystem, Layer, Option, Path, Schema } from 'effect';

import {
  apparatusSpans,
  type BookParagraph,
  type CorpusParagraph,
  cutLaterNotes,
  datedItems,
  inApparatus,
  itemDate,
  LATER_NOTE,
  type LeftOut,
  listCoverage,
  pioneerBook,
  pioneerLine,
  PioneerLine,
  type PioneerBook,
  PREDICTION,
  readBook,
  shownYear,
  textYears,
  YEAR_PATTERNS,
} from '../pioneer-line/index.js';
import {
  documentMatrix,
  FIND_VECTORS,
  loadFindEncoder,
  queryVector,
  type Encode,
  type FindEncoderUnavailable,
} from './encoder-transformers.js';
import { FIND_WIDTH, findIn, keyVerse, nearest, verseKey, type FindReader } from './rank.js';
import {
  Find,
  FindBuildFailed,
  missingIndex,
  staleIndex,
  type FindBuilt,
  type FindOptions,
} from './service.js';
import { anyOf, contentWords } from './words.js';

/** The tokenizer every find word index uses: Porter stemming over unicode61. */
export const TOKENIZER = 'porter unicode61 remove_diacritics 1';

/** A database file opened read-only and immutable, so no journal or lock file is written. */
export const openReadOnly = (file: string): Database =>
  new Database(`file://${encodeURI(file)}?immutable=1`, { readonly: true });

interface VerseRow {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
  readonly text: string;
}

/** Copies the KJV out of a bible.db into `target`, keyed by `verseKey`, with a stemmed word
 *  index over its text. */
export const buildVerses = (source: Database, target: Database): number => {
  const rows = source
    .query<VerseRow, []>(
      "SELECT book, chapter, verse, text FROM verses WHERE version_code = 'KJV' ORDER BY book, chapter, verse",
    )
    .all();
  target.run('CREATE TABLE verses (key INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  target.run(
    `CREATE VIRTUAL TABLE verses_fts USING fts5(text, content=verses, content_rowid=key, tokenize='${TOKENIZER}')`,
  );
  const insert = target.prepare('INSERT INTO verses (key, text) VALUES (?, ?)');
  target.transaction(() => {
    for (const row of rows) insert.run(verseKey(row.book, row.chapter, row.verse), row.text);
  })();
  target.run("INSERT INTO verses_fts (verses_fts) VALUES ('rebuild')");
  return rows.length;
};

interface RefRow {
  readonly id: number;
  readonly bookId: number;
  readonly order: number;
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

interface BookRow {
  readonly id: number;
  readonly code: string;
  readonly title: string;
  readonly author: string;
}

/** Each paragraph of one corpus book as the line reads it: its ref code, the ref it is cited by,
 *  its place, its printed page and its text. */
const bookParagraphs = (source: Database) => {
  const query = source.prepare<BookParagraph, [number]>(
    `SELECT ref_code AS code, coalesce(refcode_short, ref_code) AS ref, puborder AS "order",
       coalesce(page_number, 0) AS page, coalesce(content_text, '') AS text
     FROM paragraphs WHERE book_id = ?`,
  );
  return (book: number) => query.all(book);
};

/** Each paragraph of one corpus book: its ref code and its place in the book. */
const paragraphsOfBook = (source: Database) => {
  const query = source.prepare<CorpusParagraph, [number]>(
    'SELECT ref_code AS code, puborder AS "order" FROM paragraphs WHERE book_id = ?',
  );
  return (book: number) => query.all(book);
};

/** Copies every paragraph that cites a verse and that the pioneer line keeps (`readBook`: its
 *  book ruled kept, the paragraph not dated after its author's death, not a page another kept
 *  book holds, not in a later printing's apparatus, later notes cut) out of an
 *  egw-paragraphs.db into `target`: its text under a stemmed word index, its book and ref, and
 *  the verses it cites. Every corpus book's ruling and counts go into `books`, kept or not. */
export const buildPioneer = (
  source: Database,
  target: Database,
  list: readonly PioneerBook[] = pioneerLine().books,
) => {
  const rowOf = new Map(list.map((book) => [book.id, book]));
  const books = source
    .query<BookRow, []>(
      'SELECT book_id AS id, book_code AS code, book_title AS title, book_author AS author FROM books',
    )
    .all();
  const keptIds = books
    .filter((book) => rowOf.get(book.id)?.ruling === 'kept')
    .map((book) => book.id);
  const refs = source
    .query<RefRow, []>(
      `SELECT p.rowid AS id, p.book_id AS bookId, p.puborder AS "order", r.bible_book AS book, r.bible_chapter AS chapter, r.bible_verse AS verse
       FROM paragraph_bible_refs r
       JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
       WHERE r.bible_verse IS NOT NULL`,
    )
    .all();
  const kept = new Set(keptIds);
  const onLine = refs.filter((ref) => kept.has(ref.bookId));
  const citing = new Map<number, Set<number>>();
  for (const ref of onLine)
    citing.set(ref.bookId, (citing.get(ref.bookId) ?? new Set()).add(ref.order));
  const paragraphsWithText = bookParagraphs(source);
  const keptTextOf = new Map<string, string>();
  const refOf = new Map<string, string>();
  const leftOf = new Map<string, LeftOut>();
  const readCiting = (row: PioneerBook, orders: ReadonlySet<number>) => {
    const paragraphs = paragraphsWithText(row.id);
    const read = readBook(row, paragraphs);
    for (const paragraph of paragraphs) {
      if (orders.has(paragraph.order)) refOf.set(`${row.id}:${paragraph.order}`, paragraph.ref);
    }
    for (const order of orders) {
      Option.map(Option.fromUndefinedOr(read.kept.get(order)), (text) =>
        keptTextOf.set(`${row.id}:${order}`, text),
      );
      Option.map(Option.fromUndefinedOr(read.left.get(order)), (why) =>
        leftOf.set(`${row.id}:${order}`, why),
      );
    }
  };
  for (const [id, orders] of citing)
    Option.map(Option.fromUndefinedOr(rowOf.get(id)), (row) => readCiting(row, orders));
  const place = (ref: RefRow) => `${ref.bookId}:${ref.order}`;
  const keptRefs = onLine.filter((ref) => keptTextOf.has(place(ref)));
  const leftCiting = new Map(
    onLine.flatMap((ref) =>
      Option.toArray(
        Option.map(Option.fromUndefinedOr(leftOf.get(place(ref))), (why) => [ref.id, why] as const),
      ),
    ),
  );
  const leftOut: Partial<Record<LeftOut, number>> = {};
  for (const why of leftCiting.values()) leftOut[why] = (leftOut[why] ?? 0) + 1;
  target.run(
    'CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL, book INTEGER NOT NULL, ref TEXT NOT NULL)',
  );
  target.run('CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL)');
  target.run(
    'CREATE TABLE books (code TEXT, title TEXT, author TEXT, verdict TEXT, reason TEXT, detail TEXT, paragraphs INTEGER, refs INTEGER, id INTEGER)',
  );
  target.run(
    `CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='${TOKENIZER}')`,
  );
  const insertPara = target.prepare('INSERT INTO paras (id, text, book, ref) VALUES (?, ?, ?, ?)');
  const insertRef = target.prepare('INSERT INTO refs (para, verse) VALUES (?, ?)');
  const insertBook = target.prepare('INSERT INTO books VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  const paraOf = new Map(
    keptRefs.map(
      (ref) =>
        [
          ref.id,
          {
            text: keptTextOf.get(place(ref)) ?? '',
            book: ref.bookId,
            ref: refOf.get(place(ref)) ?? '',
          },
        ] as const,
    ),
  );
  const ids = [...paraOf.keys()];
  const paragraphsOf = new Map<number, Set<number>>();
  const refsOf = new Map<number, number>();
  for (const ref of refs) {
    paragraphsOf.set(ref.bookId, (paragraphsOf.get(ref.bookId) ?? new Set()).add(ref.id));
    refsOf.set(ref.bookId, (refsOf.get(ref.bookId) ?? 0) + 1);
  }
  target.transaction(() => {
    for (const id of ids) {
      const para = paraOf.get(id);
      if (para) insertPara.run(id, para.text, para.book, para.ref);
    }
    for (const ref of keptRefs) insertRef.run(ref.id, verseKey(ref.book, ref.chapter, ref.verse));
    for (const book of books) {
      const row = rowOf.get(book.id);
      insertBook.run(
        book.code,
        book.title,
        book.author,
        row?.ruling ?? 'unlisted',
        row?.rule ?? 'no row in the pioneer list',
        Option.getOrElse(
          Option.flatMap(Option.fromUndefinedOr(row), (book) => shownYear(book, '')),
          () => '',
        ),
        paragraphsOf.get(book.id)?.size ?? 0,
        refsOf.get(book.id) ?? 0,
        book.id,
      );
    }
  })();
  target.run('CREATE INDEX refs_para ON refs (para)');
  target.run('CREATE INDEX refs_verse ON refs (verse)');
  target.run("INSERT INTO paras_fts (paras_fts) VALUES ('rebuild')");
  return {
    paragraphs: ids.length,
    refs: keptRefs.length,
    books: kept.size,
    leftOut,
  };
};

/** What is wrong between the pioneer list and an egw-paragraphs.db: the books with no row, the
 *  rows whose book the corpus lacks, and the apparatus ref codes a book's paragraphs lack; none
 *  when every book has its row and every apparatus range its ends. */
export const listMismatch = (
  source: Database,
  list: readonly PioneerBook[] = pioneerLine().books,
): Option.Option<string> => {
  const { unlisted, gone } = listCoverage(
    list,
    source
      .query<BookRow, []>(
        'SELECT book_id AS id, book_code AS code, book_title AS title, book_author AS author FROM books',
      )
      .all(),
  );
  const named = (books: readonly { readonly id: number; readonly code: string }[]) =>
    books.map((book) => `${book.id} ${book.code}`).join(', ') || 'none';
  const paragraphsIn = paragraphsOfBook(source);
  const unresolved = list
    .filter((book) => (book.apparatus ?? []).length > 0)
    .flatMap((book) =>
      apparatusSpans(book, paragraphsIn(book.id)).missing.map(
        (code) => `${book.id} ${book.code} ${code}`,
      ),
    );
  const parts = [
    `no row for ${named(unlisted)}`,
    `rows for books it lacks: ${named(gone)}`,
    `apparatus ref codes the corpus lacks: ${unresolved.join(', ')}`,
  ].filter((_, index) => index < 2 || unresolved.length > 0);
  return Option.liftPredicate(
    `the pioneer list does not match the corpus: ${parts.join('; ')}`,
    () => unlisted.length > 0 || gone.length > 0 || unresolved.length > 0,
  );
};

/** BM25 over the stemmed verse index for any of the query's content words, best first; only
 *  the book's verses when one is asked. */
export const looseVerses =
  (db: Database) =>
  (
    query: string,
    limit: number,
    book: Option.Option<number> = Option.none(),
  ): readonly number[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    if (Option.isSome(book)) {
      return db
        .query<{ readonly key: number }, [string, number, number, number]>(
          'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? AND rowid BETWEEN ? AND ? ORDER BY bm25(verses_fts) LIMIT ?',
        )
        .all(match, verseKey(book.value, 0, 0), verseKey(book.value, 999, 999), limit)
        .map((row) => row.key);
    }
    return db
      .query<{ readonly key: number }, [string, number]>(
        'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? ORDER BY bm25(verses_fts) LIMIT ?',
      )
      .all(match, limit)
      .map((row) => row.key);
  };

/** BM25 over the stemmed pioneer paragraphs for any of the query's content words, best first. */
export const looseParagraphs =
  (db: Database) =>
  (query: string, limit: number): readonly number[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    return db
      .query<{ readonly id: number }, [string, number]>(
        'SELECT rowid AS id FROM paras_fts WHERE paras_fts MATCH ? ORDER BY bm25(paras_fts) LIMIT ?',
      )
      .all(match, limit)
      .map((row) => row.id);
  };

/** The verses one pioneer paragraph cites. */
export const refsOf = (db: Database): ((paragraph: number) => readonly number[]) => {
  const statement = db.prepare<{ readonly verse: number }, [number]>(
    'SELECT verse FROM refs WHERE para = ? ORDER BY verse',
  );
  return (paragraph) => statement.all(paragraph).map((row) => row.verse);
};

/** Every verse's key and text, in canonical order. */
export const versesOf = (db: Database): ReadonlyMap<number, string> =>
  new Map(
    db
      .query<{ readonly key: number; readonly text: string }, []>(
        'SELECT key, text FROM verses ORDER BY key',
      )
      .all()
      .map((row) => [row.key, row.text]),
  );

/** Where `manna find` keeps its indexes and reads its sources. */
export interface FindPaths {
  readonly dir: string;
  readonly bible: string;
  readonly writings: string;
  readonly models: string;
}

/** The manna data directory (`BIBLE_DATA_DIR`, else `~/.bible`), the corpora in it, and the
 *  model (`BIBLE_MODEL_CACHE`, else `~/.bible/models`). */
export const findPaths = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  const dir = yield* Config.String('BIBLE_DATA_DIR').pipe(
    Config.withDefault(path.join(home, '.bible')),
  );
  const models = yield* Config.String('BIBLE_MODEL_CACHE').pipe(
    Config.withDefault(path.join(home, '.bible', 'models')),
  );
  return {
    dir,
    bible: path.join(dir, 'bible.db'),
    writings: path.join(dir, 'egw-paragraphs.db'),
    models,
  } satisfies FindPaths;
});

const sha256 = (text: string): string => new Bun.CryptoHasher('sha256').update(text).digest('hex');

/** The index files' layout version. */
const FORMAT = '1';

/** A hash of the pioneer list as `books.json` holds it. */
export const listStamp = (): string =>
  sha256(Schema.encodeSync(Schema.fromJsonString(PioneerLine))(pioneerLine()));

declare global {
  /** Set by the CLI's compile through a `globalThis.__MANNA_FIND_READER_STAMP__` define; absent
   *  from source. */
  var __MANNA_FIND_READER_STAMP__: unknown;
}

/** A hash of the pioneer reader as Bun's transpiler prints it from source: the source of every
 *  function and pattern `readBook` and `shownYear` read a book by. The bundler prints the same
 *  functions differently, so a compiled binary carries this value as computed from source at its
 *  build, and an index built by either reads current in the other. */
export const sourceReaderStamp = (): string =>
  sha256(
    [
      readBook,
      shownYear,
      cutLaterNotes,
      apparatusSpans,
      datedItems,
      inApparatus,
      itemDate,
      textYears,
      LATER_NOTE,
      PREDICTION,
      ...YEAR_PATTERNS,
    ]
      .map(String)
      .join('\n'),
  );

/** The pioneer reader's stamp: the compiled binary's baked value, else computed from source. */
export const readerStamp = (): string =>
  Option.getOrElse(
    Schema.decodeUnknownOption(Schema.String)(globalThis.__MANNA_FIND_READER_STAMP__),
    sourceReaderStamp,
  );

const tableStamp = (db: Database, sql: string): string =>
  sha256(
    db
      .query<{ readonly line: string }, []>(sql)
      .all()
      .map((row) => row.line)
      .join('\n'),
  );

/** A bible.db's stamp: its meta table. */
export const bibleStamp = (db: Database): string =>
  tableStamp(db, "SELECT key || char(9) || coalesce(value, '') AS line FROM meta ORDER BY key");

/** An egw-paragraphs.db's stamp: its schema versions and every book's sync record. */
export const writingsStamp = (db: Database): string =>
  [
    tableStamp(
      db,
      "SELECT coalesce(name, '') || char(9) || coalesce(version, '') AS line FROM schema_versions ORDER BY 1",
    ),
    tableStamp(
      db,
      "SELECT book_id || char(9) || coalesce(revision, '') || char(9) || coalesce(digest, '') || char(9) || coalesce(paragraph_count, '') || char(9) || last_attempt AS line FROM sync_status ORDER BY book_id",
    ),
  ].join(':');

type Stamp = Readonly<Record<string, string>>;

const NAMES = new Map([
  ['format', 'the index format'],
  ['bible', 'bible.db'],
  ['vectors', 'the model or width'],
  ['list', 'books.json'],
  ['reader', 'the pioneer reader'],
  ['writings', 'egw-paragraphs.db'],
]);

const readStamp = (file: string): Option.Option<Stamp> => {
  const db = openReadOnly(file);
  const rows = db
    .query<{ readonly key: string; readonly value: string }, []>(
      'SELECT key, value FROM built_from',
    )
    .all();
  db.close();
  return Option.some(Object.fromEntries(rows.map((row) => [row.key, row.value])));
};

const changes = (stored: Stamp, wanted: Stamp): readonly string[] =>
  Object.keys(wanted)
    .filter((key) => stored[key] !== wanted[key])
    .map((key) => NAMES.get(key) ?? key);

const writeStamp = (db: Database, stamp: Stamp) => {
  db.run('CREATE TABLE built_from (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  const insert = db.prepare('INSERT INTO built_from (key, value) VALUES (?, ?)');
  for (const [key, value] of Object.entries(stamp)) insert.run(key, value);
};

const stampFrom = (file: string, stamp: (db: Database) => string) =>
  Effect.try({
    try: () => {
      const db = openReadOnly(file);
      const value = stamp(db);
      db.close();
      return value;
    },
    catch: () =>
      FindBuildFailed.make({ message: `cannot read ${file}; install it with \`manna init\`` }),
  });

/** The two index files under a data directory. */
export const indexFiles = (dir: string) => ({
  verses: `${dir}/find-verses.db`,
  pioneer: `${dir}/find-pioneer.db`,
});

const versesWanted = (paths: FindPaths) =>
  Effect.map(stampFrom(paths.bible, bibleStamp), (bible) => ({
    format: FORMAT,
    bible,
    vectors: FIND_VECTORS,
  }));

const pioneerWanted = (paths: FindPaths) =>
  Effect.map(stampFrom(paths.writings, writingsStamp), (writings) => ({
    format: FORMAT,
    list: listStamp(),
    reader: readerStamp(),
    writings,
  }));

const storedStamp = (file: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    if (!(yield* Effect.orElseSucceed(fs.exists(file), () => false))) return Option.none<Stamp>();
    return yield* Effect.orElseSucceed(
      Effect.try(() => readStamp(file)),
      () => Option.some<Stamp>({}),
    );
  });

/** Builds one index file unless its stamp already equals what it would be built from; writes a
 *  temp file and renames it into place. */
const buildOne = Effect.fn('Find.buildOne')(function* (
  file: string,
  wanted: Stamp,
  what: string,
  build: (db: Database) => Effect.Effect<string, FindBuildFailed | FindEncoderUnavailable>,
) {
  const fs = yield* FileSystem.FileSystem;
  const stored = yield* storedStamp(file);
  if (Option.isSome(stored) && changes(stored.value, wanted).length === 0) {
    return { file, built: false, said: `${what} is current; nothing to do` } satisfies FindBuilt;
  }
  const part = `${file}.part`;
  yield* Effect.ignore(fs.remove(part, { force: true }));
  const started = yield* Clock.currentTimeMillis;
  const db = new Database(part, { create: true });
  const said = yield* Effect.ensuring(
    Effect.map(build(db), (said) => {
      writeStamp(db, wanted);
      return said;
    }),
    Effect.sync(() => db.close()),
  );
  yield* Effect.mapError(fs.rename(part, file), () =>
    FindBuildFailed.make({ message: `cannot move ${part} to ${file}` }),
  );
  const seconds = (((yield* Clock.currentTimeMillis) - started) / 1000).toFixed(1);
  return { file, built: true, said: `built ${what}: ${said} in ${seconds} s` } satisfies FindBuilt;
});

/** Builds the verse index (the stemmed word index and the verse vectors) and the pioneer
 *  co-citation index under `paths.dir`, each only when what it is built from has changed. */
export const buildFind = Effect.fn('Find.build')(function* (
  paths: FindPaths,
  encoder: Effect.Effect<Encode, FindEncoderUnavailable>,
  list: readonly PioneerBook[] = pioneerLine().books,
) {
  const fs = yield* FileSystem.FileSystem;
  yield* Effect.mapError(fs.makeDirectory(paths.dir, { recursive: true }), () =>
    FindBuildFailed.make({ message: `cannot make ${paths.dir}` }),
  );
  const files = indexFiles(paths.dir);
  const verses = yield* buildOne(
    files.verses,
    yield* versesWanted(paths),
    'the verse index',
    (db) =>
      Effect.gen(function* () {
        const source = openReadOnly(paths.bible);
        const count = buildVerses(source, db);
        source.close();
        const texts = [...versesOf(db).values()];
        yield* Console.log(`embedding ${texts.length} verses ...`);
        const encode = yield* encoder;
        const matrix = yield* documentMatrix(encode, texts, (done) =>
          Console.log(`  ${done}/${texts.length}`),
        );
        db.run('CREATE TABLE vectors (width INTEGER NOT NULL, data BLOB NOT NULL)');
        db.prepare('INSERT INTO vectors (width, data) VALUES (?, ?)').run(FIND_WIDTH, matrix);
        return `${count} verses, their vectors ${FIND_VECTORS}`;
      }),
  );
  const pioneer = yield* buildOne(
    files.pioneer,
    yield* pioneerWanted(paths),
    'the pioneer co-citation index',
    (db) =>
      Effect.gen(function* () {
        const source = openReadOnly(paths.writings);
        const mismatch = listMismatch(source, list);
        if (Option.isSome(mismatch)) {
          source.close();
          return yield* FindBuildFailed.make({ message: mismatch.value });
        }
        const made = buildPioneer(source, db, list);
        source.close();
        return `${made.paragraphs} kept paragraphs in ${made.books} kept books citing ${made.refs} verses`;
      }),
  );
  return [verses, pioneer] as const;
});

/** Opens the built verse and pioneer indexes read-only, failing when one is missing or was built
 *  from something that has changed; `manna find` and `manna ties` read through it. */
export const openIndexes = Effect.fn('Find.openIndexes')(function* (paths: FindPaths) {
  const files = indexFiles(paths.dir);
  const check = (file: string, wanted: Effect.Effect<Stamp, FindBuildFailed>) =>
    Effect.gen(function* () {
      const stored = yield* storedStamp(file);
      if (Option.isNone(stored)) return yield* missingIndex(file);
      const want = yield* Effect.catchTag(wanted, 'FindBuildFailed', (failed) =>
        staleIndex(file, [failed.message]),
      );
      const changed = changes(stored.value, want);
      if (changed.length > 0) return yield* staleIndex(file, changed);
    });
  yield* check(files.verses, versesWanted(paths));
  yield* check(files.pioneer, pioneerWanted(paths));
  return { verses: openReadOnly(files.verses), pioneer: openReadOnly(files.pioneer) };
});

/** Opens the built indexes, failing when one is missing or stale; the reader the search runs
 *  over. */
export const openFind = (paths: FindPaths) =>
  Effect.map(openIndexes(paths), (indexes) => readerOf(indexes.verses, indexes.pioneer));

/** The search's reader over an opened verse index and pioneer index. */
export const readerOf = (verses: Database, pioneer: Database): FindReader => {
  const keys = [...versesOf(verses).keys()];
  const texts = versesOf(verses);
  const blob = verses
    .query<{ readonly width: number; readonly data: Uint8Array }, []>(
      'SELECT width, data FROM vectors',
    )
    .get();
  const matrix = new Int8Array(blob?.data.slice().buffer ?? new ArrayBuffer(0));
  const width = blob?.width ?? FIND_WIDTH;
  const rows = new Map<number, { from: number; to: number }>();
  keys.forEach((key, row) => {
    const [book] = keyVerse(key);
    const range = rows.get(book) ?? { from: row, to: row };
    range.to = row + 1;
    rows.set(book, range);
  });
  const loose = looseVerses(verses);
  const matches = verses.prepare<{ readonly key: number }, [string, number]>(
    'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? AND rowid = ?',
  );
  const paragraph = pioneer.prepare<{ readonly ref: string; readonly book: number }, [number]>(
    'SELECT ref, book FROM paras WHERE id = ?',
  );
  return {
    loose,
    nearest: (vector, limit, book) => {
      const range = Option.match(book, {
        onNone: () => ({ from: 0, to: keys.length }),
        onSome: (want) => rows.get(want) ?? { from: 0, to: 0 },
      });
      return nearest({ matrix, dims: width, query: vector, k: limit, ...range }).map(
        (row) => keys[row] ?? 0,
      );
    },
    paragraphs: looseParagraphs(pioneer),
    refsOf: refsOf(pioneer),
    matches: (word, key) => matches.all(anyOf([word]), key).length > 0,
    verseText: (key) => texts.get(key) ?? '',
    paragraph: (id) => Option.fromNullishOr(paragraph.get(id)),
  };
};

/** `Find` over the indexes under `paths.dir`, the model loaded once on first need. */
export const layerBunFind = (paths: FindPaths): Layer.Layer<Find, never, FileSystem.FileSystem> =>
  Layer.effect(
    Find,
    Effect.gen(function* () {
      const encoder = yield* Effect.cached(loadFindEncoder(paths.models));
      const services = yield* Effect.context<FileSystem.FileSystem>();
      const opened = yield* Effect.cached(Effect.provideContext(openFind(paths), services));
      return Find.of({
        search: Effect.fn('Find.search')(function* (query: string, options: FindOptions) {
          const reader = yield* opened;
          const encode = yield* encoder;
          const vector = yield* queryVector(encode, query);
          return findIn(reader, { query, vector, ...options }, pioneerBook);
        }),
        build: Effect.provideContext(buildFind(paths, encoder), services),
      });
    }),
  );
