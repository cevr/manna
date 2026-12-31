import { BunServices } from '@effect/platform-bun';
import { parseBibleQuery } from '@manna/core/bible';
import { keyVerse, referenceOf, verseKey } from '@manna/core/find';
import { findPaths } from '@manna/core/find/bun';
import { pioneerLine } from '@manna/core/pioneer-line';
import { authorMatches, Ties, type Tie, type TieSource } from '@manna/core/ties';
import { layerBunTies } from '@manna/core/ties/bun';
import { Console, Effect, Layer, Option, Schema } from 'effect';
import { Argument, Command, Flag } from 'effect/cli';

import { CliProcess } from '../services/process.js';

const reference = Argument.String('reference').pipe(
  Argument.withDescription('A verse or a verse range, e.g. "Daniel 8:14" or "Heb 8:1-2"'),
  Argument.variadic(),
);

const limit = Flag.Int('limit').pipe(
  Flag.withDescription('How many ties to show (default 10)'),
  Flag.withDefault(10),
);

const author = Flag.String('author').pipe(
  Flag.withDescription(
    'Only ties a pioneer-line author makes (case-insensitive substring of the name, e.g. "Andrews")',
  ),
  Flag.optional,
);

const json = Flag.Boolean('json').pipe(
  Flag.withDescription('Emit stable JSON (its shape is in this help)'),
  Flag.withDefault(false),
);

const PrintingJson = {
  ref: Schema.String,
  filed: Schema.Array(
    Schema.Struct({ code: Schema.String, title: Schema.String, author: Schema.String }),
  ),
  year: Schema.OptionFromNullOr(Schema.String),
};

const SourceJson = Schema.Struct({
  ...PrintingJson,
  excerpt: Schema.String,
  quoted: Schema.Array(Schema.String),
  reprints: Schema.Array(Schema.Struct(PrintingJson)),
});

const VerseJson = { book: Schema.Int, chapter: Schema.Int, verse: Schema.Int };

/** `manna ties --json`'s output. */
const TiesJson = Schema.Struct({
  reference: Schema.String,
  verses: Schema.Array(Schema.Struct(VerseJson)),
  ties: Schema.Array(
    Schema.Struct({
      reference: Schema.String,
      ...VerseJson,
      text: Schema.String,
      kind: Schema.Literal('together'),
      passage: Schema.Boolean,
      paragraphs: Schema.Int,
      authors: Schema.Array(Schema.String),
      sources: Schema.Array(SourceJson),
    }),
  ),
});

const encodeTies = Schema.encodeEffect(Schema.fromJsonString(TiesJson, { space: 2 }));

const verseJson = (key: number) => {
  const [book, chapter, verse] = keyVerse(key);
  return { book, chapter, verse };
};

const tieJson = (tie: Tie) => ({
  reference: tie.reference,
  ...verseJson(tie.key),
  text: tie.text,
  kind: tie.kind,
  passage: tie.passage,
  paragraphs: tie.paragraphs,
  authors: tie.authors,
  sources: tie.sources,
});

const plural = (count: number, one: string) => {
  if (count === 1) return `1 ${one}`;
  return `${count} ${one}s`;
};

/** A printing: its ref code, each book it is filed under with its author, and its year. */
const printingText = ({ ref, filed, year }: Pick<TieSource, 'ref' | 'filed' | 'year'>): string =>
  `${ref}: ${filed.map((row) => `${row.author}, ${row.title} (${row.code})`).join('; ')}${Option.match(
    year,
    { onNone: () => '', onSome: (shown) => `, ${shown}` },
  )}`;

/** What marks the verses a source quotes and names nowhere. */
const quotedMark = (quoted: readonly string[]) => {
  if (quoted.length === 0) return '';
  return ` (quoted, not named: ${quoted.join(', ')})`;
};

/** A source as plain lines: its printing, its words, then each other printing of its text. */
const sourceLines = (source: TieSource): readonly string[] => [
  `   - ${printingText(source)}${quotedMark(source.quoted)}`,
  `     "${source.excerpt}"`,
  ...source.reprints.map((reprint) => `     also printed: ${printingText(reprint)}`),
];

const passageMark = (tie: Tie) => {
  if (tie.passage) return ', same passage';
  return '';
};

/** One tie as a block of plain lines: its place and reference, the paragraphs and authors that
 *  make it (marked when it is in the asked verse's own passage), the verse, then its sources. */
const tieLines = (tie: Tie, at: number): readonly string[] => [
  `${at + 1}. ${tie.reference}  (${tie.kind}${passageMark(tie)}: ${plural(tie.paragraphs, 'paragraph')}, ${plural(tie.authors.length, 'author')})`,
  `   ${tie.text}`,
  ...tie.sources.flatMap(sourceLines),
];

