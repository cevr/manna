import { BunServices } from '@effect/platform-bun';
import { writeLocalBook, type LocalBook } from '@manna/core/local-book';
import { Cause, ConfigProvider, Effect, Exit, FileSystem, Layer, Logger, Runtime } from 'effect';
import { FetchHttpClient } from 'effect/http';
import { Command } from 'effect/cli';
import { describe, expect, it } from 'effect-bun-test';

import { egwWithSubcommands } from '../../src/commands/egw.js';
import { CliProcessLive } from '../../src/services/process.js';

/** Runs `manna egw <args>` with HOME at `home` and no EGW_PARAGRAPH_DB. */
const run = (home: string, args: readonly string[]) =>
  Effect.exit(Command.runWith(egwWithSubcommands, { version: 'test' })([...args])).pipe(
    Effect.provide(Layer.mergeAll(Logger.layer([]), CliProcessLive, FetchHttpClient.layer)),
    Effect.provideService(
      ConfigProvider.ConfigProvider,
      ConfigProvider.fromUnknown({ HOME: home }),
    ),
  );

const book: LocalBook = {
  meta: {
    code: 'TEST89',
    title: 'A Test Book',
    author: 'Nobody',
    year: 1889,
    publisher: 'None',
    shelf: 'pioneer-library',
    source: { url: 'https://example.invalid/test.pdf', sha256: '0'.repeat(64) },
  },
  paragraphs: [
    { page: 1, kind: 'heading', level: 2, text: 'A Reading' },
    { page: 1, kind: 'answer', text: '“In the beginning.” Gen. 1:1.' },
  ],
};

describe('manna egw add and remove with --db', () => {
  it.scoped('write only the database --db names and never open the default one', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-db-' });
      const home = `${dir}/home`;
      yield* fs.makeDirectory(home);
      const db = `${dir}/scratch.db`;
      const folder = `${dir}/book`;
      yield* writeLocalBook(folder, book);

      const added = yield* run(home, ['add', folder, '--db', db, '--json']);
      const removed = yield* run(home, ['remove', 'TEST89', '--db', db]);
      const refused = yield* run(home, ['remove', 'NOPE9', '--db', db]);

      expect(Exit.isSuccess(added)).toBe(true);
      expect(Exit.isSuccess(removed)).toBe(true);
      expect(Exit.isFailure(refused)).toBe(true);
      if (Exit.isFailure(refused)) {
        const error = Cause.squash(refused.cause);
        expect(error).toBeInstanceOf(Error);
        expect(String(error)).toContain('no local book has the code NOPE9');
        expect(Runtime.getErrorReported(error)).toBe(false);
      }
      expect(yield* fs.exists(db)).toBe(true);
      expect(yield* fs.exists(`${home}/.bible`)).toBe(false);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});
