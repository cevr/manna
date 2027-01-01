/* oxlint-disable effect/noGlobals -- a host boundary: it asks Bun for a free port and the dev server for its first page. */

/**
 * Peach's phone: the One 3 dev server on a free port and one headless Peach
 * simulator over it, silent, with a storage of its own, both ended with the
 * scope. It is asked through the `peach` command alone.
 */

import {
  Array as Arr,
  Duration,
  Effect,
  FileSystem,
  Option,
  Path,
  Schedule,
  Schema,
  Stream,
} from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { succeed } from '@manna/sim/tools';

import { type Phone, pictureOf, StepFailed } from './phone';

/** The width of Peach's phone, in points. */
const POINTS = 402;

/** What joins two phases of one finger. */
const THEN = ['--then'] as const;

const WAIT = Duration.minutes(3);

/** Peach kept to this run: it reports nothing, opens no window and sets nothing up. */
const QUIET = {
  DO_NOT_TRACK: '1',
  PEACH_NO_MODIFY_PATH: '1',
  PEACH_NO_OPEN: '1',
  PEACH_NO_SETUP: '1',
  PEACH_UPDATE_CHECK: 'off',
} as const;

/** The app under test, as Peach's own home screen names it. */
const GUEST = 'connect';

/** How long Peach's shell is given to settle, in milliseconds. */
const SETTLE = '1000';

/** The largest accessibility text size against the usual one, as Peach names it. */
const LARGEST = 3.571;

const Nodes = Schema.fromJsonString(
  Schema.Array(
    Schema.Struct({
      role: Schema.String,
      label: Schema.NullishOr(Schema.String),
      position: Schema.Struct({ x: Schema.Finite, y: Schema.Finite }),
      size: Schema.Struct({ w: Schema.Finite, h: Schema.Finite }),
    }),
  ),
);

/** A move of a finger already down: after `wait` seconds, to `dx`, `dy` from where it landed. */
export interface Move {
  readonly wait: number;
  readonly dx: number;
  readonly dy: number;
}

const freePort = Effect.sync(() => {
  const server = Bun.serve({ port: 0, fetch: () => new Response() });
  const { port } = server;
  void server.stop(true);
  return String(port);
});

/** A drag of a finger up the screen by `by` points, held at its end so nothing glides on. */
export const up = (by: number): ReadonlyArray<Move> => [
  { wait: 0.05, dx: 0, dy: -by / 4 },
  { wait: 0.05, dx: 0, dy: -by },
  { wait: 0.3, dx: 0, dy: -by },
];

