import { Effect, FileSystem, Path, Schema } from 'effect';
import type * as PlatformError from 'effect/PlatformError';
import type { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';
import type * as Scope from 'effect/Scope';

/** One command line of the CLI. Of a `usage` step only the exit status
 *  and a non-empty stderr are compared: its text may hold the time, a stack or this
 *  machine's paths; suites/lines.ts holds the help and refusals of every command. A `fails` step ends in a failure that each CLI words in its own way
 *  (`failed` in session.ts): all that it printed before that is compared. A `logs`
 *  step of the TypeScript CLI writes its search's log among its answer, which the
 *  port does not (ergo/search/DIFFERENCES.md): those lines are not compared. */
export interface Step {
  readonly args: ReadonlyArray<string>;
  readonly stdin?: string;
  readonly env?: Environment;
  readonly usage?: boolean;
  readonly fails?: boolean;
  readonly logs?: boolean;
  /** It says how many seconds it took, which are not compared. */
  readonly timed?: boolean;
  /** A file under the world: once it is there, the step's processes are killed. */
  readonly killed?: string;
}

/** Environment variables, or files, by name. */
export type Environment = Readonly<{ [name: string]: string }>;

/** Steps that share one scratch world, in order. `watch` names files under the
 *  world whose text at the session's end is compared too, such as
 *  `home/host-calls.log`, what the fake `osascript` was asked. `trees` names
 *  folders of which every name, mode and byte is. `digests` names files too large
 *  for a record, of which the sha256 is: of a store of SQLite, of its rows. */
export interface Session {
  readonly name: string;
  readonly steps: ReadonlyArray<Step>;
  readonly watch?: ReadonlyArray<string>;
  readonly trees?: ReadonlyArray<string>;
  readonly digests?: ReadonlyArray<string>;
  /** Paragraph stores under the world, whose tables, rows and side files are
   *  compared (store-rows.ts). */
  readonly databases?: ReadonlyArray<string>;
  /** A file of the CLI's token: compared with its expiry as minutes after the
   *  session's start. */
  readonly tokens?: string;
  /** Text files of this session, written under the world before its first step. */
  readonly files?: Environment;
}

/** The scratch folder a session runs in. */
export interface World {
  readonly dir: string;
  readonly env: Environment;
}

/** The named ways `mutate.ts` damages a candidate. */
export const Mutant = Schema.Literals([
  'none',
  'drop-newline',
  'swap-status',
  'reorder-keys',
  'drop-stderr',
  'empty',
  'reorder-arguments',
]);

/** One parity case, the `suite` export of `suites/<name>.ts`. */
export interface Suite {
  /** Store files read in place, by the variable that names each to the CLI,
   *  from the repository's root. */
  readonly stores: Environment;
  /** Files of the installed `~/.bible` cloned into the world's own. */
  readonly home?: ReadonlyArray<string>;
  /** The program runs with no `data` folder beside it. */
  readonly bare?: boolean;
  /** Text files written into the working directory, by path. */
  readonly files?: Environment;
  /** Work before a session's first step, such as a server that replays recorded
   *  answers to the session of that name; it gives variables for the CLI and is released after the session. */
  readonly setup?: (
    world: World,
    session: string,
  ) => Effect.Effect<
    Environment,
    PlatformError.PlatformError,
    ChildProcessSpawner | FileSystem.FileSystem | Path.Path | Scope.Scope
  >;
  /** The mutants a run of this suite must catch. */
  readonly mutants: ReadonlyArray<typeof Mutant.Type>;
  readonly sessions: (seed: number) => ReadonlyArray<Session>;
}

/** A step of these arguments. */
export const step = (...args: ReadonlyArray<string>): Step => ({ args });

/** A linear congruential generator: a seed replays the same corpus anywhere. */
export const generator = (seed: number) => {
  let state = seed >>> 0;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };
  const pick = <T>(first: T, ...rest: ReadonlyArray<T>): T => {
    const at = next() % (rest.length + 1);
    return rest[at - 1] ?? first;
  };
  return { next, pick };
};

/** No suite file has this name. */
class NoSuite extends Schema.TaggedError<NoSuite>()('NoSuite', {
  name: Schema.String,
  known: Schema.Array(Schema.String),
}) {
  override get message() {
    return `no suite ${this.name}: parity/suites holds ${this.known.join(', ')}`;
  }
}

/** The suite in `suites/<name>.ts`. */
export const suiteNamed = Effect.fn('suiteNamed')(function* (name: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = path.join(import.meta.dir, 'suites');
  const known = (yield* fs.readDirectory(folder)).map((file) => path.basename(file, '.ts'));
  if (!known.includes(name)) return yield* NoSuite.make({ name, known });
  const loaded: { readonly suite: Suite } = yield* Effect.promise(
    () => import(path.join(folder, `${name}.ts`)),
  );
  return loaded.suite;
});
