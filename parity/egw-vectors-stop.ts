#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { makeCorpus, makeModel } from './egw-vectors-world.ts';
import { binaryFlag } from './flags.ts';
import { digestOf } from './session.ts';
import type { Suite } from './suite.ts';
import { root, worldFor } from './world.ts';

/** A stopped build ended in another way, lost what it had or changed the index. */
class StopFailed extends Schema.TaggedError<StopFailed>()('StopFailed', {
  reason: Schema.String,
}) {
  override get message() {
    return `STOP EXIT: 1 (${this.reason})`;
  }
}

const suite: Suite = { stores: {}, mutants: [], sessions: () => [] };
const INDEX = ['vectors.bvi', 'vectors.library.bvi', 'vectors.reference.bvi', 'vectors.db'];
const LEFT = /^([\d,]+) texts to embed$/m;

/** A world whose corpus takes a second or more to build. */
const world = Effect.gen(function* () {
  const made = yield* worldFor(suite);
  yield* makeModel(made, 'home/.bible/models');
  yield* makeCorpus(made, 'home/.bible/egw-paragraphs.db', {
    seed: 42,
    books: 40,
    paragraphs: 600,
  });
  return made;
});

/** Builds the index with `binary` in a world; asked to stop by `signal` once it
 *  has written the index of the first books. */
const build = Effect.fn('build')(function* (
  { dir, env }: Effect.Success<typeof world>,
  binary: string,
  signal: Option.Option<'SIGINT' | 'SIGTERM'> = Option.none(),
) {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make(binary, ['egw', 'vectors'], {
      cwd: `${dir}/work`,
      env,
      extendEnv: false,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  let said = '';
  let asked = false;
  yield* Stream.runForEach(Stream.decodeText(child.stderr), (text) =>
    Effect.gen(function* () {
      said += text;
      if (Option.isNone(signal) || asked || !said.includes('index written')) return;
      asked = true;
      yield* Effect.forkScoped(child.kill({ killSignal: signal.value }));
    }),
  );
  const code = Number(yield* child.exitCode);
  const files = yield* Effect.forEach(INDEX, (file) => digestOf(`${dir}/home/.bible/${file}`));
  const left = Number((LEFT.exec(said)?.[1] ?? '').replaceAll(',', ''));
  return { code, left, files };
}, Effect.scoped);

/** Stops a build by each signal as it embeds, goes on with it, and compares the
 *  index with the one the compiled TypeScript binary makes without a stop. */
const check = Effect.fn('check')(function* ({ binary }: { readonly binary: string }) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const base = yield* root;
  const original = yield* fs.realPath(path.join(base, 'bin/manna-ts'));
  const whole = yield* build(yield* world, original);
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    const own = yield* world;
    const first = yield* build(own, path.resolve(base, binary), Option.some(signal));
    const then = yield* build(own, path.resolve(base, binary));
    if (first.code !== 130)
      return yield* StopFailed.make({ reason: `${signal}: status ${String(first.code)}` });
    if (!(then.left > 0 && then.left < whole.left))
      return yield* StopFailed.make({ reason: `${signal}: ${String(then.left)} texts were left` });
    if (then.files.join() !== whole.files.join())
      return yield* StopFailed.make({ reason: `${signal}: another index` });
    yield* Console.log(
      `${signal}: status 130, ${String(whole.left - then.left)} of ${String(whole.left)} texts kept, the same index after`,
    );
  }
  yield* Console.log('STOP EXIT: 0');
}, Effect.scoped);

Command.make('egw-vectors-stop', { binary: binaryFlag }, check).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
