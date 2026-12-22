import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Schema, Stdio } from 'effect';

import { digestOf, GroundsFile } from './grounds.ts';

/** Why no digest was written. */
class ReadError extends Data.TaggedError('ReadError')<{ readonly message: string }> {}

const FILE = new URL('grounds.json', import.meta.url).pathname;

/**
 * Writes anew the digests of the records named in grounds.json, once their sentences have been read again beside the
 * verses. It names the records it was asked for and touches no other: `bun read-grounds.ts <id>,<id>`, then
 * `oxfmt grounds.json`.
 */
const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const args = yield* (yield* Stdio.Stdio).args;
  const ids = new Set((args[0] ?? '').split(',').filter((id) => id !== ''));
  const held = yield* fs
    .readFileString(FILE)
    .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile)));
  const recordOf = (of: string) => of.split(' ')[0] ?? '';
  const known = new Set(held.map((each) => recordOf(each.of)));
  const unknown = [...ids].filter((id) => !known.has(id));
  if (ids.size === 0 || unknown.length > 0)
    return yield* new ReadError({
      message: `name the records whose sentences you read again${unknown.map((id) => `; no ${id}`).join('')}`,
    });
  const read = held.map((each) => ({
    ...each,
    digest: Option.getOrElse(
      Option.liftPredicate(digestOf(each), () => ids.has(recordOf(each.of))),
      () => each.digest,
    ),
  }));
  yield* fs.writeFileString(FILE, `${yield* Schema.encodeEffect(GroundsFile)(read)}\n`);
  yield* Console.log(`read again: ${[...ids].join(', ')}`);
});

BunRuntime.runMain(program.pipe(Effect.provide(BunServices.layer)));
