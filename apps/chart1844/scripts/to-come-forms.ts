import { Database } from 'bun:sqlite';
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Path, Schema, Stdio } from 'effect';

import { authorSigns } from '../src/data/authors.ts';
import { works } from '../src/data/index.ts';
import {
  isSearchedBy,
  ownFormsLeftOut,
  searchTerms,
  wordsWith,
} from '../src/data/to-come/search.ts';

/** Why the words could not be counted. */
class FormsError extends Data.TaggedError('FormsError')<{ readonly message: string }> {}

const Counts = Schema.Record(Schema.String, Schema.Int);
const Forms = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Struct({ searched: Counts, leftOut: Counts })),
  { space: 2 },
);
const Book = Schema.Struct({ author: Schema.String, title: Schema.String });
const Authors = Schema.fromJsonString(
  Schema.Struct({
    books: Schema.Record(Schema.String, Book),
    signs: Schema.Record(Schema.String, Schema.String),
  }),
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

/** The one row a query gives for a key, or why there is not one. */
const oneRow = <A>(db: Database, row: Schema.Codec<A, unknown>, sql: string, key: string) =>
  Effect.gen(function* () {
    const found = yield* Effect.try({
      try: () => db.query(sql).all(key),
      catch: (cause) => new FormsError({ message: `${key}: ${String(cause)}` }),
    });
    if (found.length !== 1)
      return yield* new FormsError({ message: `${key}: ${found.length} rows, not one` });
    return [key, yield* Schema.decodeUnknownEffect(row)(found[0])] as const;
  });

/** The corpus' own author and title of every book the works name, and the paragraphs that sign for an author it leaves out. */
const authorsIn = (db: Database) =>
  Effect.gen(function* () {
    const ids = works.flatMap((work) => {
      if ('archive' in work) return [];
      return [String(work.bookId)];
    });
    const books = yield* Effect.forEach([...new Set(ids)], (id) =>
      oneRow(
        db,
        Book,
        'select book_author as author, book_title as title from books where book_id = ?',
        id,
      ),
    );
    const signs = yield* Effect.forEach([...new Set(authorSigns.map((sign) => sign.id))], (id) =>
      oneRow(
        db,
        Schema.Struct({ text: Schema.String }),
        'select content_text as text from paragraphs where para_id = ?',
        id,
      ),
    );
    return {
      books: Object.fromEntries(books),
      signs: Object.fromEntries(signs.map(([id, { text }]) => [id, text])),
    };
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
  const stems = yield* Effect.forEach(searchTerms, (term) =>
    Effect.gen(function* () {
      const forms = yield* formsIn(db, term.stem);
      const own = ownFormsLeftOut(
        term,
        forms.map(([word]) => word),
      );
      if (own.length > 0)
        return yield* new FormsError({
          message: `forms of “${term.stem}” itself are left out: ${own.join(', ')}`,
        });
      const those = (searched: boolean) =>
        Object.fromEntries(forms.filter(([word]) => isSearchedBy(term, word) === searched));
      return [term.stem, { searched: those(true), leftOut: those(false) }] as const;
    }),
  );
  const authors = yield* authorsIn(db);
  const data = path.resolve(import.meta.dir, '..', 'src', 'data');
  const file = path.join(data, 'to-come', 'corpus-forms.json');
  const written = yield* Schema.encodeEffect(Forms)(Object.fromEntries(stems));
  yield* fs.writeFileString(file, `${written}\n`);
  yield* fs.writeFileString(
    path.join(data, 'corpus-authors.json'),
    `${yield* Schema.encodeEffect(Authors)(authors)}\n`,
  );
  yield* Console.log(
    `${stems.length} stems, ${stems.flatMap(([, { searched, leftOut }]) => [...Object.keys(searched), ...Object.keys(leftOut)]).length} words, ${Object.keys(authors.books).length} books, ${Object.keys(authors.signs).length} signs`,
  );
});

BunRuntime.runMain(Effect.scoped(program).pipe(Effect.provide(BunServices.layer)));