const HELP = `The verses the pioneers cite beside a verse: two verses cited in one paragraph of a book the pioneer line keeps (packages/core/src/pioneer-line/books.json). The Bible's own cross-references are not read.

The order: ties many pioneers agree on first, those more distinct authors make before fewer, and among equals the larger vote. A paragraph's vote is one over how many verses it cites, and a quarter of that when it names the pair only inside one citation such as "14:6-12". Ties in the asked verse's own passage (its chapter, at most 9 verses away) come after the others and are marked "same passage"; ties one author or one paragraph makes come last. Each counts within --limit.

A range ("Hebrews 8:1-2") is read as its verses: a paragraph citing any of them counts once, and no tie points inside the range. Each tie shows how many paragraphs and distinct authors make it, and up to three sources, best first (a source that is more than a citation list before one that is only that): the ref code, the book and its author, the year, and the sentences that hold the two citations. A periodical page filed under two authors' books is one source. A paragraph printed more than once counts once, as its earliest printing that makes the tie, the others named under it. A paragraph cites a verse it names, and one whose King James words it has in quotation marks; a source that only quotes a verse of the tie is marked "quoted, not named", with that verse.

It reads the pioneer index \`manna find --build\` builds and never builds it.

--json prints {"reference": "Daniel 8:14", "verses": [{"book": 27, "chapter": 8, "verse": 14}], "ties": [{"reference": "Revelation 14:12", "book": 66, "chapter": 14, "verse": 12, "text": string, "kind": "together", "passage": boolean, "paragraphs": number, "authors": [string], "sources": [{"ref": string, "filed": [{"code": string, "title": string, "author": string}], "year": string | null, "excerpt": string, "quoted": [string], "reprints": [{"ref": string, "filed": [{"code": string, "title": string, "author": string}], "year": string | null}]}]}]}, best first.`;

const failWith = (message: string) =>
  Effect.gen(function* () {
    const cli = yield* CliProcess;
    yield* Console.error(`manna ties: ${message}`);
    return yield* cli.exitFailure;
  });

/** The verses a reference names: a verse, or a range's verses; none for anything else. */
const versesOfReference = (text: string): Option.Option<readonly number[]> => {
  const parsed = parseBibleQuery(text);
  if (parsed._tag === 'single') {
    return Option.some([verseKey(parsed.ref.book, parsed.ref.chapter, parsed.ref.verse)]);
  }
  if (parsed._tag !== 'verseRange') return Option.none();
  const { start, end } = parsed.ref;
  if (start.book !== end.book || start.chapter !== end.chapter || end.verse < start.verse) {
    return Option.none();
  }
  return Option.some(
    Array.from({ length: end.verse - start.verse + 1 }, (_, at) =>
      verseKey(start.book, start.chapter, start.verse + at),
    ),
  );
};

const referenceText = (verses: readonly number[]): string => {
  const first = referenceOf(verses[0] ?? 0);
  if (verses.length === 1) return first;
  return `${first}-${keyVerse(verses.at(-1) ?? 0)[2]}`;
};

const tiesLayer = Layer.unwrap(
  findPaths.pipe(Effect.map(layerBunTies), Effect.provide(BunServices.layer), Effect.orDie),
).pipe(Layer.provide(BunServices.layer));

export const ties = Command.make('ties', { reference, limit, author, json }, (args) =>
  Effect.gen(function* () {
    const service = yield* Ties;
    const text = args.reference.join(' ').trim();
    if (text.length === 0) return yield* failWith('give a verse: manna ties "<reference>"');
    const verses = versesOfReference(text);
    if (Option.isNone(verses)) {
      return yield* failWith(`"${text}" is not a verse or a verse range (e.g. "Daniel 8:14")`);
    }
    if (args.limit < 1) return yield* failWith('--limit must be 1 or more');
    const known = pioneerLine().books.filter((row) => row.ruling === 'kept');
    const unknown = Option.filter(
      args.author,
      (name) => !known.some((row) => authorMatches(row.author, name)),
    );
    if (Option.isSome(unknown)) {
      return yield* failWith(`no pioneer-line author matches "${unknown.value}"`);
    }
    const asked = verses.value;
    const present = yield* Effect.forEach(asked, service.hasVerse);
    const missing = asked.filter((_, at) => !present[at]);
    if (missing.length > 0) {
      return yield* failWith(`no verse ${referenceOf(missing[0] ?? 0)} in the KJV`);
    }
    const found = yield* service.of({ verses: asked, limit: args.limit, author: args.author });
    const named = referenceText(asked);
    if (args.json) {
      return yield* Console.log(
        yield* encodeTies({
          reference: named,
          verses: asked.map(verseJson),
          ties: found.map(tieJson),
        }),
      );
    }
    if (found.length === 0) {
      return yield* Console.log(
        `No pioneer ties for ${named}: no kept paragraph cites it beside another verse.`,
      );
    }
    yield* Console.log(
      [
        `Pioneer ties for ${named} (verses cited with it in one kept paragraph):`,
        ...found.map((tie, at) => tieLines(tie, at).join('\n')),
      ].join('\n\n'),
    );
  }).pipe(
    Effect.catchTags({
      FindIndexMissing: (error) => failWith(error.message),
      FindIndexStale: (error) => failWith(error.message),
      SchemaError: (error) => failWith(error.message),
    }),
    Effect.provide(tiesLayer),
  ),
).pipe(
  Command.withDescription(HELP),
  Command.withShortDescription('The verses the pioneers cite beside a verse, with their sources'),
);
