#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Clock,
  Console,
  Effect,
  Equal,
  FileSystem,
  Option,
  Path,
  Ref,
  Schedule,
  Schema,
  Stream,
} from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { binaryFlag } from './flags.ts';
import { root } from './world.ts';

/** A line and the keys a person presses after it, each piece once the program
 *  has answered the one before. */
interface Play {
  readonly args: ReadonlyArray<string>;
  readonly keys: ReadonlyArray<string>;
  /** The terminal's width, or none for a pipe. */
  readonly columns?: number;
}

const [UP, DOWN, RIGHT, LEFT] = ['\x1b[A', '\x1b[B', '\x1b[C', '\x1b[D'];
const [HOME, END, ESCAPE, ERASE] = ['\x1b[H', '\x1b[F', '\x1b', '\x7f'];

const PLAYS: ReadonlyArray<Play> = [
  { args: ['--wizard'], keys: ['jj\n'] },
  { args: ['--wizard'], keys: ['j', 'j', '\r', 'n', 'n', ESCAPE] },
  { args: ['--wizard', 'hymns'], keys: ['k', '\t', '\r', 'n', ESCAPE] },
  {
    args: ['--wizard', 'verse'],
    keys: [
      ...['n', 'y', 'kjj9x', ERASE, '-', '5', '\r', '1\r'],
      ...['John 3:16', LEFT + LEFT, 'é', ERASE, HOME, RIGHT, END, '\r', '\t\t\t', '\r'],
    ],
  },
  {
    args: ['--wizard', 'verse', '--json', 'x'],
    keys: ['y', 't', 'n', '0x', 'j', '\r', 'k', '\r', 'love', 'q', DOWN, '\r'],
  },
  { args: ['--log-level', 'none', '--wizard', 'concordance'], keys: ['\r', '\r', '\x04'] },
  { args: ['--wizard', 'check'], keys: ['yb', '\r', 'y', '\x03'] },
  { args: ['--wizard', 'hymns', 'get'], keys: ['y', 'y', '1', '\r', '\r'] },
  { args: ['--wizard', '--help'], keys: [] },
  { args: ['--wizard', '--no-wizard'], keys: [] },
  { args: ['--wizard=x'], keys: [] },
  { args: ['--wizard'], keys: ['k', 'j', 'k', 'k', ESCAPE], columns: 30 },
  {
    args: ['--wizard', 'verse'],
    keys: [
      ...['n', 'y', '-', '\r', '4', '\r', '2\r', 'John 3:16 John 3:16 John 3:16', LEFT, '\r'],
      ...['John 3:17\r', DOWN, UP, DOWN, '\r'],
    ],
    columns: 25,
  },
  { args: ['--wizard', 'concordance'], keys: ['n', '\x03'], columns: 100 },
  /** The bound is a year that moves. */
  { args: ['sabbath-school', 'fetch', '--year', '9999'], keys: [] },
  { args: ['--help'], keys: [], columns: 80 },
  { args: ['verse', '--nope'], keys: [], columns: 80 },
  { args: ['--version'], keys: [], columns: 80 },
];

/** A folder that is not there, given to an argument that takes one
 *  (ergo/arguments/DIFFERENCES.md). */
const REFUSED: Play = {
  args: ['--wizard', 'handbook', 'save'],
  keys: ['n', 'n', 'n', 'nothing-here\r', '\r'],
};

/** An answer as one text that a terminal does not act on. */
const spelled = ({ out, err, code }: Shown) => `${code} ${out}${err}`.replaceAll('\x1b', '^[');

/** The text around the first place where two differ. */
const around = (ours: string, theirs: string) => {
  const same = Array.from(ours).findIndex((unit, i) => unit !== theirs[i]);
  const from = Math.max(0, same - 60);
  return `${ours.slice(from, from + 200)} is not ${theirs.slice(from, from + 200)}`;
};

/** What went wrong, by the line it went wrong on. */
class WizardDiffers extends Schema.TaggedError<WizardDiffers>()('WizardDiffers', {
  what: Schema.Array(Schema.String),
}) {
  override get message() {
    return `WIZARD EXIT: 1\n${this.what.join('\n')}`;
  }
}

/** How long a program may say nothing before the next key is pressed. */
const QUIET = 250;
/** How long it may take to say something after a key that it might ignore. */
const SILENT = 1500;
const START = 8000;

/** All that a program showed, and how it ended. */
interface Shown {
  readonly out: string;
  readonly err: string;
  readonly code: number;
}

/** An empty home, and the hymnal that the checkout holds. */
interface Place {
  readonly home: string;
  readonly hymnal: string;
}

