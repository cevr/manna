import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Stdio } from 'effect';

import {
  documentOf,
  documentProblems,
  storeProblems,
  texts,
  unapproved,
} from '../src/data/stops/approval.ts';

/** Why the document could not be written, or does not hold. */
class PrintError extends Data.TaggedError('PrintError')<{ readonly message: string }> {}

const FLAGS = ['--check', '--approved'];
const USAGE = 'usage: bun scripts/stops-print.ts <file>.md | [--check] [--approved] [<file>.md]';

/**
 * Writes the owner's document of every text of ours in the tour to a Markdown file. `--check` writes
 * nothing: it fails where the document leaves a text out, the store holds a wrong entry, or the file
 * named is not the document as it is now. It names the texts not approved and passes, since a text
 * may wait for the owner; `--approved` is the same check, and fails while one waits.
 */
const print = Effect.gen(function* () {
  const args = yield* (yield* Stdio.Stdio).args;
  const flags = args.filter((arg) => arg.startsWith('--'));
  const files = args.filter((arg) => !arg.startsWith('--'));
  const known = flags.every((flag) => FLAGS.includes(flag));
  if (!known || files.length > 1 || files.some((file) => !file.endsWith('.md')) || !args.length)
    return yield* new PrintError({ message: USAGE });
  const fs = yield* FileSystem.FileSystem;
  const document = documentOf();
  const waiting = unapproved();
  const count = `${texts.length} texts, ${waiting.length} not approved`;
  if (flags.length === 0) {
    for (const file of files) yield* fs.writeFileString(file, document);
    return yield* Console.log(`wrote ${count}`);
  }
  const stale: string[] = [];
  for (const file of files)
    if ((yield* fs.readFileString(file)) !== document)
      stale.push(`${file}: not the document as it is now`);
  yield* Console.log([count, ...waiting.map((name) => `not approved: ${name}`)].join('\n'));
  const problems = [
    ...documentProblems(document),
    ...storeProblems(),
    ...stale,
    ...waiting
      .filter(() => flags.includes('--approved'))
      .map((name) => `${name}: waits for the owner's word`),
  ];
  if (problems.length > 0) return yield* new PrintError({ message: problems.join('\n') });
});

print.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
