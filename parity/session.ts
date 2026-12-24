import { Effect, FileSystem, Path } from 'effect';

import { execute, Result } from './process.ts';
import type { Session, Suite } from './suite.ts';
import { worldFor } from './world.ts';

/** Runs a session's steps on `program` in a fresh world: each step's key and
 *  result, then each watched file's, whose text is its `out`. */
export const runSession = Effect.fn('runSession')(function* (
  suite: Suite,
  session: Session,
  program: readonly [string, ...ReadonlyArray<string>],
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const world = yield* worldFor(suite);
  const steps = yield* Effect.forEach(session.steps, (step, index) =>
    Effect.map(execute(program, step, world), (result) => ({
      key: `${session.name}#${index}`,
      args: step.args,
      usage: step.usage === true,
      result,
    })),
  );
  const watched = yield* Effect.forEach(session.watch ?? [], (file) =>
    fs.readFileString(path.join(world.dir, file)).pipe(
      Effect.catchReason('PlatformError', 'NotFound', () => Effect.succeed('')),
      Effect.map((out) => ({
        key: `${session.name}:${file}`,
        args: ['the file', file],
        usage: false,
        result: Result.make({ out: out.replaceAll(world.dir, '$WORLD'), err: '', code: 0 }),
      })),
    ),
  );
  return [...steps, ...watched];
}, Effect.scoped);
