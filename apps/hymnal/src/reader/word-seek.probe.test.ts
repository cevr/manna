import { expect, it } from 'effect-bun-test';
import { Deferred, Effect, Option } from 'effect';
import { TestClock } from 'effect/testing';

import { openWordSeek } from '../test/word-seek';
import { Command, type PlaybackError, type Status } from '../player/player';
import { HoldCommand } from '../player/word-seek';

/**
 * The word-seek dev probe's interrupting controls (`src/player/WordSeekProbe.tsx`:
 * Invalidate, Pause, Replace, Stanzas, Count in), each as the command its button
 * sends, in the fast seek tests: a landing pending when one comes neither resumes
 * nor retries. The property test (`word-seek.property.slow.test.tsx`) runs them
 * among the rest, outside the gate.
 */

for (const [control, interruption] of [
  ['Invalidate', 'invalidate'],
  ['Pause', 'pause'],
  ['Replace', 'other-start'],
  ['Stanzas', 'stanzas'],
  ['Count in', 'intro'],
] as const)
  it.effect(
    `the probe's ${control}: a pending landing cannot resume or retry after ${interruption}`,
    () =>
      Effect.gen(function* () {
        const app = yield* openWordSeek();
        yield* app.play;
        app.hold(HoldCommand.Begin({ targets: app.targets }));
        const hold = yield* app.untilHold('Held');
        if (hold._tag !== 'Held') return;
        const answer = yield* Deferred.make<Status, PlaybackError>();
        yield* app.waitCommand('pause');
        app.gates.set('seek', answer);
        app.hold(HoldCommand.Select({ token: hold.token, line: 2, word: Option.some(0) }));
        app.hold(HoldCommand.Release({ token: hold.token }));
        yield* app.waitCall('seek');
        yield* TestClock.adjust(750);
        expect(app.commands.filter(({ kind }) => kind === 'resume').length).toBe(0);
        switch (interruption) {
          case 'invalidate':
            app.hold(HoldCommand.Invalidate({ reason: 'route' }));
            break;
          case 'pause':
            app.send(Command.Pause());
            break;
          case 'other-start':
            app.send(Command.Start({ track: { number: 2, title: 'Fixture' } }));
            break;
          case 'stanzas':
            app.registry.set(app.choices(1), [2]);
            break;
          case 'intro':
            app.registry.set(app.intro, true);
            break;
        }
        app.hold(HoldCommand.Release({ token: hold.token }));
        app.hold(HoldCommand.Cancel({ token: hold.token }));
        yield* Deferred.succeed(answer, {
          state: 'paused',
          positionMs: 11_100,
          durationMs: 21_000,
        });
        yield* TestClock.adjust(1000);
        yield* app.untilHold('Free');
        expect(app.commands.filter(({ kind }) => kind === 'resume').length).toBe(0);
        expect(app.commands.filter(({ kind }) => kind === 'seek').map(({ ms }) => ms)).toEqual([
          11_100,
        ]);
      }).pipe(Effect.scoped),
  );