/** Plays the keys to a program and gives all that it showed. Its input ends once
 *  it has answered the last one: an Escape is one only after a silence. */
const play = Effect.fn('play')(function* (
  binary: string,
  { args, keys, columns }: Play,
  place: Place,
) {
  const spawner = yield* ChildProcessSpawner;
  const clock = yield* Clock.Clock;
  const shown = yield* Ref.make({ length: 0, at: yield* clock.currentTimeMillis });
  const answered = (since: number, patience: number) =>
    Effect.gen(function* () {
      const began = yield* clock.currentTimeMillis;
      yield* Effect.gen(function* () {
        const { length, at } = yield* Ref.get(shown);
        const now = yield* clock.currentTimeMillis;
        if (length > since) return now - at >= QUIET;
        return now - began >= patience;
      }).pipe(Effect.repeat({ until: (quiet) => quiet, schedule: Schedule.spaced('20 millis') }));
      return (yield* Ref.get(shown)).length;
    });
  const patience = (since: number) => {
    if (since < 0) return START;
    return SILENT;
  };
  const pressed = Stream.fromIterable([...keys, '']).pipe(
    Stream.mapAccumEffect(
      () => -1,
      (since: number, key) =>
        Effect.map(
          answered(Math.max(since, 0), patience(since)),
          (length) => [length, [new TextEncoder().encode(key)]] as const,
        ),
    ),
  );
  const line = Option.match(Option.fromUndefinedOr(columns), {
    onNone: () => [binary, ...args] as const,
    onSome: (width) =>
      [
        '/usr/bin/script',
        ...['-q', '/dev/null', '/bin/sh', '-c'],
        `stty cols ${width} rows 40; exec "$0" "$@"`,
        binary,
        ...args,
      ] as const,
  });
  const [command, ...rest] = line;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, rest, {
      cwd: place.home,
      env: {
        HOME: place.home,
        HYMNAL_DB_PATH: place.hymnal,
        PATH: '/usr/bin:/bin',
        TERM: 'xterm-256color',
      },
      extendEnv: false,
      stdin: pressed,
      forceKillAfter: '5 seconds',
    }),
  );
  const out = child.stdout.pipe(
    Stream.decodeText,
    Stream.tap((text) =>
      Effect.flatMap(clock.currentTimeMillis, (at) =>
        Ref.update(shown, ({ length }) => ({ length: length + text.length, at })),
      ),
    ),
    Stream.mkString,
  );
  const err = Stream.mkString(Stream.decodeText(child.stderr));
  const [stdout, stderr, code] = yield* Effect.all([out, err, child.exitCode], {
    concurrency: 3,
  }).pipe(Effect.timeout('60 seconds'));
  return { out: stdout, err: stderr, code: Number(code) };
}, Effect.scoped);

/** The stamp of a build, which each program has of its own. */
const unstamped = <A extends { readonly out: string }>(answer: A) => ({
  ...answer,
  out: answer.out.replace(/(manna\S* \S*v1\.0\.0 )\([0-9a-z]+\)/, '$1(build)'),
});

const law = Effect.fn('wizard')(function* ({ binary }: { readonly binary: string }) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const base = yield* root;
  const home = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-wizard-' });
  const place = { home, hymnal: path.join(base, 'packages/core/data/hymnal.db') };
  const original = path.join(base, 'packages/cli/bin/manna');
  const port = path.resolve(base, binary);
  const differing = yield* Effect.forEach(
    PLAYS,
    (each) =>
      Effect.gen(function* () {
        const ours = unstamped(yield* play(port, each, place));
        const theirs = unstamped(yield* play(original, each, place));
        if (Equal.equals(ours, theirs)) return [];
        return [`${each.args.join(' ')}: ${around(spelled(ours), spelled(theirs))}`];
      }),
    { concurrency: 4 },
  );
  const crashed = yield* play(original, REFUSED, place);
  const refused = yield* play(port, REFUSED, place);
  const what = differing.flat();
  if (crashed.code === 0 || !crashed.out.includes('InvalidValue')) {
    what.push(`the original no longer ends in a stack: ${spelled(crashed)}`);
  }
  if (refused.code !== 1 || !refused.err.includes('does not exist')) {
    what.push(`the port does not refuse a folder that is not there: ${spelled(refused)}`);
  }
  if (what.length > 0) return yield* WizardDiffers.make({ what });
  yield* Console.log(`WIZARD EXIT: 0 (${PLAYS.length} plays equal, one refused)`);
});

Command.make('wizard', { binary: binaryFlag }, law).pipe(
  Command.run({ version: '1' }),
  Effect.scoped,
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
