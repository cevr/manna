import { Context, Schema } from 'effect';
import type { Effect, Option } from 'effect';

import type { FindEncoderUnavailable } from './encoder-transformers.js';
import type { FindResult } from './rank.js';

/** The command that builds the indexes `manna find` reads. */
export const FIND_BUILD_COMMAND = 'manna find --build';

/** An index `manna find` reads is not built. */
export class FindIndexMissing extends Schema.TaggedError<FindIndexMissing>()('FindIndexMissing', {
  file: Schema.String,
  message: Schema.String,
}) {}

/** An index `manna find` reads was built from something that has changed since. */
export class FindIndexStale extends Schema.TaggedError<FindIndexStale>()('FindIndexStale', {
  file: Schema.String,
  changed: Schema.Array(Schema.String),
  message: Schema.String,
}) {}

/** Building an index failed: a corpus missing or unreadable, or the pioneer list not matching it. */
export class FindBuildFailed extends Schema.TaggedError<FindBuildFailed>()('FindBuildFailed', {
  message: Schema.String,
}) {}

export const missingIndex = (file: string) =>
  FindIndexMissing.make({
    file,
    message: `no find index at ${file}; build it with \`${FIND_BUILD_COMMAND}\``,
  });

export const staleIndex = (file: string, changed: readonly string[]) =>
  FindIndexStale.make({
    file,
    changed,
    message: `the find index ${file} is stale (${changed.join(', ')} changed since it was built); rebuild it with \`${FIND_BUILD_COMMAND}\``,
  });

/** What one index build did: built it (and from what), or found it current. */
export interface FindBuilt {
  readonly file: string;
  readonly built: boolean;
  readonly said: string;
}

/** What a search asks beside the query. */
export interface FindOptions {
  readonly limit: number;
  readonly book: Option.Option<number>;
}

/** `manna find`: verses from an idea or half a wording, by loose words, verse vectors and
 *  pioneer co-citation fused. */
export class Find extends Context.Service<
  Find,
  {
    readonly search: (
      query: string,
      options: FindOptions,
    ) => Effect.Effect<
      readonly FindResult[],
      FindIndexMissing | FindIndexStale | FindEncoderUnavailable
    >;
    readonly build: Effect.Effect<readonly FindBuilt[], FindBuildFailed | FindEncoderUnavailable>;
  }
>()('@manna/core/find/Find') {}
