#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Config, Console, Effect, FileSystem, Path, Schema, Stream } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

/** Changes to ergo/embed that give plausible rows, so only the comparison with
 *  the recorded rows of the real model finds them. The mutants its tests find
 *  without the model are in ergo/embed/mutants.json. */
const MUTANTS = [
  {
    name: 'pools-a-hidden-state',
    file: 'gemma/gemma.ergo',
    from: 'let output = "sentence_embedding"',
    to: 'let output = "last_hidden_state"',
  },
  {
    name: 'keeps-the-cut-vector-unnormalised',
    file: 'geometry.ergo',
    from: 'for x in scaled(head, length)',
    to: 'for x in head',
  },
  {
    name: 'search-window-one-token-short',
    file: 'embed.ergo',
    from: '\t\t2048\n',
    to: '\t\t2047\n',
  },
  { name: 'find-reads-the-whole-window', file: 'embed.ergo', from: '\t\t512\n', to: '\t\t2048\n' },
  {
    name: 'prompt-lost-its-space',
    file: 'embed.ergo',
    from: '"title: none | text: "',
    to: '"title: none | text:"',
  },
] as const;

/** Mutants the comparison passed, or that did not build. */
class MutantsSurvived extends Schema.TaggedError<MutantsSurvived>()('MutantsSurvived', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `EMBED MUTANTS EXIT: 1 (${this.names.join(', ')})`;
  }
}

/** Runs a command and gives what it printed and its exit status. */
const run = Effect.fn('run')(function* (command: string, args: readonly string[], cwd: string) {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, args, { cwd, extendEnv: true, forceKillAfter: '5 seconds' }),
  );
  const out = yield* Stream.mkString(Stream.decodeText(child.all));
  return { out, code: Number(yield* child.exitCode) };
}, Effect.scoped);

/** Builds each mutant in turn and compares it with the record: the comparison
 *  must find rows that differ. ERGO names the `ergo` to build with. */
const judge = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const ergo = yield* Config.String('ERGO').pipe(Config.withDefault('ergo'));
  const root = path.join(import.meta.dir, '..');
  const binary = path.join(yield* fs.makeTempDirectoryScoped(), 'manna-embed');
  const survived: Array<string> = [];
  for (const { name, file, from, to } of MUTANTS) {
    const source = path.join(root, 'ergo/embed', file);
    const original = yield* fs.readFileString(source);
    const found = original.split(from).length === 2;
    const { out, code } = yield* Effect.acquireUseRelease(
      fs.writeFileString(source, original.replace(from, to)),
      () =>
        Effect.gen(function* () {
          const built = yield* run(
            ergo,
            ['build', '-o', binary, './embed/cmd/manna-embed'],
            path.join(root, 'ergo'),
          );
          if (built.code !== 0) return built;
          return yield* run('bun', ['parity/embed.ts', `--binary=${binary}`], root);
        }),
      () => Effect.orDie(fs.writeFileString(source, original)),
    );
    const killed = found && code !== 0 && out.includes('EMBED EXIT: 1');
    const line = out.split('\n').find((each) => each.startsWith('FAIL')) ?? out.slice(0, 400);
    if (killed) {
      yield* Console.log(`ok ${name}: ${line}`);
    } else {
      survived.push(name);
      yield* Console.log(`FAIL ${name}: ${line}`);
    }
  }
  if (survived.length > 0) return yield* MutantsSurvived.make({ names: survived });
  yield* Console.log(`EMBED MUTANTS EXIT: 0 (${MUTANTS.length} caught)`);
}).pipe(Effect.scoped);

Command.make('embed-mutants', {}, () => judge).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
