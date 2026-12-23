import { Clock, Console, Duration, Effect, FileSystem, Option, Path, Ref, Schema } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { type Ended, type Held, HUNG, parseRows, type Row, step, treeOf } from './poll.ts';

/** A gate test task alive past this is a hang: 60 times a part's 1 s budget alone. */
export const TASK_BOUND_MS = 60_000;

/** How often the gate's watchdog reads the process table. */
export const POLL_MS = 1_000;

/**
 * A task of `bun run test:slow` alive past this is a hang: over twice its
 * slowest task, chart1844's `test:slow`, which takes 25 min alone.
 */
export const SLOW_TASK_BOUND_MS = 60 * 60_000;

/** How often the slow suite's watchdog reads the process table. */
export const SLOW_POLL_MS = 10_000;

/** The bun test workers a Heartseed part runs (`--parallel=3`), the most of any unit-test task. */
const WORKERS_PER_TASK = 3;

/**
 * Turbo's concurrency for the gate's tests on `cores` cores: as many tasks
 * as keep their workers within the cores, and at least one.
 */
export const share = (cores: number) => Math.max(1, Math.floor(cores / WORKERS_PER_TASK));

/** The gate's test command on `cores` cores: every workspace's unit tests at the share. */
export const gateTestsCommand = (cores: number): readonly [string, ...string[]] => [
  'node_modules/.bin/turbo',
  'run',
  'test',
  '--output-logs=errors-only',
  '--ui=stream',
  `--concurrency=${share(cores)}`,
];

/** A command the watchdog runs, where, its bound and how often it polls. */
interface Bounded {
  readonly command: readonly [string, ...string[]];
  readonly cwd: string;
  readonly boundMs: number;
  readonly pollMs: number;
}

/** The process table now, by `ps`. */
const table = Effect.flatMap(ChildProcessSpawner, (spawner) =>
  spawner.string(
    ChildProcess.make('ps', ['-A', '-o', 'pid=', '-o', 'ppid=', '-o', 'args='], {
      forceKillAfter: '2 seconds',
    }),
  ),
).pipe(Effect.map(parseRows));

/** What a run does at a poll: some text ends the run with 124, none goes on. */
type AtPoll<E, R> = (
  polled: ReturnType<typeof step>,
  rows: ReadonlyArray<Row>,
) => Effect.Effect<Option.Option<string>, E, R>;

/**
 * Runs `command` in a process group of its own and reads the process table
 * every `pollMs`, until it ends or `atPoll` ends it. The scope's close ends
 * the group (SIGTERM, then SIGKILL after 3 s), on either end and on
 * interruption.
 */
const watched = <E, R>(options: Bounded, atPoll: AtPoll<E, R>) =>
  Effect.scoped(
    Effect.gen(function* () {
      const spawner = yield* ChildProcessSpawner;
      const [program, ...args] = options.command;
      const handle = yield* spawner.spawn(
        ChildProcess.make(program, args, {
          cwd: options.cwd,
          stdout: 'inherit',
          stderr: 'inherit',
          forceKillAfter: '3 seconds',
        }),
      );
      const root = Number(handle.pid);
      const watch = (
        held: ReadonlyMap<number, Held>,
      ): Effect.Effect<string, E | Effect.Error<typeof table>, R | ChildProcessSpawner> =>
        Effect.gen(function* () {
          yield* Effect.sleep(Duration.millis(options.pollMs));
          const rows = yield* table;
          const now = yield* Clock.currentTimeMillis;
          const polled = step(held, rows, root, now, options.boundMs);
          return yield* Option.match(yield* atPoll(polled, rows), {
            onNone: () => watch(polled.held),
            onSome: Effect.succeed,
          });
        });
      return yield* Effect.raceFirst(
        handle.exitCode.pipe(
          Effect.map((code): Ended => ({ code: Number(code), over: Option.none() })),
        ),
        watch(new Map()).pipe(
          Effect.map((over): Ended => ({ code: HUNG, over: Option.some(over) })),
        ),
      );
    }),
  );

