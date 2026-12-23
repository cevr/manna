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

/** A copy-on-write clone of an installed corpus file, made once; the original is only read. */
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

/** Clones the corpora into the cache and builds the scratch word indexes once. */
export const prepare = Effect.fn('tiesEval.prepare')(function* () {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const home = yield* Config.String('HOME');
  const cache = path.join(home, '.cache', 'manna', 'ties-eval');
  yield* fs.makeDirectory(cache, { recursive: true });
  const bibleHome = path.join(home, '.bible');
  const bible = yield* cloned(path.join(bibleHome, 'bible.db'), path.join(cache, 'bible.db'));
  const egw = yield* cloned(path.join(bibleHome, 'egw-paragraphs.db'), path.join(cache, 'egw.db'));
  const search = yield* cloned(
    path.join(bibleHome, 'egw-paragraphs.db'),
    path.join(cache, 'egw-search.db'),
  );
  const index = yield* cloned(path.join(bibleHome, 'vectors.bvi'), path.join(cache, 'vectors.bvi'));
  const verses = yield* built(path.join(cache, 'verses.db'), 'the stemmed verse index', (db) => {
    const source = openReadOnly(bible);
    const count = buildVerses(source, db);
    source.close();
    return `${count} verses`;
  });
  const corpus = openReadOnly(egw);
  const mismatch = listMismatch(corpus);
  corpus.close();
  if (Option.isSome(mismatch)) return yield* fail(mismatch.value);
  const pioneer = yield* built(
    path.join(cache, `pioneer-${listDigest()}.db`),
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
  return { cache, bible, egw, search, index, verses, pioneer, bibleHome } satisfies Scratch;
});

/** Where the find leg's shipped build writes (`BIBLE_DATA_DIR`, else the cache's `find`) and what
 *  it reads: the corpus clones `prepare` makes and the current model in `~/.bible/models`. */
export const findScratch = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  const cache = path.join(home, '.cache', 'manna', 'ties-eval');
  const dir = yield* Config.String('BIBLE_DATA_DIR').pipe(
    Config.withDefault(path.join(cache, 'find')),
  );
  return {
    dir,
    bible: path.join(cache, 'bible.db'),
    writings: path.join(cache, 'egw.db'),
    models: path.join(home, '.bible', 'models'),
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
