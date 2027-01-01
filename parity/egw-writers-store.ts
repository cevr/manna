import { Database } from 'bun:sqlite';

import { Effect, FileSystem, Path, Predicate, Schema, Semaphore } from 'effect';

import { SCHEMA } from './egw-read-store.ts';
import { makeStore } from './fixtures.ts';
import type { World } from './suite.ts';
import { root } from './world.ts';

/** The books of the KJV that the fixture holds, by number: enough to quote. */
const KJV_BOOKS = {
  1: 'Genesis',
  2: 'Exodus',
  23: 'Isaiah',
  27: 'Daniel',
  40: 'Matthew',
  43: 'John',
  45: 'Romans',
  65: 'Jude',
  66: 'Revelation',
};

const AT = '2020-01-01T00:00:00.000Z';

export const sqlText = (value: string): string => `'${value.replaceAll("'", "''")}'`;

const KjvAsset = Schema.fromJsonString(
  Schema.Struct({
    verses: Schema.Array(
      Schema.Struct({
        book: Schema.Finite,
        chapter: Schema.Finite,
        verse: Schema.Finite,
        text: Schema.String,
      }),
    ),
  }),
);

/** The KJV as the library's publication 1965 holds it. */
const kjv = (verses: (typeof KjvAsset.Type)['verses']): string => {
  const names = new Map(Object.entries(KJV_BOOKS).map(([number, name]) => [Number(number), name]));
  const rows = verses.flatMap(({ book, chapter, verse, text }, index) => {
    const name = names.get(book);
    if (Predicate.isUndefined(name)) return [];
    const said = sqlText(`${verse} ${text}`);
    return `(1965, 'KJV ${index + 1}', '1965.${index + 1}', 'KJV — ${name} ${chapter}:${verse}', NULL, json_array(json_object('_tag', 'Text', 'text', ${said})), ${said}, ${index + 1}, 'p', NULL, ${chapter}, ${verse}, 0, '${AT}', '${AT}')`;
  });
  return `
INSERT INTO books VALUES (1965, 'KJV', 'King James Version', 'KJV', ${rows.length}, '${AT}', 'bible', NULL, 1, 'bible');
${rows.map((row) => `INSERT INTO paragraphs VALUES ${row};`).join('\n')}
`;
};

const LAYOUT = `
${SCHEMA}
INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);
`;

/** What a world writes to its copy: a store written to in this mode keeps its log
 *  beside it, as an installed one does. */
const OPENED = `
PRAGMA journal_mode = WAL;
INSERT INTO link_revision VALUES (1, 'the fixture');
`;

/** A paragraph's insert; its reference code is its place in the book. */
export const paragraphRow = (
  book: number,
  code: string,
  order: number,
  nodes: string,
  element = 'p',
): string =>
  `INSERT INTO paragraphs VALUES (${book}, '${book}.${order}', '${book}.${order}', ${sqlText(`${code} 1.${order}`)}, NULL, ${sqlText(nodes)}, 'text ${order}', ${order}, '${element}', NULL, 1, ${order}, 0, '${AT}', '${AT}');`;

export const bookRow = (book: number, code: string, title: string, author = 'An Author'): string =>
  `INSERT INTO books VALUES (${book}, ${sqlText(code)}, ${sqlText(title)}, ${sqlText(author)}, 1, '${AT}', NULL, NULL, NULL, NULL);`;

/** The stores every world's begin as, by whether they hold the KJV. */
const begun = new Map<boolean, Uint8Array>();
const oneAtATime = Semaphore.makeUnsafe(1);

/** A store's file with the tables and, unless `bare`, the KJV. Its making takes
 *  seconds, so a process makes it once and each world has a copy. */
const beginning = Effect.fn('beginning')(
  function* (bare: boolean) {
    const held = begun.get(bare);
    if (Predicate.isNotUndefined(held)) return held;
    const path = yield* Path.Path;
    const fs = yield* FileSystem.FileSystem;
    const parts = [LAYOUT];
    if (!bare) {
      const asset = path.join(yield* root, 'packages/core/assets/kjv.json');
      const { verses } = yield* Effect.orDie(
        Schema.decodeEffect(KjvAsset)(yield* fs.readFileString(asset)),
      );
      parts.push(kjv(verses));
    }
    const bytes = yield* Effect.acquireUseRelease(
      Effect.sync(() => new Database(':memory:')),
      (db) =>
        Effect.sync(() => {
          db.exec(parts.join('\n'));
          return new Uint8Array(db.serialize());
        }),
      (db) => Effect.sync(() => db.close()),
    );
    begun.set(bare, bytes);
    return bytes;
  },
  Semaphore.withPermits(oneAtATime, 1),
);

/** Makes a store of the world at `file`: the tables, the KJV unless `bare`, and
 *  `sql` after them. */
export const makeWritings = Effect.fn('makeWritings')(function* (
  world: World,
  input: { readonly file: string; readonly bare?: boolean; readonly sql?: ReadonlyArray<string> },
) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const file = path.join(world.dir, input.file);
  yield* fs.makeDirectory(path.dirname(file), { recursive: true });
  yield* fs.writeFile(file, yield* beginning(input.bare === true));
  yield* makeStore(world, {
    file: input.file,
    sql: [OPENED, ...(input.sql ?? [])].join('\n'),
  });
});
