import { BunServices } from '@effect/platform-bun';
import { getBibleBookByName } from '@manna/core/bible';
import { Find, keyVerse, type FindResult, type Printing } from '@manna/core/find';
import { findPaths, layerBunFind } from '@manna/core/find/bun';
import { Console, Effect, Layer, Option, Schema } from 'effect';
import { Argument, Command, Flag } from 'effect/cli';

import { ensureOnnxDylibs } from '../lib/onnx-dylibs.js';
import { CliProcess } from '../services/process.js';

const query = Argument.String('query').pipe(
  Argument.withDescription('What you remember: an idea, a headline, or half a wording'),
  Argument.variadic(),
);

const limit = Flag.Int('limit').pipe(
  Flag.withDescription('How many verses to show (default 10)'),
  Flag.withDefault(10),
);

const book = Flag.String('book').pipe(
  Flag.withDescription('Only verses of this Bible book, e.g. "Romans" or "rom"'),
  Flag.optional,
);

const json = Flag.Boolean('json').pipe(
  Flag.withDescription('Emit stable JSON (its shape is in this help)'),
  Flag.withDefault(false),
);

const build = Flag.Boolean('build').pipe(
  Flag.withDescription(
    'Build the indexes find reads, in the data directory (BIBLE_DATA_DIR, else ~/.bible); does nothing when they are current',
  ),
  Flag.withDefault(false),
);

const PrintingJson = {
  ref: Schema.String,
  code: Schema.String,
  title: Schema.String,
  author: Schema.String,
  year: Schema.OptionFromNullOr(Schema.String),
};

const PioneerJson = Schema.Struct({
  ...PrintingJson,
  quoted: Schema.Boolean,
  reprints: Schema.Array(Schema.Struct(PrintingJson)),
});

/** `manna find --json`'s output. */
const FindJson = Schema.Struct({
  query: Schema.String,
  results: Schema.Array(
    Schema.Struct({
      reference: Schema.String,
      book: Schema.Int,
      chapter: Schema.Int,
      verse: Schema.Int,
      text: Schema.String,
      score: Schema.Finite,
      words: Schema.Array(Schema.String),
      pioneers: Schema.Array(PioneerJson),
    }),
  ),
});

const encodeFind = Schema.encodeEffect(Schema.fromJsonString(FindJson, { space: 2 }));

const resultJson = (result: FindResult) => {
  const [bookNumber, chapter, verse] = keyVerse(result.key);
  return {
    reference: result.reference,
    book: bookNumber,
    chapter,
    verse,
    text: result.text,
    score: result.score,
    words: result.words,
    pioneers: result.pioneers,
  };
};

/** One printing: its ref, who wrote it, its book and its year. */
const printingText = (printing: Printing): string =>
  `${printing.ref}, ${printing.author}, ${printing.title}${Option.match(printing.year, {
    onNone: () => '',
    onSome: (year) => `, ${year}`,
  })}`;

/** What marks a paragraph that quotes the verse and names it nowhere. */
const quotedMark = (quoted: boolean) => {
  if (quoted) return ' (quoted, not named)';
  return '';
};

/** One result as a block of plain lines: the reference and score, the verse, then why. */
const resultLines = (result: FindResult): readonly string[] => [
  `${result.reference}  (score ${result.score.toFixed(4)})`,
  result.text,
  ...Option.toArray(
    Option.liftPredicate(result.words, (words) => words.length > 0).pipe(
      Option.map((words) => `  words: ${words.join(', ')}`),
    ),
  ),
  ...result.pioneers.flatMap((pioneer) => [
    `  pioneer: ${printingText(pioneer)}${quotedMark(pioneer.quoted)}`,
    ...Option.toArray(
      Option.liftPredicate(pioneer.reprints, (reprints) => reprints.length > 0).pipe(
        Option.map((reprints) => `    also printed: ${reprints.map(printingText).join('; ')}`),
      ),
    ),
  ]),
];

const HELP = `Find verses from an idea or half-remembered wording: loose words (BM25), the verse vectors and pioneer co-citation, fused.

Each result shows why: the query words it matched, and up to three pioneer paragraphs that use the query's words beside it (ref, author, book, year). A paragraph printed more than once is one of the three, shown as its earliest printing that cites the verse, the others named under it. One marked "quoted, not named" has the verse's King James words in quotation marks and gives no reference.

Run \`manna find --build\` once (and after the corpora or the pioneer list change) before searching.

--json prints {"query": string, "results": [{"reference": "John 3:16", "book": 43, "chapter": 3, "verse": 16, "text": string, "score": number, "words": [string], "pioneers": [{"ref": string, "code": string, "title": string, "author": string, "year": string | null, "quoted": boolean, "reprints": [{"ref": string, "code": string, "title": string, "author": string, "year": string | null}]}]}]}, best first.`;

const failWith = (message: string) =>
  Effect.gen(function* () {
    const cli = yield* CliProcess;
    yield* Console.error(`manna find: ${message}`);
    return yield* cli.exitFailure;
  });

const findLayer = Layer.unwrap(
  ensureOnnxDylibs.pipe(
    Effect.andThen(findPaths),
    Effect.map(layerBunFind),
    Effect.provide(BunServices.layer),
    Effect.orDie,
  ),
).pipe(Layer.provide(BunServices.layer));

export const find = Command.make('find', { query, limit, book, json, build }, (args) =>
  Effect.gen(function* () {
    const service = yield* Find;
    if (args.build) {
      const built = yield* service.build;
      for (const one of built) yield* Console.log(`${one.said} (${one.file})`);
      return;
    }
    const text = args.query.join(' ').trim();
    if (text.length === 0) return yield* failWith('give what you remember: manna find "<query>"');
    if (args.limit < 1) return yield* failWith('--limit must be 1 or more');
    const narrowed = Option.map(args.book, (name) =>
      Option.map(getBibleBookByName(name), (row) => row.number),
    );
    if (Option.exists(narrowed, Option.isNone)) {
      return yield* failWith(`no Bible book named "${Option.getOrElse(args.book, () => '')}"`);
    }
    const results = yield* service.search(text, {
      limit: args.limit,
      book: Option.flatten(narrowed),
    });
    if (args.json) {
      return yield* Console.log(
        yield* encodeFind({ query: text, results: results.map(resultJson) }),
      );
    }
    if (results.length === 0) return yield* Console.log(`No verses found for "${text}".`);
    yield* Console.log(results.map((result) => resultLines(result).join('\n')).join('\n\n'));
  }).pipe(
    Effect.catchTags({
      FindIndexMissing: (error) => failWith(error.message),
      FindIndexStale: (error) => failWith(error.message),
      FindEncoderUnavailable: (error) => failWith(error.message),
      FindBuildFailed: (error) => failWith(error.message),
      SchemaError: (error) => failWith(error.message),
    }),
    Effect.provide(findLayer),
  ),
).pipe(
  Command.withDescription(HELP),
  Command.withShortDescription('Find verses from an idea or half-remembered wording'),
);
