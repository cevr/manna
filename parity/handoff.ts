#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, Equal, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { binaryFlag } from './flags.ts';
import { root } from './world.ts';

/** Stands in for the TypeScript binary: it reports all a process is given, or
 *  waits for a signal and reports which one came. */
const STUB = `#!/bin/sh
echo "pid $$"
if [ "$2" = wait ]; then
  trap 'echo int; exit 9' INT
  trap 'echo term; exit 8' TERM
  echo ready
  while :; do sleep 0.05; done
fi
for a in "$@"; do printf '<%s>\\n' "$a"; done
pwd
env | sort
for fd in 0 1 2; do if [ -t $fd ]; then echo "terminal $fd"; fi; done
if [ "$2" != terminal ]; then cat; fi
echo problem >&2
exit 7
`;

/** `--wizard` stays the TypeScript CLI's own, so these lines are handed on
 *  whichever commands are ported. */
const ARGS = ['hymns', '--wizard', '', 'a b', "'q'", '--x=1', 'é', '*', '-', '--', '--help'];

/** Lines of `manna egw` that Ergo answers alone. From a home that is not there each
 *  ends before it asks the library for anything. */
const ANSWERED = [
  ['books'],
  ['lookup', 'GC 1.1'],
  ['commentary', 'Genesis 1:1'],
  ['catalog'],
  ['download', 'GC'],
  ['sync'],
  ['relink'],
  ['add', 'no-such-file'],
  ['remove', 'GC'],
  ['vectors'],
  ['daemon', '--stop'],
  ['search', 'grace'],
  ['search', 'grace', '--remote', '--lang', 'es', '--limit=3', '--json'],
  ['study'],
  ['study', 'grace', '--pioneers', '--dry-run'],
];
const ENV = { PATH: '/usr/bin:/bin', HOME: '/nonexistent', EQUALS: 'a=b', EMPTY: '', ACCENT: 'é' };

/** Ways the hand-off changed what the TypeScript binary is given. */
class HandOffChanged extends Schema.TaggedError<HandOffChanged>()('HandOffChanged', {
  what: Schema.Array(Schema.String),
}) {
  override get message() {
    return `HAND-OFF EXIT: 1 (changed: ${this.what.join(', ')})`;
  }
}

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

/** What a program printed, its status, and whether it kept its process id. */
const observe = Effect.fn('observe')(function* (
  [command, ...args]: readonly [string, ...ReadonlyArray<string>],
  signal: Option.Option<'SIGINT' | 'SIGTERM'> = Option.none(),
) {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, args, {
      cwd: '/usr',
      env: ENV,
      extendEnv: false,
      stdin: Stream.make(new TextEncoder().encode('in\0é')),
      forceKillAfter: '5 seconds',
    }),
  );
  const interrupted = child.stdout.pipe(
    Stream.decodeText,
    Stream.tap((chunk) => {
      if (!chunk.includes('ready')) return Effect.void;
      return Option.match(signal, {
        onNone: () => Effect.void,
        onSome: (killSignal) => child.kill({ killSignal }),
      });
    }),
    Stream.mkString,
  );
  const [out, err, code] = yield* Effect.all([interrupted, text(child.stderr), child.exitCode], {
    concurrency: 3,
  }).pipe(Effect.timeout('20 seconds'));
  return {
    result: { out: out.replace(/pid \d+/, 'pid'), err, code: Number(code) },
    samePid: out.includes(`pid ${Number(child.pid)}\n`),
  };
}, Effect.scoped);

/** Compares the stub run directly with the stub reached through the binary. */
const check = Effect.fn('check')(function* (binary: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const dir = yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-handoff-' }));
  const [stub, installed, linked] = [
    path.join(dir, 'manna-ts'),
    path.join(dir, 'manna-ergo'),
    path.join(dir, 'link'),
  ];
  yield* fs.writeFileString(stub, STUB, { mode: 0o755 });
  yield* fs.copyFile(path.resolve(yield* root, binary), installed);
  yield* fs.chmod(installed, 0o755);
  yield* fs.symlink(installed, linked);
  const given = yield* observe([stub, ...ARGS]);
  const handed = yield* observe([installed, ...ARGS]);
  const throughLink = yield* observe([linked, ...ARGS]);
  const onTerminal = yield* observe([
    '/bin/sh',
    '-c',
    'exec /usr/bin/script -q /dev/null "$1" hymns terminal --wizard </dev/null',
    'sh',
    installed,
  ]);
  const interrupted = yield* observe(
    [installed, 'hymns', 'wait', '--wizard'],
    Option.some('SIGINT'),
  );
  const terminated = yield* observe(
    [installed, 'hymns', 'wait', '--wizard'],
    Option.some('SIGTERM'),
  );
  const answered = yield* Effect.forEach(ANSWERED, (line) => observe([installed, 'egw', ...line]));
  yield* fs.remove(stub);
  const missing = yield* observe([installed, 'hymns', '--wizard']);
  const held = {
    'arguments, input, output, status, environment or folder': Equal.equals(
      given.result,
      handed.result,
    ),
    'the process id': handed.samePid,
    'a link to the binary': Equal.equals(given.result, throughLink.result),
    'the terminal': ['0', '1', '2'].every((fd) => onTerminal.result.out.includes(`terminal ${fd}`)),
    'an interrupt': interrupted.result.code === 9 && interrupted.result.out.includes('int\n'),
    'a termination': terminated.result.code === 8 && terminated.result.out.includes('term\n'),
    'no line of egw that Ergo answers': answered.every(({ result }) => !result.out.includes('pid')),
    'a missing TypeScript binary':
      missing.result.code === 1 && missing.result.err.includes(`is missing: ${stub}\n`),
  };
  const what = Object.entries(held)
    .filter(([, holds]) => !holds)
    .map(([name]) => name);
  if (what.length > 0) return yield* HandOffChanged.make({ what });
  yield* Console.log(`HAND-OFF EXIT: 0 (${Object.keys(held).join('; ')})`);
}, Effect.scoped);

/** The whole of a command line's hand-off to the TypeScript binary, which the
 *  suites cannot see: its signals, terminal, process id and environment. */
Command.make('handoff', { binary: binaryFlag }, ({ binary }) => check(binary)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
