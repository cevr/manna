/**
 * One's dev server for the One 3 app, run until the scope ends. It takes its
 * own free port and says which: a port found free beforehand can be another
 * process's by the time the server asks for it. What is waited on is the line
 * it prints, and a server that ends before printing it fails the wait at once
 * with what it said.
 */

import { Deferred, Effect, FileSystem, Option, Stream } from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { StepFailed } from './phone';

/** How many of the server's last lines a failure tells. */
const TOLD = 8;

/** A running command, as its output is waited on. */
export interface Said {
  /** What `wanted` first matched in a whole line, waited on for 2 minutes at most. */
  readonly said: (wanted: RegExp) => Effect.Effect<RegExpExecArray, StepFailed>;
}

/** A command run until the scope ends, its output kept in `log` and waited on by the line. */
export const saying = Effect.fn('One3.saying')(function* (
  command: string,
  args: ReadonlyArray<string>,
  cwd: string,
  log: string,
) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const fs = yield* FileSystem.FileSystem;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, args, { cwd, extendEnv: true, forceKillAfter: '5 seconds' }),
  );
  const lines: Array<string> = [];
  const waits = new Set<() => void>();
  const ended = yield* Deferred.make<void>();
  const tell = () => {
    for (const wait of waits) wait();
  };
  yield* Effect.forkScoped(
    child.all.pipe(
      Stream.decodeText(),
      Stream.splitLines,
      Stream.tap((line) =>
        Effect.sync(() => {
          lines.push(line);
          tell();
        }),
      ),
      Stream.map((line) => `${line}\n`),
      Stream.encodeText,
      (text) => Stream.run(text, fs.sink(log)),
      Effect.ensuring(Deferred.complete(ended, Effect.void)),
    ),
  );
  const failed = (why: string) =>
    Effect.failSync(() =>
      StepFailed.make({
        message: `${command} ${why}; it said: ${lines.slice(-TOLD).join(' | ') || 'nothing'}`,
      }),
    );
  const said: Said['said'] = (wanted) => {
    const matched = () =>
      lines.reduce<Option.Option<RegExpExecArray>>(
        (found, line) => Option.orElse(found, () => Option.fromNullishOr(wanted.exec(line))),
        Option.none(),
      );
    const printed = Effect.callback<RegExpExecArray>((resume) => {
      const wait = () => {
        Option.map(matched(), (match) => resume(Effect.succeed(match)));
      };
      waits.add(wait);
      wait();
      return Effect.sync(() => waits.delete(wait));
    });
    const over = Deferred.await(ended).pipe(
      Effect.andThen(
        Effect.suspend(() =>
          Option.match(matched(), {
            onNone: () => failed(`ended before it said ${wanted}`),
            onSome: Effect.succeed,
          }),
        ),
      ),
    );
    return Effect.raceFirst(printed, over).pipe(
      Effect.timeoutOrElse({
        duration: '2 minutes',
        orElse: () => failed(`has not said ${wanted} in 2 minutes`),
      }),
    );
  };
  return { said } satisfies Said;
});

/** One's dev server for the app in `root`, on the port it took: for the web, which Peach reads, or for the simulator `device`, built by Xcode and opened there. */
export const devServer = Effect.fn('One3.devServer')(function* (
  root: string,
  log: string,
  device: Option.Option<string>,
) {
  const scripts = `${root}/../hymnal/scripts`;
  const dev = [`${scripts}/one3-bin.sh`, 'dev', '--port', '0'];
  const args = Option.match(device, {
    onNone: () => dev,
    onSome: (udid) => [
      ...[`${scripts}/one3-xcode.sh`, 'sh', ...dev],
      ...['--target', 'ios-simulator', '--device', udid],
    ],
  });
  const server = yield* saying('sh', args, `${root}/app-one3`, log);
  const [, port = ''] = yield* server.said(/^http:\/\/127\.0\.0\.1:(\d+)\/$/);
  return { ...server, port };
});
