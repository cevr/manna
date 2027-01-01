/**
 * The app's state as the services hear it, over whatever tells it: the
 * state now, then each change, until the scope closes and the listener is
 * taken off. It is added before the state now is read, so no change between
 * the two is lost.
 */

import { Effect, Layer, Queue, Stream } from 'effect';

import { Foreground } from '../../src/foreground';

/** The app's state as One 3's `One.AppState` tells it: the state now, null before it is known, and a listener's add, which answers its removal. */
export interface AppStates {
  // oxlint-disable-next-line effect/noNullish -- One's own answer before the state is known; it reads as no state the services act on.
  readonly current: () => string | null;
  readonly subscribe: (listener: (state: string) => void) => () => void;
}

/** The services' Foreground over `states`. */
export const foregroundOn = (states: AppStates): Layer.Layer<Foreground> =>
  Layer.succeed(
    Foreground,
    Foreground.of({
      states: Stream.callback<string>((queue) =>
        Effect.acquireRelease(
          Effect.sync(() => {
            const remove = states.subscribe((state) => {
              Queue.offerUnsafe(queue, state);
            });
            Queue.offerUnsafe(queue, String(states.current()));
            return remove;
          }),
          (remove) => Effect.sync(remove),
        ),
      ),
    }),
  );
