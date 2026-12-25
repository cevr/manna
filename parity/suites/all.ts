import { generator, step, type Session, type Suite } from '../suite.ts';
import { verseQuery } from '../verse-query.ts';

const DOCUMENT = `# A study

"For God so loved the world, that he gave his only begotten Son" (John 3:16)
`;

const HANDBOOK =
  '{"title":"Love","createdAt":"2026-01-02T03:04:05Z","thesis":"t","method":"m","sections":[{"file":"01-love.md","part":"I"}]}';

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'scripture',
    steps: [
      step('verse', 'john', '3:16'),
      step('concordance', 'G26'),
      step('concordance', 'love', '--limit', '2', '--json'),
      step('ties', 'nowhere'),
      step('find'),
      step('find', 'love', '--limit', '0'),
      step('check', 'study.md', '--json'),
    ],
  },
  {
    name: 'writings',
    steps: [
      step('egw'),
      step('egw', 'books'),
      step('egw', 'lookup', 'GC 1.1'),
      step('study', 'verse', 'john 3:16'),
      step('study', 'strongs', 'G26'),
      step('wiki', 'topic', 'sabbath'),
      step('wiki', 'lookup', 'sabbath'),
      step('topics', 'status'),
      step('webster', 'grace'),
      step('hymns', 'categories'),
    ],
  },
  {
    name: 'notes',
    watch: ['home/host-calls.log'],
    steps: [
      step('notes', 'list'),
      step('messages', 'export'),
      step('studies', 'export'),
      step('readings', 'export'),
      step('sabbath-school', 'export', '--year', '2001', '--quarter', '1'),
      step('handbook', 'save', 'handbook', '--dry-run'),
      step('handbook', 'save', 'no-such-folder'),
      step('slides', 'list', 'Deck', '--json'),
      step('export'),
      step('export', '--dry-run', '--files', 'study.md'),
    ],
  },
  { name: 'stores', steps: [step('init'), step('sync', '--help')] },
  {
    name: 'root',
    steps: [
      step(),
      step('--help'),
      step('-h'),
      step('--verbose', 'hymns', 'get', '1'),
      step('hymns', '--help'),
      step('verse', '--help'),
      step('nope'),
      step('--nope'),
    ],
  },
];

/** Every command of the CLI at least once, read-only: a command no unit has
 *  ported yet answers as the TypeScript binary does, byte for byte. */
export const suite: Suite = {
  stores: {},
  home: ['bible.db', 'hymnal.db', 'study.db', 'topics.db', 'webster.db', 'webster.manifest.json'],
  files: {
    'study.md': DOCUMENT,
    'handbook/handbook.json': HANDBOOK,
    'handbook/01-love.md': '## Love\n\n**Symbols defined here:**\n- the well\n\nGod is love.\n',
  },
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
      ...Array.from({ length: 3 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: [
          step('verse', verseQuery(g), '--limit', String(1 + (g.next() % 4))),
          step('concordance', `${g.pick('G', 'H')}${1 + (g.next() % 5624)}`),
          step('hymns', 'get', String(1 + (g.next() % 930))),
          step('hymns', 'search', g.pick('grace', "Lord's day", 'sabbath rest', '', 'é')),
          step('webster', g.pick('faith', 'charity', 'zzqx', 'Sabbath', 'covenant')),
          step('ties', g.pick('no', 'a "quoted" word', '  spaced  ', '*'), '--limit', '3'),
        ],
      })),
    ];
  },
};
