/** A stand-in for the mute's holder: it answers every hold and release and starts nothing. */
import { Effect, Layer } from 'effect';

import { Mute } from '../mute.ts';

export const MuteStandIn = Layer.succeed(
  Mute,
  Mute.of({
    hold: () => Effect.void,
    release: () => Effect.succeed('silence'),
    held: Effect.succeed(true),
  }),
);
