#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, Equal, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { STARTED, watchPrograms } from './find-world.ts';
import { killed, switched } from './installed-swap.ts';
import {
  asInstalled,
  checkoutAt,
  install,
  INSTALLED,
  type Original,
  shell,
} from './installed-world.ts';
import { execute } from './process.ts';
import { PROCESSES } from './sabbath-school-replay.ts';
import { runSessionBy } from './session.ts';
import { type Session, type Step, type Suite, suiteNamed, type World } from './suite.ts';
import { root } from './world.ts';

/** A law that the installed command broke, and where. */
class InstalledDiffers extends Schema.TaggedError<InstalledDiffers>()('InstalledDiffers', {
  broken: Schema.Array(Schema.String),
}) {
  override get message() {
    return [...this.broken, `INSTALLED EXIT: 1 (${this.broken.length} broken)`].join('\n');
  }
}

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** A session at a time for each: no more than two TypeScript binaries run. */
const SESSIONS_AT_ONCE = 2;

type Side = 'typescript' | 'ergo';

/** The names under a checkout's CLI folder that the harness put there. */
const commandsOwn = (name: string) => !/(?:^|\/)bin(?:\/|$)/.test(name);

/** Runs steps through a link to one side's binary. A step's checkout is made
 *  when the first step that belongs to it runs: `cli` in the world, or the
 *  folder that the suite names as the CLI's root. */
const throughLink = (side: Side, original: (world: World) => Original) => {
  const links = new Map<string, string>();
  const prefixes = new Set<string>();
  const linkFor = Effect.fn('linkFor')(function* (cli: string, world: World) {
    const path = yield* Path.Path;
    const made = Option.fromNullishOr(links.get(cli));
    if (Option.isSome(made)) return made.value;
    const at = path.join(world.dir, 'links', String(links.size));
    const { link } = yield* checkoutAt(cli, at, original(world));
    links.set(cli, link);
    if (side === 'ergo') {
      const prefix = path.join(world.dir, 'prefix', String(links.size));
      const built = path.join(yield* root, 'bin/manna-ergo');
      const told = yield* install(['--prefix', prefix, '--link', link, '--built', built]);
      yield* shell(told.switched, []);
      prefixes.add(prefix);
    }
    return link;
  });
  const run = Effect.fn('run')(function* (step: Step, world: World) {
    const path = yield* Path.Path;
    const fs = yield* FileSystem.FileSystem;
    const { MANNA_CLI_ROOT: own, ...env } = step.env ?? {};
    const cli = own ?? world.env['MANNA_CLI_ROOT'] ?? path.join(world.dir, 'cli');
    const named = path.resolve(world.dir, 'work', cli);
    const inside = [named].filter((folder) => folder.startsWith(`${world.dir}/`));
    const link = yield* linkFor(inside[0] ?? path.join(world.dir, named), world);
    const result = yield* execute([link], { ...step, env }, asInstalled(world));
    const strays = yield* Effect.forEach([...prefixes], (prefix) =>
      Effect.map(fs.readDirectory(prefix, { recursive: true }), (names) =>
        names.filter((name) => !INSTALLED.includes(name)),
      ),
    );
    return {
      ...result,
      err:
        result.err +
        strays
          .flat()
          .map((name) => `(in the install: ${name})`)
          .join(''),
    };
  });
  return run;
};

const COMPILED: Original = { kind: 'compiled' };

/** Where suites note the programs that run beside a step. The first law has the
 *  TypeScript binary running on purpose; the second reads what is noted. */
const WATCHED = [STARTED, PROCESSES];

/** The first word of the cases' lines that no Ergo command answers. */
const ORIGINALS = ['--nope', 'init', 'nope', 'slides', 'sync', 'wiki'];

const sessionsOf = (suite: Suite, seed: number, only: Option.Option<string>) =>
  suite.sessions(seed).filter(({ name }) => Option.getOrElse(only, () => name) === name);

/** Law 1: every step of every parity case, through the link from a folder of
 *  its own, answers as the TypeScript binary run the same way, and leaves the
 *  same documents in the same folders. */
const sameAnswers = Effect.fn('sameAnswers')(function* (
  name: string,
  seed: number,
  only: Option.Option<string>,
) {
  const suite = yield* suiteNamed(name);
  const sideOf = (session: Session, side: Side) =>
    runSessionBy(
      suite,
      session,
      throughLink(side, () => COMPILED),
      commandsOwn,
    );
  const compared = yield* Effect.forEach(
    sessionsOf(suite, seed, only),
    (session) =>
      Effect.gen(function* () {
        const theirs = yield* sideOf(session, 'typescript');
        const ours = yield* sideOf(session, 'ergo');
        return Arr.zip(theirs, ours).flatMap(([their, our]) => {
          if (WATCHED.some((file) => our.key.endsWith(`:${file}`))) return [];
          const usage = our.result.code === their.result.code && our.result.err !== '';
          const equal = Equal.equals(our.result, their.result) || (our.usage && usage);
          const told = encodeJson({ typescript: their.result, ergo: our.result }).slice(0, 4000);
          return [{ equal, told: `${name} ${our.key}: manna ${our.args.join(' ')}\n${told}` }];
        });
      }),
    { concurrency: SESSIONS_AT_ONCE },
  );
  const all = compared.flat();
  const broken = all.filter(({ equal }) => !equal).map(({ told }) => told);
  yield* Console.log(
    `answers ${name} ${seed}: ${all.length - broken.length} of ${all.length} equal`,
  );
  return broken;
});