/**
 * Runs `command` under the watchdog. When a descendant but turbo has lived
 * past `boundMs`, the run ends with 124 and names it; else it ends with the
 * command's code.
 */
export const runBounded = (options: Bounded) =>
  watched(options, ({ over }) => Effect.succeed(over));

const Named = Schema.fromJsonString(Schema.Struct({ name: Schema.String }));

/**
 * A turbo task's `<workspace>#<task>`: the name in the `package.json` of
 * the folder its `bun run <task>` runs in, or its arguments where either
 * cannot be read.
 */
const nameOf = (task: Row) =>
  Effect.gen(function* () {
    const spawner = yield* ChildProcessSpawner;
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const open = yield* spawner.string(
      ChildProcess.make('lsof', ['-a', '-d', 'cwd', '-p', String(task.pid), '-Fn'], {
        forceKillAfter: '2 seconds',
      }),
    );
    const cwd = yield* Effect.fromNullishOr(/^n(.+)$/mu.exec(open)?.[1]);
    const script = yield* Effect.fromNullishOr(/\srun\s+(\S+)/u.exec(task.args)?.[1]);
    const { name } = yield* fs
      .readFileString(path.join(cwd, 'package.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(Named)));
    return `${name}#${script}`;
  }).pipe(Effect.orElseSucceed(() => task.args));

/** Sends a signal to each of `rows`; one already gone, or no row at all, is no failure. */
const signal = (name: 'TERM' | 'KILL', rows: ReadonlyArray<Row>) =>
  Effect.flatMap(ChildProcessSpawner, (spawner) =>
    spawner.exitCode(
      ChildProcess.make('kill', [`-${name}`, ...rows.map((row) => String(row.pid))], {
        stderr: 'ignore',
        forceKillAfter: '2 seconds',
      }),
    ),
  );

/** Which of `rows` are still in the table under the same arguments. */
const aliveOf = (rows: ReadonlyArray<Row>) =>
  Effect.map(table, (now) => {
    const args = new Map(now.map((row) => [row.pid, row.args]));
    return rows.filter((row) => args.get(row.pid) === row.args);
  });

/** Ends a task and every process under it: SIGTERM, then SIGKILL to what is left after `graceMs`. */
const endTask = (rows: ReadonlyArray<Row>, task: Row, graceMs: number) =>
  Effect.gen(function* () {
    const tree = treeOf(rows, task.pid);
    yield* signal('TERM', tree);
    yield* Effect.sleep(Duration.millis(graceMs));
    yield* signal('KILL', yield* aliveOf(tree));
  });

/**
 * Runs `command`, a `turbo run`, under the watchdog. A task alive past
 * `boundMs` is named on stderr and ended, and the run goes on to its other
 * tasks; a run that ended a task ends with 124 and names each.
 */
export const runTasksBounded = (options: Bounded & { readonly graceMs: number }) =>
  Effect.gen(function* () {
    const named = yield* Ref.make<ReadonlyArray<string>>([]);
    const ended = yield* watched(options, ({ tasks }, rows) =>
      Effect.forEach(
        tasks,
        (task) =>
          Effect.gen(function* () {
            const line = `${yield* nameOf(task)} alive past ${options.boundMs / 60_000} min`;
            yield* Ref.update(named, (lines) => [...lines, line]);
            yield* Console.error(`test:slow: ${line}`);
            yield* endTask(rows, task, options.graceMs);
          }),
        { discard: true },
      ).pipe(Effect.uninterruptible, Effect.as(Option.none())),
    );
    const lines = yield* Ref.get(named);
    return Option.match(
      Option.liftPredicate(lines, (all) => all.length > 0),
      {
        onNone: () => ended,
        onSome: (all): Ended => ({ code: HUNG, over: Option.some(all.join('\n')) }),
      },
    );
  });
