import { Database } from 'bun:sqlite';
import { Clock, Console, Effect, FileSystem, Option, Schema } from 'effect';
import { noBible } from '../bible/quoted.js';
import { CITATION_RULE, readCitations } from '../local-book/citations.js';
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
  pioneerLine,
  PioneerLine,
  type PioneerBook,
  PREDICTION,
  readBook,
  shownYear,
  spansOf,
  textYears,
  writersOf,
  YEAR_PATTERNS,
} from '../pioneer-line/index.js';
import {
  documentMatrix,
  FIND_VECTORS,
  type Encode,
  type FindEncoderUnavailable,
} from './encoder-transformers.js';
import {
  QUOTED_RULE,
  quotedVersesIn,
  standingLineIn,
  type QuotedVerse,
  type ScriptureVerse,
} from './quoted.js';
import { FIND_WIDTH, verseKey, type CitationKind } from './rank.js';
import { REPRINT_RULE, reprintGroups } from './reprints.js';
import { FindBuildFailed, type FindBuilt } from './service.js';
import { versesOf } from './reader-bun.js';
import { WORDED_RULE, wordedVerses } from './worded.js';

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

/** One verse a paragraph cites, by the paragraph's row in the corpus: the verse's `verseKey`, how the
 *  paragraph cites it, and where a quoted one's words start. */
interface RefRow {
  readonly id: number;
  readonly bookId: number;
  readonly order: number;
  readonly verse: number;
  readonly kind: CitationKind;
  readonly at: Option.Option<number>;
}

interface BookRow {
  readonly id: number;
  readonly code: string;
  readonly title: string;
  readonly author: string;
}

/** A paragraph as the corpus holds it: its row, and what the line reads of it. */
interface StoredParagraph extends BookParagraph {
  readonly id: number;
}

/** Each paragraph of one corpus book as the line reads it: its ref code, the ref it is cited by,
 *  its place, its printed page and its text. */
