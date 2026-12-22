import { Duration, Effect, Schema, Stream } from 'effect';
import { HttpClient } from 'effect/http';

import { paragraphsOf } from '../sources.ts';

/** How long a source file may send nothing before it is taken as not coming. */
const SILENCE = Duration.seconds(30);

/** A source file that arrived holding no paragraph, or stopped arriving. */
export class SourceMissing extends Schema.TaggedError<SourceMissing>()('SourceMissing', {
  address: Schema.String,
}) {}

/**
 * The paragraphs of the source file at `address`. A slow line has as long as it needs while bytes
 * keep coming: only silence, before the answer or between two pieces of it, ends the wait.
 */
export const fetchSource = Effect.fn('chart1844.fetchSource')(function* (address: string) {
  const client = HttpClient.filterStatusOk(yield* HttpClient.HttpClient);
  const response = yield* client.get(address).pipe(Effect.timeout(SILENCE));
  const file = yield* response.stream.pipe(
    Stream.timeoutOrElse({
      duration: SILENCE,
      orElse: () => Stream.fail(SourceMissing.make({ address })),
    }),
    Stream.decodeText,
    Stream.mkString,
  );
  const paragraphs = paragraphsOf(file);
  if (paragraphs.length === 0) return yield* SourceMissing.make({ address });
  return paragraphs;
});
