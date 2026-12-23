/** Making room for the check's scratch copy of a database. */

import { Effect, FileSystem, Option } from 'effect';

import { SourceError } from './sources.ts';

/** Deletes the old copy at `to`, with its side files, so `from` can be copied
 *  there. Refused, before anything is deleted, when both paths lead to one
 *  file: that would delete the database the check was given. */
export const clearOldCopy = Effect.fn('br1889.clearOldCopy')(function* (from: string, to: string) {
  const fs = yield* FileSystem.FileSystem;
  const real = (path: string) => fs.realPath(path).pipe(Effect.option);
  const given = yield* real(from);
  const old = yield* real(to);
  if (Option.isSome(given) && Option.isSome(old) && given.value === old.value)
    return yield* SourceError.make({
      message: `${from} is the check's own scratch copy, which it deletes and copies anew: give it another database`,
    });
  for (const suffix of ['', '-wal', '-shm'])
    yield* fs.remove(`${to}${suffix}`, { force: true }).pipe(Effect.orDie);
});