/** Law 2: a ported command starts no TypeScript binary, Bun or Node, neither by
 *  name nor seen in the process tree; any other line starts the TypeScript binary
 *  once. The TypeScript binary here is a stand-in that notes its lines. */
const programs = Effect.fn('programs')(function* (
  name: string,
  seed: number,
  only: Option.Option<string>,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const suite = yield* suiteNamed(name);
  const tree = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-tree-' });
  yield* fs.makeDirectory(path.dirname(path.join(tree, STARTED)));
  yield* watchPrograms({ dir: tree, env: {} });
  const inSession = Effect.fn('inSession')(function* (session: Session) {
    const starts: string[] = [];
    const run = throughLink('ergo', ({ dir }) => ({
      kind: 'logging',
      log: path.join(dir, 'started'),
    }));
    const noted = yield* runSessionBy(suite, session, (step, world) =>
      Effect.gen(function* () {
        const log = path.join(world.dir, 'started');
        yield* fs.writeFileString(log, '');
        yield* Effect.forEach(['bun', 'node'], (each) =>
          fs.writeFileString(
            path.join(world.dir, 'bin', each),
            `#!/bin/sh\necho '${each}' >>'${log}'\n`,
            { mode: 0o755 },
          ),
        );
        const result = yield* run(step, world);
        const started = (yield* fs.readFileString(log)).split('\n').length - 1;
        const due = Number(ORIGINALS.includes(step.args[0] ?? ''));
        const line = `programs ${name}: manna ${step.args.join(' ').slice(0, 80)}`;
        if (started !== due) starts.push(`${line}: ${started} started, not ${due}`);
        return result;
      }),
    );
    const seen = noted.filter(
      ({ key, result }) =>
        WATCHED.some((file) => key.endsWith(`:${file}`)) &&
        /^(?:manna-ts|bun|node)$/m.test(result.out),
    );
    return [...starts, ...seen.map(({ key, result }) => `programs ${key}: ${result.out}`)];
  });
  const sessions = sessionsOf(suite, seed, only);
  const told = yield* Effect.forEach(sessions, inSession, { concurrency: SESSIONS_AT_ONCE });
  const above = yield* fs
    .readFileString(path.join(tree, STARTED))
    .pipe(Effect.catchReason('PlatformError', 'NotFound', () => Effect.succeed('')));
  const broken = [...told.flat(), ...above.split('\n').filter((line) => line !== '')];
  yield* Console.log(`programs ${name} ${seed}: ${broken.length} broken`);
  return broken;
}, Effect.scoped);

const LAWS = ['answers', 'programs', 'switch', 'kill'] as const;

const judge = Effect.fn('judge')(function* (input: {
  readonly law: ReadonlyArray<(typeof LAWS)[number]>;
  readonly name: Option.Option<string>;
  readonly seed: Option.Option<number>;
  readonly session: Option.Option<string>;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const every = (yield* fs.readDirectory(path.join(import.meta.dir, 'suites')))
    .map((file) => path.basename(file, '.ts'))
    .toSorted();
  const names = Option.match(input.name, { onNone: () => every, onSome: Arr.of });
  const seeds = Option.match(input.seed, { onNone: () => [42, 7], onSome: Arr.of });
  const perCase = { answers: sameAnswers, programs };
  const broken = yield* Effect.forEach(
    LAWS.filter((law) => input.law.length === 0 || input.law.includes(law)),
    (law) => {
      if (law === 'switch') return switched();
      if (law === 'kill') return killed();
      const cases = names.flatMap((name) => seeds.map((seed) => ({ name, seed })));
      return Effect.map(
        Effect.forEach(cases, ({ name, seed }) => perCase[law](name, seed, input.session)),
        (found) => found.flat(),
      );
    },
  );
  const all = broken.flat();
  if (all.length > 0) return yield* InstalledDiffers.make({ broken: all });
  yield* Console.log('INSTALLED EXIT: 0');
});

const law = Flag.Literals('law', LAWS).pipe(
  Flag.withDescription('Only this law; every law without it'),
  Flag.atLeast(0),
);
const name = Flag.String('case').pipe(Flag.withDescription('Only this parity case'), Flag.optional);
const seed = Flag.Int('seed').pipe(Flag.withDescription('Only this seed'), Flag.optional);
const session = Flag.String('session').pipe(
  Flag.withDescription('Only this session'),
  Flag.optional,
);

Command.make('installed', { law, name, seed, session }, judge).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