const bookParagraphs = (source: Database) => {
  const query = source.prepare<StoredParagraph, [number]>(
    `SELECT rowid AS id, ref_code AS code, coalesce(refcode_short, ref_code) AS ref, puborder AS "order",
       coalesce(page_number, 0) AS page, coalesce(content_text, '') AS text
     FROM paragraphs WHERE book_id = ? ORDER BY puborder`,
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

/** Each verse a text names in print, in figures or in words, once. */
const printedVerses = (text: string): ReadonlySet<number> =>
  new Set(
    [
      ...readCitations(text, Option.none(), [], noBible).citations.flatMap(({ book, verses }) =>
        verses.map((verse) => ({ book, ...verse })),
      ),
      ...wordedVerses(text),
    ].map(({ book, chapter, verse }) => verseKey(book, chapter, verse)),
  );

/** Each verse the corpus links to one of its paragraphs. */
const linkedRefs = (source: Database): readonly RefRow[] =>
  source
    .query<Omit<RefRow, 'kind' | 'at'>, []>(
      `SELECT p.rowid AS id, p.book_id AS bookId, p.puborder AS "order",
         r.bible_book * 1000000 + r.bible_chapter * 1000 + r.bible_verse AS verse
       FROM paragraph_bible_refs r
       JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
       WHERE r.bible_verse IS NOT NULL`,
    )
    .all()
    .map((row) => ({ ...row, kind: 'linked', at: Option.none() }));

/** The verses a paragraph's print names, read only in a book with no `linked` verse. */
const printedIn = (text: string, linked: readonly RefRow[]): ReadonlySet<number> => {
  if (linked.length > 0) return new Set();
  return printedVerses(text);
};

/** Each verse one kept book's paragraphs cite, each by the first of the kinds that finds it: linked;
 *  printed, in a book with no `linked` verse; quoted, in the words of `kept`, the text the line keeps,
 *  a standing line apart. A verse quoted where the paragraph prints its reference unlinked is printed. */
const bookRefs = (
  bookId: number,
  paragraphs: readonly StoredParagraph[],
  linked: readonly RefRow[],
  kept: ReadonlyMap<number, string>,
  quotedIn: (text: string) => readonly QuotedVerse[],
): readonly RefRow[] => {
  const linkedIn = Map.groupBy(linked, (ref) => ref.order);
  const isStanding = standingLineIn(kept.values());
  const quotedAt = (order: number): readonly QuotedVerse[] => {
    const words = kept.get(order) ?? '';
    if (isStanding(words)) return [];
    return quotedIn(words);
  };
  return paragraphs.flatMap(({ id, order, text }) => {
    const refOf = (verse: number, kind: CitationKind, at = Option.none<number>()): RefRow => ({
      id,
      bookId,
      order,
      verse,
      kind,
      at,
    });
    const links = linkedIn.get(order) ?? [];
    const named = [
      ...links,
      ...[...printedIn(text, linked)].map((verse) => refOf(verse, 'printed')),
    ];
    const cited = new Set(named.map((ref) => ref.verse));
    const quoted = quotedAt(order).filter(({ key }) => !cited.has(key));
    if (quoted.length === 0) return named;
    const printed = printedVerses(text);
    return [
      ...named,
      ...quoted.map(({ key, at }) => {
        if (printed.has(key)) return refOf(key, 'printed');
        return refOf(key, 'quoted', Option.some(at));
      }),
    ];
  });
};

/** When a paragraph was printed, to put its group's printings in order: its item's date when its book
 *  is dated item by item, else the end of the latest year its row gives, so a dated item comes
 *  before a book of the same year. */
const printedOn = (book: PioneerBook, ref: string): string =>
  Option.getOrElse(
    Option.filter(itemDate(ref), () => datedItems(book)),
    () => String(book.year ?? book.yearRange?.[1] ?? '9999'),
  ).padEnd(10, '-99');

/** Copies every paragraph that cites a verse and that the pioneer line keeps (`readBook`: its
 *  book ruled kept, the paragraph not dated after its author's death, not a page another kept
 *  book holds, not in a later printing's apparatus, later notes cut) out of an
 *  egw-paragraphs.db into `target`: its text under a stemmed word index, its book and ref, and
 *  the verses it cites, each marked `linked`, `printed` or `quoted` (`bookRefs`), a quoted one by its words in `scripture`.
 *  Paragraphs that are one text reprinted (`reprintGroups`) carry one
 *  `witness`, the group's earliest printing, and their `place` in it from the earliest on; another
 *  is its own witness. `writer` is who wrote the paragraph where the book's row names another than
 *  its author, else empty. Every corpus book's ruling and counts go into `books`, kept or not. */
export const buildPioneer = (
  source: Database,
  target: Database,
  list: readonly PioneerBook[] = pioneerLine().books,
  scripture: readonly ScriptureVerse[] = [],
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
  const linked = Map.groupBy(linkedRefs(source), (ref) => ref.bookId);
  const quotedIn = quotedVersesIn(scripture);
  const kept = new Set(keptIds);
  const paragraphsWithText = bookParagraphs(source);
  const keptTextOf = new Map<string, string>();
  const refOf = new Map<string, string>();
  const writerOf = new Map<string, string>();
  const leftOf = new Map<string, LeftOut>();
  const readCiting = (row: PioneerBook): readonly RefRow[] => {
    const paragraphs = paragraphsWithText(row.id);
    const read = readBook(row, paragraphs);
    const cited = bookRefs(row.id, paragraphs, linked.get(row.id) ?? [], read.kept, quotedIn);
    const orders = new Set(cited.map((ref) => ref.order));
    for (const [order, writer] of writersOf(row, paragraphs).writers)
      writerOf.set(`${row.id}:${order}`, writer);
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
    return cited;
  };
  const onLine = keptIds.flatMap((id) =>
    Option.match(Option.fromUndefinedOr(rowOf.get(id)), { onNone: () => [], onSome: readCiting }),
  );
  const refs = [
    ...onLine,
    ...[...linked].filter(([book]) => !kept.has(book)).flatMap(([, own]) => own),
  ];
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
    'CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL, book INTEGER NOT NULL, ref TEXT NOT NULL, writer TEXT NOT NULL, witness INTEGER NOT NULL, place INTEGER NOT NULL)',
  );
  target.run(
    'CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL, kind TEXT NOT NULL, at INTEGER)',
  );
  target.run(
    'CREATE TABLE books (code TEXT, title TEXT, author TEXT, verdict TEXT, reason TEXT, detail TEXT, paragraphs INTEGER, refs INTEGER, id INTEGER)',
  );
  target.run(
    `CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='${TOKENIZER}')`,
  );
  const insertPara = target.prepare(
    'INSERT INTO paras (id, text, book, ref, writer, witness, place) VALUES (?, ?, ?, ?, ?, ?, ?)',
  );
  const insertRef = target.prepare('INSERT INTO refs (para, verse, kind, at) VALUES (?, ?, ?, ?)');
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
            writer: writerOf.get(place(ref)) ?? '',
          },
        ] as const,
    ),
  );
  const ids = [...paraOf.keys()].toSorted((a, b) => a - b);
  const texts = [...paraOf].toSorted(([a], [b]) => a - b).map(([id, para]) => ({ id, ...para }));
  const groups = reprintGroups(
    texts,
    scripture.map((verse) => verse.text),
  ).map((group) =>
    group
      .flatMap((at) => Option.toArray(Option.fromUndefinedOr(texts[at])))
      .map(({ id, book, ref }) => ({
        id,
        on: Option.match(Option.fromUndefinedOr(rowOf.get(book)), {
          onNone: () => '9999',
          onSome: (row) => printedOn(row, ref),
        }),
      }))
      .toSorted((a, b) => a.on.localeCompare(b.on) || a.id - b.id)
      .map(({ id }) => id),
  );
  const printingOf = new Map(
    groups.flatMap((group) =>
      group.map((id, place) => [id, { witness: group[0] ?? id, place }] as const),
    ),
  );
  const paragraphsOf = new Map<number, Set<number>>();
  const refsOf = new Map<number, number>();
  for (const ref of refs) {
    paragraphsOf.set(ref.bookId, (paragraphsOf.get(ref.bookId) ?? new Set()).add(ref.id));
    refsOf.set(ref.bookId, (refsOf.get(ref.bookId) ?? 0) + 1);
  }
  target.transaction(() => {
    for (const id of ids) {
      const para = paraOf.get(id);
      const { witness, place } = printingOf.get(id) ?? { witness: id, place: 0 };
      if (para) insertPara.run(id, para.text, para.book, para.ref, para.writer, witness, place);
    }
    for (const ref of keptRefs)
      insertRef.run(ref.id, ref.verse, ref.kind, Option.getOrNull(ref.at));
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
  target.run('CREATE INDEX paras_witness ON paras (witness, place)');
  target.run("INSERT INTO paras_fts (paras_fts) VALUES ('rebuild')");
  return {
    paragraphs: ids.length,
    refs: keptRefs.length,
    books: kept.size,
    leftOut,
  };
};

/** How many texts a pioneer index's paragraphs print, a text printed more than once counting once. */
const witnessesIn = (pioneer: Database): number =>
  pioneer.query<{ readonly n: number }, []>('SELECT count(DISTINCT witness) AS n FROM paras').get()
    ?.n ?? 0;

/** What is wrong between the pioneer list and an egw-paragraphs.db: the books with no row, the
 *  rows whose book the corpus lacks, and the ref codes its apparatus and writers name that a
 *  book's paragraphs lack; none when every book has its row and every range its ends. */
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
  const lacking = (
    range: 'apparatus' | 'writers',
    read: (
      book: PioneerBook,
      paragraphs: ReturnType<typeof paragraphsIn>,
    ) => { readonly missing: readonly string[] },
  ) => {
    const codes = list
      .filter((book) => (book[range] ?? []).length > 0)
      .flatMap((book) =>
        read(book, paragraphsIn(book.id)).missing.map((code) => `${book.id} ${book.code} ${code}`),
      );
    return Option.liftPredicate(
      `${range} ref codes the corpus lacks: ${codes.join(', ')}`,
      () => codes.length > 0,
    );
  };
  const unresolved = [
    ...Option.toArray(lacking('apparatus', apparatusSpans)),
    ...Option.toArray(lacking('writers', writersOf)),
  ];
  const parts = [
    `no row for ${named(unlisted)}`,
    `rows for books it lacks: ${named(gone)}`,
    ...unresolved,
  ];
  return Option.liftPredicate(
    `the pioneer list does not match the corpus: ${parts.join('; ')}`,
    () => unlisted.length > 0 || gone.length > 0 || unresolved.length > 0,
  );
};

