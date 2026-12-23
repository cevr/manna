import { BunServices } from '@effect/platform-bun';
import * as EGWDbBun from '@manna/core/egw-db/bun';
import { writeLocalBook, type LocalBook } from '@manna/core/local-book';
import { Database } from 'bun:sqlite';
import {
  Cause,
  ConfigProvider,
  Console,
  Effect,
  Exit,
  FileSystem,
  Layer,
  Logger,
  Option,
  Runtime,
} from 'effect';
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

  it.scoped(
    'a dry run leaves the database byte-equal and creates none, and remove creates none',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-dry-' });
        const home = `${dir}/home`;
        yield* fs.makeDirectory(home);
        const folder = `${dir}/book`;
        yield* writeLocalBook(folder, book);
        const sha = (path: string) =>
          Effect.map(fs.readFile(path), (bytes) =>
            new Bun.CryptoHasher('sha256').update(bytes).digest('hex'),
          );

        const absent = `${dir}/absent.db`;
        const dryAbsent = yield* run(home, ['add', folder, '--db', absent, '--dry-run']);
        const removeAbsent = yield* run(home, ['remove', 'TEST89', '--db', absent]);
        expect(Exit.isSuccess(dryAbsent)).toBe(true);
        expect(Exit.isFailure(removeAbsent)).toBe(true);
        expect(yield* fs.exists(absent)).toBe(false);

        const db = `${dir}/corpus.db`;
        yield* Effect.scoped(Layer.build(EGWDbBun.layerBunWithClient(db)));
        const empty = yield* sha(db);
        const dryFirst = yield* run(home, ['add', folder, '--db', db, '--dry-run']);
        expect(Exit.isSuccess(dryFirst)).toBe(true);
        expect(yield* sha(db)).toBe(empty);

        expect(Exit.isSuccess(yield* run(home, ['add', folder, '--db', db]))).toBe(true);
        const added = yield* sha(db);
        const dryAgain = yield* run(home, ['add', folder, '--db', db, '--dry-run']);
        expect(Exit.isSuccess(dryAgain)).toBe(true);
        expect(yield* sha(db)).toBe(added);
        expect(yield* fs.exists(`${home}/.bible`)).toBe(false);
      }).pipe(Effect.provide(BunServices.layer)),
  );
});

/** Runs `manna egw <args>` as `run` does, recording what it prints. */
const runRecorded = (home: string, args: readonly string[]) =>
  Effect.gen(function* () {
    const out: string[] = [];
    const err: string[] = [];
    const recording: Console.Console = {
      ...Console.Console.defaultValue(),
      log: (...parts: readonly unknown[]) => {
        out.push(parts.map(String).join(' '));
      },
      error: (...parts: readonly unknown[]) => {
        err.push(parts.map(String).join(' '));
      },
    };
    const exit = yield* run(home, args).pipe(Effect.provideService(Console.Console, recording));
    return {
      exit,
      out,
      err: err
        .join('\n')
        .split('\n')
        .filter((line) => line.length > 0),
    };
  });

/** A corpus database in WAL journal mode, closed, so no -wal or -shm stays
 *  beside it; with `library`, a library book holds the code TEST89. */
const corpusAt = (path: string, library: boolean) =>
  Effect.scoped(Layer.build(EGWDbBun.layerBunWithClient(path))).pipe(
    Effect.andThen(
      Effect.sync(() => {
        if (!library) return;
        const db = new Database(path);
        db.run(`INSERT INTO books (book_id, book_code, book_title, book_author, created_at)
          VALUES (4242, 'TEST89', 'A Library Book', 'Somebody', '2026-12-15')`);
        db.close();
      }),
    ),
  );

/** The bytes of `path`, where it is, and whether a -wal and a -shm stand
 *  beside it. */
const filesAt = (path: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    let bytes = 'absent';
    if (yield* fs.exists(path))
      bytes = new Bun.CryptoHasher('sha256').update(yield* fs.readFile(path)).digest('hex');
    const sides = yield* Effect.forEach([`${path}-wal`, `${path}-shm`], (side) =>
      Effect.map(fs.exists(side), (there) => `${side} ${String(there)}`),
    );
    return [`${path} ${bytes}`, ...sides];
  });

