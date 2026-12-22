import { Database } from 'bun:sqlite';
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Path, Schema, Stdio } from 'effect';

import { works } from '../src/data/index.ts';
import { cited } from '../src/data/sky/cited.ts';
import { besideOf } from '../src/data/sky/figures.ts';
import type { Nameless, Neighbour } from '../src/data/sky/schema.ts';

/** Why the neighbours could not be written. */
class NeighbourError extends Data.TaggedError('NeighbourError')<{ readonly message: string }> {}

const Rows = Schema.Array(
  Schema.Struct({ id: Schema.String, ref: Schema.String, text: Schema.String }),
);

const Lines = Schema.fromJsonString(Schema.Json);

/**
 * Writes `src/data/sky/neighbours.ts`: the paragraph before and the paragraph after each one the sky cites, from a copy
 * of the manna EGW corpus. Run it before `scripts/pull.ts`: `bun scripts/sky-neighbours.ts <copy of egw-paragraphs.db>`.
 */
const write = Effect.gen(function* () {
  const [corpus] = yield* (yield* Stdio.Stdio).args;
  if (!corpus)
    return yield* new NeighbourError({
      message: 'usage: bun scripts/sky-neighbours.ts <copy of egw-paragraphs.db>',
    });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const db = yield* Effect.acquireRelease(
    Effect.sync(() => new Database(corpus, { readonly: true })),
    (open) => Effect.sync(() => open.close()),
  );
  const neighbours: Neighbour[] = [];
  const nameless: Nameless[] = [];
  const missing: string[] = [];
  for (const work of works) {
    if (!('bookId' in work)) continue;
    const refs = new Set(cited.filter((each) => each.work === work.id).map(({ ref }) => ref));
    const rows = yield* Schema.decodeUnknownEffect(Rows)(
      db
        .query(
          "SELECT para_id AS id, coalesce(refcode_short, '') AS ref, content_text AS text FROM paragraphs WHERE book_id = ? ORDER BY puborder",
        )
        .all(work.bookId),
    );
    const times = new Map<string, number>();
    for (const { ref } of rows) times.set(ref, (times.get(ref) ?? 0) + 1);
    const ids = new Set(rows.map(({ id }) => id));
    const nextTo = new Set(
      rows.filter(({ ref }) => refs.has(ref)).flatMap(({ id }) => besideOf(id)),
    );
    missing.push(...[...nextTo].filter((id) => !ids.has(id)).map((id) => `p${id}`));
    const beside = rows.filter(
      ({ id, ref }, index) =>
        !refs.has(ref) &&
        (nextTo.has(id) ||
          [rows[index - 1], rows[index + 1]].some((each) => each && refs.has(each.ref))),
    );
    for (const { id, ref, text } of beside) {
      if (ref && times.get(ref) === 1) neighbours.push({ work: work.id, ref });
      else nameless.push({ work: work.id, id: `p${id}`, text: text.replace(/\s+/g, ' ').trim() });
    }
  }
  yield* fs.writeFileString(
    path.resolve(import.meta.dir, '..', 'src', 'data', 'sky', 'neighbours.ts'),
    `import type { Nameless, Neighbour } from './schema.ts';

/** The paragraph before and the paragraph after each one the sky cites, where it is not cited itself. Written by \`scripts/sky-neighbours.ts\`. */
export const neighbours: ReadonlyArray<Neighbour> = ${yield* Schema.encodeEffect(Lines)(neighbours)};

/** Those of them the corpus gives no reference of their own, so that no source file can hold them: a heading, a signature or a table, with its text. */
export const nameless: ReadonlyArray<Nameless> = ${yield* Schema.encodeEffect(Lines)(nameless)};

/** The numbers next to a cited paragraph's that the corpus has no paragraph for. */
export const missing: ReadonlyArray<string> = ${yield* Schema.encodeEffect(Lines)(missing)};
`,
  );
  yield* Console.log(
    `${neighbours.length} neighbours, ${nameless.length} with no reference, ${missing.length} missing`,
  );
});

write.pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
