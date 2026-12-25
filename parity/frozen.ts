import { Effect, FileSystem, Path, Schema } from 'effect';

import { Result } from './process.ts';

/** The TypeScript CLI's answers for a suite and seed, recorded once by
 *  `record.ts`: the commit they were made at, the sha256 of every store file the
 *  suite reads, and one result per step. */
export const Recorded = Schema.Struct({
  header: Schema.Struct({
    reference: Schema.String,
    stores: Schema.Record(Schema.String, Schema.String),
  }),
  cases: Schema.Record(Schema.String, Result),
});

const RecordedJson = Schema.fromJsonString(Recorded, { space: 1 });

/** Where the answers of a suite and seed are kept. */
const frozenPath = (name: string, seed: number) =>
  Effect.map(Path.Path, (path) => path.join(import.meta.dir, 'frozen', `${name}-${seed}.json`));

/** The recorded answers of a suite and seed. */
export const readFrozen = Effect.fn('readFrozen')(function* (name: string, seed: number) {
  const fs = yield* FileSystem.FileSystem;
  return yield* Schema.decodeEffect(RecordedJson)(
    yield* fs.readFileString(yield* frozenPath(name, seed)),
  );
});

/** Keeps the answers of a suite and seed; gives the file they are in. */
export const writeFrozen = Effect.fn('writeFrozen')(function* (
  name: string,
  seed: number,
  recorded: typeof Recorded.Type,
) {
  const fs = yield* FileSystem.FileSystem;
  const file = yield* frozenPath(name, seed);
  yield* fs.writeFileString(file, `${yield* Schema.encodeEffect(RecordedJson)(recorded)}\n`);
  return file;
});
