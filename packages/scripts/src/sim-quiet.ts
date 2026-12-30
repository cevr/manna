/**
 * `bun packages/scripts/src/sim-quiet.ts`: a leg of the gate. No simulator of
 * this repository plays through the Mac's speakers (owner, 2026-12-29), so
 * every call that starts one, or drives an app in one, goes through a door
 * that holds its sound first (`sim-quiet/scan.ts`); each call outside one is
 * printed and fails the leg. It reads the working tree's code and scripts (by
 * their ending, or their `#!`), new files too, on every run, since they lie in every workspace.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Clock, Console, Effect, FileSystem, Path } from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { LEFT_OUT, readable, runs, unmuted, WORDS } from './sim-quiet/scan.ts';

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const started = yield* Clock.currentTimeMillis;
  const root = path.resolve(import.meta.dir, '..', '..', '..');
  const listed = yield* spawner.string(
    ChildProcess.make(
      'git',
      ['grep', '-lIwF', '--untracked', ...WORDS.flatMap((word) => ['-e', word]), '--', ...LEFT_OUT],
      { cwd: root, forceKillAfter: '5 seconds' },
    ),
  );
  const texts = yield* Effect.forEach(
    listed.split('\n').filter((file) => file !== '' && readable(file)),
    (file) => Effect.map(fs.readFileString(path.join(root, file)), (text) => ({ file, text })),
    { concurrency: 16 },
  );
  const files = texts.filter(({ file, text }) => runs(file, text));
  const found = files.flatMap(({ file, text }) => unmuted(file, text));
  yield* Effect.forEach(
    found,
    (start) =>
      Console.log(
        `sim-quiet ${start} outside the mute: a hymn could play on the Mac's speakers. Run it through @manna/sim/mute, or in apps/hymnal/tools through ./ios-spawn (packages/sim/README.md, The mute)`,
      ),
    { discard: true },
  );
  const ended = yield* Clock.currentTimeMillis;
  yield* Console.log(
    `sim-quiet: ${files.length} file(s) read, ${found.length} unmuted start(s), ${ended - started} ms`,
  );
  yield* Effect.sync(() => {
    process.exitCode = Number(files.length === 0 || found.length > 0);
  });
}).pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
