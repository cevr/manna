#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Data, Duration, Effect, Option, Order } from 'effect';
import { Command, Flag } from 'effect/cli';

const WARM = 3;
const RUNS = 20;
const COMMANDS = {
  bible: [
    ['verse', 'john 3:16'],
    ['verse', 'kingdom of heaven', '--limit', '100'],
    ['concordance', 'H157', '--json'],
  ],
  hymnal: [
    ['hymns', 'get', '118'],
    ['hymns', 'search', 'amazing grace', '--json'],
    ['webster', 'search', 'divine', 'favor', '--limit', '100', '--json'],
    ['webster', 'loveth'],
    ['topics', 'status', '--json'],
  ],
};

class RunFailed extends Data.TaggedError('RunFailed')<{ readonly line: string }> {
  override get message() {
    return `${this.line} did not exit 0`;
  }
}

/** Milliseconds and peak resident bytes of one run. */
const run = Effect.fn('run')(function* (program: string, args: ReadonlyArray<string>) {
  const [took, done] = yield* Effect.sync(() =>
    // oxlint-disable-next-line effect/noGlobals -- no Effect service gives a child's peak memory
    Bun.spawnSync([program, ...args], { stdin: 'ignore', stdout: 'ignore' }),
  ).pipe(Effect.timed);
  if (!done.success) return yield* new RunFailed({ line: [program, ...args].join(' ') });
  return { ms: Duration.toMillis(took), bytes: done.resourceUsage.maxRSS };
});

/** The median, with the mean of the middle two, and the minimum. */
const summary = (values: ReadonlyArray<number>) => {
  const sorted = Arr.sort(values, Order.Number);
  const middle = sorted.length / 2;
  const median = ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2;
  return { median, least: sorted[0] ?? 0 };
};

const measure = Effect.fn('measure')(function* (program: string, args: ReadonlyArray<string>) {
  yield* Effect.replicateEffect(run(program, args), WARM);
  const runs = yield* Effect.replicateEffect(run(program, args), RUNS);
  const ms = summary(runs.map((r) => r.ms));
  const bytes = summary(runs.map((r) => r.bytes / 1e6));
  yield* Console.log(
    `| \`${args.join(' ')}\` | ${program} | ${ms.median.toFixed(1)} and ${ms.least.toFixed(1)} | ${bytes.median.toFixed(1)} and ${bytes.least.toFixed(1)} |`,
  );
});

const main = Effect.fn('main')(function* (
  domain: keyof typeof COMMANDS,
  native: Option.Option<string>,
) {
  yield* Console.log(
    '| Command | Binary | Time, ms: median and minimum | Peak memory, MB: median and minimum |',
  );
  yield* Console.log('| --- | --- | --- | --- |');
  for (const args of COMMANDS[domain]) {
    yield* measure('bin/manna-ts', args);
    yield* measure('bin/manna-ergo', args);
  }
  if (Option.isSome(native)) {
    yield* measure('bin/manna-ergo', ['--help']);
    yield* measure(native.value, ['--help']);
  }
});

const native = Flag.String('native').pipe(
  Flag.withDescription('A native image without the store commands, timed on --help'),
  Flag.optional,
);

const domain = Flag.Literals('domain', ['bible', 'hymnal']).pipe(Flag.withDefault('bible'));

Command.make('ergo-measure-bible', { domain, native }, (flags) =>
  main(flags.domain, flags.native),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
