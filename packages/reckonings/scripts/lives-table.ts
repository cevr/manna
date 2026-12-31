import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Path, Stdio } from 'effect';

import { pagesOf } from '../src/data/lives/pages.ts';
import { printedFrom } from '../src/data/lives/records.ts';

/** Why the tables could not be written. */
class TableError extends Data.TaggedError('TableError')<{ readonly message: string }> {}

/** Writes the six tables of `pages.ts` to a folder. Run: `bun scripts/lives-table.ts <folder>`. */
const write = Effect.gen(function* () {
  const [folder] = yield* (yield* Stdio.Stdio).args;
  if (!folder)
    return yield* new TableError({ message: 'usage: bun scripts/lives-table.ts <folder>' });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  for (const [name, page] of Object.entries(pagesOf(printedFrom)))
    yield* fs.writeFileString(path.join(folder, name), page);
  const { lives, steps, events, landmarks, reigns, israel, undated, genealogies } = printedFrom;
  yield* Console.log(
    `wrote ${lives.length} lives, ${steps.length} rows, ${events.length} events, ${landmarks.length} landmarks, ${reigns.length + israel.length} reigns, ${undated.length} persons with no year and ${genealogies.length} genealogies to ${folder}`,
  );
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
