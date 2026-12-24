import { flagSteps, missingStore } from '../query-flags.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const both = (query: string): ReadonlyArray<Step> => [
  step('concordance', query),
  step('concordance', query, '--json'),
];

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'numbers',
    steps: ['H157', 'G26', 'g26', 'h157', 'G5508', 'G1', 'H1', 'G0026', 'G0', 'H99999'].flatMap(
      both,
    ),
  },
  {
    name: 'words',
    steps: [
      'love',
      'LOVE',
      'agape',
      'agapē',
      'ἀγάπη',
      'אהב',
      'to love',
      'chios',
      'zzqx',
      'G26 G25',
      'G26a',
      'X26',
      '157',
      'G',
      'G٣',
      "'",
      '"a"',
      'a\nb\b\f \u2028\\',
    ].flatMap(both),
  },
  {
    name: 'patterns',
    steps: [
      step('concordance', '%', '--limit', '3'),
      step('concordance', 'l_ve', '--limit', '3', '--json'),
      step('concordance', '100%'),
    ],
  },
  { name: 'several words', steps: [step('concordance', 'to', ' love ', '--limit', '4')] },
  {
    name: 'limits',
    steps: ['0', '1', '-1', '-3', '105', '106', '107', '-106', '-107', '1000'].flatMap((limit) => [
      step('concordance', 'G26', '--limit', limit),
      step('concordance', 'G26', '--json', '--limit', limit),
      step('concordance', 'charity', '--limit', limit),
    ]),
  },
  {
    name: 'empty',
    steps: [step('concordance'), step('concordance', '--json'), step('concordance', ' \u00a0')],
  },
  { name: 'flags', steps: flagSteps('concordance', 'G5508', 'charity') },
  {
    name: 'stores',
    steps: [
      { args: ['concordance', 'G26'], env: { BIBLE_DB_PATH: '' } },
      ...missingStore('concordance', 'G26'),
      ...missingStore('concordance', 'love'),
    ],
  },
];

const generated = (g: ReturnType<typeof generator>): Step => {
  const number = `${g.pick('G', 'H', 'g', 'h')}${1 + (g.next() % 9000)}`;
  const word = g.pick('grace', 'to be', 'mercy', 'king', 'ō', 'primary root', 'zzqx', 'Lord');
  const args = ['concordance', g.pick(number, number, word)];
  if (g.next() % 2 === 0) args.push('--json');
  if (g.next() % 3 === 0) args.push('--limit', String((g.next() % 14) - 3));
  return { args };
};

/** `manna concordance`: Strong's numbers and words, then generated queries. */
export const suite: Suite = {
  stores: { BIBLE_DB_PATH: 'packages/core/data/bible.db' },
  home: ['bible.db'],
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
