/**
 * The playback's retained clock across Pause and Resume (`src/player/playback-on.ts`,
 * shared with v2, H23): a recording handed over while it loads lands where the
 * moving place has got to, the time paused left out.
 */

import { mock } from 'bun:test';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Fiber, Option } from 'effect';
import { TestClock } from 'effect/testing';

import type { Device } from '~/player/playback-on';

for (const name of [
  'virtual:hymnal',
  'virtual:hymnal-chords',
  'virtual:hymnal-timing',
  'virtual:hymnal-indexes',
])
  // oxlint-disable-next-line effect/noModuleMocks -- test:one3 runs with no bundler, so the hymnal's bundled data modules the player's types reach are given empty, as the playback never reads them
  mock.module(name, () => ({ default: [] }));
// oxlint-disable-next-line effect/noAsyncFunction -- the playback is imported once the bundled modules are in place
const { playbackOn } = await import('~/player/playback-on');

/** A device whose `play` waits for the test, and which keeps every seek it is asked. */
const fake = () => {
  const seeks = new Array<number>();
  const played = new Array<() => void>();
  const status = { state: 'playing', positionMs: 0 } as const;
  const said = () => Effect.runPromise(Effect.succeed(status));
  const device: Device = {
    audio: {
      setPlaybackRate: said,
      play: () =>
        Effect.runPromise(
          Effect.callback<typeof status>((resume) => {
            played.push(() => resume(Effect.succeed(status)));
          }),
        ),
      pause: said,
      resume: said,
      seek: (positionMs) => {
        seeks.push(positionMs);
        return said();
      },
      getPlaybackStatus: said,
      stop: () => Effect.runPromise(Effect.void),
      setNowPlayingInfo: () => Effect.runPromise(Effect.void),
      watchRemoteCommands: () => () => {},
    },
    network: {
      getState: () => Effect.runPromise(Effect.succeed({ isConnected: true } as never)),
      addStateListener: () => ({ remove: () => {} }),
    },
  };
  return { device, seeks, played };
};

describe('the playback’s retained clock', () => {
  it.effect(
    'resumes from where Pause held it: 10 s on, 300 ms paused, 400 ms played lands at 10.4 s',
    () =>
      Effect.gen(function* () {
        const { device, seeks, played } = fake();
        const playback = playbackOn(() => device, Option.none());
        const handover = yield* Effect.forkChild(
          playback.play('https://hymns.cvr.im/audio/warm-1-up2/sdah/100.mp3', 10_000, {
            continuous: true,
            ready: false,
          }),
          { startImmediately: true },
        );
        yield* Effect.yieldNow;
        yield* playback.pause;
        yield* TestClock.adjust(300);
        yield* playback.resume;
        yield* TestClock.adjust(400);
        for (const release of played) release();
        yield* Fiber.join(handover).pipe(Effect.orDie);
        expect(seeks.at(-1)).toBe(10_400);
      }),
  );
});
