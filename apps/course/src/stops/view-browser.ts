import { Effect, Predicate } from 'effect';

import { type Fetched, FileMissing, lasting, orReopened } from '../chart/loader.ts';
import type * as StopView from './stop-view.tsx';

const loadStopView = () => import('./stop-view.tsx');
const noView = () => FileMissing.make({ address: 'stop' });

/**
 * The view of a stop of the tour with its sheet, which only a reader who opens one downloads: run when
 * first read, and kept. A script that runs and is not the view has not come.
 */
export const stopView: Fetched<typeof StopView> = lasting(
  'script.fetch',
  'stop',
  orReopened(
    Effect.tryPromise({ try: loadStopView, catch: noView }).pipe(
      Effect.filterOrFail(({ Stop }) => Predicate.isFunction(Stop), noView),
    ),
  ),
);

/** What stands for a view that came and could not be drawn, for the reason `why`. */
export const undrawn = (why: string): Fetched<never> =>
  lasting('script.draw', why, orReopened(Effect.failSync(noView)));
