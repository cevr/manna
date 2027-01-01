#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Console,
  Effect,
  FileSystem,
  Option,
  Order,
  Path,
  Predicate,
  Record,
  Schema,
} from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';
import { cpus, release } from 'node:os';

import { compiler, headOf } from './build.ts';
import { COMPARED, Readings, samePlace } from './place.ts';
import { buildPrograms, makeWorld, type Row, sizesOf, type Which } from './world.ts';

/** What a budget holds. The other numbers of a row are told, not held: README.md says why. */
const HELD = ['instructions', 'peak', 'allocations', 'allocated', 'bytes'];
/** How often a row above its budget is measured again, in new stores. */
const AGAIN = 4;

const Limits = Schema.Record(
  Schema.String,
  Schema.Record(Schema.String, Schema.Struct({ measured: Schema.Finite, limit: Schema.Finite })),
);
const Budgets = Schema.fromJsonString(
  Schema.Struct({ ergo: Schema.String, machine: Schema.String, rows: Limits }),
  { space: 2 },
);
const Numbers = Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Finite));
const Results = Schema.fromJsonString(
  Schema.Struct({
    ergo: Schema.String,
    machine: Schema.String,
    runs: Schema.Finite,
    bytes: Numbers,
    rows: Schema.Record(Schema.String, Numbers),
  }),
  { space: 2 },
);
type Rows = Readonly<Record<string, Row>>;

class OverBudget extends Schema.TaggedError<OverBudget>()('OverBudget', {
  rows: Schema.Array(Schema.String),
}) {
  override get message() {
    return this.rows.join('\n');
  }
}

class OtherMachine extends Schema.TaggedError<OtherMachine>()('OtherMachine', {}) {
  override get message() {
    return 'the bench needs macOS on arm64: its meter reads that kernel, and its budgets are of it';
  }
}

/** Each held number above its limit, and each that has none. */
const over = (rows: Rows, limits: typeof Limits.Type) =>
  Object.entries(rows).flatMap(([row, metrics]) =>
    HELD.flatMap((metric) => {
      const value = metrics[metric];
      const limit = limits[row]?.[metric]?.limit;
      if (Predicate.isUndefined(value)) return [];
      if (Predicate.isUndefined(limit))
        return [{ row, said: `NO BUDGET ${row}: ${metric} ${value}` }];
      if (value <= limit) return [];
      const more = ((value / limit - 1) * 100).toFixed(2);
      const said = `OVER BUDGET ${row}: ${metric} ${value}, limit ${limit} (+${more}%)`;
      return [{ row, said }];
    }),
  );

/** The better of two readings of the same rows. */
const best = (one: Rows, two: Rows): Rows =>
  Record.map(one, (row, name) =>
    Record.map(row, (value, metric) => Math.min(value, two[name]?.[metric] ?? value)),
  );

/** A limit is the highest of the series and their spread above it, or the limit
 *  before it where that was lower. */
const tightened = (all: ReadonlyArray<Rows>, before: typeof Limits.Type): typeof Limits.Type =>
  Record.map(all[0] ?? {}, (metrics, row) =>
    Record.fromEntries(
      HELD.filter((metric) => metric in metrics).map((metric) => {
        const values = Arr.sort(
          all.map((rows) => rows[row]?.[metric] ?? Number.NaN),
          Order.Number,
        );
        const [least = Number.NaN, most = Number.NaN] = [values[0], values.at(-1)];
        const now = {
          measured: values[Math.floor(values.length / 2)] ?? Number.NaN,
          limit: 2 * most - least,
        };
        const held = Option.fromNullishOr(before[row]?.[metric]);
        return [
          metric,
          Option.getOrElse(
            Option.filter(held, (b) => b.limit <= now.limit),
            () => now,
          ),
        ];
      }),
    ),
  );

/** Keeps every core busy while the scope is open. */
const busy = Effect.gen(function* () {
  const spawner = yield* ChildProcessSpawner;
  yield* Effect.forEach(cpus(), () =>
    spawner.spawn(
      ChildProcess.make('/usr/bin/yes', [], {
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'ignore',
        forceKillAfter: '1 second',
      }),
    ),
  );
});

/** Not under TMPDIR: a program's cost follows the length of the paths it is
 *  given, and this one always has the same. */
const SCRATCH = { directory: '/private/tmp', prefix: 'manna-bench-' };

