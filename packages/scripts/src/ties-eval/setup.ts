import { LATER_NOTE, pioneerLine } from '@manna/core/pioneer-line';
import { EGW_SCOPE_AUTHORS } from '@manna/core/writings';
import { Database } from 'bun:sqlite';
import { Clock, Config, Console, Effect, FileSystem, Option, Path, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { fail } from './freeze.ts';
import {
  buildPioneer,
  buildVerses,
  type FindPaths,
  listMismatch,
  openReadOnly,
} from '@manna/core/find/bun';
import type { Resolve } from './witness-pool.ts';

/** The scratch files the legs read, all under the cache dir, none in git or `~/.bible`. */
export interface Scratch {
  readonly cache: string;
  readonly bible: string;
  readonly egw: string;
  /** A second clone the search service may write its empty schema tables into. */
  readonly search: string;
  readonly index: string;
  readonly verses: string;
  readonly pioneer: string;
  readonly bibleHome: string;
}

const cloneArgs = (from: string, to: string): readonly string[] => {
  if (process.platform === 'darwin') return ['-c', from, to];
  return ['--reflink=auto', from, to];
};

/** A mark of an installed file as it stands, by its size and the time it was last written: a copy
 *  or an index named by it is never read once the corpus has changed. */
const markOf = Effect.fn('tiesEval.markOf')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  if (!(yield* fs.exists(file))) return yield* fail(`${file} is not installed`);
  const { size, mtime } = yield* fs.stat(file);
  const written = Option.match(mtime, { onNone: () => 0, onSome: (at) => at.getTime() });
  return Bun.hash(`${size} ${written}`).toString(16);
});

/** A copy-on-write clone of an installed file, made once; the original is only read. */
const cloned = Effect.fn('tiesEval.cloned')(function* (from: string, to: string) {
  const fs = yield* FileSystem.FileSystem;
  if (yield* fs.exists(to)) return to;
  if (!(yield* fs.exists(from))) return yield* fail(`${from} is not installed`);
  const spawner = yield* ChildProcessSpawner;
  const code = yield* Effect.scoped(
    Effect.gen(function* () {
      const child = yield* spawner.spawn(ChildProcess.make('cp', cloneArgs(from, to)));
      yield* Stream.runDrain(child.stdout);
      return yield* child.exitCode;
    }),
  );
  if (Number(code) !== 0) return yield* fail(`cp ${from} ${to} exited ${code}`);
  return to;
});

const built = Effect.fn('tiesEval.built')(function* (
  file: string,
  what: string,
  build: (db: Database) => string,
) {
  const fs = yield* FileSystem.FileSystem;
  if (yield* fs.exists(file)) return file;
  const started = yield* Clock.currentTimeMillis;
  const db = new Database(`${file}.part`, { create: true });
  const said = build(db);
  db.close();
  yield* fs.rename(`${file}.part`, file);
  const seconds = ((yield* Clock.currentTimeMillis) - started) / 1000;
  const size = Number((yield* fs.stat(file)).size) / 1e6;
  yield* Console.log(
    `built ${what}: ${said} in ${seconds.toFixed(1)} s, ${size.toFixed(1)} MB (${file})`,
  );
  return file;
});

/** A digest of what the pioneer index reads from the list (each book's ruling, rule, year basis,
 *  until, overlap and ranges) and of the reader's later-note pattern, so a changed list or reader
 *  builds a new index. */
const listDigest = () =>
  Bun.hash(
    pioneerLine()
      .books.map((book) =>
        [
          book.id,
          book.ruling,
          book.rule,
          book.yearBasis,
          book.until ?? '',
          (book.overlap?.pages ?? []).join(';'),
          (book.apparatus ?? []).map((range) => `${range.from}..${range.to}`).join(';'),
        ].join('|'),
      )
      .concat(LATER_NOTE.source)
      .join('\n'),
  ).toString(16);

/** The files of the cache, each named by the corpus it is a copy of or made from. */
const cacheFiles = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  const bibleHome = path.join(home, '.bible');
  const cache = path.join(home, '.cache', 'manna', 'ties-eval');
  const bible = yield* markOf(path.join(bibleHome, 'bible.db'));
  const egw = yield* markOf(path.join(bibleHome, 'egw-paragraphs.db'));
  return {
    bibleHome,
    cache,
    bible: path.join(cache, `bible-${bible}.db`),
    egw: path.join(cache, `egw-${egw}.db`),
    search: path.join(cache, `egw-search-${egw}.db`),
    verses: path.join(cache, `verses-${bible}.db`),
    pioneer: (list: string) => path.join(cache, `pioneer-${egw}-${list}.db`),
    find: path.join(cache, `find-${egw}`),
  };
});

const countIn = (db: Database, sql: string): number =>
  db.query<{ readonly n: number }, []>(sql).get()?.n ?? 0;

/** The corpus a run reads, as a line: its books, its link rows, and whether each book the pioneer
 *  list marks local is in it. */
