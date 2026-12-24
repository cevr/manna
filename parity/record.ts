#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { caseFlag, seedFlag } from './flags.ts';
import { writeFrozen } from './frozen.ts';
import { runSession } from './session.ts';
import { suiteNamed } from './suite.ts';
import { referenceProgram, root, storeDigests } from './world.ts';

const record = Effect.fn('record')(function* (name: string, seed: number) {
  const spawner = yield* ChildProcessSpawner;
  const suite = yield* suiteNamed(name);
  const reference = (yield* spawner.string(
    ChildProcess.make('git', ['rev-parse', 'HEAD'], {
      cwd: yield* root,
      forceKillAfter: '5 seconds',
    }),
  )).trim();
  const stores = yield* storeDigests(suite);
  const program = yield* referenceProgram;
  const results = yield* Effect.forEach(suite.sessions(seed), (session) =>
    runSession(suite, session, program),
  );
  const cases = Object.fromEntries(results.flat().map(({ key, result }) => [key, result]));
  const file = yield* writeFrozen(name, seed, { header: { reference, stores }, cases });
  yield* Console.log(`recorded ${Object.keys(cases).length} answers into ${file} at ${reference}`);
});

Command.make('record', { name: caseFlag, seed: seedFlag }, ({ name, seed }) =>
  record(name, seed),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
