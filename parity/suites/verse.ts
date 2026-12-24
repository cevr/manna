import { flagSteps, missingStore } from '../query-flags.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';
import { verseQuery } from '../verse-query.ts';

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'forms',
    steps: [
      'john 3:16',
      'john 3',
      'john 3:16-18',
      'john 3-5',
      'ruth',
      '1 cor 13:1-5',
      '1cor 13',
      'Gen. 1:1',
      'song 2:1',
      'jude 1:25',
      'john 22',
      'john 3:99',
      'john 3:18-16',
      'daniel 9:24-27',
    ].flatMap((query) => [step('verse', query), step('verse', query, '--json')]),
  },
  {
    name: 'words',
    steps: [step('verse', 'john', '3:16'), step('verse', '1', 'john', '4:8', '--json')],
  },
  {
    name: 'search',
    steps: [
      step('verse', 'faith'),
      step('verse', 'faith', '--json'),
      step('verse', 'faith', '--limit', '1'),
      step('verse', 'faith', '--limit', '0'),
      step('verse', 'kingdom of heaven', '--limit', '3', '--json'),
      step('verse', 'zzqx'),
      step('verse', 'zzqx', '--json'),
      step('verse', 'Melchisedec', '--limit', '100'),
      step('verse', 'Melchisedec', '--limit', '9'),
      step('verse', 'Melchisedec', '--limit', '10'),
      step('verse', 'Melchisedec', '--limit', '11'),
    ],
  },
  { name: 'empty', steps: [step('verse'), step('verse', '--json'), step('verse', ' ')] },
  {
    name: 'malformed',
    steps: [
      'john 3:',
      'john :16',
      'john 0:1',
      'john 3:0',
      'john 5-3',
      'john 3:16-',
      'john 3:16, 18',
      'john 3:16; romans 5:8',
      'romans 5:8,10-12',
      'hezekiah 3:1',
      'obadiah 2',
      'jude 3',
      '4 john 1:1',
      '-5',
      '!!',
      '""',
      "wine's",
      'AND OR NOT',
      'faith*',
      'text: faith',
      'a\nb "c" \\ \t\b\f\u0001\u001f\u007f<&>\u2028é',
    ].flatMap((query) => [step('verse', query), step('verse', query, '--json')]),
  },
  { name: 'whole book', steps: [step('verse', 'psalms'), step('verse', '3 john', '--json')] },
  { name: 'flags', steps: flagSteps('verse', 'jude 1:1', 'grace') },
  {
    name: 'stores',
    steps: [
      { args: ['verse', 'jude 1:1'], env: { BIBLE_DB_PATH: '' } },
      {
        args: ['verse', 'grace', '--limit', '2'],
        env: { BIBLE_DB_PATH: '../home/.bible/bible.db' },
      },
      ...missingStore('verse', 'jude 1:1'),
    ],
  },
];

const generated = (g: ReturnType<typeof generator>): Step => {
  const args = ['verse', verseQuery(g)];
  if (g.next() % 2 === 0) args.push('--json');
  if (g.next() % 4 === 0) args.push('--limit', String(g.next() % 4));
  return { args };
};

/** `manna verse`: the bible skill's forms, then generated queries. */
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
      ...Array.from({ length: 8 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 5 }, () => generated(g)),
      })),
    ];
  },
};