/** Where `manna find` keeps its indexes and reads its sources. */
export interface FindPaths {
  readonly dir: string;
  readonly bible: string;
  readonly writings: string;
  readonly models: string;
}

const sha256 = (text: string): string => new Bun.CryptoHasher('sha256').update(text).digest('hex');

/** The verse index's layout version. */
const VERSES_FORMAT = '1';

/** The pioneer index's layout version. */
const PIONEER_FORMAT = '3';

/** A hash of the pioneer list as `books.json` holds it. */
const listStamp = (): string =>
  sha256(Schema.encodeSync(Schema.fromJsonString(PioneerLine))(pioneerLine()));

declare global {
  /** Set by the CLI's compile through a `globalThis.__MANNA_FIND_READER_STAMP__` define; absent
   *  from source. */
  var __MANNA_FIND_READER_STAMP__: unknown;
}

/** A hash of the pioneer reader as Bun's transpiler prints it from source: the source of every
 *  function and pattern `readBook` and `shownYear` read a book by, of what finds the verses it cites, and of what groups its reprints. The bundler prints the same
 *  functions differently, so a compiled binary carries this value as computed from source at its
 *  build, and an index built by either reads current in the other. */
export const sourceReaderStamp = (): string =>
  sha256(
    [
      readBook,
      shownYear,
      cutLaterNotes,
      apparatusSpans,
      spansOf,
      writersOf,
      datedItems,
      inApparatus,
      itemDate,
      textYears,
      LATER_NOTE,
      PREDICTION,
      ...YEAR_PATTERNS,
      printedOn,
      linkedRefs,
      printedVerses,
      printedIn,
      bookRefs,
      ...CITATION_RULE,
      ...WORDED_RULE,
      ...QUOTED_RULE,
      ...REPRINT_RULE,
    ]
      .map(String)
      .join('\n'),
  );

