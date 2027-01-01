/* oxlint-disable effect/noNodeBuiltinImport -- the test names the log a command writes in the system's scratch folder, and removes it. */

/**
 * What a step waits on, when it cannot come: a server that ended before its
 * line, one that says it, and a probe whose line never will, each against a
 * clock that is not the host's.
 */
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { BunServices } from '@effect/platform-bun';
import { describe, expect, test } from 'bun:test';
import { Clock, Effect, Fiber, Option } from 'effect';
import * as TestClock from 'effect/testing/TestClock';

import { saying } from './dev';
import type { Phone } from './phone';
import { until } from './probe';

const ROOT = tmpdir();
const LOG = join(ROOT, `heartseed-dev-${process.pid}.log`);

const waited = (script: string, wanted: RegExp) =>
  Effect.runPromise(
    saying('sh', ['-c', script], ROOT, LOG).pipe(
      Effect.flatMap(({ said }) => said(wanted)),
      Effect.map(([all]) => all),
      Effect.catchTag('StepFailed', ({ message }) => Effect.succeed(message)),
      Effect.ensuring(Effect.sync(() => rmSync(LOG, { force: true }))),
      Effect.scoped,
      Effect.provide(BunServices.layer),
    ),
  );

/** A phone whose screen is `screens` in turn, the last one for good. */
const showing = (...screens: ReadonlyArray<string>) => {
  let at = 0;
  const seen = Effect.sync(() => {
    const text = screens[Math.min(at++, screens.length - 1)] ?? '';
    return text
      .split('\n')
      .map((label) => ({ role: 'text', label, x: 0, y: 0, width: 1, height: 1 }));
  });
  return {
    seen,
    launch: () => Effect.void,
    relaunch: Effect.void,
    away: Effect.void,
    back: Effect.void,
    tap: () => Effect.void,
    stored: () => Effect.succeed(Option.none()),
    picture: () => Effect.die('no picture'),
  } satisfies Phone<never>;
};

/** What a wait for `read finished` came to, and the seconds it took by the steps' own clock. */
const awaited = (phone: Phone<never>) =>
  Effect.runPromise(
    Effect.gen(function* () {
      const wait = yield* Effect.forkChild(
        until(phone, 'read', /^finished$/).pipe(
          Effect.catchTag('StepFailed', ({ message }) => Effect.succeed(message)),
          Effect.flatMap((text) =>
            Effect.map(Clock.currentTimeMillis, (now) => ({ text, seconds: now / 1000 })),
          ),
        ),
      );
      yield* TestClock.adjust('5 minutes');
      return yield* Fiber.join(wait);
    }).pipe(Effect.provide(TestClock.layer())),
  );

describe('a wait on a command’s line', () => {
  test('ends on the line, though it came in two halves', () =>
    expect(waited('printf Ope; sleep 0.05; echo ned it; sleep 5', /^Opened /)).resolves.toBe(
      'Opened ',
    ));

  test('fails with what was said once the command ends without it', () =>
    expect(
      waited('echo "Failed to start server. Is port 5 in use?" >&2', /^Opened /),
    ).resolves.toBe(
      'sh ended before it said /^Opened /; it said: Failed to start server. Is port 5 in use?',
    ));
});

describe('a wait on a probe’s line', () => {
  test('goes on past a minute while the screen changes', () => {
    const lit = Array.from({ length: 100 }, (_, at) => `read none\nlit ${at}/100`);
    return expect(awaited(showing(...lit, 'read finished'))).resolves.toEqual({
      text: 'finished',
      seconds: 100,
    });
  });

  test('is given up after a minute of a screen that stands still, with the screen', () => {
    return expect(awaited(showing('read none\nlit 3/37'))).resolves.toEqual({
      text: 'read is "none", not /^finished$/; the screen: read none | lit 3/37',
      seconds: 60,
    });
  });

  test('is given up at once when the line says it failed', () => {
    return expect(awaited(showing('read none', 'read failed'))).resolves.toEqual({
      text: 'read is "failed", not /^finished$/; the screen: read failed',
      seconds: 1,
    });
  });
});
