import { BunCrypto, BunServices } from '@effect/platform-bun';
import type { ParagraphDatabaseError } from '@manna/core/egw-db';
import * as EGWDbBun from '@manna/core/egw-db/bun';
import {
  addLocalBook,
  checkLocalBook,
  checkRemoval,
  readLocalBook,
  removeLocalBook,
  requireParagraphDatabase,
  type LocalBookAddReport,
  type LocalBookFormatError,
  LocalBookRefusedError,
} from '@manna/core/local-book';
import { Config, Console, Effect, FileSystem, Layer, Option, Path, Runtime, Schema } from 'effect';
import type { PlatformError } from 'effect/PlatformError';
import { Argument, Command, Flag } from 'effect/cli';

import { encodeJson } from './format.js';
import { waitingLines } from './waiting.js';

const database = Flag.String('db').pipe(
  Flag.withDescription(
    'Paragraph database to write (default: EGW_PARAGRAPH_DB, else ~/.bible/egw-paragraphs.db)',
  ),
  Flag.optional,
);
const json = Flag.Boolean('json').pipe(
  Flag.withDescription('Output the report as JSON'),
  Flag.withDefault(false),
);

/** A failure already printed as its one line: the command exits 1 with no
 *  stack trace. */
class LocalBookCommandRefused extends Schema.TaggedError<LocalBookCommandRefused>()(
  'LocalBookCommandRefused',
  { message: Schema.String },
) {
  override readonly [Runtime.errorReported] = false;
}

/** Every failure `add` and `remove` can meet. */
type LocalBookCommandError =
  | LocalBookRefusedError
  | LocalBookFormatError
  | ParagraphDatabaseError
  | PlatformError
  | Schema.SchemaError;

/** The one line a failure prints, `db` the database the command was given. */
const failureLine = (db: string, error: LocalBookCommandError): string => {
  switch (error._tag) {
    case 'LocalBookRefusedError':
      return error.message;
    case 'LocalBookFormatError':
      return `${error.path}: ${error.message}`;
    case 'SqlError': {
      const cause = error.reason.cause;
      let detail = error.message;
      if (cause instanceof Error) detail = cause.message;
      return `cannot read the paragraph database ${db}: ${detail}`;
    }
    case 'ParagraphDataIntegrityError':
      return `the paragraph database ${db} holds a row it cannot read, at ${error.location}`;
    case 'PlatformError':
    case 'SchemaError':
      return error.message;
  }
};

/** The one place `add` and `remove` turn a failure into its line on stderr
 *  and exit 1. */
const failing =
  (db: string) =>
  (error: LocalBookCommandError): Effect.Effect<never, LocalBookCommandRefused> => {
    const message = failureLine(db, error);
    return Console.error(message).pipe(
      Effect.andThen(Effect.fail(LocalBookCommandRefused.make({ message }))),
    );
  };

/** The paragraph database `--db` names, else the one every egw command reads. */
const databasePath = Effect.fn('LocalBook.databasePath')(function* (path: Option.Option<string>) {
  const paths = yield* Path.Path;
  const home = yield* Config.String('HOME').pipe(Config.withDefault('.'));
  const configured = yield* Config.String('EGW_PARAGRAPH_DB').pipe(
    Config.withDefault(paths.join(home, '.bible', 'egw-paragraphs.db')),
  );
  return paths.resolve(Option.getOrElse(path, () => configured));
}, Effect.orDie);

/** Runs `command` over the database `--db` names, with its failures printed
 *  by `failing`. */
const overDatabase = <A>(
  path: Option.Option<string>,
  command: (
    db: string,
  ) => Effect.Effect<A, LocalBookCommandError, FileSystem.FileSystem | Path.Path>,
) =>
  Effect.gen(function* () {
    const db = yield* databasePath(path);
    return yield* command(db).pipe(Effect.catch(failing(db)));
  }).pipe(Effect.provide(BunServices.layer));

/** Reads `db` alone: refuses a file that is not a paragraph database, then
 *  runs `check`. Nothing is written and no -wal or -shm is left. */
const readingOnly = <A, E, R>(db: string, check: Effect.Effect<A, E, R>) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    if (yield* fs.exists(db)) yield* requireParagraphDatabase(db);
    return yield* check;
  }).pipe(Effect.provide(Layer.merge(EGWDbBun.layerBunReadOnlyClient(db), BunCrypto.layer)));

