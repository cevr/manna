import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Stdio } from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import {
  approved,
  documentOf,
  documentProblems,
  storeProblems,
  texts,
  unapproved,
  wordForPage,
  type Served,
} from '../src/data/stops/approval.ts';
import { stops } from '../src/data/stops/index.ts';
import type { rowsOf } from '../src/data/stops/outline.ts';

/** Why the document could not be written, or does not hold. */
class PrintError extends Data.TaggedError('PrintError')<{ readonly message: string }> {}

const FLAGS = ['--check', '--approved'];
const USAGE = 'usage: bun scripts/stops-print.ts <file>.md | [--check] [--approved] [<file>.md]';

const APP = `${import.meta.dir}/..`;
const REPOSITORY = `${APP}/../..`;
/** The folders the stops are kept in, the first of these a commit has: the page he read was served before they were a package of their own. */
const HOMES = ['packages/reckonings', 'apps/chart1844'];
const OUTLINE = 'src/data/stops/outline.ts';
/** What reads a stop's rows, taken as it is today: it holds no word of a stop or a record. */
const READERS = [OUTLINE, 'src/stops/words.ts', 'src/stops/frame.ts'];

/** What each stop showed at `commit`: today's rows of that commit's stops and records. */
const rowsAt = Effect.fn('rowsAt')(function* (commit: string) {
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'stops-print-' });
  const exitOf = (command: string, ...args: ReadonlyArray<string>) =>
    spawner.exitCode(
      ChildProcess.make(command, args, { cwd: REPOSITORY, forceKillAfter: '5 seconds' }),
    );
  const run = Effect.fn('run')(function* (command: string, ...args: ReadonlyArray<string>) {
    const code = yield* exitOf(command, ...args);
    if (code !== 0)
      return yield* new PrintError({ message: `${command} could not read the page at ${commit}` });
  });
  const homes = yield* Effect.filter(HOMES, (folder) =>
    Effect.map(exitOf('git', 'cat-file', '-e', `${commit}:${folder}/src`), (code) => code === 0),
  );
  if (homes.length === 0)
    return yield* new PrintError({ message: `no stops are kept at ${commit}` });
  for (const home of homes.slice(0, 1))
    yield* run('git', 'archive', '-o', `${dir}/src.tar`, `${commit}:${home}`, 'src');
  yield* run('tar', '-xf', `${dir}/src.tar`, '-C', dir);
  for (const file of READERS) yield* fs.copyFile(`${APP}/${file}`, `${dir}/${file}`);
  yield* fs.symlink(`${APP}/node_modules`, `${dir}/node_modules`);
  const importHere = <A>(file: string): Promise<A> => import(`${dir}/${file}`);
  const load = <A>(file: string) =>
    Effect.tryPromise({
      try: () => importHere<A>(file),
      catch: (cause) => new PrintError({ message: `no outline at ${commit}: ${String(cause)}` }),
    });
  const today = yield* load<{ readonly rowsOf: typeof rowsOf }>(OUTLINE);
  const then = yield* load<{ readonly stops: typeof stops }>('src/data/stops/index.ts');
  return then.stops.map((stop) => ({ id: stop.id, rows: today.rowsOf(stop) }));
}, Effect.scoped);

/** For each stop whose page he has read, what it showed at the commit that served it. */
const servedPages = Effect.gen(function* () {
  const read = stops.flatMap(({ id }) =>
    Option.toArray(wordForPage(id)).map((word) => ({ id, word })),
  );
  const pages = yield* Effect.forEach(read, ({ id, word }) =>
    Effect.map(rowsAt(word.commit), (each) =>
      each
        .filter((stop) => stop.id === id)
        .map(({ rows }): readonly [string, Served] => [id, { word, rows }]),
    ),
  );
  return Object.fromEntries(pages.flat());
});

/**
 * Writes the owner's document of every text of ours in the tour to a Markdown file. `--check` writes
 * nothing: it fails where the document leaves a text out, the store holds a wrong entry, or the file
 * named is not the document as it is now. It names the texts not approved and passes, since a text
 * may wait for the owner; `--approved` is the same check, and fails while one waits. A document says
 * of each stop whose page he has read whether it shows the same now, and if not what changed, worked out from that commit.
 */
const print = Effect.gen(function* () {
  const args = yield* (yield* Stdio.Stdio).args;
  const flags = args.filter((arg) => arg.startsWith('--'));
  const files = args.filter((arg) => !arg.startsWith('--'));
  const known = flags.every((flag) => FLAGS.includes(flag));
  if (!known || files.length > 1 || files.some((file) => !file.endsWith('.md')) || !args.length)
    return yield* new PrintError({ message: USAGE });
  const fs = yield* FileSystem.FileSystem;
  const [served = {}] = yield* Effect.forEach(files, () => servedPages);
  const document = documentOf(approved, served);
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
