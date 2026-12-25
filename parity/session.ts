import { Array as Arr, Effect, Equal, FileSystem, Order, Path } from 'effect';

import { execute, Result } from './process.ts';
import type { Session, Step, Suite } from './suite.ts';
import { worldFor } from './world.ts';

/** Everything under a folder by name: its mode, and a file's bytes, as text when
 *  they are that and in hexadecimal when not. A file that its owner may not read
 *  keeps its mode alone. */
const listed = Effect.fn('listed')(function* (folder: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const names = Arr.sort(yield* fs.readDirectory(folder, { recursive: true }), Order.String);
  const entries = yield* Effect.forEach(names, (name) =>
    Effect.gen(function* () {
      const { type, mode } = yield* fs.stat(path.join(folder, name));
      const head = `${(mode & 0o7777).toString(8)} ${type} ${name}`;
      if (type !== 'File' || (mode & 0o400) === 0) return head;
      const bytes = yield* fs.readFile(path.join(folder, name));
      const text = new TextDecoder().decode(bytes);
      const whole = Equal.equals(new TextEncoder().encode(text), bytes);
      if (whole) return `${head}\n${text}`;
      return `${head}\n${Buffer.from(bytes).toString('hex')}`;
    }),
  );
  return entries.join('\n--\n');
});

/** A failure's result without its wording: the TypeScript CLI logs it on stdout
 *  with the time and its own stack, and the port says `manna: …` on stderr. One that
 *  neither says so is left as it is, and differs. Bun's own line on a body that it
 *  cannot decode is wording too. */
const DECODING = /^Decompression error: \w+\n/m;
const failed = (result: typeof Result.Type): typeof Result.Type => {
  const logged = result.out.search(/^\[\d\d:\d\d:\d\d\.\d{3}\] ERROR \(#\d+\): /m);
  const said = result.err.search(/^manna: .+\n$/m);
  if (logged >= 0) {
    const err = result.err.replace(DECODING, '');
    return { ...result, out: result.out.slice(0, logged), err: `${err}(failed)\n` };
  }
  if (said < 0) return result;
  return { ...result, err: `${result.err.slice(0, said)}(failed)\n` };
};

const answered = (step: Step, result: typeof Result.Type) => {
  if (step.fails === true) return failed(result);
  return result;
};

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
      result: answered(step, result),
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
  const trees = yield* Effect.forEach(session.trees ?? [], (folder) =>
    Effect.map(listed(path.join(world.dir, folder)), (out) => ({
      key: `${session.name}:${folder}/`,
      args: ['the folder', folder],
      usage: false,
      result: Result.make({ out: out.replaceAll(world.dir, '$WORLD'), err: '', code: 0 }),
    })),
  );
  return [...steps, ...watched, ...trees];
}, Effect.scoped);
