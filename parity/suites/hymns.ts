import { Effect } from 'effect';

import { makeStore } from '../fixtures.ts';
import { brokenStore, INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const get = (number: string): ReadonlyArray<Step> => [
  step('hymns', 'get', number),
  step('hymns', 'get', number, '--json'),
];
const search = (query: string): ReadonlyArray<Step> => [
  step('hymns', 'search', query),
  step('hymns', 'search', query, '--json'),
];

/** Stores the suite makes in each world: the format before the back-matter
 *  indexes, one that lost an index, and one from a later version. */
const LEGACY = '../home/.bible/legacy.db';
const PARTIAL = '../home/.bible/partial.db';
const FUTURE = '../home/.bible/future.db';
/** A first line whose sixtieth UTF-16 unit is half of a character. */
const HALVED = '../home/.bible/halved.db';

const legacyTables = `
CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE hymns (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
  category_id INTEGER NOT NULL, verses TEXT NOT NULL);`;
const legacySql = `${legacyTables}
INSERT INTO categories VALUES (1, 'Morning'), (2, 'Evening');
INSERT INTO hymns VALUES
  (1, 'First Light', 'Morning', 1, '[{"id":0,"text":"A line\\nand 100% more"},{"id":1,"text":"Second"}]'),
  (2, 'Refrains', 'Morning', 1,
    '[{"id":-1,"text":"One"},{"id":-3,"text":"Three"},{"id":0,"text":"  Opening  \\nrest"},{"id":-2,"text":"Two"},{"id":1,"text":"Next"}]'),
  (3, 'Only a refrain', 'Evening', 2, '[{"id":-1,"text":"Sung alone"}]'),
  (4, 'No verses', 'Evening', 2, '[]'),
  (5, 'A long first line', 'Evening', 2,
    '[{"id":0,"text":"${'é'.repeat(30)}${'x'.repeat(29)}— and past the sixtieth character"}]'),
  (6, 'Sixty', 'Evening', 2, '[{"id":0,"text":"${'s'.repeat(60)}"}]');
`;
const halvedSql = `${legacyTables}
INSERT INTO hymns VALUES (1, 'Halved', 'Morning', 1, '[{"id":0,"text":"${'x'.repeat(59)}𝄞 more"}]');
`;

const inStore = (file: string, steps: ReadonlyArray<Step>): ReadonlyArray<Step> =>
  steps.map((each) => ({ ...each, env: { HYMNAL_DB_PATH: file } }));

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'numbers',
    steps: ['1', '5', '46', '695', '696', '700', '905', '920', '921', '1000000'].flatMap(get),
  },
  {
    name: 'integers',
    steps: INTEGERS.flatMap((text) => [
      step('hymns', 'get', text),
      step('hymns', 'category', text),
      step('hymns', 'search', 'grace', '--limit', text),
    ]),
  },
  {
    name: 'searches',
    steps: [
      'amazing grace',
      'AMAZING',
      'Señor',
      'sénor',
      'e',
      'é',
      'e\u0301',
      "God's",
      'God’s',
      'day,',
      '100%',
      '_',
      '%',
      '\\',
      '"grace"',
      'grace*',
      'NEAR(grace, 2)',
      'grace AND',
      'title:grace',
      'love  divine',
      'love\ndivine',
      'zzqx',
      'the',
      'O',
      '1',
      '耶穌',
      '𝄞',
      'İ',
      'ΣΑΣ',
      '한',
      'ก',
    ].flatMap(search),
  },
  {
    name: 'search words',
    steps: [
      step('hymns', 'search', 'amazing', 'grace'),
      step('hymns', 'search', ' amazing ', ' grace '),
      step('hymns', 'search'),
      step('hymns', 'search', '--json'),
      step('hymns', 'search', '', ' \u00a0'),
      step('hymns', 'search', 'grace', '--limit', '1'),
      step('hymns', 'search', 'grace', '--limit=2', '--json'),
      step('hymns', 'search', 'the', '--limit', '1000'),
      step('hymns', 'search', 'grace', '--limit'),
      step('hymns', 'search', '--limit', '--json', 'grace'),
      step('hymns', 'search', '--limit', '1', '--limit', '2', 'grace'),
      step('hymns', 'search', '--json=x', '--limit', 'x', 'grace'),
      step('hymns', 'search', 'get', '5'),
    ],
  },
  {
    name: 'categories',
    steps: [
      step('hymns', 'categories'),
      step('hymns', 'categories', 'x'),
      step('hymns', 'categories', '--json'),
      step('hymns', 'category', '1'),
      step('hymns', 'category', '7'),
      step('hymns', 'category', '999'),
      step('hymns', 'category'),
      step('hymns', 'category', '1', '2'),
      step('hymns', 'category', '1', '--json'),
    ],
  },
  {
    name: 'group',
    steps: [
      step('hymns'),
      step('hymns', 'gt'),
      step('hymns', 'gt', '--json'),
      step('hymns', 'categor'),
      step('hymns', 'Get', '5'),
      step('hymns', 'nothing', 'like', 'it'),
      step('hymns', ''),
      step('hymns', '--', 'get', '5'),
      step('hymns', '--json', 'get', '5'),
      step('hymns', '--json', 'true', 'get', 'x'),
      step('hymns', '--bad', 'search', '--worse', 'x'),
      step('hymns', '--help', 'get'),
      step('hymns', 'get'),
      step('hymns', 'get', 'a', 'b'),
      step('hymns', 'get', '5', '6'),
      step('hymns', 'get', '5', '6', 'a"b\u0001'),
      step('hymns', 'get', '--json=x', 'y'),
      step('hymns', 'get', '--', '-5'),
      ...refusedForms(['hymns'], []),
    ],
  },
  { name: 'flags of get', steps: jsonForms(['hymns', 'get'], ['5']) },
  { name: 'flags of search', steps: jsonForms(['hymns', 'search'], ['turn your eyes']) },
  { name: 'refused of get', steps: refusedForms(['hymns', 'get'], ['5']) },
  { name: 'refused of search', steps: refusedForms(['hymns', 'search'], ['turn your eyes']) },
  { name: 'refused of categories', steps: refusedForms(['hymns', 'categories'], []) },
  { name: 'refused of category', steps: refusedForms(['hymns', 'category'], ['3']) },
  {
    name: 'legacy store',
    steps: inStore(LEGACY, [
      ...['1', '2', '3', '4', '5', '6', '7'].flatMap(get),
      ...['line', '100%', 'sung ALONE', '_', '%', 'id', '', 'É', '"'].flatMap(search),
      step('hymns', 'search', 'e', '--limit', '-1'),
      step('hymns', 'categories'),
      step('hymns', 'category', '1'),
      step('hymns', 'category', '2'),
      step('hymns', 'category', '3'),
      step('hymns', 'search', 'e'),
    ]),
  },
  {
    name: 'stores',
    steps: [
      ...inStore(HALVED, [step('hymns', 'search', 'x'), ...get('1')]),
      ...inStore(PARTIAL, get('5')),
      ...inStore(PARTIAL, get('700')),
      { args: ['hymns', 'get', '5'], env: { HYMNAL_DB_PATH: '' } },
      { args: ['hymns', 'get', 'x'], env: { HYMNAL_DB_PATH: '../nothing-here.db' } },
      { args: ['hymns'], env: { HYMNAL_DB_PATH: '../nothing-here.db' } },
      { args: ['hymns', 'categories'], env: { HYMNAL_DB_PATH: FUTURE }, usage: true },
      ...brokenStore('HYMNAL_DB_PATH', 'hymns', 'get', '5'),
      ...brokenStore('HYMNAL_DB_PATH', 'hymns', 'search', 'grace'),
      ...brokenStore('HYMNAL_DB_PATH', 'hymns', 'search'),
      ...brokenStore('HYMNAL_DB_PATH', 'hymns', 'categories'),
      ...brokenStore('HYMNAL_DB_PATH', 'hymns', 'category', '1'),
    ],
  },
];

