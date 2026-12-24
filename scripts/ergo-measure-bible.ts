#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import { Array as Arr, Console, Data, Duration, Effect, Order } from 'effect';

const WARM = 3;
const RUNS = 20;
const COMMANDS = [
  ['verse', 'john 3:16'],
  ['verse', 'kingdom of heaven', '--limit', '100'],
  ['concordance', 'H157', '--json'],
];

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

const main = Effect.gen(function* () {
  yield* Console.log(
    '| Command | Binary | Time, ms: median and minimum | Peak memory, MB: median and minimum |',
  );
  yield* Console.log('| --- | --- | --- | --- |');
  for (const args of COMMANDS) {
    for (const program of ['bin/manna-ts', 'bin/manna-ergo']) {
      yield* Effect.replicateEffect(run(program, args), WARM);
      const runs = yield* Effect.replicateEffect(run(program, args), RUNS);
      const ms = summary(runs.map((r) => r.ms));
      const bytes = summary(runs.map((r) => r.bytes / 1e6));
      yield* Console.log(
        `| \`${args.join(' ')}\` | ${program} | ${ms.median.toFixed(1)} and ${ms.least.toFixed(1)} | ${bytes.median.toFixed(1)} and ${bytes.least.toFixed(1)} |`,
      );
    }
  }
});

BunRuntime.runMain(main);
