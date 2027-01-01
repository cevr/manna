#!/usr/bin/env bun

import { connect } from 'node:net';

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Console,
  Effect,
  FileSystem,
  Option,
  Order,
  Path,
  Schedule,
  Schema,
} from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { builder, compiler } from '../bench/build.ts';
import { run } from '../bench/shell.ts';
import { makeHomes, TIED } from './egw-search-world.ts';
import type { Environment } from './suite.ts';
import { root } from './world.ts';

/** What `manna egw search` and `manna egw daemon` of Ergo did not hold. */
class Unheld extends Schema.TaggedError<Unheld>()('Unheld', {
  broken: Schema.Array(Schema.String),
}) {
  override get message() {
    return `EGW SEARCH EXIT: 1 (${this.broken.join('; ')})`;
  }
}

const SEEDS = [42, 7];

const MEANT = ['egw', 'search', 'what is the patience of the saints', '--json', '--scope=all'];

/** Lines that a daemon may be sent, and what it does with no client of ours. */
const FRAMES = [
  '{"_tag":"Request","id":"7","tag":"no.such","payload":null,"headers":[]}',
  '{"_tag":"Ping"}',
  '{"_tag":"Request","id":3,"tag":"search.query","payload":{"text":"grace","scope":{"_tag":"None"},"bookCode":{"_tag":"None"},"filter":{"section":{"include":[],"exclude":[]},"type":{"include":[],"exclude":[]},"subtype":{"include":[],"exclude":[]},"excludeApparatus":true},"limit":{"_tag":"Some","value":2}},"headers":[]}',
  '{"_tag":"Eof"}',
  '',
  '{"_tag":"Ping"}',
];

/** A query of what words mean: its answer needs all that a daemon loads. */
const WARM =
  '{"_tag":"Request","id":"1","tag":"search.query","payload":{"text":"what is the patience of the saints","scope":{"_tag":"None"},"bookCode":{"_tag":"None"},"filter":{"section":{"include":[],"exclude":[]},"type":{"include":[],"exclude":[]},"subtype":{"include":[],"exclude":[]},"excludeApparatus":true},"limit":{"_tag":"Some","value":1}},"headers":[]}';

const SHUTDOWN = '{"_tag":"Request","id":"1","tag":"daemon.shutdown","payload":null,"headers":[]}';

/** The lines a socket answers `lines` with, `count` of them. */
const spoken = (socket: string, lines: ReadonlyArray<string>, count: number) =>
  Effect.callback<ReadonlyArray<string>>((resume) => {
    let held = '';
    const peer = connect(socket, () => peer.write(`${lines.join('\n')}\n`));
    const end = () => {
      peer.destroy();
      resume(Effect.succeed(held.split('\n').slice(0, count)));
    };
    peer.on('data', (bytes) => {
      held += bytes.toString();
      if (held.split('\n').length > count) end();
    });
    peer.on('error', end);
    peer.on('close', end);
    return Effect.sync(() => peer.destroy());
  }).pipe(Effect.timeoutOption('1 minute'), Effect.map(Option.getOrElse(() => [])));

/** The programs in a folder of their own: `alone` has no TypeScript manna beside
 *  it, so that a line it would hand on fails, and `handing` has one that only says
 *  what it was given. */
const programs = Effect.fn('programs')(function* (dir: string, built: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const cli = path.join(yield* root, 'packages/cli/bin');
  for (const name of ['alone', 'handing']) {
    yield* fs.makeDirectory(path.join(dir, name));
    yield* fs.copyFile(built, path.join(dir, name, 'manna-ergo'));
    yield* fs.chmod(path.join(dir, name, 'manna-ergo'), 0o755);
    yield* fs.symlink(path.join(cli, 'data'), path.join(dir, name, 'data'));
  }
  yield* fs.writeFileString(
    path.join(dir, 'handing/manna-ts'),
    '#!/bin/sh\necho handed: "$@"\ncat\nexit 3\n',
    { mode: 0o755 },
  );
  return {
    alone: path.join(dir, 'alone/manna-ergo'),
    handing: path.join(dir, 'handing/manna-ergo'),
    typescript: path.join(cli, 'manna'),
  };
});

