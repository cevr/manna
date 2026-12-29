/**
 * Writes `content/books/` from the corpus on this machine: `bun run export-books`. Run by hand, and
 * the records committed; nothing the gate or a deploy runs reads the corpus.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Path } from 'effect';

import { corpusFile, exportBooks } from './book-export.ts';

const write = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const content = path.join(import.meta.dir, '../content');
  const { files, unread } = yield* exportBooks(yield* corpusFile);
  yield* fs.remove(path.join(content, 'books'), { recursive: true, force: true });
  for (const [file, text] of files) {
    const to = path.join(content, file);
    yield* fs.makeDirectory(path.dirname(to), { recursive: true });
    yield* fs.writeFileString(to, text);
  }
  yield* Console.log(`${String(files.size)} files`);
  yield* Effect.forEach(unread, (link) => Console.log(`names no verse: ${link}`));
});

BunRuntime.runMain(write.pipe(Effect.provide(BunServices.layer)));
