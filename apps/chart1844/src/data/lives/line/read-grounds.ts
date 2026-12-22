import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Schema, Stdio } from 'effect';

import { digestOfNote, PrintedFile, PRINTER, readingsPage, wholeOf } from '../printed.ts';
import { digestOf, GroundsFile } from './grounds.ts';

/** Why no digest was written. */
class ReadError extends Data.TaggedError('ReadError')<{ readonly message: string }> {}

const fileAt = (name: string) => new URL(name, import.meta.url).pathname;
const GROUNDS = fileAt('grounds.json');
const PRINTED = fileAt('../printed.json');
const PAGE = fileAt('../readings.md');
const recordOf = (of: string) => of.split(' ')[0] ?? '';

/**
 * Writes anew the digests of what it is asked for, once a reader has read it again beside its words: the sentences and
 * notes of a record by its id, or a list that is read whole by its name in printed.json. It touches no other digest, and
 * writes readings.md from the two files, so each new digest shows the pair it is for. Run
 * `bun read-grounds.ts <id>,<id>`, then `oxfmt` on both files.
 */
const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const args = yield* (yield* Stdio.Stdio).args;
  const asked = new Set((args[0] ?? '').split(',').filter((id) => id !== ''));
  const grounds = yield* fs
    .readFileString(GROUNDS)
    .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile)));
  const printed = yield* fs
    .readFileString(PRINTED)
    .pipe(Effect.flatMap(Schema.decodeEffect(PrintedFile)));
  const whole = wholeOf(yield* fs.readFileString(PRINTER));
  const known = new Set([
    ...grounds.map((each) => recordOf(each.of)),
    ...printed.notes.flatMap((each) => each.of.map(recordOf)),
    ...Object.keys(whole),
  ]);
  const unknown = [...asked].filter((id) => !known.has(id));
  if (asked.size === 0 || unknown.length > 0)
    return yield* new ReadError({
      message: `name the records or the lists you read again${unknown.map((id) => `; no ${id}`).join('')}`,
    });
  const renewed = <A extends { readonly digest: string }>(
    each: A,
    ids: ReadonlyArray<string>,
    digest: string,
  ): A => ({
    ...each,
    digest: Option.getOrElse(
      Option.liftPredicate(digest, () => ids.some((id) => asked.has(recordOf(id)))),
      () => each.digest,
    ),
  });
  const read = grounds.map((each) => renewed(each, [each.of], digestOf(each)));
  const file = {
    whole: Object.fromEntries(
      Object.entries(whole).map(([name, digest]) => [
        name,
        Option.getOrElse(
          Option.liftPredicate(digest, () => asked.has(name)),
          () => printed.whole[name] ?? '',
        ),
      ]),
    ),
    notes: printed.notes.map((each) => renewed(each, each.of, digestOfNote(each))),
  };
  yield* fs.writeFileString(GROUNDS, `${yield* Schema.encodeEffect(GroundsFile)(read)}\n`);
  yield* fs.writeFileString(PRINTED, `${yield* Schema.encodeEffect(PrintedFile)(file)}\n`);
  yield* fs.writeFileString(PAGE, readingsPage(read, file));
  yield* Console.log(`read again: ${[...asked].join(', ')}`);
});

BunRuntime.runMain(program.pipe(Effect.provide(BunServices.layer)));
