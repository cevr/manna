import { Effect, Schema, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

class Refused extends Schema.TaggedError<Refused>()('Refused', {
  line: Schema.String,
  code: Schema.Finite,
  said: Schema.String,
}) {
  override get message() {
    return `${this.line}: exit ${this.code}\n${this.said}`;
  }
}

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

interface Place {
  readonly cwd: string;
  /** Beside the caller's own variables, or in place of them all when `alone`. */
  readonly env?: Readonly<Record<string, string>>;
  readonly alone?: boolean;
}

/** What a command prints on its standard output. One that does not end with 0 is a failure. */
export const run = Effect.fn('run')(function* (
  [command, ...args]: readonly [string, ...ReadonlyArray<string>],
  { cwd, env = {}, alone = false }: Place,
) {
  const spawner = yield* ChildProcessSpawner;
  const child = yield* spawner.spawn(
    ChildProcess.make(command, args, {
      cwd,
      env,
      extendEnv: !alone,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  const [out, said, code] = yield* Effect.all(
    [text(child.stdout), text(child.stderr), child.exitCode],
    { concurrency: 3 },
  );
  if (Number(code) !== 0) {
    return yield* Refused.make({ line: [command, ...args].join(' '), code: Number(code), said });
  }
  return out;
}, Effect.scoped);
