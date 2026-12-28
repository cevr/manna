/**
 * The records are what the corpus gives: the export run again, every file of it compared with the
 * committed one. It reads the corpus of this machine; a machine that has none says so, and compares
 * nothing.
 */
import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Console, Effect, FileSystem, Path } from 'effect';

import { corpusFile, exportBooks } from './book-export.ts';

const holdExport = Effect.fn('export.hold')(function* (corpus: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const content = path.join(import.meta.dir, '../content');
  const { files, unread } = yield* exportBooks(corpus);
  const committed = (yield* fs.readDirectory(path.join(content, 'books'), { recursive: true }))
    .filter((file) => file.endsWith('.jsonl'))
    .map((file) => `books/${file}`);
  expect([...files.keys()].toSorted()).toEqual(committed.toSorted());
  const changed = yield* Effect.filter([...files], ([file, text]) =>
    fs.readFileString(path.join(content, file)).pipe(Effect.map((own) => own !== text)),
  );
  expect(changed.map(([file]) => file)).toEqual([]);
  expect(unread).toEqual(['SDP 99.2: Psalm 51:17']);
});

describe('the export', () => {
  test('gives the committed bytes again, or says that this machine has no corpus', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const corpus = yield* corpusFile;
        if (yield* fs.exists(corpus)) return yield* holdExport(corpus);
        yield* Console.warn(`skipped: there is no corpus at ${corpus} to export from`);
      }).pipe(Effect.provide(BunServices.layer)),
    ));
});