/** Peach's phone over the app in `root`, its screenshots and the server's log in `out`. */
export const peachOn = Effect.fn('One3.peach')(function* (root: string, out: string) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const tool = <A>(use: Effect.Effect<A, unknown, ChildProcessSpawner.ChildProcessSpawner>) =>
    use.pipe(
      Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Effect.mapError((error) => StepFailed.make({ message: String(error) })),
    );
  const app = path.join(root, 'app-one3');
  const peach = (args: ReadonlyArray<string>) =>
    tool(succeed('peach', args, WAIT, { cwd: app, env: QUIET }));

  const port = yield* freePort;
  const server = yield* spawner.spawn(
    ChildProcess.make(
      'sh',
      [path.join(root, '../hymnal/scripts/one3-bin.sh'), 'dev', '--port', port],
      { cwd: app, forceKillAfter: '5 seconds' },
    ),
  );
  yield* Effect.forkScoped(server.all.pipe((log) => Stream.run(log, fs.sink(`${out}/dev.log`))));
  yield* Effect.tryPromise({
    try: () => fetch(`http://127.0.0.1:${port}/`),
    catch: () => StepFailed.make({ message: `the dev server never answered: see ${out}/dev.log` }),
  }).pipe(Effect.retry({ times: 240, schedule: Schedule.spaced('500 millis') }));

  const profile = `heartseed-one3-${port}`;
  const sim = yield* Effect.acquireRelease(
    peach([
      'open',
      port,
      '--headless',
      '--new',
      '--storage-profile',
      profile,
      '--project-root',
      app,
      '--no-describe',
    ]).pipe(
      Effect.flatMap((said) =>
        Option.fromUndefinedOr(/current sim: ([0-9a-f-]{36})/.exec(said)?.[1]).pipe(
          Effect.fromOption,
          Effect.mapError(() => StepFailed.make({ message: `peach opened no phone: ${said}` })),
        ),
      ),
    ),
    (id) =>
      peach(['close', id]).pipe(
        Effect.andThen(peach(['storage', 'profile', 'delete', profile])),
        Effect.ignore,
      ),
  );
  const on = (...args: ReadonlyArray<string>) => peach([...args, '--sim', sim]);
  /** What a read answers, without the lines Peach puts before it on where it asked. */
  const read = (...args: ReadonlyArray<string>) =>
    Effect.map(on(...args), (said) =>
      said
        .split('\n')
        .filter((line) => !line.startsWith('  →'))
        .join('\n')
        .trim(),
    );
  const drawn = Effect.andThen(on('wait', 'ready', '--painted'), on('shell', 'silent'));
  const reload = Effect.andThen(on('do', 'reload'), drawn);

  const phone: Phone<StepFailed> = {
    launch: ({ store, scheme, text }) =>
      Effect.gen(function* () {
        yield* on('storage', 'clear');
        yield* Effect.forEach(Object.entries(store), ([key, value]) =>
          on('storage', 'set', 'heartseed', key, value),
        );
        const size = (text === 'largest' && LARGEST) || 1;
        yield* on('settings', '--theme', scheme, '--font-size', String(size));
        yield* reload;
      }).pipe(Effect.asVoid),
    relaunch: Effect.asVoid(reload),
    away: Effect.asVoid(on('shell', 'home', SETTLE)),
    back: Effect.asVoid(on('shell', 'launch', GUEST, SETTLE)),
    seen: read('get', 'a11y', '--json').pipe(
      Effect.map((said) => said.slice(Math.max(said.indexOf('['), 0)) || '[]'),
      Effect.flatMap(Schema.decodeEffect(Nodes)),
      Effect.retry({ times: 20, schedule: Schedule.spaced('250 millis') }),
      Effect.mapError((error) =>
        StepFailed.make({ message: `the screen cannot be read: ${String(error)}` }),
      ),
      Effect.map(
        Arr.map(({ role, label, position, size }) => ({
          role,
          label: label ?? '',
          ...position,
          width: size.w,
          height: size.h,
        })),
      ),
    ),
    tap: (x, y) => Effect.asVoid(on('do', 'tap', String(x), String(y))),
    stored: (key) =>
      read('storage', 'get', 'heartseed', key).pipe(
        Effect.option,
        Effect.map(Option.filter((value) => value !== '')),
      ),
    picture: (name) =>
      Effect.gen(function* () {
        const file = `${out}/${name}.png`;
        yield* on('screenshot', '--output', file);
        return yield* pictureOf(file, POINTS);
      }),
  };

  /** A finger landed at `x`, `y`, moved through `moves` and lifted where the last one left it. */
  const touch = (x: number, y: number, moves: ReadonlyArray<Move>) => {
    const last = Option.getOrElse(Arr.last(moves), () => ({ wait: 0, dx: 0, dy: 0 }));
    const at = (phase: string, { dx, dy }: Move) => [
      'touch',
      phase,
      String(Math.round(x + dx)),
      String(Math.round(y + dy)),
    ];
    return Effect.asVoid(
      on(
        'do',
        ...at('down', { wait: 0, dx: 0, dy: 0 }),
        ...moves.flatMap((move) => [
          ...THEN,
          'sleep',
          String(move.wait),
          ...THEN,
          ...at('move', move),
        ]),
        ...THEN,
        ...at('up', last),
      ),
    );
  };

  return {
    ...phone,
    touch,
    /** `use` while a finger lies still at `x`, `y`; the finger is then dragged off, so nothing is pressed. */
    holding: <A>(x: number, y: number, use: Effect.Effect<A, StepFailed>) =>
      Effect.map(
        Effect.all([Effect.delay(use, '1 second'), touch(x, y, [{ wait: 4, dx: 0, dy: 60 }])], {
          concurrency: 2,
        }),
        ([seen]) => seen,
      ),
    /** The phone's own appearance changed while the app runs. */
    scheme: (scheme: 'light' | 'dark') => Effect.asVoid(on('settings', '--theme', scheme)),
    /** Opens a page of the app by its link. */
    open: (page: string) => Effect.asVoid(on('open', `heartseed://${page}`)),
  };
});

/** Peach's phone, as the steps ask it. */
export type Peach = Effect.Success<ReturnType<typeof peachOn>>;
