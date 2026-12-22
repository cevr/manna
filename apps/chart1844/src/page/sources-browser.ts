import { Duration, Effect, Schema } from 'effect';
import { FetchHttpClient, HttpClient } from 'effect/http';
import * as Atom from 'effect/reactivity/Atom';

import { paragraphsOf, type Paragraph } from '../sources.ts';

/** Where each source file is served, by its work: the page carries these addresses and no file's text. */
const addresses = new Map(
  Object.entries(
    import.meta.glob<string>('../../sources/corpus/*.txt', {
      query: '?url&no-inline',
      import: 'default',
      eager: true,
    }),
  ).map(([path, address]) => [path.replace(/^.*\/|\.txt$/g, ''), address] as const),
);

/** Past this a source file is taken as not coming, and the reader may ask again. */
const PATIENCE = Duration.seconds(30);

/** A work whose source file did not arrive, or arrived holding no paragraph. */
export class SourceMissing extends Schema.TaggedError<SourceMissing>()('SourceMissing', {
  work: Schema.String,
}) {}

const fetchWork = Effect.fn('chart1844.fetchWork')(function* (work: string) {
  const address = yield* Effect.fromNullishOr(addresses.get(work));
  const client = HttpClient.filterStatusOk(yield* HttpClient.HttpClient);
  const response = yield* client.get(new URL(address, document.baseURI));
  const paragraphs = paragraphsOf(yield* response.text);
  if (paragraphs.length === 0) return yield* SourceMissing.make({ work });
  return paragraphs;
});

/**
 * The paragraphs of a work's source file, fetched when one of them is first shown and kept for
 * the life of the page, so every other paragraph of the work opens without a fetch. Refreshing a
 * failed one fetches again.
 */
export const sourceOf = Atom.family((work: string) =>
  Atom.make(
    fetchWork(work).pipe(
      Effect.timeout(PATIENCE),
      Effect.tapError((error) =>
        Effect.logWarning(`source.fetch.failed work=${work} error=${error._tag}`),
      ),
      Effect.mapError(() => SourceMissing.make({ work })),
      Effect.provide(FetchHttpClient.layer),
    ),
  ).pipe(Atom.keepAlive),
);

/** Where a paragraph is read on egwwritings.org. */
export const paragraphUrl = (paragraph: Paragraph) =>
  `https://egwwritings.org/read?panels=p${paragraph.id}`;