describe('manna egw add and remove on a plain copy of a corpus database', () => {
  it.scoped(
    'a dry run, a refused add and a refused remove leave the copy byte-equal with no -wal or -shm',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-plain-' });
        const home = `${dir}/home`;
        yield* fs.makeDirectory(home);
        const folder = `${dir}/book`;
        yield* writeLocalBook(folder, book);
        const corpus = `${dir}/corpus.db`;
        yield* corpusAt(corpus, true);
        const header = yield* fs.readFile(corpus);
        expect([header[18], header[19]]).toEqual([2, 2]);
        const plain = `${dir}/plain.db`;
        yield* fs.writeFile(plain, header);
        const before = yield* filesAt(plain);
        expect(before.slice(1)).toEqual([`${plain}-wal false`, `${plain}-shm false`]);

        const dry = yield* runRecorded(home, ['add', folder, '--db', plain, '--dry-run']);
        expect(Exit.isFailure(dry.exit)).toBe(true);
        expect(dry.err).toEqual([expect.stringContaining('TEST89 collides with TEST89')]);
        expect(yield* filesAt(plain)).toEqual(before);

        const added = yield* runRecorded(home, ['add', folder, '--db', plain]);
        expect(Exit.isFailure(added.exit)).toBe(true);
        expect(added.err).toEqual([expect.stringContaining('TEST89 collides with TEST89')]);
        expect(yield* filesAt(plain)).toEqual(before);

        const removed = yield* runRecorded(home, ['remove', 'TEST89', '--db', plain]);
        expect(Exit.isFailure(removed.exit)).toBe(true);
        expect(removed.err).toEqual([expect.stringContaining('TEST89 was not added locally')]);
        expect(yield* filesAt(plain)).toEqual(before);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.scoped('a dry run reports a book on a plain copy, as FORMAT.md says to try one first', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-try-' });
      const home = `${dir}/home`;
      yield* fs.makeDirectory(home);
      const folder = `${dir}/book`;
      yield* writeLocalBook(folder, {
        ...book,
        paragraphs: [
          ...book.paragraphs,
          { page: 1, kind: 'note', text: 'Gen. 1:1. Verse 2. And verse 3.' },
        ],
      });
      const corpus = `${dir}/corpus.db`;
      yield* corpusAt(corpus, false);
      const plain = `${dir}/plain.db`;
      yield* fs.writeFile(plain, yield* fs.readFile(corpus));
      const before = yield* filesAt(plain);

      const dry = yield* runRecorded(home, ['add', folder, '--db', plain, '--dry-run']);
      expect(Exit.isSuccess(dry.exit)).toBe(true);
      expect(dry.out[0]).toContain('dry-run TEST89');
      expect(dry.out.slice(1)).toEqual([
        '2 relative citations left unlinked: nothing in their paragraph says which chapter',
        '2 of them with a candidate from an explicit citation before them: declare its place (placed) to link it',
        expect.stringMatching(
          /^ {2}unlinked relative citation at .+: Verse 2, perhaps Genesis 1:2$/,
        ),
        expect.stringMatching(
          /^ {2}unlinked relative citation at .+: verse 3, perhaps Genesis 1:3$/,
        ),
      ]);
      expect(yield* filesAt(plain)).toEqual(before);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});

describe('manna egw add and remove failures', () => {
  it.scoped('each prints one line, exits 1 with no stack trace, and writes no database', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-fail-' });
      const home = `${dir}/home`;
      yield* fs.makeDirectory(home);
      const folder = `${dir}/book`;
      yield* writeLocalBook(folder, book);
      const badBook = `${dir}/bad`;
      yield* fs.makeDirectory(badBook);
      yield* fs.writeFileString(`${badBook}/book.json`, '{"code":');
      yield* fs.writeFileString(`${badBook}/paragraphs.jsonl`, '');
      const noParagraphs = `${dir}/half`;
      yield* writeLocalBook(noParagraphs, book);
      yield* fs.remove(`${noParagraphs}/paragraphs.jsonl`);
      const corpus = `${dir}/corpus.db`;
      yield* corpusAt(corpus, false);
      const text = `${dir}/text.db`;
      yield* fs.writeFileString(text, 'not a database, only words\n'.repeat(200));
      const other = `${dir}/other.db`;
      yield* Effect.sync(() => {
        const db = new Database(other);
        db.run('CREATE TABLE notes (body TEXT)');
        db.close();
      });
      const missing = `${dir}/missing.db`;

      const cases: readonly {
        readonly name: string;
        readonly args: readonly string[];
        readonly says: string;
      }[] = [
        {
          name: 'missing folder',
          args: ['add', `${dir}/nowhere`, '--db', corpus, '--dry-run'],
          says: 'nowhere',
        },
        {
          name: 'bad book file',
          args: ['add', badBook, '--db', corpus, '--dry-run'],
          says: 'book.json',
        },
        {
          name: 'missing book file',
          args: ['add', noParagraphs, '--db', corpus],
          says: 'paragraphs.jsonl',
        },
        {
          name: 'dry run on a text file',
          args: ['add', folder, '--db', text, '--dry-run'],
          says: 'text.db',
        },
        { name: 'add to a text file', args: ['add', folder, '--db', text], says: 'text.db' },
        {
          name: 'remove from a text file',
          args: ['remove', 'TEST89', '--db', text],
          says: 'text.db',
        },
        {
          name: 'dry run on another database',
          args: ['add', folder, '--db', other, '--dry-run'],
          says: 'other.db',
        },
        { name: 'add to another database', args: ['add', folder, '--db', other], says: 'other.db' },
        {
          name: 'remove from another database',
          args: ['remove', 'TEST89', '--db', other],
          says: 'other.db',
        },
        {
          name: 'remove from a missing database',
          args: ['remove', 'TEST89', '--db', missing],
          says: 'missing.db',
        },
        {
          name: 'refused remove',
          args: ['remove', 'NOPE9', '--db', corpus],
          says: 'no local book has the code NOPE9',
        },
      ];
      const files = () => Effect.forEach([corpus, text, other, missing], filesAt);
      const before = yield* files();
      const seen = yield* Effect.forEach(cases, (entry) =>
        Effect.map(runRecorded(home, entry.args), (result) => {
          const failure = Exit.match(result.exit, {
            onSuccess: () => Option.none<unknown>(),
            onFailure: (cause) => Option.some(Cause.squash(cause)),
          });
          return {
            name: entry.name,
            failed: Option.isSome(failure),
            reported: Option.exists(failure, (error) => Runtime.getErrorReported(error)),
            lines: result.err.length,
            says: result.err.join(' ').includes(entry.says),
            out: result.out.length,
          };
        }),
      );
      expect(seen).toEqual(
        cases.map((entry) => ({
          name: entry.name,
          failed: true,
          reported: false,
          lines: 1,
          says: true,
          out: 0,
        })),
      );
      expect(yield* files()).toEqual(before);
      expect(yield* fs.exists(`${home}/.bible`)).toBe(false);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});

describe('manna egw add and relink with no KJV in the corpus', () => {
  it.scoped('end with one line saying how many links wait and what to run', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-local-waiting-' });
      const home = `${dir}/home`;
      yield* fs.makeDirectory(`${home}/.bible`, { recursive: true });
      const folder = `${dir}/book`;
      yield* writeLocalBook(folder, {
        ...book,
        paragraphs: [
          { page: 1, kind: 'note', text: 'Verses 36 and 37 describe it.', place: 'Daniel 11' },
        ],
      });

      const added = yield* runRecorded(home, ['add', folder]);
      const relinked = yield* runRecorded(home, ['relink']);

      expect([Exit.isSuccess(added.exit), Exit.isSuccess(relinked.exit)]).toEqual([true, true]);
      const says =
        '1 link(s) that print only verse numbers were read without the KJV and name fewer verses than they list: run `manna egw download --id 1965` if the corpus lacks it, then `manna egw relink`';
      expect(added.out.at(-1)).toBe(says);
      expect(relinked.out).toEqual(['Relinked 1 book(s): 1 paragraphs, 1 links', says]);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});
