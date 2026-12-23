import { Database } from 'bun:sqlite';

import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem } from 'effect';

import { allPoints, CODE, PARAGRAPHS, pointLaws } from './link-rows.testing.ts';

const ID = 900_000_001;

/** The tables point 4 reads, as @manna/core makes them. */
const SCHEMA = `
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = OFF;
  CREATE TABLE books (book_id INTEGER PRIMARY KEY, book_code TEXT, book_author TEXT, book_type TEXT, section TEXT, paragraph_count INTEGER);
  CREATE TABLE local_books (book_id INTEGER PRIMARY KEY, book_code TEXT, year INTEGER);
  CREATE TABLE paragraphs (book_id INTEGER, ref_code TEXT, para_id TEXT, refcode_short TEXT, element_type TEXT, puborder INTEGER, nodes_json TEXT, content_text TEXT);
  CREATE TABLE paragraph_bible_refs (para_book_id INTEGER NOT NULL, para_ref_code TEXT NOT NULL, bible_book INTEGER NOT NULL, bible_chapter INTEGER NOT NULL, bible_verse INTEGER, PRIMARY KEY (para_book_id, para_ref_code, bible_book, bible_chapter, bible_verse));
`;

/** Stores each stored paragraph's one citation as its link row: "John 3:16", or
 *  the whole chapter "Isaiah 53", its verse NULL. */
const LINK = `
  INSERT INTO paragraph_bible_refs
  SELECT book_id, ref_code, 43, 3, CAST(substr(nodes_json, instr(nodes_json, 'John 3:') + 7, 2) AS INTEGER) FROM paragraphs WHERE nodes_json LIKE '%John 3:%'
  UNION ALL SELECT book_id, ref_code, 23, 53, NULL FROM paragraphs WHERE nodes_json LIKE '%Isaiah 53%'
`;

/** The three commands over `db` as @manna/core's do: an add of a book the
 *  corpus holds writes nothing and says 0 links, and a relink reads the stored
 *  paragraphs again. */
const commandsOver = (db: Database) => {
  const link = () => {
    db.run('DELETE FROM paragraph_bible_refs');
    return db.run(LINK).changes;
  };
  const store = () => {
    if (db.query('SELECT 1 FROM local_books').get()) return 0;
    db.run('INSERT INTO books VALUES (?, ?, ?, ?, ?, ?)', [
      ID,
      CODE,
      'Review and Herald',
      'book',
      'pioneer-library',
      PARAGRAPHS.length,
    ]);
    db.run('INSERT INTO local_books VALUES (?, ?, 1889)', [ID, CODE]);
    for (const [index, text] of PARAGRAPHS.entries()) {
      const ref = `${String(ID)}.${String(index + 1)}`;
      const short = `${CODE} 1.${String(index + 1)}`;
      db.run("INSERT INTO paragraphs VALUES (?, ?, ?, ?, 'p', ?, ?, ?)", [
        ID,
        ref,
        ref,
        short,
        index + 1,
        text,
        text,
      ]);
    }
    return link();
  };
  return {
    remove: Effect.sync(() => {
      for (const table of ['paragraph_bible_refs', 'paragraphs', 'local_books', 'books'])
        db.run(`DELETE FROM ${table}`);
    }),
    add: Effect.sync(() => ({ links: store(), paragraphs: PARAGRAPHS.length })),
    relink: Effect.sync(link),
  };
};

/** A new database of `SCHEMA` at `path`, open until the scope closes. */
const opened = (path: string) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const db = new Database(path);
      db.run(SCHEMA);
      return db;
    }),
    (db) => Effect.sync(() => db.close()),
  );

const pointsAt = (path: string) =>
  Effect.flatMap(opened(path), (db) => allPoints(path, commandsOver(db)));

// oxlint-disable-next-line effect/noAsyncFunction -- every case runs once over one open database as the file loads, so no case's time limit holds it (film/no-lazy-test-fixture)
const points = await Effect.runPromise(
  Effect.flatMap(FileSystem.FileSystem, (fs) => fs.makeTempDirectoryScoped()).pipe(
    Effect.flatMap((folder) => pointsAt(`${folder}/corpus.db`)),
    Effect.scoped,
    Effect.provide(BunServices.layer),
  ),
);

pointLaws(points);
