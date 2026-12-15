import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Exit, FileSystem, Option, Path, Schema } from 'effect';
import film from '../../package.json' with { type: 'json' };
import { spawnedDuring, startedChrome } from './chrome-launch.ts';

/** A handle that counts its refs and unrefs. */
const handle = () => ({
  refs: 0,
  ref() {
    this.refs += 1;
  },
  unref() {
    this.refs -= 1;
  },
});

/** A process as `child_process.spawn` answers: a pid, ref/unref, and pipes (one not a handle, as a closed stdin is not). */
const started = (pid: number) => ({ pid, ...handle(), stdio: [{}, handle(), handle()] });

/** A module whose spawn answers a process per call, numbered from 100, and records each call's argument list. */
const spawner = () => {
  const calls: Array<ReadonlyArray<string>> = [];
  return {
    calls,
    spawn: (_command: string, argv: ReadonlyArray<string>) => {
      calls.push(argv);
      return started(100 + calls.length);
    },
  };
};

const MARKER = '--user-data-dir=/nonexistent/loop-probe-x';

describe("the launch's process", () => {
  it.effect(
    'is the one spawn whose arguments hold the launch marker, with its pipes; every other spawn passes through, and spawn is restored',
    () =>
      Effect.gen(function* () {
        const module = spawner();
        const original = module.spawn;
        const { value, spawned } = yield* spawnedDuring(
          MARKER,
          Effect.sync(() => {
            module.spawn('ps', ['-ax']);
            module.spawn('chromium', ['--headless', MARKER]);
            return 'launched';
          }),
          module,
        );
        expect(value).toBe('launched');
        expect(module.calls).toEqual([['-ax'], ['--headless', MARKER]]);
        expect(Option.map(spawned, (chrome) => [chrome.pid, chrome.handles.length])).toEqual(
          Option.some([102, 3]),
        );
        expect(module.spawn).toBe(original);
      }),
  );

  it.effect('restores spawn when the launch fails', () =>
    Effect.gen(function* () {
      const module = spawner();
      const original = module.spawn;
      const exit = yield* Effect.exit(spawnedDuring(MARKER, Effect.fail('refused'), module));
      expect(Exit.isFailure(exit)).toBe(true);
      expect(module.spawn).toBe(original);
    }),
  );

  it.effect(
    'fails loudly, after closing what the launch opened, when no process was started through spawn',
    () =>
      Effect.gen(function* () {
        let closed = 0;
        const exit = yield* Effect.exit(
          startedChrome(
            Option.none(),
            Effect.sync(() => {
              closed += 1;
            }),
          ),
        );
        expect(closed).toBe(1);
        expect(Exit.isFailure(exit) && String(exit.cause)).toContain('past child_process.spawn');
      }),
  );

  it.effect.layer(BunServices.layer)(
    'rests on the pinned playwright-core, whose launch spawns Chrome through child_process.spawn: a bump goes through this test',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const entry = yield* path.fromFileUrl(new URL(import.meta.resolve('playwright-core')));
        const { version } = yield* fs
          .readFileString(path.join(path.dirname(entry), 'package.json'))
          .pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(
                Schema.fromJsonString(Schema.Struct({ version: Schema.String })),
              ),
            ),
          );
        expect(film.dependencies['playwright-core']).toBe('1.65.1');
        expect(version).toBe(film.dependencies['playwright-core']);
      }),
  );
});
