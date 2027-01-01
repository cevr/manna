#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, Path, Schema } from 'effect';
import { Command } from 'effect/cli';

import { binaryFlag } from './flags.ts';
import { execute } from './process.ts';
import { step } from './suite.ts';
import { root, worldFor } from './world.ts';

class BuiltDiffer extends Schema.TaggedError<BuiltDiffer>()('BuiltDiffer', {
  reason: Schema.String,
}) {
  override get message() {
    return `BUILT EXIT: 1 (${this.reason})`;
  }
}

/** What the two built programs say that the TypeScript one from source does not.
 *  `--version` names the commit they were built from, one commit. `manna sync` makes a checkout's Bible store from a checkout's files, which it
 *  finds from its own source: a built program looks for them at the root of the disk, and
 *  fails after its first line. Both programs say that line and end with 1. */
const check = Effect.fn('check')(function* ({ binary }: { readonly binary: string }) {
  const path = yield* Path.Path;
  const base = yield* root;
  const world = yield* worldFor({ stores: {}, mutants: [], sessions: () => [] });
  const original = path.join(base, 'packages/cli/bin/manna');
  const candidate = path.resolve(base, binary);
  const [one, other] = yield* Effect.forEach([original, candidate], (program) =>
    Effect.map(execute([program], step('--version'), world), ({ out }) => out),
  );
  if (one !== other) return yield* BuiltDiffer.make({ reason: `${one} and ${other}` });
  for (const program of [original, candidate])
    for (const args of [['sync'], ['sync', '--force']]) {
      const said = yield* execute([program], step(...args), world);
      const line = said.out.split(/^\[\d\d:/m)[0];
      if (line !== '=== Bible Database Sync ===\n\n' || said.code !== 1)
        return yield* BuiltDiffer.make({ reason: `${path.basename(program)} ${args.join(' ')}` });
    }
  yield* Console.log('BUILT EXIT: 0');
}, Effect.scoped);

Command.make('built', { binary: binaryFlag }, check).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
