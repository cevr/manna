import { Effect, FileSystem, Path, Schedule } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { makeCorpus, makeIndex, makeModel, type Corpus } from '../egw-vectors-world.ts';
import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
  type World,
} from '../suite.ts';

const vectors = (...flags: ReadonlyArray<string>): Step => step('egw', 'vectors', ...flags);

const within = (env: Environment, taken: Step): Step => ({ ...taken, env });

const failing = (env: Environment, taken: Step): Step => ({ ...taken, env, fails: true });

/** The files a build leaves in a data directory, its store last. */
const built = (folder: string): ReadonlyArray<string> =>
  ['vectors.bvi', 'vectors.library.bvi', 'vectors.reference.bvi', 'vectors.db'].map(
    (file) => `${folder}/${file}`,
  );

const SECOND: Environment = { EGW_PARAGRAPH_DB: '$WORLD/home/second.db' };
const SMALL: Environment = { EGW_PARAGRAPH_DB: '$WORLD/home/small.db' };
const INSTALLED: Environment = { ...SECOND, BIBLE_DATA_DIR: '../installed' };

/** Builds over one corpus after another, in one data directory. */
const walk = (seed: number): Session => {
  const { pick } = generator(seed);
  return {
    name: `builds in turn, ${String(seed)}`,
    steps: Array.from({ length: 6 }, () =>
      within(
        pick({}, SECOND, SMALL),
        vectors(
          ...pick([], ['--json']),
          ...pick([], ['--skip-reference']),
          ...pick(['--threads', '1'], ['--threads', '4'], []),
        ),
      ),
    ),
    digests: built('home/.bible'),
  };
};

const sessions = (seed: number): ReadonlyArray<Session> => [
  walk(seed),
  {
    name: 'a corpus, again, and changed',
    steps: [
      vectors(),
      vectors('--json'),
      within(SECOND, vectors('--threads', '2', '--json')),
      vectors('--skip-reference'),
    ],
    digests: built('home/.bible'),
  },
  {
    name: 'without the reference works, then with them',
    steps: [
      within(SMALL, vectors('--skip-reference', '--threads=3')),
      within(SMALL, vectors('--skip-reference', '--json')),
      within(SMALL, vectors('--threads', '0')),
    ],
    digests: built('home/.bible'),
  },
  {
    name: 'only a part of the books',
    steps: [within(SMALL, vectors('--skip-reference'))],
    digests: built('home/.bible'),
  },
  {
    name: 'an installed index',
    steps: [within(INSTALLED, vectors('--json')), within(INSTALLED, vectors())],
    digests: built('installed'),
  },
  {
    name: 'an index that cannot be taken',
    steps: ['other', 'cut'].map((folder) =>
      within({ ...SMALL, BIBLE_DATA_DIR: `../${folder}` }, vectors()),
    ),
    digests: [...built('other'), ...built('cut')],
  },
  {
    name: 'a model that is not there, then is',
    steps: [
      failing({ ...SMALL, BIBLE_MODEL_CACHE: '/nonexistent' }, vectors()),
      within(SMALL, vectors('--threads', '1')),
      within({ ...SMALL, BIBLE_MODEL_CACHE: '/nonexistent' }, vectors('--json')),
    ],
    digests: built('home/.bible'),
  },
  {
    name: 'no corpus',
    steps: [
      failing({ EGW_PARAGRAPH_DB: '../nothing-here.db' }, vectors()),
      failing({ EGW_PARAGRAPH_DB: '../bin/say' }, vectors('--json')),
      within({ EGW_PARAGRAPH_DB: '../home/empty.db' }, vectors()),
      within({ EGW_PARAGRAPH_DB: '../home/empty.db' }, vectors('--json')),
      failing({ BIBLE_DATA_DIR: '../made/for/it' }, vectors()),
    ],
    digests: built('home/.bible'),
  },
  {
    name: 'a daemon that holds the old index',
    steps: [1, 2].map(() => within({ ...SMALL, HOME: '../home' }, vectors())),
    watch: ['home/daemon.log'],
    digests: built('home/.bible'),
  },
  {
    name: `flags ${String(seed)}`,
    steps: [
      ...[
        ['--json', '--no-json'],
        ['--json=no', '--skip-reference=yes'],
        ['--threads', '+2'],
        ['--threads=1', '--threads', '2', '--json=maybe'],
        ['--threads', 'x'],
        ['--threads', '1.5'],
        ['--threads='],
        ['--threads'],
        ['--thread', '1'],
        ['--skip'],
        ['--no-skip-reference'],
        ['a', 'word'],
        ['--help'],
        ['--help', '--threads', 'x'],
      ].map((flags) => within({ EGW_PARAGRAPH_DB: '../home/empty.db' }, vectors(...flags))),
      failing(SMALL, vectors('--threads', '-1')),
      step('egw', '--help'),
    ],
  },
];

/** A stand-in for the search daemon, on the socket of the world's home. */
const daemon = Effect.fn('daemon')(function* ({ dir, env }: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  yield* spawner.spawn(
    ChildProcess.make(process.execPath, [path.join(import.meta.dir, '../egw-vectors-daemon.ts')], {
      cwd: path.join(dir, 'home'),
      env,
      extendEnv: false,
      stdin: 'ignore',
      forceKillAfter: '5 seconds',
    }),
  );
  yield* fs
    .stat(path.join(dir, 'home/.bible/search-daemon.sock'))
    .pipe(Effect.retry({ schedule: Schedule.spaced('20 millis'), times: 500 }));
});

const setup = Effect.fn('setup')(function* (world: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const corpus: Corpus = { seed: 42, books: 22, paragraphs: 120 };
  const small: Corpus = { seed: 7, books: 16, paragraphs: 8 };
  yield* makeModel(world, 'models');
  yield* makeCorpus(world, 'home/.bible/egw-paragraphs.db', corpus);
  yield* makeCorpus(world, 'home/second.db', { ...corpus, second: true });
  yield* makeCorpus(world, 'home/small.db', small);
  yield* makeCorpus(world, 'home/empty.db', { ...small, paragraphs: 0 });
  yield* makeIndex(world, 'installed', corpus);
  yield* makeIndex(world, 'other', small, 'another model');
  yield* makeIndex(world, 'cut', small);
  yield* fs.truncate(path.join(world.dir, 'cut/vectors.bvi'), 9000);
  yield* daemon(world);
  return { BIBLE_MODEL_CACHE: path.join(world.dir, 'models') };
});

/** `manna egw vectors`: what it prints, and every byte of the index it writes,
 *  over generated corpora and a small model (`egw-vectors-world.ts`). */
export const suite: Suite = {
  stores: {},
  setup,
  mutants: ['drop-newline', 'swap-status', 'reorder-keys', 'drop-stderr', 'empty'],
  sessions,
};
