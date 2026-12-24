import { Database } from 'bun:sqlite';
import { Array as Arr, Config, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { Flag } from 'effect/cli';

import { StoredNode } from './html.ts';

const BATCH = 20_000;

/** The folder the stores are in. */
export const storesFlag = Flag.String('stores').pipe(
  Flag.withDescription('The folder of egw-paragraphs.db and webster.db; ~/.bible without it'),
  Flag.optional,
);

export const quoted = Schema.encodeSync(Schema.fromJsonString(Schema.String));
/** A line that asks both drivers (ergo/cmd/egw-text, egw-text-original.ts). */
export const question = (kind: string, ...texts: ReadonlyArray<string>) =>
  [kind, ...texts.map((text) => quoted(text))].join('\t');

const Paragraph = Schema.Struct({
  rowid: Schema.Finite,
  nodes_json: Schema.String,
  content_text: Schema.String,
});
const Entry = Schema.Struct({
  id: Schema.Finite,
  headword: Schema.String,
  source_html: Schema.String,
  definition: Schema.String,
});

/** A stored paragraph's tree. */
export const treeOf = Schema.decodeSync(Schema.fromJsonString(Schema.Array(StoredNode)));

/** The store's rows after each other in batches, by a key that grows. */
const batches = <A>(
  database: Database,
  row: Schema.Codec<A>,
  sql: string,
  keyOf: (row: A) => number,
  most: number,
) => {
  const decode = Schema.decodeUnknownSync(Schema.Array(row));
  const query = database.query(`${sql} LIMIT ?2`);
  return Stream.unfold({ after: 0, left: most }, ({ after, left }) =>
    Effect.sync(() => {
      const rows = decode(query.all(after, Math.min(BATCH, left)));
      return Option.getOrUndefined(
        Option.map(
          Arr.last(rows),
          (last) => [rows, { after: keyOf(last), left: left - rows.length }] as const,
        ),
      );
    }),
  );
};

/** A copy of a store in a folder of its own, open. The store itself is only read. */
const opened = Effect.fn('opened')(function* (folder: Option.Option<string>, name: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const stores = yield* Option.match(folder, {
    onNone: () => Effect.map(Config.String('HOME'), (home) => path.join(home, '.bible')),
    onSome: Effect.succeed,
  });
  const store = path.join(stores, name);
  const copy = path.join(yield* fs.makeTempDirectoryScoped({ prefix: 'egw-text-' }), 'store.db');
  yield* fs.copyFile(store, copy);
  if (yield* fs.exists(`${store}-wal`)) yield* fs.copyFile(`${store}-wal`, `${copy}-wal`);
  return yield* Effect.acquireRelease(
    Effect.sync(() => new Database(copy)),
    (database) => Effect.sync(() => database.close()),
  );
});

/** Webster's entries, at most so many. */
export const entriesOf = Effect.fn('entriesOf')(function* (
  folder: Option.Option<string>,
  most: number,
) {
  return batches(
    yield* opened(folder, 'webster.db'),
    Entry,
    'SELECT id, headword, source_html, definition FROM entries WHERE id > ?1 ORDER BY id',
    ({ id }) => id,
    most,
  );
});

/** The EGW store's paragraphs, at most so many. */
export const paragraphsOf = Effect.fn('paragraphsOf')(function* (
  folder: Option.Option<string>,
  most: number,
) {
  return batches(
    yield* opened(folder, 'egw-paragraphs.db'),
    Paragraph,
    'SELECT rowid, nodes_json, content_text FROM paragraphs WHERE rowid > ?1 ORDER BY rowid',
    ({ rowid }) => rowid,
    most,
  );
});
