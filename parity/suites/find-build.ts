import { Effect, FileSystem, Path } from 'effect';

import { makeModel } from '../egw-vectors-world.ts';
import { findCorpus, type Made } from '../find-build-world.ts';
import { makeStore } from '../fixtures.ts';
import { type Environment, type Session, type Step, type Suite, type World } from '../suite.ts';

const CASES = {
  one: { seed: 1, paragraphs: 8 },
  two: { seed: 2, paragraphs: 30, older: true },
  three: { seed: 3, paragraphs: 16 },
  stranger: { seed: 4, paragraphs: 1, stranger: true },
} satisfies Readonly<Record<string, Made>>;

const build = (folder: string, env: Environment = {}): Step => ({
  args: ['find', '--build'],
  env: { BIBLE_DATA_DIR: `$WORLD/${folder}`, ...env },
  timed: true,
});
/** What reads the two indexes after they are built, and their stamps first. */
const READS = [
  ['find', 'sanctuary cleansed', '--json'],
  ['find', 'faith and mercy', '--limit', '3'],
  ['ties', 'John 3:5'],
  ['ties', 'Daniel 8:14', '--json'],
];
const reading = (folder: string, args: ReadonlyArray<string>): Step => ({
  args,
  env: { BIBLE_DATA_DIR: `$WORLD/${folder}` },
});
const failing = (step: Step): Step => ({ ...step, fails: true });
const indexes = (folder: string) => [`${folder}/find-verses.db`, `${folder}/find-pioneer.db`];

const sessions: ReadonlyArray<Session> = [
  ...['one', 'two', 'three'].map((folder) => ({
    name: `corpus ${folder}`,
    steps: [build(folder), build(folder), ...READS.map((args) => reading(folder, args))],
    digests: indexes(folder),
  })),
  {
    name: 'beside other words of a line',
    steps: [
      { ...build('one'), args: ['find', 'love', '--build', '--limit', '0'] },
      { ...build('one'), args: ['find', '--build', '--json', 'grace', '--book', 'nowhere'] },
    ],
    digests: indexes('one'),
  },
  {
    name: 'an index that is old, and one that is none',
    steps: [build('old'), build('broken')],
    digests: [...indexes('old'), ...indexes('broken')],
  },
  {
    name: 'a list that does not match',
    steps: [failing(build('stranger'))],
    digests: ['stranger/find-verses.db'],
  },
  {
    name: 'no stores',
    steps: [failing(build('nowhere')), failing(build('no-writings'))],
    digests: ['no-writings/find-verses.db'],
  },
  {
    name: 'no rows',
    steps: [failing(build('no-rows'))],
  },
  {
    name: 'no model',
    steps: [failing(build('one', { BIBLE_MODEL_CACHE: '/nonexistent' })), build('one')],
    digests: indexes('one'),
  },
];

const setup = Effect.fn('setup')(function* (world: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* makeModel(world, 'models');
  const stores = (folder: string, made: Made) => {
    const { bible, writings } = findCorpus(made);
    return Effect.andThen(
      makeStore(world, { file: `${folder}/bible.db`, sql: bible }),
      makeStore(world, { file: `${folder}/egw-paragraphs.db`, sql: writings }),
    );
  };
  yield* Effect.forEach(Object.entries(CASES), ([folder, made]) => stores(folder, made));
  const small: Made = { seed: 5, paragraphs: 1 };
  yield* Effect.forEach(['old', 'broken', 'no-writings'], (folder) => stores(folder, small));
  yield* fs.remove(path.join(world.dir, 'no-writings/egw-paragraphs.db'));
  yield* makeStore(world, {
    file: 'no-rows/bible.db',
    sql: 'CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT)',
  });
  yield* makeStore(world, {
    file: 'old/find-verses.db',
    sql: "CREATE TABLE built_from (key TEXT PRIMARY KEY, value TEXT NOT NULL); INSERT INTO built_from VALUES ('format', '0')",
  });
  yield* fs.writeFileString(path.join(world.dir, 'old/find-pioneer.db.part'), 'half of one');
  yield* fs.writeFileString(path.join(world.dir, 'broken/find-verses.db'), 'none');
  return { BIBLE_MODEL_CACHE: path.join(world.dir, 'models') };
});

/** `manna find --build`: what it prints and every row of the two indexes, over made
 *  corpora and a small model. The seconds that a build took are left out. */
export const suite: Suite = {
  stores: {},
  setup,
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty'],
  sessions: () => sessions,
};
