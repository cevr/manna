import { makeHomes } from '../egw-search-world.ts';
import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
} from '../suite.ts';

const ALONE: Environment = { BIBLE_SEARCH_DAEMON: 'off' };

const search = (...args: ReadonlyArray<string>): Step => ({
  ...step('egw', 'search', ...args),
  env: ALONE,
  logs: true,
});

const at = (home: string, taken: Step): Step => ({
  ...taken,
  env: { ...taken.env, HOME: `../${home}` },
});

/** A search that may ask a daemon. */
const asking = (home: string, ...args: ReadonlyArray<string>): Step => ({
  ...at(home, search(...args)),
  env: { HOME: `../${home}` },
});

const daemon = (home: string, ...flags: ReadonlyArray<string>): Step =>
  at(home, { ...step('egw', 'daemon', ...flags), logs: true });

const MEANT = 'what is the patience of the saints';

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'by words',
    steps: [
      search('grace'),
      search('grace', '--json'),
      search('law', 'grace', '--limit', '3', '--full'),
      search('"law and grace"'),
      search('“patience of”', '--json', '--scope=all'),
      search("faith's", 'well-known'),
      search('café 漢字', '--scope', 'all'),
      search('😀'),
      search('!!!', '--json'),
      search('zzz'),
      search('he AND "'),
      search("'the law"),
    ],
  },
  {
    name: 'by a reference code',
    steps: [
      search('GC', '2.1'),
      search('gc 2', '--json'),
      search('two 3.2', '--scope=pioneer'),
      search('GC 999.1'),
      search('zz 1', '--json'),
      search('GC 2.'),
      search('12 2'),
    ],
  },
  {
    name: 'by meaning',
    steps: [
      search(MEANT),
      search(MEANT, '--json'),
      search(MEANT, '--scope=pioneer', '--json', '--limit', '40'),
      search(MEANT, '--scope=all', '--apparatus', '--limit=150', '--full'),
      search(MEANT, '--book', 'GC', '--json'),
      search(MEANT, '--book', 'gc', '--json'),
      search(MEANT, '--book=TWO', '--scope=pioneer'),
      search(MEANT, '--book=NONE', '--json'),
      search(MEANT, '--book=DICT', '--apparatus'),
      search('nothing holds these words', '--limit=5'),
      search('漢字 is what we mean'),
    ],
  },
  {
    name: 'what is not installed',
    steps: [
      ...['bare', 'other', 'cut', 'white'].flatMap((home) => [
        at(`homes/${home}`, search(MEANT, '--limit', '3')),
        at(`homes/${home}`, search(MEANT, '--limit', '4', '--json', '--scope=pioneer')),
        at(`homes/${home}`, search('grace', '--limit', '1')),
      ]),
      {
        ...search(MEANT, '--limit', '2'),
        env: { ...ALONE, BIBLE_MODEL_CACHE: '/nonexistent' },
      },
      at('homes/none', search('grace')),
    ],
  },
  {
    name: 'a daemon to ask',
    steps: [
      asking('homes/asked', MEANT),
      asking('homes/asked', MEANT, '--json', '--limit=7', '--scope=all'),
      asking('homes/asked', MEANT, '--full', '--book=GC', '--apparatus'),
      daemon('homes/asked'),
      daemon('homes/asked', '--stop'),
    ],
    watch: ['homes/asked/daemon.log'],
  },
  {
    name: 'a daemon of another manna',
    steps: [
      asking('homes/retired', MEANT, '--limit=2'),
      daemon('homes/retired', '--stop', '--idle-minutes=3'),
    ],
    watch: ['homes/retired/daemon.log'],
  },
  {
    name: 'a daemon that ends',
    steps: [
      daemon('home', '--stop'),
      daemon('home', '--idle-minutes', '0'),
      daemon('home', '--idle-minutes=-1'),
      daemon('homes/bare', '--idle-minutes=0', '--no-stop'),
    ],
  },
  {
    name: 'its flags',
    steps: [
      search(),
      search(' ', '--remote'),
      search('grace', '--limit', 'x'),
      search('grace', '--limit=2.5'),
      search('grace', '--scope', 'some'),
      search('grace', '--scope'),
      search('grace', '--unknown'),
      search('--limit=1', '--', '--json'),
      search('grace', '--json', '--no-json', '--limit=2', '--lang', 'fr'),
      search('grace', '--remote=false', '--limit=2'),
      daemon('home', '--idle-minutes', 'x'),
      daemon('home', 'words'),
      daemon('home', '--stop=perhaps'),
      step('egw', 'search', '--help'),
      step('egw', 'daemon', '--help'),
    ],
  },
];

/** A search of a few words of the corpus with any of its flags. */
const drawn = (seed: number): Session => {
  const { next, pick } = generator(seed);
  const word = () =>
    pick('law', 'grace', 'the', 'sanctuary', 'beast', 'Judgment', 'of', 'saints,', '(patience)');
  return {
    name: `drawn ${String(seed)}`,
    steps: Array.from({ length: 24 }, () =>
      search(
        ...Array.from({ length: 1 + (next() % 4) }, word),
        ...pick([], ['--json']),
        ...pick([], ['--full']),
        ...pick([], [], ['--apparatus']),
        ...pick([], ['--limit', String(1 + (next() % 60))]),
        ...pick([], ['--scope', pick('egw', 'pioneer', 'all')]),
        ...pick([], [], ['--book', pick('GC', 'TWO', 'two', 'dict', 'RH')]),
      ),
    ),
  };
};

export const suite: Suite = {
  stores: {},
  setup: makeHomes,
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: (seed) => [...FIXED, drawn(seed)],
};
