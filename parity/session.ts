import { Database } from 'bun:sqlite';

import { Array as Arr, Clock, Effect, Option, Equal, FileSystem, Order, Path } from 'effect';

import { execute, Result } from './process.ts';
import { rowsOf } from './store-rows.ts';
import type { Session, Step, Suite, World } from './suite.ts';
import { worldFor } from './world.ts';

/** Everything under a folder by name: its mode, and a file's bytes, as text when
 *  they are that and in hexadecimal when not. A file that its owner may not read
 *  keeps its mode alone. */
const listed = Effect.fn('listed')(function* (folder: string, counted: (name: string) => boolean) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const all = yield* fs.readDirectory(folder, { recursive: true });
  const names = Arr.sort(all.filter(counted), Order.String);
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

/** The sha256 of a file, of a store's rows in the order of their keys, or nothing
 *  where there is no file. Two builds of SQLite lay the same rows out differently. */
export const digestOf = Effect.fn('digestOf')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  if (!(yield* fs.exists(file))) return '';
  const bytes = yield* fs.readFile(file);
  const sum = new Bun.CryptoHasher('sha256');
  if (!Buffer.from(bytes.subarray(0, 15)).equals(Buffer.from('SQLite format 3')))
    return sum.update(bytes).digest('hex');
  return yield* Effect.acquireUseRelease(
    Effect.sync(() => new Database(file)),
    (db) =>
      Effect.sync(() => {
        const tables = db
          .query<{ readonly name: string; readonly sql: string }, []>(
            "SELECT name, sql FROM sqlite_master WHERE type = 'table' ORDER BY name",
          )
          .all();
        for (const { name, sql } of tables) {
          sum.update(`${sql}\n`);
          for (const row of db.query(`SELECT * FROM "${name}" ORDER BY 1`).values())
            for (const cell of row) {
              let part = Buffer.from(String(cell));
              if (cell instanceof Uint8Array) part = Buffer.from(cell);
              sum.update(`${String(part.length)}:`).update(part);
            }
        }
        return sum.digest('hex');
      }),
    (db) => Effect.sync(() => db.close()),
  );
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

/** The log lines of a search, which the TypeScript CLI writes among its answer. */
const LOGGED = /^\[(?:info|warn)\] search\..*\n/gm;

/** The line of `--version` with the commit it was built from, which a record
 *  outlives; "dev", the stamp of a build that names none, is left and differs. */
const STAMPED = /^(manna v[\d.]+) \([\da-f]{7,40}\)$/m;

const answered = (step: Step, result: typeof Result.Type) => {
  if (step.fails === true) return failed(result);
  if (step.timed === true)
    return { ...result, out: result.out.replace(/ in \d+\.\d s /g, ' in T s ') };
  if (step.logs === true) {
    return {
      ...result,
      out: result.out.replace(LOGGED, ''),
      err: result.err.replace(LOGGED, ''),
    };
  }
  return { ...result, out: result.out.replace(STAMPED, '$1 (COMMIT)') };
};

/** Runs a session's steps in a fresh world, each as `run` does: each step's key
 *  and result, then each watched file's, whose text is its `out`. `counted` says
 *  which names of a folder that the session lists are the command's own doing. */
export const runSessionBy = Effect.fn('runSessionBy')(function* <E, R>(
  suite: Suite,
  session: Session,
  run: (step: Step, world: World) => Effect.Effect<typeof Result.Type, E, R>,
  counted: (name: string) => boolean = () => true,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const world = yield* worldFor(suite, session.name);
  const began = yield* Clock.currentTimeMillis;
  yield* Effect.forEach(Object.entries(session.files ?? {}), ([name, text]) =>
    Effect.andThen(
      fs.makeDirectory(path.dirname(path.join(world.dir, name)), { recursive: true }),
      fs.writeFileString(path.join(world.dir, name), text),
    ),
  );
  const steps = yield* Effect.forEach(session.steps, (step, index) =>
    Effect.map(run(step, world), (result) => ({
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
    Effect.map(listed(path.join(world.dir, folder), counted), (out) => ({
      key: `${session.name}:${folder}/`,
      args: ['the folder', folder],
      usage: false,
      result: Result.make({ out: out.replaceAll(world.dir, '$WORLD'), err: '', code: 0 }),
    })),
  );
  const digests = yield* Effect.forEach(session.digests ?? [], (file) =>
    Effect.map(digestOf(path.join(world.dir, file)), (out) => ({
      key: `${session.name}:${file}`,
      args: ['the digest', file],
      usage: false,
      result: Result.make({ out, err: '', code: 0 }),
    })),
  );
  const databases = yield* Effect.forEach(session.databases ?? [], (file) =>
    Effect.map(rowsOf(path.join(world.dir, file), began), (out) => ({
      key: `${session.name}:${file}`,
      args: ['the store', file],
      usage: false,
      result: Result.make({ out: out.replaceAll(world.dir, '$WORLD'), err: '', code: 0 }),
    })),
  );
  const tokens = yield* Effect.forEach(
    Option.toArray(Option.fromUndefinedOr(session.tokens)),
    (file) =>
      fs.readFileString(path.join(world.dir, file)).pipe(
        Effect.catchReason('PlatformError', 'NotFound', () => Effect.succeed('')),
        Effect.map((text) => ({
          key: `${session.name}:${file}`,
          args: ['the token', file],
          usage: false,
          result: Result.make({ out: fromStart(text, began), err: '', code: 0 }),
        })),
      ),
  );
  return [...steps, ...watched, ...trees, ...digests, ...databases, ...tokens];
}, Effect.scoped);

/** A token's file with its expiry as whole minutes after `began`. */
const fromStart = (text: string, began: number): string =>
  text.replace(/"expiresAt":(\d{13})\b/, (kept, at: string) => {
    const minutes = Math.floor((Number(at) - began) / 60_000);
    if (minutes > 24 * 60) return kept;
    return `"expiresAt":"${minutes} minutes"`;
  });

/** Runs a session's steps on `program`, as `runSessionBy` does. */
export const runSession = (
  suite: Suite,
  session: Session,
  program: readonly [string, ...ReadonlyArray<string>],
) => runSessionBy(suite, session, (step, world) => execute(program, step, world));
