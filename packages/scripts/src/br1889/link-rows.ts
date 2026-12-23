/**
 * The link rows `manna egw add` stores for a book and those `manna egw relink`
 * stores for it afterwards, read from one scratch database: what point 4 of the
 * check compares.
 */

import { Database } from 'bun:sqlite';

import { Effect } from 'effect';

/** A book's link rows: the count the command printed, and each row in the
 *  table as "<paragraph> <book>.<chapter>.<verse>", in order. */
export interface LinkRows {
  readonly reported: number;
  readonly rows: readonly string[];
}

/** The three commands the check runs over its scratch database. `add` and
 *  `relink` answer with the counts they print. */
export interface BookCommands<Report extends { readonly links: number }, E, R> {
  readonly remove: Effect.Effect<unknown, E, R>;
  readonly add: Effect.Effect<Report, E, R>;
  readonly relink: Effect.Effect<number, E, R>;
}

/** Runs `read` over the scratch database at `path`. Opened to write, since
 *  SQLite opens a fresh copy of a write-ahead-log database, which has no -shm
 *  beside it, only where it may make one. */
const reading = <A>(path: string, read: (db: Database) => A) =>
  Effect.acquireUseRelease(
    Effect.sync(() => new Database(path, { readwrite: true, create: false })),
    (db) => Effect.sync(() => read(db)),
    (db) => Effect.sync(() => db.close()),
  );

const holdsLocal = (db: Database, code: string): boolean => {
  const table = db
    .query("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'local_books'")
    .get();
  if (!table) return false;
  return Boolean(
    db.query<unknown, [string]>('SELECT 1 FROM local_books WHERE book_code = ?').get(code),
  );
};

const linkRowsOf = (db: Database, code: string): readonly string[] =>
  db
    .query<{ row: string }, [string]>(
      "SELECT para_ref_code || ' ' || bible_book || '.' || bible_chapter || '.' || IFNULL(bible_verse, '') AS row FROM paragraph_bible_refs WHERE para_book_id = (SELECT book_id FROM books WHERE book_code = ?) ORDER BY para_ref_code, bible_book, bible_chapter, bible_verse",
    )
    .all(code)
    .map((entry) => entry.row);

/** Adds the book to the scratch database as to a corpus without it. A corpus
 *  that holds the same folder answers the add "unchanged", writes nothing and
 *  keeps the rows an earlier version may have read, so the scratch database's
 *  own copy of the book is removed first. */
export const addAfresh = Effect.fn('br1889.addAfresh')(function* <
  Report extends { readonly links: number },
  E,
  R,
>(scratch: string, code: string, commands: Pick<BookCommands<Report, E, R>, 'remove' | 'add'>) {
  if (yield* reading(scratch, (db) => holdsLocal(db, code))) yield* commands.remove;
  return yield* commands.add;
});

/** The add's own report, the rows it stored, and the rows a relink of the
 *  same paragraphs stores after it. */
export const addThenRelink = Effect.fn('br1889.addThenRelink')(function* <
  Report extends { readonly links: number },
  E,
  R,
>(scratch: string, code: string, commands: BookCommands<Report, E, R>) {
  const rows = reading(scratch, (db) => linkRowsOf(db, code));
  const report = yield* addAfresh(scratch, code, commands);
  const added: LinkRows = { reported: report.links, rows: yield* rows };
  const relinked: LinkRows = { reported: yield* commands.relink, rows: yield* rows };
  return { report, added, relinked };
});
