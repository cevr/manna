/**
 * One launch of v2's own services of the reader's data over the One 3
 * store: the garden, the passages, the session, the voice and the
 * appearance as `src/app.ts` layers them, over one database a test holds
 * (`phone.ts`). Only what is not the store stands in: no voice is
 * installed, nothing listens, and the chime is written down. The clock is a
 * test's own, so the waits between a read's tries are read off the log.
 */

import { Clock, Context, Effect, Exit, Fiber, Layer, Logger, Scope } from 'effect';
import * as TestClock from 'effect/testing/TestClock';

import { Appearance, layer as appearanceLayer } from '../../../src/appearance';
import { Dictation } from '../../../src/dictation';
import { initial } from '../../../src/dictation/attempt';
import { Backs, Chime, Garden, layer as gardenLayer } from '../../../src/garden';
import { layer as passagesLayer, Passages } from '../../../src/passages';
import { Recalls } from '../../../src/sayit';
import { layer as sessionLayer, Session } from '../../../src/session/service';
import { layer as voiceLayer, Voice, VoiceSource } from '../../../src/voice';
import { storeOn } from '../store';
import type { Phone } from './phone';

/** The instant a launch begins at when a test names none: Wednesday 1 April 2026, 09:00 UTC. */
export const MORNING = 1_775_034_000_000;

const silent = Layer.succeed(
  VoiceSource,
  VoiceSource.of({
    voices: Effect.succeed([]),
    speak: () => Effect.void,
    pause: Effect.void,
    resume: Effect.void,
    stop: Effect.void,
    subscribe: () => Effect.void,
  }),
);

const idle = Layer.mock(Dictation)({ view: Effect.succeed(initial.view) });

/** Launches the services over `phone` at `now`, runs `use` over them, and ends the launch, its scope closed. */
export const launch = <A>(
  phone: Phone,
  use: (live: Live) => Effect.Effect<A>,
  now = MORNING,
): Effect.Effect<A> =>
  Effect.gen(function* () {
    const live = yield* start(phone, now);
    const answer = yield* use(live);
    yield* Scope.close(live.scope, Exit.void);
    return answer;
  });

const start = (phone: Phone, now: number) =>
  Effect.gen(function* () {
    const logs: string[] = [];
    const chimes: string[] = [];
    const written = Logger.make(({ message, fiber }) => {
      const at = fiber.getRef(Clock.Clock).currentTimeMillisUnsafe() - now;
      logs.push(`${at} ${String(message)}`);
    });
    const chime = Layer.succeed(
      Chime,
      Chime.of({ grow: (growth) => Effect.sync(() => void chimes.push(growth.to)) }),
    );
    const services = Layer.mergeAll(
      sessionLayer([]).pipe(
        Layer.provideMerge(Layer.merge(gardenLayer, passagesLayer)),
        Layer.provide(Layer.merge(idle, chime)),
      ),
      voiceLayer.pipe(Layer.provide(silent)),
      appearanceLayer,
    ).pipe(Layer.provide(storeOn(phone.open)));
    const scope = yield* Scope.make();
    const host = yield* Layer.buildWithScope(
      Layer.merge(TestClock.layer(), Logger.layer([written])),
      scope,
    );
    const on = <A>(effect: Effect.Effect<A>) => Effect.provideContext(effect, host);
    yield* on(TestClock.setTime(now));
    const building = yield* Effect.forkChild(on(Layer.buildWithScope(services, scope)));
    yield* on(TestClock.adjust('1 second'));
    const built = yield* Fiber.join(building);
    return {
      scope,
      logs,
      chimes,
      on,
      garden: Context.get(built, Garden),
      recalls: Context.get(built, Recalls),
      backs: Context.get(built, Backs),
      passages: Context.get(built, Passages),
      session: Context.get(built, Session),
      voice: Context.get(built, Voice),
      appearance: Context.get(built, Appearance),
    };
  });

/** The services of one launch, its log lines (each after its milliseconds since the launch began), its chimes, and `on`, which runs an effect under its clock and log. */
export type Live = Effect.Success<ReturnType<typeof start>>;
