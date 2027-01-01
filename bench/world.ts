import { Array as Arr, Effect, FileSystem, Option, Path, Record, Schedule, Schema } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { onnxNativeDir } from '../packages/cli/scripts/compile.ts';
import { builder, COUNTS } from './build.ts';
import { type Command, commands, type Corpus } from './commands.ts';
import { run } from './shell.ts';
import { makeStores } from './stores.ts';

/** The numbers of one row. */
export type Row = Readonly<Record<string, number>>;
/** Every run of a row, by metric. */
type Seen = Readonly<Record<string, ReadonlyArray<number>>>;

/** Whose lanes a series runs. */
export type Which = 'ergo' | 'empty' | 'typescript';

/** A program that runs one command: how it is started, and what is read of it. */
interface Lane {
  readonly program: string;
  readonly command: string;
  readonly line: readonly [string, ...ReadonlyArray<string>];
  readonly exit: number;
  readonly counts: boolean;
  readonly corpus: Corpus;
  readonly daemon: boolean;
}

/** The programs the bench measures: their folders, all in its scratch folder. */
export interface Programs {
  /** manna and vector-scan as they ship, and the empty program, their floor. No
   *  TypeScript manna is beside them. */
  readonly ship: string;
  /** Their twins, which count allocations. */
  readonly twins: string;
  /** The TypeScript manna and scan, where --original names the first. */
  readonly original: Option.Option<string>;
}

/** The log of a search, which the TypeScript CLI prints among its answer
 *  (ergo/search/DIFFERENCES.md). */
const LOGGED = /^\[(?:info|warn)\] search\..*\n/gm;

const Metered = Schema.fromJsonString(Schema.Record(Schema.String, Schema.Finite));

class WrongAnswer extends Schema.TaggedError<WrongAnswer>()('WrongAnswer', {
  line: Schema.String,
  why: Schema.String,
}) {
  override get message() {
    return `${this.line}: ${this.why}`;
  }
}

/** A shell line that shows all a program says, and does not mind how it ends. */
const SHOWN = '"$@" <"$0" 2>&1 || true';

/** What makes manna worse for `--worse`, at its start: a list of 2,000 numbers
 *  that is made again for each, 16 MB in all. */
const PLANTED = {
  at: '\treadEnvironment()\n',
  cost: `	let mut planted = []int{}
	for each in 0..2000 { planted = []int{each}.Concat(planted) }
	if len(planted) != 2000 { return os.Exit{Code: 1, Message: ""} }
`,
};

class NoPlace extends Schema.TaggedError<NoPlace>()('NoPlace', {}) {
  override get message() {
    return 'cmd/manna/main.ergo no longer reads its environment in one line, where --worse plants';
  }
}

/** Runs of each lane that are not counted: they bring the files into memory. */
const WARM = 2;

/** Builds every program from a copy of the sources in `scratch`, whose path has
 *  one length: so neither the checkout's place nor its other files reach them. */
