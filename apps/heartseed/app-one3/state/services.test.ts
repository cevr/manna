import { expect } from 'bun:test';
import { Effect, Fiber, Latch, Stream } from 'effect';
import { it } from 'effect-bun-test';

import { Device } from '../../src/app/device';
import { Foreground } from '../../src/foreground';
import { Haptics } from '../../src/sayit';
import { deviceOn, hapticsOn } from './device';
import { foregroundOn } from './foreground';

/** What the device says over a host's `info`, or `failed`. */
const simulatorBy = (info: Effect.Effect<{ readonly isSimulator: boolean }, string>) =>
  Effect.flatMap(Device, (device) => device.simulator).pipe(
    Effect.orElseSucceed(() => 'failed'),
    Effect.provide(deviceOn(() => Effect.runPromise(info))),
  );

it.effect('the device says whether it is the simulator, and a failed read fails', () =>
  Effect.gen(function* () {
    expect(yield* simulatorBy(Effect.succeed({ isSimulator: true }))).toBe(true);
    expect(yield* simulatorBy(Effect.succeed({ isSimulator: false }))).toBe(false);
    expect(yield* simulatorBy(Effect.fail('no answer'))).toBe('failed');
  }),
);

it.effect('a word lit is one soft tick', () => {
  const ticks: Array<string> = [];
  return Effect.gen(function* () {
    const { tick } = yield* Haptics;
    yield* tick;
    expect(ticks).toEqual(['soft']);
  }).pipe(
    Effect.provide(
      hapticsOn((style) => {
        ticks.push(style);
      }),
    ),
  );
});

it.effect('the app’s state is told now, then at each change, until its reader ends', () => {
  const listeners = new Set<(state: string) => void>();
  return Effect.gen(function* () {
    const { states } = yield* Foreground;
    const told = Latch.makeUnsafe();
    const reader = yield* states.pipe(
      Stream.tap(() => told.open),
      Stream.take(3),
      Stream.runCollect,
      Effect.forkChild,
    );
    yield* told.await;
    for (const listener of listeners) {
      listener('background');
      listener('active');
    }
    expect(yield* Fiber.join(reader)).toEqual(['inactive', 'background', 'active']);
    expect(listeners.size).toBe(0);
  }).pipe(
    Effect.provide(
      foregroundOn({
        current: () => 'inactive',
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
      }),
    ),
  );
});
