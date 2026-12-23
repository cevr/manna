#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Effect, Stdio } from 'effect';

import { runTasksBounded, SLOW_POLL_MS, SLOW_TASK_BOUND_MS } from './gate-tests/bound.ts';

/**
 * Runs the `turbo run` command given as arguments (`test-slow.sh`'s) in the
 * current folder: a task that outlives `SLOW_TASK_BOUND_MS` is named and
 * ended, the tasks after it still run, and the exit code is then 124.
 */
Effect.gen(function* () {
  const command = yield* (yield* Stdio.Stdio).args;
  if (!Arr.isReadonlyArrayNonEmpty(command))
    return yield* Effect.die('usage: bun slow-tasks.ts <command> [<argument>…]');
  const [program, ...args] = command;
  const ended = yield* runTasksBounded({
    command: [program, ...args],
    cwd: process.cwd(),
    boundMs: SLOW_TASK_BOUND_MS,
    pollMs: SLOW_POLL_MS,
    graceMs: 3_000,
  });
  yield* Effect.sync(() => {
    process.exitCode = ended.code;
  });
}).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
