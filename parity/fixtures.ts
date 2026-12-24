import { Database } from 'bun:sqlite';
import { Effect, FileSystem, Path, Predicate } from 'effect';

import type { World } from './suite.ts';

/** Makes a store of the world from SQL, a clone of `from` first when it is
 *  named. Both are paths under the world's folder. A `live` store is copied
 *  while it is still open, so its last writes are in a `-wal` file beside it. */
export const makeStore = Effect.fn('makeStore')(function* (
  world: World,
  input: {
    readonly file: string;
    readonly from?: string;
    readonly sql: string;
    readonly live?: boolean;
  },
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const file = path.join(world.dir, input.file);
  let made = file;
  if (input.live === true) made = `${file}.open`;
  yield* fs.makeDirectory(path.dirname(file), { recursive: true });
  if (Predicate.isNotUndefined(input.from))
    yield* fs.copyFile(path.join(world.dir, input.from), made);
  yield* Effect.acquireUseRelease(
    Effect.sync(() => new Database(made, { create: true })),
    (db) =>
      Effect.gen(function* () {
        yield* Effect.sync(() => db.exec(input.sql));
        if (made === file) return;
        yield* fs.copyFile(made, file);
        yield* fs.copyFile(`${made}-wal`, `${file}-wal`);
      }),
    (db) => Effect.sync(() => db.close()),
  );
});