/** The two parity records, and their mutants, of a program alone. */
const recorded = Effect.fn('recorded')(function* (binary: string) {
  const spawner = yield* ChildProcessSpawner;
  const cwd = yield* root;
  const runs = SEEDS.flatMap((seed) => ['run', 'mutants'].map((script) => ({ script, seed })));
  const broken = yield* Effect.forEach(runs, ({ script, seed }) =>
    Effect.gen(function* () {
      const code = yield* spawner.exitCode(
        ChildProcess.make(
          process.execPath,
          [`parity/${script}.ts`, '--case=egw-search', `--seed=${seed}`, `--binary=${binary}`],
          { cwd, stdout: 'inherit', stderr: 'inherit', forceKillAfter: '5 seconds' },
        ),
      );
      if (Number(code) === 0) return [];
      return [`${script} of seed ${seed}`];
    }),
  );
  return broken.flat();
});

/** What either manna says while the daemon of either answers, from a home whose
 *  socket is named from the folder it runs in. */
const crossed = Effect.fn('crossed')(function* (
  dir: string,
  env: Environment,
  { alone, handing, typescript }: Effect.Success<ReturnType<typeof programs>>,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const cwd = path.join(dir, 'home');
  const socket = path.join(cwd, '.bible/search-daemon.sock');
  const broken: string[] = [];
  const holds = (what: string, held: boolean) => {
    if (!held) broken.push(what);
  };
  const command = (program: string, args: ReadonlyArray<string>, more: Environment = {}) =>
    ChildProcess.make(program, args, {
      cwd,
      env: { ...env, HOME: '.', ...more },
      extendEnv: false,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    });
  const said = (program: string, args: ReadonlyArray<string>, more: Environment = {}) =>
    spawner.string(command(program, args, more)).pipe(Effect.timeout('1 minute'));
  const listening = (wanted: boolean) =>
    fs.exists(socket).pipe(
      Effect.repeat({
        until: (there) => there === wanted,
        schedule: Schedule.spaced('20 millis'),
        times: 3000,
      }),
      Effect.map((there) => there === wanted),
    );
  /** Whether the daemon has loaded all it needs. A TypeScript daemon answers no one
   *  while it loads the model: 1.2 to 1.6 s with a new TMPDIR, since it puts
   *  onnxruntime there first. Either search waits 1.5 s for a daemon and then goes
   *  without, so one that is asked sooner may not be heard. */
  const warm = listening(true).pipe(
    Effect.andThen(
      spoken(socket, [WARM], 1).pipe(
        Effect.repeat({
          until: (lines) => lines.length > 0,
          schedule: Schedule.spaced('20 millis'),
          times: 500,
        }),
      ),
    ),
    Effect.map(([line = '']) => line.includes('"_tag":"ran"')),
  );
  /** A search that did not hear its daemon starts another, which must not outlive
   *  the law. */
  yield* Effect.addFinalizer(() =>
    fs.exists(socket).pipe(
      Effect.flatMap((there) => {
        if (!there) return Effect.void;
        return Effect.andThen(spoken(socket, [SHUTDOWN], 1), listening(false));
      }),
      Effect.ignore,
    ),
  );
  const off = { BIBLE_SEARCH_DAEMON: 'off' };
  /** Without a model only a daemon can say what a query means. */
  const asking = { BIBLE_MODEL_CACHE: '/nonexistent' };

  const meant = yield* said(alone, MEANT, off);
  holds('the meaning was not searched', meant.includes('"_tag": "ran"'));
  const unable = yield* said(alone, MEANT, { ...off, ...asking });
  holds('a search without a model has vectors', !unable.includes('"_tag": "ran"'));

  const replies: Array<ReadonlyArray<string>> = [];
  for (const { named, program, other } of [
    { named: 'TypeScript', program: typescript, other: alone },
    { named: 'Ergo', program: alone, other: typescript },
  ]) {
    yield* Effect.scoped(
      Effect.gen(function* () {
        const daemon = yield* spawner.spawn(command(program, ['egw', 'daemon']));
        holds(`the ${named} daemon does not get warm`, yield* warm);
        for (const [client, asked] of [
          ['TypeScript', typescript],
          ['Ergo', alone],
        ] as const) {
          const answer = yield* said(asked, MEANT, asking);
          holds(
            `the ${client} search does not hear the ${named} daemon`,
            answer.includes('"_tag": "ran"'),
          );
          holds(`the ${named} daemon tells the ${client} search another answer`, answer === meant);
        }
        const many = yield* Effect.forEach(Arr.range(1, 8), () => said(alone, MEANT, asking), {
          concurrency: 8,
        });
        holds(
          `the ${named} daemon fails eight at once`,
          many.every((answer) => answer === meant),
        );
        replies.push(yield* spoken(socket, FRAMES, 4));
        const stopped = yield* said(other, ['egw', 'daemon', '--stop']);
        holds(
          `the ${named} daemon was not stopped`,
          stopped === `Search daemon (pid ${Number(daemon.pid)}) asked to exit.\n`,
        );
        const code = yield* daemon.exitCode.pipe(Effect.timeout('1 minute'));
        holds(`the ${named} daemon ended with ${Number(code)}`, Number(code) === 0);
      }),
    );
  }
  const [theirs = [], ours = []] = replies;
  holds(
    `the daemons answer the same lines otherwise: ${theirs.join(' ')} and ${ours.join(' ')}`,
    theirs.length === 4 && theirs.join('\n') === ours.join('\n'),
  );

  yield* fs.remove(socket, { force: true });
  holds('the search that starts a daemon', (yield* said(alone, MEANT)) === meant);
  holds('a search starts no daemon that gets warm', yield* warm);
  holds('the started daemon does not answer', (yield* said(alone, MEANT, asking)) === meant);
  yield* said(alone, ['egw', 'daemon', '--stop']);
  holds('the started daemon stays', yield* listening(false));

  yield* Effect.scoped(
    Effect.gen(function* () {
      const daemon = yield* spawner.spawn(command(alone, ['egw', 'daemon']));
      yield* listening(true);
      yield* daemon.kill().pipe(Effect.ignore);
      holds('a daemon that is ended leaves its socket', yield* listening(false));
    }),
  );

  const order = (text: string) =>
    Arr.sort(text.match(/"paragraphId": "[^"]*"/g) ?? [], Order.String);
  const tied = ['egw', 'search', ...TIED, '--json', '--scope=all', '--apparatus', '--limit=5000'];
  const one = order(yield* said(typescript, tied, off));
  const two = order(yield* said(alone, tied, off));
  holds(
    'words in most paragraphs find other paragraphs',
    one.length > 100 && one.join('\n') === two.join('\n'),
  );

  const remote = ['egw', 'search', 'grace', '--remote', '--lang', 'es', '--limit=3', '--json'];
  const handed = yield* said(handing, remote);
  holds(`--remote is not handed on: ${handed}`, handed === `handed: ${remote.join(' ')}\n`);
  const refused = yield* spawner.exitCode(command(handing, remote));
  holds('the status of --remote', Number(refused) === 3);
  return broken;
});

const law = Effect.fn('law')(function* (input: { readonly binary: Option.Option<string> }) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const base = yield* root;
  const dir = yield* fs.makeTempDirectoryScoped({
    directory: '/private/tmp',
    prefix: 'manna-egws-',
  });
  const built = yield* Option.match(input.binary, {
    onSome: (binary) => Effect.succeed(path.resolve(base, binary)),
    onNone: () =>
      Effect.gen(function* () {
        const ergo = yield* compiler(base, dir);
        const program = path.join(dir, 'manna-ergo');
        yield* builder(ergo, path.join(base, 'ergo'), dir).ship('manna', program);
        yield* run(['bun', 'run', '--cwd', 'packages/cli', 'build'], { cwd: base });
        return program;
      }),
  });
  const made = yield* programs(dir, built);
  const ofRecords = yield* recorded(made.alone);
  const env = { PATH: '/usr/bin:/bin', TMPDIR: dir, NO_COLOR: '1', TERM: 'dumb' };
  const more = yield* makeHomes({ dir, env });
  const ofDaemons = yield* crossed(dir, { ...env, ...more }, made);
  const broken = [...ofRecords, ...ofDaemons];
  if (broken.length > 0) return yield* Unheld.make({ broken });
  yield* Console.log('EGW SEARCH EXIT: 0');
}, Effect.scoped);

/** Without a binary the law builds the pinned compiler (or takes ERGO's) and both
 *  programs, so that it runs in a fresh clone once packages are installed. */
const command = Command.make(
  'egw-search-law',
  { binary: Flag.String('binary').pipe(Flag.optional) },
  law,
).pipe(Command.withDescription('Hold manna egw search and manna egw daemon of Ergo'));

Command.run(command, { version: '1' }).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
