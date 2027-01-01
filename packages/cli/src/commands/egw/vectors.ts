import { BunServices } from '@effect/platform-bun';
import {
  buildVectorIndex,
  loadBunDocumentEmbedder,
  type TierCoverage,
  type VectorProgress,
} from '@manna/core/search/bun';
import { Config, Console, Effect, Match, Path } from 'effect';
import { Command, Flag } from 'effect/cli';

import { ensureOnnxDylibs } from '../../lib/onnx-dylibs.js';
import { encodeJson } from './format.js';
import { shutdownSearchDaemon } from './search-daemon-client.js';
import { searchDaemonSocketPath } from './search-daemon-protocol.js';

const json = Flag.Boolean('json').pipe(
  Flag.withDescription('Output what the build did as JSON; its progress goes to stderr'),
  Flag.withDefault(false),
);
const threads = Flag.Int('threads').pipe(
  Flag.withDescription('Threads the model may use (default 4)'),
  Flag.withDefault(4),
);
const skipReference = Flag.Boolean('skip-reference').pipe(
  Flag.withDescription('Leave the dictionaries, indexes and Bibles for a later run'),
  Flag.withDefault(false),
);

const whole = (value: number): string => value.toLocaleString('en-US');

const coverageLines = (coverage: readonly TierCoverage[]): readonly string[] =>
  coverage
    .filter((tier) => tier.books > 0)
    .map(
      ({ tier, books, paragraphs, held }) =>
        `  ${tier}: ${whole(held)} of ${whole(paragraphs)} paragraphs have a vector (${whole(books)} books)`,
    );

const progressLines = (event: VectorProgress): readonly string[] =>
  Match.value(event).pipe(
    Match.tagsExhaustive({
      adopted: ({ paragraphs, changed }) => [
        `took ${whole(paragraphs)} vectors from the installed index; ${whole(changed)} paragraphs changed since it was built`,
      ],
      planned: ({ coverage, texts }) => [
        ...coverageLines(coverage),
        `${whole(texts)} texts to embed`,
      ],
      embedding: ({ done, texts, perSecond, hoursLeft, tier }) => [
        `  ${whole(done)}/${whole(texts)} texts, ${perSecond.toFixed(1)}/s, ${hoursLeft.toFixed(1)} h left (${tier})`,
      ],
      written: ({ paragraphs }) => [`index written: ${whole(paragraphs)} paragraphs`],
    }),
  );

/** Where the corpus, the store of vectors and the index are: the data directory (`BIBLE_DATA_DIR`, else
 *  `~/.bible`), the corpus itself wherever `EGW_PARAGRAPH_DB` says when it is set. */
const vectorPaths = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  const dir = yield* Config.String('BIBLE_DATA_DIR').pipe(
    Config.withDefault(path.join(home, '.bible')),
  );
  return {
    home,
    writings: yield* Config.String('EGW_PARAGRAPH_DB').pipe(
      Config.withDefault(path.join(dir, 'egw-paragraphs.db')),
    ),
    store: path.join(dir, 'vectors.db'),
    index: path.join(dir, 'vectors.bvi'),
  };
});

/** `manna egw vectors`: the index `manna egw search` finds paragraphs by meaning in, brought up to the
 *  corpus. A daemon that still holds the old index is retired. */
export const egwVectors = Command.make('vectors', { json, threads, skipReference }, (args) =>
  Effect.gen(function* () {
    yield* ensureOnnxDylibs;
    const { home, ...paths } = yield* vectorPaths;
    const built = yield* buildVectorIndex({
      paths,
      embedder: loadBunDocumentEmbedder(args.threads),
      skipReference: args.skipReference,
      progress: (event) =>
        Effect.forEach(progressLines(event), (line) => Console.error(line), { discard: true }),
    });
    if (built.written) yield* shutdownSearchDaemon(searchDaemonSocketPath(home));
    if (args.json) {
      yield* Console.log(yield* encodeJson(built));
      return;
    }
    yield* Console.log(
      `embedded ${whole(built.embedded)} texts; the index holds ${whole(built.paragraphs)} paragraphs`,
    );
    for (const line of coverageLines(built.coverage)) yield* Console.log(line);
  }),
).pipe(
  Command.withDescription(
    'Build the index `manna egw search` finds paragraphs by meaning in, over every book in the corpus, the pioneer line first. Run it after a book is added, downloaded or changed: only new text is embedded. It can be stopped at any time and goes on where it stopped; the whole corpus takes hours',
  ),
  Command.withShortDescription('Build the index egw search finds paragraphs by meaning in'),
  Command.provide(() => BunServices.layer),
);
