import { findWorld, FIND_STORES, folder, STARTED } from '../find-world.ts';
import { INTEGERS, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const both = (...args: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('find', ...args),
  step('find', ...args, '--json'),
];
const on = (env: Step['env'], ...args: ReadonlyArray<string>): Step => ({
  args,
  ...(env && { env }),
});
const made = ({ args }: Step): Step => on(folder('made'), ...args);

const FIXED: ReadonlyArray<Omit<Session, 'watch'>> = [
  {
    name: 'queries',
    steps: [
      ...both('faith without works is dead'),
      ...both('cleansing of the sanctuary', '--limit', '3'),
      step('find', 'the', 'just', 'shall', 'live', '--limit', '60', '--json'),
      step('find', 'comforter', '--book', 'John'),
      step('find', 'shepherd', '--book', ' ps ', '--json'),
      step('find', 'the and of'),
      step('find', 'zzqx', '--limit', '1'),
      step('find', 'God’s mercy é 😀 "quoted" OR NOT*', '--json'),
      step('find', `${'the day of the Lord is at hand '.repeat(120)}`, '--limit', '2'),
    ],
  },
  {
    name: 'no answer',
    steps: [
      step('find'),
      step('find', ' '),
      step('find', '--json', ''),
      step('find', 'love', '--limit', '0'),
      step('find', '', '--limit', '0'),
      step('find', 'love', '--limit', '-1', '--book', 'hezekiah'),
      step('find', 'love', '--book', 'hezekiah "x"'),
      step('find', 'love', '--book', ''),
    ],
  },
  { name: 'flags', steps: refusedForms(['find'], ['love', '--limit', '1']).map(made) },
  {
    name: 'limits',
    steps: INTEGERS.filter((limit) => !/^\d|^\+|^\./.test(limit) || /[.x]/.test(limit)).map(
      (limit) => made(step('find', 'faith', '--limit', limit)),
    ),
  },
  {
    name: 'indexes',
    steps: [
      'nothing-here',
      'one-index',
      'no-bible',
      'no-writings',
      'others',
      'old-verses',
      'old-pioneer',
      'no-database',
    ]
      .map((name) => on(folder(name), 'find', 'love'))
      .concat([
        on({ BIBLE_DATA_DIR: '', BIBLE_MODEL_CACHE: '' }, 'find', 'love', '--limit', '1'),
        on({ BIBLE_MODEL_CACHE: '$WORLD/home/no-models' }, 'find', 'love'),
        on({ BIBLE_MODEL_CACHE: '$WORLD/home/cases/no-tokenizer' }, 'find', 'love'),
        on({ BIBLE_MODEL_CACHE: '$WORLD/home/no-models', ...folder('others') }, 'find', 'love'),
      ]),
  },
];

const query = (g: ReturnType<typeof generator>) =>
  Array.from({ length: 1 + (g.next() % 6) }, () =>
    g.pick(
      'mercy',
      'judgment',
      'the',
      'sanctuary',
      'faith',
      'works',
      'commandments',
      'angel',
      'little horn',
      'sleep',
      "Lord's",
      'day',
      'running',
      'keep',
      'saints',
      'patience',
      '1844',
    ),
  ).join(' ');
const narrowed = (g: ReturnType<typeof generator>) =>
  g.pick([], [], ['--book', g.pick('rev', 'Romans', 'Dan', '1 john', 'heb', 'Obadiah')]);
const generated = (g: ReturnType<typeof generator>): Step =>
  step(
    'find',
    query(g),
    '--limit',
    String(1 + (g.next() % 20)),
    ...narrowed(g),
    ...g.pick([], ['--json']),
  );

/** `manna find` without `--build`: the installed indexes, then made ones whose
 *  verses tie. No TypeScript program may run. */
export const suite: Suite = {
  stores: {},
  home: FIND_STORES,
  setup: (world) => findWorld(world),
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
      { name: `seed-${seed}-installed`, steps: Array.from({ length: 12 }, () => generated(g)) },
      { name: `seed-${seed}-made`, steps: Array.from({ length: 8 }, () => made(generated(g))) },
    ].map((session) => ({ ...session, watch: [STARTED] }));
  },
};
