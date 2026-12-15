import { BunCrypto, BunServices } from '@effect/platform-bun';
import * as EGWDbBun from '@manna/core/egw-db/bun';
import {
  addLocalBook,
  readLocalBook,
  removeLocalBook,
  type LocalBookAddReport,
} from '@manna/core/local-book';
import { Config, Console, Effect, Layer, Option, Path, Runtime, Schema } from 'effect';
import { Argument, Command, Flag } from 'effect/cli';

import { encodeJson } from './format.js';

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

/** A refusal already printed as its message: the command exits 1 with no
 *  stack trace. */
class LocalBookCommandRefused extends Schema.TaggedError<LocalBookCommandRefused>()(
  'LocalBookCommandRefused',
  { message: Schema.String },
) {
  override readonly [Runtime.errorReported] = false;
}

/** A local-book refusal printed on stderr as its message alone. */
const printRefusal = (error: { readonly message: string }) =>
  Console.error(error.message).pipe(
    Effect.andThen(Effect.fail(LocalBookCommandRefused.make({ message: error.message }))),
  );

/** The paragraph database `--db` names, else the one every egw command reads. */
const databaseLayer = (path: Option.Option<string>) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const paths = yield* Path.Path;
      const home = yield* Config.String('HOME').pipe(Config.withDefault('.'));
      const configured = yield* Config.String('EGW_PARAGRAPH_DB').pipe(
        Config.withDefault(paths.join(home, '.bible', 'egw-paragraphs.db')),
      );
      const filename = paths.resolve(Option.getOrElse(path, () => configured));
      return EGWDbBun.layerBunWithClient(filename).pipe(Layer.provideMerge(BunCrypto.layer));
    }),
  ).pipe(Layer.provide(BunServices.layer));

const addLines = (report: LocalBookAddReport): readonly string[] => [
  `${report.outcome} ${report.code} (id ${String(report.bookId)}): ${String(report.paragraphs)} paragraphs, ${String(report.citations)} citations, ${String(report.ownLinks)} verse links read`,
  ...Option.toArray(
    Option.liftPredicate(report, (done) => done.outcome === 'added' || done.outcome === 'replaced'),
  ).map((done) => `relink wrote ${String(done.links)} links`),
  ...report.unread.map((miss) => `  unread citation at ${miss.refCode}: ${miss.printed}`),
];

const folder = Argument.Directory('folder').pipe(
  Argument.withDescription('A local-book folder: book.json and paragraphs.jsonl'),
);
const dryRun = Flag.Boolean('dry-run').pipe(
  Flag.withDescription('Check and plan the book, write nothing'),
  Flag.withDefault(false),
);

/** `manna egw add <folder>`: a local book added to the paragraph corpus in
 *  the platform's shape, or replaced when its folder changed. */
export const egwAdd = Command.make('add', { folder, db: database, dryRun, json }, (args) =>
  Effect.gen(function* () {
    const book = yield* readLocalBook(args.folder);
    const report = yield* addLocalBook(book, { dryRun: args.dryRun });
    if (args.json) {
      yield* Console.log(yield* encodeJson(report));
      return;
    }
    for (const line of addLines(report)) yield* Console.log(line);
  }).pipe(
    Effect.catchTags({ LocalBookRefusedError: printRefusal, LocalBookFormatError: printRefusal }),
  ),
).pipe(
  Command.withDescription(
    'Add a local book (book.json + paragraphs.jsonl) to the paragraph corpus',
  ),
  Command.provide((args) => Layer.merge(databaseLayer(args.db), BunServices.layer)),
);

const code = Argument.String('code').pipe(Argument.withDescription("The local book's code"));

/** `manna egw remove <code>`: a book `add` added, taken out whole. */
export const egwRemove = Command.make('remove', { code, db: database, json }, (args) =>
  Effect.gen(function* () {
    const report = yield* removeLocalBook(args.code);
    if (args.json) {
      yield* Console.log(yield* encodeJson(report));
      return;
    }
    yield* Console.log(
      `removed ${report.code} (id ${String(report.bookId)}): ${String(report.paragraphs)} paragraphs, ${String(report.links)} links`,
    );
  }).pipe(Effect.catchTag('LocalBookRefusedError', printRefusal)),
).pipe(
  Command.withDescription('Remove a book that egw add added; a library book is refused'),
  Command.provide((args) => databaseLayer(args.db)),
);
