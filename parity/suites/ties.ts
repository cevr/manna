import { findWorld, FIND_STORES, folder, STARTED } from '../find-world.ts';
import { INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const both = (...args: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('ties', ...args),
  step('ties', ...args, '--json'),
];
const made = ({ args }: Step): Step => ({ args, env: folder('made') });

const FIXED: ReadonlyArray<Omit<Session, 'watch'>> = [
  {
    name: 'references',
    steps: [
      ...['Daniel 8:14', 'Heb 8:1-2', 'john 3:16', 'gen 1:1', 'Rev 14:12'].flatMap((text) =>
        both(text),
      ),
      step('ties', 'Daniel', '8:14', '--limit', '60'),
      step('ties', '  rom 8:28 '),
      step('ties', 'Psalm 119:1-176', '--limit', '2'),
    ],
  },
  {
    name: 'no answer',
    steps: [
      ...[
        '',
        ' ',
        'faith',
        'john 3',
        'john',
        'john 3-5',
        'john 3:18-16',
        'john 3:99',
        'jude 1:25-26',
        'a "b" 3:16',
        '1 chr 1:3',
      ].flatMap((text) => both(text)),
      step('ties'),
      step('ties', 'faith', '--limit', '0', '--author', 'nobody'),
      step('ties', 'john 3:16', '--limit', '0', '--author', 'nobody'),
      step('ties', 'john 3:16', '--author', 'nobody'),
      step('ties', 'john 3:99', '--author', ''),
    ],
  },
  {
    name: 'authors',
    steps: ['andrews', 'WHITE', 'smith', ''].flatMap((name) =>
      both('Daniel 8:14', '--author', name, '--limit', '4'),
    ),
  },
  { name: 'json', steps: jsonForms(['ties'], ['rom 8:3', '--limit', '1']).map(made) },
  { name: 'flags', steps: refusedForms(['ties'], ['rom 8:3', '--limit', '1']).map(made) },
  {
    name: 'limits',
    steps: INTEGERS.map((limit) => made(step('ties', 'rom 8:3', '--limit', limit))),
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
      .map((name): Step => ({ args: ['ties', 'john 3:16'], env: folder(name) }))
      .concat([{ args: ['ties', 'john 3:16', '--limit', '1'], env: { BIBLE_DATA_DIR: '' } }]),
  },
];

/** A verse of the made indexes, or a range. */
const madeVerse = (g: ReturnType<typeof generator>) => {
  const verse = 1 + (g.next() % 25);
  const chapter = g.pick('Dan 8', 'John 3', 'Rom 3', 'Rom 8', 'Heb 8', 'Rev 14');
  return g.pick(
    `${chapter}:${verse}`,
    `${chapter}:${verse}-${Math.min(25, verse + (g.next() % 9))}`,
  );
};
const generated = (g: ReturnType<typeof generator>): Step => {
  const author = g.pick([], [], [], ['--author', g.pick('white', 'jones', 'Smith', 'a')]);
  return made(
    step(
      'ties',
      madeVerse(g),
      '--limit',
      String(1 + (g.next() % 60)),
      ...author,
      ...g.pick([], ['--json']),
    ),
  );
};
/** A verse of the installed ones, any book's. */
const installed = (g: ReturnType<typeof generator>): Step =>
  step(
    'ties',
    `${g.pick('Matt', 'Isa', 'Dan', 'Rom', 'Heb', 'Rev', 'Gen', 'Psalm', 'Eph', '1 Cor')} ${1 + (g.next() % 14)}:${1 + (g.next() % 20)}`,
    '--limit',
    String(1 + (g.next() % 30)),
    ...g.pick([], ['--json']),
  );

/** `manna ties`: the installed indexes, then made ones whose paragraphs are full
 *  of what an excerpt turns on. No TypeScript program may run. */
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
      { name: `seed-${seed}-installed`, steps: Array.from({ length: 20 }, () => installed(g)) },
      { name: `seed-${seed}-made`, steps: Array.from({ length: 60 }, () => generated(g)) },
    ].map((session) => ({ ...session, watch: [STARTED] }));
  },
};
