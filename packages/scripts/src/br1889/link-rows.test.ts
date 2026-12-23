import { Database } from 'bun:sqlite';

import { BunCrypto, BunServices } from '@effect/platform-bun';
import { EGWParagraphDatabase, type ParagraphDatabaseError } from '@manna/core/egw-db';
import { layerBunWithClient } from '@manna/core/egw-db/bun';
import {
  addLocalBook,
  removeLocalBook,
  type LocalBook,
  type LocalBookAddReport,
  type LocalBookRefusedError,
} from '@manna/core/local-book';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Layer } from 'effect';

import { rowsPoint } from './check.ts';
import { addThenRelink, type BookCommands } from './link-rows.ts';

const CODE = 'BRHC89';

const book: LocalBook = {
  meta: {
    code: CODE,
    title: 'Bible Readings',
    author: 'Review and Herald',
    year: 1889,
    publisher: 'Review and Herald',
    shelf: 'pioneer-library',
    source: { url: 'https://example.org/scan', sha256: 'a'.repeat(64), note: '' },
  },
  paragraphs: [
    { page: 1, kind: 'heading', level: 1, text: 'The Scriptures' },
    { page: 1, kind: 'answer', text: 'For God so loved the world. John 3:16.' },
    { page: 2, kind: 'note', text: 'Rev. 14:6-8 and Dan. 8:14 agree.' },
  ],
};
const LINKS = 5;

const test = it.scopedLive.layer(BunServices.layer);

/** Runs `statement` over the scratch file by hand, as no command would. */
const byHand = (path: string, statement: string) =>
  Effect.sync(() => {
    const db = new Database(path);
    expect(db.run(statement).changes).toBe(1);
    db.close();
  });

/** Copies the database at `from` as its one file, its write-ahead log folded
 *  in first: a corpus at rest, with no -wal or -shm beside it. */
const bareCopy = Effect.fn('bareCopy')(function* (from: string, to: string) {
  const fs = yield* FileSystem.FileSystem;
  const db = new Database(from);
  db.run('PRAGMA wal_checkpoint(TRUNCATE)');
  db.close();
  yield* fs.copyFile(from, to);
});

/** The rows point over a scratch copy of a corpus: `held` stores the book in
 *  the corpus, and the other options are statements run by hand once the held
 *  book is stored, between the add and the relink, and after the relink. */
const pointOver = Effect.fn('pointOver')(function* (options: {
  readonly held: boolean;
  readonly heldThen?: string;
  readonly afterAdd?: string;
  readonly afterRelink?: string;
}) {
  const fs = yield* FileSystem.FileSystem;
  const folder = yield* fs.makeTempDirectoryScoped();
  const corpus = `${folder}/corpus.db`;
  const path = `${folder}/scratch.db`;
  const over = <A, E, R>(effect: Effect.Effect<A, E, R>, database = path) =>
    effect.pipe(
      Effect.provide(layerBunWithClient(database).pipe(Layer.provideMerge(BunCrypto.layer))),
    );
  const then = (statement = '', database = path) => {
    if (statement === '') return Effect.void;
    return byHand(database, statement);
  };
  const add = addLocalBook(book, { dryRun: false });
  yield* over(EGWParagraphDatabase, corpus);
  if (options.held) yield* over(add, corpus);
  yield* then(options.heldThen, corpus);
  yield* bareCopy(corpus, path);
  const commands: BookCommands<
    LocalBookAddReport,
    LocalBookRefusedError | ParagraphDatabaseError,
    never
  > = {
    remove: over(removeLocalBook(CODE)),
    add: Effect.tap(over(add), () => then(options.afterAdd)),
    relink: over(
      Effect.flatMap(EGWParagraphDatabase, (database) => database.relinkBibleRefs([CODE])),
    ).pipe(
      Effect.map((done) => done.links),
      Effect.tap(() => then(options.afterRelink)),
    ),
  };
  const { report, ...links } = yield* addThenRelink(path, CODE, commands);
  const db = new Database(path, { readonly: true });
  const point = rowsPoint({ db, code: CODE, ...links, paragraphs: report.paragraphs });
  db.close();
  return { ok: point.ok, line: point.lines[3] ?? '' };
});

const EQUAL = {
  ok: true,
  line: `link rows: the add ${String(LINKS)}, manna egw relink ${String(LINKS)}: equal`,
};
const JOHN = 'bible_book = 43 AND bible_chapter = 3';

describe.each([
  ['a corpus without the book', false],
  ['a corpus that already holds the same book', true],
])('point 4 over %s', (_, held) => {
  test('finds the add and the relink storing the same rows', () =>
    Effect.gen(function* () {
      expect(yield* pointOver({ held })).toEqual(EQUAL);
    }));

  test('fails when a link row the add stored is gone', () =>
    Effect.gen(function* () {
      const point = yield* pointOver({
        held,
        afterAdd: `DELETE FROM paragraph_bible_refs WHERE ${JOHN}`,
      });
      expect(point.ok).toBe(false);
      expect(point.line).toContain('DIFFERENT');
    }));

  test('fails when a link row differs and the counts agree', () =>
    Effect.gen(function* () {
      const change = `UPDATE paragraph_bible_refs SET bible_verse = 17 WHERE ${JOHN}`;
      const before = yield* pointOver({ held, afterAdd: change });
      const after = yield* pointOver({ held, afterRelink: change });
      expect([before.ok, after.ok]).toEqual([false, false]);
      expect(before.line).toContain('DIFFERENT');
      expect(before.line).toContain('43.3.17');
    }));

  test('fails when a stored paragraph cites another verse than the add linked', () =>
    Effect.gen(function* () {
      const point = yield* pointOver({
        held,
        afterAdd:
          "UPDATE paragraphs SET nodes_json = replace(nodes_json, 'John 3:16', 'John 3:18'), content_text = replace(content_text, 'John 3:16', 'John 3:18') WHERE puborder = 2",
      });
      expect(point.ok).toBe(false);
      expect(point.line).toContain('DIFFERENT');
    }));
});

describe('point 4 over a corpus whose stored rows an older reader left', () => {
  test('compares the rows the add stores now', () =>
    Effect.gen(function* () {
      const heldThen = `DELETE FROM paragraph_bible_refs WHERE ${JOHN}`;
      expect(yield* pointOver({ held: true, heldThen })).toEqual(EQUAL);
    }));
});