/** Runs `write` over `db` with the paragraph service, creating the file
 *  where none is. */
const writingTo = <A, E, R>(db: string, write: Effect.Effect<A, E, R>) =>
  write.pipe(
    Effect.provide(EGWDbBun.layerBunWithClient(db).pipe(Layer.provideMerge(BunCrypto.layer))),
  );

/** Runs `write` over `db`, which exists, with a SQL client alone. */
const writingExisting = <A, E, R>(db: string, write: Effect.Effect<A, E, R>) =>
  write.pipe(Effect.provide(EGWDbBun.layerBunExistingClient(db)));

const addLines = (report: LocalBookAddReport): readonly string[] => [
  `${report.outcome} ${report.code} (id ${String(report.bookId)}): ${String(report.paragraphs)} paragraphs, ${String(report.citations)} citations, ${String(report.ownLinks)} verse links read`,
  ...Option.toArray(
    Option.liftPredicate(report, (done) => done.outcome === 'added' || done.outcome === 'replaced'),
  ).map((done) => `relink wrote ${String(done.links)} links`),
  ...Option.toArray(Option.liftPredicate(report.converted, (count) => count > 0)).map(
    (count) => `${String(count)} Roman chapters written in Arabic`,
  ),
  ...Option.toArray(Option.liftPredicate(report.unlinked.length, (count) => count > 0)).map(
    (count) =>
      `${String(count)} relative citations left unlinked: nothing in their paragraph says which chapter`,
  ),
  ...Option.toArray(
    Option.liftPredicate(
      report.unlinked.filter((entry) => Option.isSome(entry.candidate)).length,
      (count) => count > 0,
    ),
  ).map(
    (count) =>
      `${String(count)} of them with a candidate from an explicit citation before them: declare its place (placed) to link it`,
  ),
  ...report.unread.map((miss) => `  unread citation at ${miss.refCode}: ${miss.printed}`),
  ...report.unlinked.map(
    (entry) =>
      `  unlinked relative citation at ${entry.refCode}: ${entry.printed}${Option.match(entry.candidate, { onNone: () => '', onSome: (candidate) => `, perhaps ${candidate}` })}`,
  ),
  ...waitingLines(report.waiting),
];

const folder = Argument.Directory('folder').pipe(
  Argument.withDescription('A local-book folder: book.json and paragraphs.jsonl'),
);
const dryRun = Flag.Boolean('dry-run').pipe(
  Flag.withDescription('Check and plan the book, write nothing'),
  Flag.withDefault(false),
);

/** `manna egw add <folder>`: a local book added to the paragraph corpus in
 *  the platform's shape, or replaced when its folder changed. The book is
 *  checked against the database by reads first, so a dry run or a refusal
 *  writes nothing. */
export const egwAdd = Command.make('add', { folder, db: database, dryRun, json }, (args) =>
  overDatabase(args.db, (db) =>
    Effect.gen(function* () {
      const book = yield* readLocalBook(args.folder);
      let report = yield* readingOnly(db, checkLocalBook(book));
      if (!args.dryRun) report = yield* writingTo(db, addLocalBook(book, { dryRun: false }));
      if (args.json) {
        yield* Console.log(yield* encodeJson(report));
        return;
      }
      for (const line of addLines(report)) yield* Console.log(line);
    }),
  ),
).pipe(
  Command.withDescription(
    'Add a local book (book.json + paragraphs.jsonl) to the paragraph corpus',
  ),
);

const code = Argument.String('code').pipe(Argument.withDescription("The local book's code"));

/** `manna egw remove <code>`: a book `add` added, taken out whole. A missing
 *  database or a refused code is found by reads, so neither writes. */
export const egwRemove = Command.make('remove', { code, db: database, json }, (args) =>
  overDatabase(args.db, (db) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      if (!(yield* fs.exists(db)))
        return yield* LocalBookRefusedError.make({
          code: args.code,
          message: `no paragraph database at ${db}`,
        });
      yield* readingOnly(db, checkRemoval(args.code));
      const report = yield* writingExisting(db, removeLocalBook(args.code));
      if (args.json) {
        yield* Console.log(yield* encodeJson(report));
        return;
      }
      yield* Console.log(
        `removed ${report.code} (id ${String(report.bookId)}): ${String(report.paragraphs)} paragraphs, ${String(report.links)} links`,
      );
    }),
  ),
).pipe(Command.withDescription('Remove a book that egw add added; a library book is refused'));