const main = Effect.fn('main')(function* (flags: {
  readonly check: boolean;
  readonly set: Option.Option<number>;
  readonly quiet: boolean;
  readonly worse: boolean;
  readonly original: Option.Option<string>;
  readonly only: Option.Option<string>;
  readonly place: Option.Option<string>;
  readonly runs: number;
}) {
  if (`${process.platform}/${process.arch}` !== 'darwin/arm64') return yield* OtherMachine.make({});
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.resolve(import.meta.dir, '..');
  const budgetsFile = path.join(import.meta.dir, 'budgets.json');
  const scratch = yield* fs.makeTempDirectoryScoped(SCRATCH);
  const ergo = yield* compiler(root, scratch);
  const head = yield* headOf(ergo, scratch);
  const machine = `${cpus()[0]?.model}, ${cpus().length} cores, Darwin ${release()}`;
  if (flags.check && !flags.worse) yield* samePlace(root, ergo);

  const programs = yield* buildPrograms({
    root,
    scratch,
    ergo,
    original: Option.map(flags.original, (file) => path.resolve(file)),
    worse: flags.worse,
  });
  const { empty = Number.NaN, ...sizes } = yield* sizesOf(programs.ship);
  const only = Option.match(flags.only, { onNone: () => [], onSome: (names) => names.split(',') });
  /** One series in stores of its own: a command's work follows how the disk laid
   *  them out, and a program may leave them changed for the next, as TypeScript does. */
  const series = Effect.fnUntraced(function* (
    names: ReadonlyArray<string>,
    ...which: ReadonlyArray<Which>
  ) {
    const world = yield* makeWorld({ root, scratch, programs });
    yield* world.answers(which.includes('typescript'), names);
    return yield* world.series({ runs: flags.runs, only: names, which });
  }, Effect.scoped);
  const ours = Effect.fnUntraced(function* (names: ReadonlyArray<string>) {
    return (yield* series(names, 'ergo'))['ergo'] ?? {};
  });

  if (Option.isSome(flags.place)) {
    const world = yield* makeWorld({ root, scratch, programs });
    const { shipped, counted } = yield* world.readings(COMPARED.command, COMPARED.runs);
    const text = yield* Schema.encodeUnknownEffect(Readings)({ shipped, counted });
    return yield* fs.writeFileString(flags.place.value, text);
  }

  const bytes = Record.fromEntries(
    Object.entries(sizes).map(([name, size]) => [`the program ${name}`, { bytes: size }]),
  );

  if (Option.isSome(flags.set)) {
    const all = yield* Effect.forEach(Arr.range(1, flags.set.value), (turn) => {
      const one = ours(only);
      const said = Console.log(`bench: series ${turn}`);
      if (turn % 2 === 0 && !flags.quiet)
        return said.pipe(Effect.andThen(busy), Effect.andThen(one), Effect.scoped);
      return Effect.andThen(said, one);
    });
    let before: typeof Limits.Type = {};
    if (yield* fs.exists(budgetsFile)) {
      before = (yield* Schema.decodeEffect(Budgets)(yield* fs.readFileString(budgetsFile))).rows;
    }
    const rows = tightened(
      all.map((seen) => ({ ...bytes, ...seen })),
      before,
    );
    const text = yield* Schema.encodeEffect(Budgets)({
      ergo: head,
      machine,
      rows: { ...before, ...rows },
    });
    return yield* fs.writeFileString(budgetsFile, `${text}\n`);
  }

  if (flags.check) {
    const budgets = yield* Schema.decodeEffect(Budgets)(yield* fs.readFileString(budgetsFile));
    let rows: Rows = { ...bytes, ...(yield* ours(only)) };
    let worse = over(rows, budgets.rows);
    for (let again = 0; again < AGAIN; again++) {
      const names = Arr.dedupe(worse.map(({ row }) => row)).filter((row) => !(row in bytes));
      if (names.length === 0) break;
      yield* Console.log(`bench: measuring ${names.join(', ')} again`);
      rows = best(rows, yield* ours(names));
      worse = over(rows, budgets.rows);
    }
    if (worse.length === 0) return yield* Console.log(`bench: within budget, by ${head}`);
    const said = worse.map((each) => each.said);
    if (budgets.ergo !== head || budgets.machine !== machine) {
      said.push(`The budgets are of ${budgets.ergo} on ${budgets.machine}.`);
      said.push(`This is ${head} on ${machine}.`);
    }
    return yield* OverBudget.make({ rows: said });
  }

  const port = yield* series(only, 'ergo', 'empty');
  const beside = yield* Effect.forEach(Option.toArray(programs.original), () =>
    series(only, 'typescript'),
  );
  const rows = { ...port, ...beside[0] };
  const original = yield* Effect.forEach(Option.toArray(programs.original), (folder) =>
    Effect.map(sizesOf(folder), (each) => ['typescript', each] as const),
  );
  const measured = {
    ergo: head,
    machine,
    runs: flags.runs,
    bytes: { ergo: sizes, empty: { empty }, ...Record.fromEntries(original) },
    rows,
  };
  for (const [program, table] of Object.entries(rows)) {
    yield* Console.log(program);
    yield* Console.table(table);
  }
  if (only.length > 0) return;
  const file = path.join(import.meta.dir, 'results.json');
  yield* fs.writeFileString(file, `${yield* Schema.encodeEffect(Results)(measured)}\n`);
}, Effect.scoped);

Command.make(
  'bench',
  {
    check: Flag.Boolean('check').pipe(
      Flag.withDescription('Write nothing; exit 1 when a number is above budgets.json'),
      Flag.withDefault(false),
    ),
    set: Flag.Int('set').pipe(
      Flag.withDescription(
        'Measure so many series, each second one on a busy machine, and tighten budgets.json; it raises no limit',
      ),
      Flag.optional,
    ),
    quiet: Flag.Boolean('quiet').pipe(
      Flag.withDescription('With --set: keep no core busy beside any series'),
      Flag.withDefault(false),
    ),
    worse: Flag.Boolean('worse').pipe(
      Flag.withDescription('With --check: plant a cost in manna, which the check must then refuse'),
      Flag.withDefault(false),
    ),
    original: Flag.String('original').pipe(
      Flag.withDescription('A compiled TypeScript manna to measure beside this one'),
      Flag.optional,
    ),
    only: Flag.String('only').pipe(
      Flag.withDescription('Only these commands, parted by commas'),
      Flag.optional,
    ),
    place: Flag.String('place').pipe(
      Flag.withDescription('What place.ts asks of a checkout: write one command’s readings here'),
      Flag.optional,
    ),
    runs: Flag.Int('runs').pipe(Flag.withDefault(40)),
  },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
