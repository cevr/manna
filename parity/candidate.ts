import { Effect, FileSystem, Path } from 'effect';

import type { Suite } from './suite.ts';

/** The program a suite runs: the built one in its place, or `alone` a copy with
 *  no TypeScript binary beside it, until the scope ends. A `bare` suite's
 *  program has no `data` folder either, as the CLI that runs from source. */
export const candidateOf = Effect.fn('candidateOf')(function* (
  suite: Suite,
  built: string,
  alone: boolean,
) {
  const bare = suite.bare === true;
  if (!alone && !bare) return built;
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = path.join(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-alone-' }), 'bin');
  yield* fs.makeDirectory(folder);
  const candidate = path.join(folder, path.basename(built));
  yield* fs.copyFile(built, candidate);
  if (!bare) yield* fs.symlink(path.join(path.dirname(built), 'data'), path.join(folder, 'data'));
  return candidate;
});