const generated = (g: ReturnType<typeof generator>): Step => {
  const json = g.pick([], ['--json']);
  const word = () =>
    g.pick('grace', 'love', 'king', 'morning', 'Jesus', 'my soul', 'light', 'zzqx', 'cross');
  return g.pick(
    () => step('hymns', 'get', String(1 + (g.next() % 930)), ...json),
    () => step('hymns', 'get', String(1 + (g.next() % 930)), ...json),
    () => step('hymns', 'search', word(), ...json, '--limit', String((g.next() % 9) - 1)),
    () => step('hymns', 'search', word(), word(), ...json),
    () => step('hymns', 'category', String(1 + (g.next() % 70))),
  )();
};

/** `manna hymns`: hymns by number, searches and categories, the two store
 *  formats, then generated uses. */
export const suite: Suite = {
  stores: {},
  home: ['hymnal.db'],
  setup: (world) =>
    Effect.gen(function* () {
      yield* makeStore(world, { file: 'home/.bible/legacy.db', sql: legacySql });
      yield* makeStore(world, {
        file: 'home/.bible/partial.db',
        from: 'home/.bible/hymnal.db',
        sql: 'PRAGMA foreign_keys = OFF; DROP TABLE index_tune_hymns; DROP TABLE index_tunes;',
      });
      yield* makeStore(world, { file: 'home/.bible/halved.db', sql: halvedSql });
      yield* makeStore(world, { file: 'home/.bible/future.db', sql: 'PRAGMA user_version = 3;' });
      return {};
    }),
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: (seed) => {
    const g = generator(seed);
    return [
      ...FIXED,
      ...Array.from({ length: 6 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 6 }, () => generated(g)),
      })),
    ];
  },
};
