import { Context } from 'effect';
import type { Effect } from 'effect';

import type { FindIndexMissing, FindIndexStale } from '../find/service.js';
import type { Tie, TiesQuery } from './rank.js';

/** `manna ties`: from a verse, the verses the pioneers cite beside it in one paragraph, read
 *  from the pioneer index `manna find --build` builds; a query never builds or writes. */
export class Ties extends Context.Service<
  Ties,
  {
    readonly of: (
      ask: TiesQuery,
    ) => Effect.Effect<readonly Tie[], FindIndexMissing | FindIndexStale>;
    readonly hasVerse: (key: number) => Effect.Effect<boolean, FindIndexMissing | FindIndexStale>;
  }
>()('@manna/core/ties/Ties') {}
