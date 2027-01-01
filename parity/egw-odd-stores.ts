import { Database } from 'bun:sqlite';
import { Effect, FileSystem, Path } from 'effect';

import { makeWritings } from './egw-writers-store.ts';
import { makeStore } from './fixtures.ts';
import type { World } from './suite.ts';

/** This file is made once a command has been in one write for a while. */
export const STRUCK = 'home/struck';

/** A store whose writing of a row that `when` names never ends: a trigger counts
 *  for ever. STRUCK is made once a program has held the write so. */
export const makeEndless = Effect.fn('makeEndless')(function* (
  world: World,
  input: { readonly file: string; readonly when: string; readonly sql?: ReadonlyArray<string> },
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* makeWritings(world, {
    file: input.file,
    bare: true,
    sql: [
      ...(input.sql ?? []),
      `CREATE VIEW for_ever AS WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n)
       SELECT count(*) AS c FROM n;
       CREATE TRIGGER never_ends ${input.when} BEGIN SELECT c FROM for_ever; END;`,
    ],
  });
  const db = yield* Effect.acquireRelease(
    Effect.sync(() => new Database(path.join(world.dir, input.file))),
    (open) => Effect.sync(() => open.close()),
  );
  const held = Effect.try(() => {
    db.exec('BEGIN IMMEDIATE');
    db.exec('ROLLBACK');
  }).pipe(Effect.isFailure);
  const strike = Effect.gen(function* () {
    for (let turns = 0; turns < 4;) {
      yield* Effect.sleep('100 millis');
      turns += 1;
      if (!(yield* held)) turns = 0;
    }
    yield* fs.writeFileString(path.join(world.dir, STRUCK), '');
  });
  yield* Effect.forkScoped(strike);
});

/** The tables of the second layout, which the third replaces. */
const SECOND = `
CREATE TABLE schema_versions (name TEXT PRIMARY KEY, version INTEGER NOT NULL);
INSERT INTO schema_versions VALUES ('egw_paragraphs', 2), ('another', 7);
CREATE TABLE books (
  book_id INTEGER PRIMARY KEY, book_code TEXT NOT NULL, book_title TEXT NOT NULL,
  book_author TEXT NOT NULL, paragraph_count INTEGER DEFAULT 0, created_at TEXT NOT NULL, section TEXT);
INSERT INTO books VALUES (84, 'PP', 'Patriarchs', 'E. G. White', 1, '2020-01-01T00:00:00.000Z', NULL);
CREATE TABLE paragraphs (book_id INTEGER, ref_code TEXT, content TEXT);
INSERT INTO paragraphs VALUES (84, '84.1', 'old');
CREATE TABLE sync_status (
  book_id INTEGER PRIMARY KEY, book_code TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
  error_message TEXT, last_attempt TEXT NOT NULL, paragraph_count INTEGER DEFAULT 0, source TEXT);
INSERT INTO sync_status VALUES (84, 'PP', 'success', NULL, '2020-01-01T00:00:00.000Z', 1, 'egw-api');
`;

/** Files that are no store of the writings, in `home/odd`, and `home/older.db`,
 *  one of an older layout. */
export const makeOdd = Effect.fn('makeOdd')(function* (world: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* fs.makeDirectory(path.join(world.dir, 'home/odd'));
  yield* fs.writeFileString(path.join(world.dir, 'home/odd/text.db'), 'no database, only text\n');
  yield* makeStore(world, { file: 'home/odd/other.db', sql: 'CREATE TABLE things (a TEXT);' });
  yield* makeStore(world, { file: 'home/older.db', sql: SECOND });
});