/** The pioneer reader's stamp: the compiled binary's baked value, else computed from source. */
const readerStamp = (): string =>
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
const bibleStamp = (db: Database): string =>
  tableStamp(db, "SELECT key || char(9) || coalesce(value, '') AS line FROM meta ORDER BY key");

/** A stamp of a table an older corpus may lack; an empty table reads as an absent one, so opening
 *  an older corpus with a build that creates the table changes nothing. */
const optionalStamp = (db: Database, table: string, line: string): string => {
  const { held = 0 } =
    db
      .query<{ readonly held: number }, [string]>(
        "SELECT count(*) AS held FROM sqlite_master WHERE type = 'table' AND name = ?",
      )
      .get(table) ?? {};
  const rows = `FROM ${table} ORDER BY 1`;
  if (held === 0 || !db.query(`SELECT 1 ${rows}`).get()) return 'none';
  return tableStamp(db, `SELECT ${line} AS line ${rows}`);
};

/** An egw-paragraphs.db's stamp: its schema versions, every book's sync record, every local book's
 *  digest, and the link rows' revision (`link_revision`, renewed by each relink). */
const writingsStamp = (db: Database): string =>
  [
    tableStamp(
      db,
      "SELECT coalesce(name, '') || char(9) || coalesce(version, '') AS line FROM schema_versions ORDER BY 1",
    ),
    tableStamp(
      db,
      "SELECT book_id || char(9) || coalesce(revision, '') || char(9) || coalesce(digest, '') || char(9) || coalesce(paragraph_count, '') || char(9) || last_attempt AS line FROM sync_status ORDER BY book_id",
    ),
    optionalStamp(db, 'local_books', 'book_code || char(9) || digest'),
    optionalStamp(db, 'link_revision', 'value'),
  ].join(':');

export type Stamp = Readonly<Record<string, string>>;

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

export const changes = (stored: Stamp, wanted: Stamp): readonly string[] =>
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

export const versesWanted = (paths: FindPaths) =>
  Effect.map(stampFrom(paths.bible, bibleStamp), (bible) => ({
    format: VERSES_FORMAT,
    bible,
    vectors: FIND_VECTORS,
  }));

export const pioneerWanted = (paths: FindPaths) =>
  Effect.map(
    Effect.all([stampFrom(paths.writings, writingsStamp), stampFrom(paths.bible, bibleStamp)]),
    ([writings, bible]) => ({
      format: PIONEER_FORMAT,
      list: listStamp(),
      reader: readerStamp(),
      writings,
      bible,
    }),
  );

export const storedStamp = (file: string) =>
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
        const bible = openReadOnly(files.verses);
        const scripture = [...versesOf(bible)].map(([key, text]) => ({ key, text }));
        bible.close();
        const made = buildPioneer(source, db, list, scripture);
        source.close();
        return `${made.paragraphs} kept paragraphs of ${witnessesIn(db)} texts in ${made.books} kept books citing ${made.refs} verses`;
      }),
  );
  return [verses, pioneer] as const;
});