const corpusLine = (db: Database): string => {
  const held = new Set(
    db
      .query<{ readonly id: number }, []>('SELECT book_id AS id FROM books')
      .all()
      .map((row) => row.id),
  );
  const local = pioneerLine()
    .books.filter((book) => book.local)
    .map((book) => `${book.code} ${['absent', 'present'][Number(held.has(book.id))]}`);
  return `corpus: ${held.size} books, ${countIn(db, 'SELECT count(*) AS n FROM paragraph_bible_refs')} link rows, ${local.join(', ')}`;
};

/** A pioneer index's counts, as a line. */
export const indexLine = (db: Database): string =>
  `pioneer index: ${countIn(db, 'SELECT count(*) AS n FROM paras')} paragraphs, ${countIn(db, "SELECT count(*) AS n FROM books WHERE verdict = 'kept'")} kept books, ${countIn(db, 'SELECT count(*) AS n FROM refs')} citations`;

/** Clones the corpora into the cache, builds the scratch word indexes once for each corpus and
 *  list, and prints which corpus and index the run reads. The find leg's build starts from the
 *  installed verse index, whose vectors take minutes to make and which its own stamp checks. */
export const prepare = Effect.fn('tiesEval.prepare')(function* () {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const files = yield* cacheFiles;
  const { bibleHome, cache } = files;
  yield* fs.makeDirectory(cache, { recursive: true });
  const embedded = path.join(bibleHome, 'find-verses.db');
  if (yield* fs.exists(embedded)) {
    yield* fs.makeDirectory(files.find, { recursive: true });
    yield* cloned(embedded, path.join(files.find, 'find-verses.db'));
  }
  const bible = yield* cloned(path.join(bibleHome, 'bible.db'), files.bible);
  const egw = yield* cloned(path.join(bibleHome, 'egw-paragraphs.db'), files.egw);
  const search = yield* cloned(path.join(bibleHome, 'egw-paragraphs.db'), files.search);
  const index = yield* cloned(path.join(bibleHome, 'vectors.bvi'), path.join(cache, 'vectors.bvi'));
  const verses = yield* built(files.verses, 'the stemmed verse index', (db) => {
    const source = openReadOnly(bible);
    const count = buildVerses(source, db);
    source.close();
    return `${count} verses`;
  });
  const corpus = openReadOnly(egw);
  const mismatch = listMismatch(corpus);
  const corpusRead = corpusLine(corpus);
  corpus.close();
  if (Option.isSome(mismatch)) return yield* fail(mismatch.value);
  const pioneer = yield* built(
    files.pioneer(listDigest()),
    'the pioneer co-citation index',
    (db) => {
      const source = openReadOnly(egw);
      const made = buildPioneer(source, db);
      source.close();
      return `${made.paragraphs} paragraphs in ${made.books} kept books citing ${made.refs} verses; citing paragraphs left out, by why: ${Object.entries(
        made.leftOut,
      )
        .map(([why, count]) => `${why} ${count}`)
        .join(', ')}`;
    },
  );
  const opened = openReadOnly(pioneer);
  yield* Console.log(`${corpusRead} (${egw})\n${indexLine(opened)} (${pioneer})`);
  opened.close();
  return { cache, bible, egw, search, index, verses, pioneer, bibleHome } satisfies Scratch;
});

/** Where the find leg's shipped build writes (`BIBLE_DATA_DIR`, else the cache's find folder of
 *  this corpus) and what it reads: the corpus clones `prepare` makes and the current model in `~/.bible/models`. */
export const findScratch = Effect.gen(function* () {
  const path = yield* Path.Path;
  const files = yield* cacheFiles;
  const dir = yield* Config.String('BIBLE_DATA_DIR').pipe(Config.withDefault(files.find));
  return {
    dir,
    bible: files.bible,
    writings: files.egw,
    models: path.join(files.bibleHome, 'models'),
  } satisfies FindPaths;
});

/** Finds a refcode's paragraph in the Ellen White scope of the corpus clone; a refcode two
 *  paragraphs share resolves to none. */
export const resolverOf = (db: Database): Resolve => {
  const marks = EGW_SCOPE_AUTHORS.map(() => '?').join(', ');
  const statement = db.prepare<{ readonly id: string; readonly text: string }, string[]>(
    `SELECT p.para_id AS id, p.content_text AS text FROM paragraphs p JOIN books b ON b.book_id = p.book_id
     WHERE lower(replace(p.refcode_short, '  ', ' ')) = lower(?) AND b.book_author IN (${marks})
       AND p.para_id IS NOT NULL`,
  );
  return (refcode) => {
    const rows = statement.all(refcode, ...EGW_SCOPE_AUTHORS);
    const [only] = rows;
    if (rows.length !== 1 || !only) return Option.none();
    return Option.some({ paragraph: only.id, text: only.text });
  };
};
