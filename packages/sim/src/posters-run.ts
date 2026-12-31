/**
 * `bun run posters <simulator>`: the named simulator, one no `sim` script
 * boots, given the setting that keeps PosterBoard from filling the disk
 * (`posters.ts`), its store cleared first when it is past the bound. One
 * that was shut down is booted for it, muted, and shut down again. Run it
 * behind the iOS build lock.
 */
import { Console, Effect, Stdio } from 'effect';

import { settle } from './drive.ts';
import { Reach } from './host.ts';
import { script } from './script.ts';

script(
  Effect.gen(function* () {
    const [simulator] = yield* Stdio.Stdio.pipe(Effect.flatMap((stdio) => stdio.args));
    if (!simulator) return yield* Effect.fail('usage: bun run posters <simulator>');
    yield* settle(simulator);
    yield* Console.log(`${simulator}: PosterBoard draws no gallery at a boot`);
  }).pipe(Effect.provideService(Reach, Reach.of({ admit: () => Effect.void }))),
);