export const buildPrograms = Effect.fn('buildPrograms')(function* (options: {
  readonly root: string;
  readonly scratch: string;
  readonly ergo: string;
  readonly original: Option.Option<string>;
  /** Whether PLANTED is in manna. */
  readonly worse: boolean;
}) {
  const { root, scratch, ergo } = options;
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const at = (...parts: ReadonlyArray<string>) => path.join(scratch, ...parts);
  const [ship, twins, original] = [at('ship'), at('twins'), at('original')];
  yield* Effect.forEach([ship, twins, original], (folder) => fs.makeDirectory(folder));

  yield* run(['cp', '-cR', path.join(root, 'ergo'), at('ergo')], { cwd: root });
  if (options.worse) {
    const file = at('ergo/cmd/manna/main.ergo');
    const before = yield* fs.readFileString(file);
    if (before.split(PLANTED.at).length !== 2) return yield* NoPlace.make({});
    yield* fs.writeFileString(file, before.replace(PLANTED.at, PLANTED.at + PLANTED.cost));
  }
  const port = builder(ergo, at('ergo'), scratch);
  yield* Effect.forEach(['manna', 'vector-scan'], (name) =>
    Effect.andThen(port.ship(name, path.join(ship, name)), port.twin(name, path.join(twins, name))),
  );

  yield* fs.makeDirectory(at('floor/cmd/floor'), { recursive: true });
  yield* fs.writeFileString(at('floor/ergo.mod'), 'module floor\n');
  yield* fs.writeFileString(at('floor/cmd/floor/main.ergo'), 'func main() {\n}\n');
  const floor = builder(ergo, at('floor'), scratch);
  yield* floor.ship('floor', path.join(ship, 'empty'));
  yield* floor.twin('floor', path.join(twins, 'empty'));

  /** The library the model runs in, where each program looks: the port's above its folder. */
  const library = onnxNativeDir(path.join(root, 'packages/cli'));
  yield* Effect.forEach([at('data'), path.join(original, 'data')], (data) =>
    Effect.andThen(
      fs.makeDirectory(data, { recursive: true }),
      run(['cp', '-cR', library, path.join(data, 'onnxruntime')], { cwd: root }),
    ),
  );

  const meter = path.join(import.meta.dir, 'meter.c');
  yield* run(['cc', '-O2', '-Wall', '-o', at('meter'), meter], { cwd: scratch });

  if (Option.isSome(options.original)) {
    yield* fs.copyFile(options.original.value, path.join(original, 'manna'));
    const scan = path.join(root, 'parity/vectors-original.ts');
    const to = path.join(original, 'vector-scan');
    yield* run([process.execPath, 'build', '--compile', '--minify', scan, '--outfile', to], {
      cwd: root,
    });
  }
  return { ship, twins, original: Option.as(options.original, original) } satisfies Programs;
});

/** The shipped programs' sizes in bytes. */
export const sizesOf = Effect.fn('sizesOf')(function* (folder: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const names = (yield* fs.readDirectory(folder)).filter((name) => name !== 'data');
  const sizes = yield* Effect.forEach(names.toSorted(), (name) =>
    Effect.map(fs.stat(path.join(folder, name)), ({ size }) => [name, Number(size)] as const),
  );
  return Record.fromEntries(sizes);
});

