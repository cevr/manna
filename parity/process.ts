import { Effect, FileSystem, Predicate, Record, Schedule, Schema, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import type { Step, World } from './suite.ts';

/** What one command line gave. */
export const Result = Schema.Struct({
  out: Schema.String,
  err: Schema.String,
  code: Schema.Finite,
});

/** The status of a step whose processes a signal ended. */
const KILLED = -1;

/** A process outlived the command line that started it. */
class LeftRunning extends Schema.TaggedError<LeftRunning>()('LeftRunning', {
  args: Schema.Array(Schema.String),
  processes: Schema.Array(Schema.String),
}) {
  override get message() {
    return `${this.args.join(' ')} left running: ${this.processes.join('; ')}`;
  }
}

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

/** The live processes of a group. */
const groupOf = Effect.fn('groupOf')(function* (group: number) {
  const spawner = yield* ChildProcessSpawner;
  const table = yield* spawner.string(
    ChildProcess.make('ps', ['-eo', 'pgid=,stat=,comm='], { forceKillAfter: '5 seconds' }),
  );
  return table.split('\n').filter((line) => {
    const [id, state] = line.trim().split(/\s+/);
    return id === String(group) && state?.startsWith('Z') !== true;
  });
});

/** Runs one step in a process group of its own, which ends with the call. The
 *  world's folder reads as `$WORLD` in the output, since each run has its own,
 *  and `$WORLD` in a variable of the step is that folder. */
export const execute = Effect.fn('execute')(function* (
  [command, ...prefix]: readonly [string, ...ReadonlyArray<string>],
  step: Step,
  { dir, env }: World,
) {
  const spawner = yield* ChildProcessSpawner;
  const fs = yield* FileSystem.FileSystem;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, [...prefix, ...step.args], {
      cwd: `${dir}/work`,
      env: {
        ...env,
        ...Record.map(step.env ?? {}, (value) => value.replaceAll('$WORLD', dir)),
      },
      extendEnv: false,
      detached: true,
      stdin: Stream.make(new TextEncoder().encode(step.stdin ?? '')),
      forceKillAfter: '5 seconds',
    }),
  );
  if (Predicate.isNotUndefined(step.killed)) {
    const file = `${dir}/${step.killed}`;
    yield* Effect.forkScoped(
      fs.exists(file).pipe(
        Effect.repeat({
          until: (there) => there,
          schedule: Schedule.spaced('20 millis'),
        }),
        Effect.andThen(
          spawner.exitCode(
            ChildProcess.make('kill', ['-s', 'KILL', `-${child.pid}`], {
              forceKillAfter: '1 second',
            }),
          ),
        ),
      ),
    );
  }
  const [out, err, code] = yield* Effect.all(
    [
      text(child.stdout),
      text(child.stderr),
      Effect.orElseSucceed(Effect.map(child.exitCode, Number), () => KILLED),
    ],
    { concurrency: 3 },
  ).pipe(Effect.timeout('2 minutes'));
  const processes = yield* groupOf(Number(child.pid));
  if (processes.length > 0) return yield* LeftRunning.make({ args: step.args, processes });
  return Result.make({
    out: out.replaceAll(dir, '$WORLD'),
    err: err.replaceAll(dir, '$WORLD'),
    code,
  });
}, Effect.scoped);
