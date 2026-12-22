import { Database } from 'bun:sqlite';
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Path, Schema, Stdio } from 'effect';

import { searchTerms, wordsWith } from '../src/data/to-come/search.ts';

/** Why the words could not be counted. */
class FormsError extends Data.TaggedError('FormsError')<{ readonly message: string }> {}

const Forms = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Int)),
  { space: 2 },
);
const Rows = Schema.Array(Schema.Struct({ text: Schema.String }));

/** Each word of the two searched sections that begins with a stem, and the paragraphs that hold it. */
const formsIn = (db: Database, stem: string) =>
  Effect.gen(function* () {
    const rows = yield* Effect.try({
      try: () =>
        db
          .query(
            `select p.content_text as text from paragraphs_fts f
             join paragraphs p on p.rowid = f.rowid join books b on b.book_id = p.book_id
             where b.section in ('pioneer-library', 'egw-writings') and paragraphs_fts match ?`,
          )
          .all(`content_text:${stem}*`),
      catch: (cause) => new FormsError({ message: `${stem}: ${String(cause)}` }),
    });
    const counts = new Map<string, number>();
    for (const { text } of yield* Schema.decodeUnknownEffect(Rows)(rows))
      for (const word of new Set(wordsWith(stem, text)))
        counts.set(word, (counts.get(word) ?? 0) + 1);
    return [...counts].toSorted(([a, n], [b, m]) => m - n || Number(a > b) - Number(a < b));
  });

const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const [given] = yield* (yield* Stdio.Stdio).args;
  const corpus = yield* Effect.mapError(
    Effect.fromOption(Option.fromUndefinedOr(given)),
    () => new FormsError({ message: 'usage: to-come-forms.ts <copy of egw-paragraphs.db>' }),
  );
  const db = yield* Effect.acquireRelease(
    Effect.sync(() => new Database(corpus, { readonly: true })),
    (open) => Effect.sync(() => open.close()),
  );
  const stems = yield* Effect.forEach(searchTerms, ({ stem }) =>
    Effect.map(formsIn(db, stem), (forms) => [stem, Object.fromEntries(forms)] as const),
  );
  const file = path.resolve(import.meta.dir, '..', 'src', 'data', 'to-come', 'corpus-forms.json');
  const written = yield* Schema.encodeEffect(Forms)(Object.fromEntries(stems));
  yield* fs.writeFileString(file, `${written}\n`);
  yield* Console.log(
    `${stems.length} stems, ${stems.flatMap(([, forms]) => Object.keys(forms)).length} words`,
  );
});

BunRuntime.runMain(Effect.scoped(program).pipe(Effect.provide(BunServices.layer)));
