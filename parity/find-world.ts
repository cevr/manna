import { Array as Arr, Config, Effect, FileSystem, Path, Schedule, Semaphore } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

// oxlint-disable-next-line eslint/no-restricted-imports -- core keeps to itself the stamps an index is current by, and only this harness makes indexes
import {
  type FindPaths,
  pioneerWanted,
  versesWanted,
} from '../packages/core/src/find/build-bun.ts';
import { PIONEER_SQL, stampSql, VERSES_SQL, WRITINGS_SQL } from './find-indexes.ts';
import { makeStore } from './fixtures.ts';
import type { World } from './suite.ts';

/** The stores `find` and `ties` read, of the installed `~/.bible`. */
export const FIND_STORES = ['bible.db', 'egw-paragraphs.db', 'find-verses.db', 'find-pioneer.db'];

/** Where the programs a session started are listed: none, in the records. */
export const STARTED = 'home/started.log';

/** The model takes four threads and up to 2 GB, so one session runs at a time. */
const oneAtATime = Semaphore.makeUnsafe(1);

/** Writes the name of each TypeScript program among this process's descendants
 *  to `STARTED` while the scope is open: a `manna-ts` or a Node anywhere, a Bun
 *  that a child started. A child itself may be the Bun of the reference. */
export const watchPrograms = Effect.fn('watchPrograms')(function* ({ dir }: World) {
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner;
  const look = Effect.gen(function* () {
    const table = yield* spawner.string(
      ChildProcess.make('ps', ['-axo', 'pid=,ppid=,comm='], { forceKillAfter: '5 seconds' }),
    );
    const parents = new Map<number, number>();
    const names = new Map<number, string>();
    for (const line of table.split('\n')) {
      const [, pid, parent, name = ''] = /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(line) ?? [];
      parents.set(Number(pid), Number(parent));
      names.set(Number(pid), name.replace(/^.*\//, ''));
    }
    const depth = (pid: number): number => {
      let above = 0;
      for (let at = pid; at > 1; at = parents.get(at) ?? 0) {
        if (at === process.pid) return above;
        above += 1;
      }
      return -1;
    };
    const found = [...names].filter(
      ([pid, name]) =>
        (/^(?:manna-ts|node)$/.test(name) && depth(pid) > 0) || (name === 'bun' && depth(pid) > 1),
    );
    if (!Arr.isArrayNonEmpty(found)) return;
    yield* fs.writeFileString(`${dir}/${STARTED}`, found.map(([, name]) => `${name}\n`).join(''), {
      flag: 'a',
    });
  });
  yield* look.pipe(
    Effect.ignore,
    Effect.repeat(Schedule.spaced('20 millis')),
    Effect.forkScoped({ startImmediately: true }),
  );
});

const TOKENS = 'models/onnx-community/embeddinggemma-300m-ONNX';

/** The folders of `BIBLE_DATA_DIR` that a case names, under the world's home. */
export const folder = (name: string) => ({ BIBLE_DATA_DIR: `$WORLD/home/cases/${name}` });

/** What a world of `find` or `ties` has beside the stores: the model, a folder
 *  of scratch files of its own, and folders whose indexes are made, missing, old
 *  or no index. */
export const findWorld = Effect.fn('findWorld')(function* (world: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  yield* Effect.acquireRelease(oneAtATime.take(1), () => oneAtATime.release(1));
  const home = path.join(world.dir, 'home');
  const cases = path.join(home, 'cases');
  const temporary = path.join(world.dir, 'tmp');
  yield* fs.makeDirectory(temporary);
  const clone = (from: string, to: string) =>
    Effect.andThen(
      fs.makeDirectory(path.dirname(to), { recursive: true }),
      spawner.exitCode(ChildProcess.make('cp', ['-cR', from, to], { forceKillAfter: '5 seconds' })),
    );
  const bible = path.join(home, '.bible');
  const installed = path.join(yield* Effect.orDie(Config.String('HOME')), '.bible');
  yield* clone(path.join(installed, TOKENS), path.join(bible, TOKENS));
  yield* clone(path.join(bible, TOKENS), path.join(cases, 'no-tokenizer', TOKENS.slice(7)));
  yield* fs.remove(path.join(cases, 'no-tokenizer', TOKENS.slice(7), 'tokenizer_config.json'));

  const into = (name: string, ...files: ReadonlyArray<string>) =>
    Effect.forEach(files, (file) => clone(path.join(bible, file), path.join(cases, name, file)));
  yield* into('made', 'bible.db');
  yield* makeStore(world, { file: 'home/cases/made/egw-paragraphs.db', sql: WRITINGS_SQL });
  const paths: FindPaths = {
    dir: path.join(cases, 'made'),
    bible: path.join(cases, 'made/bible.db'),
    writings: path.join(cases, 'made/egw-paragraphs.db'),
    models: '',
  };
  yield* makeStore(world, {
    file: 'home/cases/made/find-verses.db',
    sql: VERSES_SQL + stampSql(yield* Effect.orDie(versesWanted(paths))),
  });
  yield* makeStore(world, {
    file: 'home/cases/made/find-pioneer.db',
    sql: PIONEER_SQL + stampSql(yield* Effect.orDie(pioneerWanted(paths))),
  });

  yield* into('one-index', 'bible.db', 'find-verses.db');
  yield* into('no-bible', 'find-verses.db', 'find-pioneer.db');
  yield* into('no-writings', 'bible.db', 'find-verses.db', 'find-pioneer.db');
  yield* into('others', 'bible.db', 'find-verses.db', 'find-pioneer.db');
  yield* clone(
    path.join(cases, 'made/egw-paragraphs.db'),
    path.join(cases, 'others/egw-paragraphs.db'),
  );
  yield* into('old-verses', 'bible.db');
  yield* makeStore(world, {
    file: 'home/cases/old-verses/find-verses.db',
    sql: stampSql({ format: '0', vectors: '' }),
  });
  yield* into('old-pioneer', 'bible.db', 'find-verses.db');
  yield* clone(
    path.join(cases, 'made/egw-paragraphs.db'),
    path.join(cases, 'old-pioneer/egw-paragraphs.db'),
  );
  yield* makeStore(world, {
    file: 'home/cases/old-pioneer/find-pioneer.db',
    sql: stampSql({ format: '1' }),
  });
  yield* into('no-database', 'bible.db');
  yield* fs.writeFileString(path.join(cases, 'no-database/find-verses.db'), 'none');
  yield* watchPrograms(world);
  return { TMPDIR: temporary };
});