/** A HOME with fresh stores and the meter over it. Closing the scope removes it. */
export const makeWorld = Effect.fn('makeWorld')(function* (options: {
  readonly root: string;
  readonly scratch: string;
  readonly programs: Programs;
}) {
  const { root, scratch, programs } = options;
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const dir = yield* fs.makeTempDirectoryScoped({ directory: scratch, prefix: 'world-' });
  const at = (name: string) => path.join(dir, name);
  yield* makeStores(dir, root);
  yield* Effect.forEach(['work', 'tmp'], (name) => fs.makeDirectory(at(name)));

  /** All a program is given. The TypeScript manna would leave a daemon behind
   *  that answers its next search, so that is off. With a processor for each core, Go's idle threads
   *  and its collector do work that depends on what else the machine runs. */
  const env = {
    PATH: '/usr/bin:/bin',
    HOME: at('home'),
    TMPDIR: at('tmp'),
    TZ: 'UTC',
    TERM: 'dumb',
    NO_COLOR: '1',
    GOMAXPROCS: '1',
    HTTP_PROXY: 'http://127.0.0.1:9',
    HTTPS_PROXY: 'http://127.0.0.1:9',
    BIBLE_SEARCH_DAEMON: 'off',
    [COUNTS]: at('counts'),
  };
  type Need = Pick<Lane, 'corpus' | 'daemon'>;
  const needOf = ({ corpus = 'none', daemon = false }: Command): Need => ({ corpus, daemon });
  /** What a command's process is given. One that has a corpus finds it in a
   *  folder of its own, and an unbuilt one is put back first. One that asks the
   *  daemon is given no model: without the daemon it would give another answer, and
   *  would start one that outlives the bench. */
  const placeOf = Effect.fn('placeOf')(function* ({ corpus, daemon }: Need) {
    const place = { cwd: at('work'), env, alone: true };
    if (corpus === 'none') return place;
    if (corpus === 'searched' || corpus === 'found') {
      const own = { ...env, HOME: at(corpus), BIBLE_MODEL_CACHE: at('models') };
      if (!daemon) return { ...place, env: own };
      return {
        ...place,
        env: { ...own, BIBLE_SEARCH_DAEMON: 'on', BIBLE_MODEL_CACHE: at('none') },
      };
    }
    let folder = at(corpus);
    if (corpus === 'unbuilt') {
      folder = at('fresh');
      yield* fs.remove(folder, { recursive: true, force: true });
      yield* run(['cp', '-cR', at(corpus), folder], { cwd: dir });
    }
    return {
      ...place,
      env: { ...env, BIBLE_DATA_DIR: folder, BIBLE_MODEL_CACHE: at('models') },
    };
  });

  const lineOf = (folder: string, { program, args }: Command, more: ReadonlyArray<string>) => {
    const file = path.join(folder, program);
    if (program === 'vector-scan') return [file, at('vectors.bvi'), ...more] as const;
    return [file, ...args] as const;
  };
  /** The lanes of some programs: the port's, the empty one's, the TypeScript one's. */
  const lanesOf = (only: ReadonlyArray<string>, which: ReadonlyArray<Which>) => {
    const wanted = commands.filter(({ name }) => only.length === 0 || only.includes(name));
    const lanes: Readonly<Record<Which, () => ReadonlyArray<Lane>>> = {
      ergo: () =>
        wanted.flatMap((command) => {
          const row = {
            program: 'ergo',
            command: command.name,
            exit: 0,
            ...needOf(command),
          };
          return [
            { ...row, line: lineOf(programs.ship, command, ['1']), counts: false },
            { ...row, line: lineOf(programs.twins, command, ['1']), counts: true },
          ];
        }),
      empty: () => {
        const row = {
          program: 'empty',
          command: 'empty',
          exit: 0,
          corpus: 'none',
          daemon: false,
        } as const;
        return [
          { ...row, line: [path.join(programs.ship, 'empty')], counts: false },
          { ...row, line: [path.join(programs.twins, 'empty')], counts: true },
        ];
      },
      typescript: () =>
        Option.toArray(programs.original).flatMap((folder) =>
          wanted.map((command) => ({
            program: 'typescript',
            command: command.name,
            line: lineOf(folder, command, ['plain']),
            exit: 0,
            counts: false,
            ...needOf(command),
          })),
        ),
    };
    return which.flatMap((each) => lanes[each]());
  };

  const once = Effect.fn('once')(function* (lane: Lane) {
    const { line, exit, counts } = lane;
    const place = yield* placeOf(lane);
    const seen = yield* Schema.decodeEffect(Metered)(
      yield* run([path.join(scratch, 'meter'), at('question'), ...line], place),
    );
    if (seen['exit'] !== exit) {
      return yield* WrongAnswer.make({ line: line.join(' '), why: `exit ${seen['exit']}` });
    }
    if (!counts) return Record.remove(seen, 'exit');
    const [allocations = Number.NaN, allocated = Number.NaN] = (yield* fs.readFileString(
      at('counts'),
    ))
      .split(' ')
      .map(Number);
    return { allocations, allocated };
  });

  /** Makes, with the shipped program, what the wanted commands read: the indexes of
   *  the writings in `built` and `searched`, the indexes of `found`, and the
   *  search daemon, which ends with the scope. */
  const prepare = Effect.fn('prepare')(function* (wanted: ReadonlyArray<Command>) {
    const shipped = path.join(programs.ship, 'manna');
    const needs = wanted.map(needOf);
    const has = (corpus: Corpus) => needs.some((need) => need.corpus === corpus);
    const indexed = ['egw', 'vectors', '--threads', '1'] as const;
    if (has('built'))
      yield* run([shipped, ...indexed], yield* placeOf({ corpus: 'built', daemon: false }));
    if (has('searched')) {
      yield* run(['cp', '-cR', at('home'), at('searched')], { cwd: dir });
      yield* run([shipped, ...indexed], yield* placeOf({ corpus: 'searched', daemon: false }));
    }
    if (has('found')) {
      const place = yield* placeOf({ corpus: 'found', daemon: false });
      yield* run([shipped, 'find', '--build'], place);
    }
    if (!needs.some(({ daemon }) => daemon)) return;
    const place = yield* placeOf({ corpus: 'searched', daemon: false });
    const spawner = yield* ChildProcessSpawner;
    yield* spawner.spawn(
      ChildProcess.make(shipped, ['egw', 'daemon', '--idle-minutes', '240'], {
        ...place,
        extendEnv: false,
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'ignore',
        forceKillAfter: '5 seconds',
      }),
    );
    const listens = fs.stat(at('searched/.bible/search-daemon.sock'));
    yield* listens.pipe(
      Effect.retry(Schedule.max([Schedule.spaced('50 millis'), Schedule.recurs(400)])),
    );
  });

  /** Fails unless every shipped program gives its command's answer, and the
   *  TypeScript one the same bytes when `beside`. */
  const answers = Effect.fn('answers')(function* (beside: boolean, only: ReadonlyArray<string>) {
    const wanted = commands.filter(({ name }) => only.length === 0 || only.includes(name));
    yield* prepare(wanted);
    yield* Effect.forEach(wanted, (command) =>
      Effect.gen(function* () {
        const answer = Effect.fnUntraced(function* (folder: string, more: string) {
          const line = lineOf(folder, command, [more]);
          const place = yield* placeOf(needOf(command));
          return yield* run(['/bin/sh', '-c', SHOWN, at('question'), ...line], place);
        });
        const said = yield* answer(programs.ship, '1');
        if (!said.includes(command.says)) {
          return yield* WrongAnswer.make({
            line: command.name,
            why: `no ${command.says} in ${said.slice(0, 400)}`,
          });
        }
        if (!beside || Option.isNone(programs.original)) return;
        const theirs = yield* answer(programs.original.value, 'plain');
        if (theirs.replace(LOGGED, '') !== said) {
          return yield* WrongAnswer.make({ line: command.name, why: 'TypeScript differs' });
        }
      }),
    );
  });

  /** One series: `runs` runs of each lane, in turn, so other work on the machine
   *  meets them alike. A row is the least of each number, since load only adds. */
  const series = Effect.fn('series')(function* (asked: {
    readonly runs: number;
    readonly only: ReadonlyArray<string>;
    readonly which: ReadonlyArray<Which>;
  }) {
    const lanes = lanesOf(asked.only, asked.which);
    const rounds = yield* Effect.forEach(Arr.range(1, WARM + asked.runs), () =>
      Effect.forEach(lanes, once),
    );
    const counted = rounds.slice(WARM);
    const rows = lanes.map(({ program, command }, lane) => {
      const seen: Seen = Record.fromEntries(
        Record.keys(counted[0]?.[lane] ?? {}).map((metric) => [
          metric,
          counted.map((round) => round[lane]?.[metric] ?? Number.NaN),
        ]),
      );
      return { program, command, row: Record.map(seen, (values) => Math.min(...values)) };
    });
    return Arr.reduce(rows, Record.empty<string, Record<string, Row>>(), (all, each) => ({
      ...all,
      [each.program]: {
        ...all[each.program],
        [each.command]: { ...all[each.program]?.[each.command], ...each.row },
      },
    }));
  });
  /** What place.ts compares: every reading of one command, by both programs. */
  const readings = Effect.fn('readings')(function* (command: string, runs: number) {
    const [ship, twin] = lanesOf([command], ['ergo']);
    const read = (lane: Lane) => Effect.replicateEffect(once(lane), runs);
    return {
      shipped: (yield* Effect.forEach(Arr.fromNullishOr(ship), read)).flat(),
      counted: (yield* Effect.forEach(Arr.fromNullishOr(twin), read)).flat(),
    };
  });
  return { answers, series, readings };
});
