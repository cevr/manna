import { Effect } from 'effect';

import { makeStore } from '../fixtures.ts';
import { INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';
import { verseQuery } from '../verse-query.ts';
import { ODD_WRITINGS } from '../egw-read-store.ts';

const both = (words: ReadonlyArray<string>, text: string): ReadonlyArray<Step> => [
  step(...words, text),
  step(...words, text, '--json'),
];
const lookup = (ref: string) => both(['egw', 'lookup'], ref);
const commentary = (verse: string) => both(['egw', 'commentary'], verse);

/** A step the CLI refuses with a log line: the time, its stack and its own
 *  paths, so only the exit status and a message on stderr are held
 *  (ergo/writings/DIFFERENCES.md). */
const refused = (...args: ReadonlyArray<string>): Step => ({ args, usage: true });

/** Stores the suite makes in each world: one of odd rows, and the same while
 *  another program has it open. */
const ODD = '../home/.bible/odd.db';
const LIVE = '../home/.bible/live.db';
const on = (file: string, steps: ReadonlyArray<Step>): ReadonlyArray<Step> =>
  steps.map((each) => ({ ...each, env: { ...each.env, EGW_PARAGRAPH_DB: file } }));

/** The forms without the two that give a search, a subject or a report's name:
 *  those ask the search index or the network, and stay the original's. */
const offline = (steps: ReadonlyArray<Step>) =>
  steps.filter(({ args }) => args.at(-1) !== '-1e5' && args.at(-2) !== '--');

/** A file that is no database: a log line, as `refused`. */
const damaged = (...args: ReadonlyArray<string>) => on('../bin/say', [refused(...args)]);

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'references',
    steps: [
      'PP 351.1',
      'pp 351.1',
      ' PP   351.1 ',
      'PP 351',
      'PP 351.1-5',
      'PP 351.5-1',
      'PP 351-355',
      'PP 355-351',
      'PP 764-900',
      'PP 351.900',
      'PP 351.0',
      'PP 9999',
      'PP 9999.1',
      'PP 9999-10001',
      'PP 0351',
      'PP',
      'pp',
      'MR852',
      'KJV',
      '1BC 1111.2',
      '7BC 962.7',
      'WMAD 1',
      'WMAD',
      'TRMC 1',
    ].flatMap(lookup),
  },
  {
    name: 'citations',
    steps: [
      'PTUK February 4, 1897, page 70.2',
      'PTUK February 4,  1897, page 70.2',
      'ptuk february 4, 1897, PAGE 70',
      'PTUK June 29, 1899, page 406',
      '12LtMs, Lt 1, 1897',
      '12LtMs, Lt 1, 1897, par. 2',
      '12LtMs',
      'AMS April 10, 1890, page 113',
      'GCB/GCDB 1893, page 5',
      'RH June 2, 1904, par. 21',
      '3SM-SG 12',
      '3SM-SG 12.1',
      'BDB זָדוֹן.2',
    ].flatMap(lookup),
  },
  {
    name: 'words',
    steps: [
      step('egw', 'lookup', 'PP', '351.1'),
      step('egw', 'lookup', '--json', 'PTUK', 'February', '4,', '1897,', 'page', '70.2'),
      step('egw', 'lookup'),
      step('egw', 'lookup', '--json'),
      step('egw', 'lookup', ' '),
      step('egw', 'commentary'),
      step('egw', 'commentary', '--json'),
      step('egw', 'commentary', 'song', 'of', 'solomon', '2:1'),
    ],
  },
  {
    name: 'unknown',
    steps: [
      'ZZQX',
      'ZZQX 1',
      'ZZQX 1.1',
      'ZZQX 1.1-2',
      'ZZQX 1-2',
      'ZZQX 0',
      'the great controversy',
      'PP 351.1.1',
      'PP 351-',
      'PP -5',
      'PP. 351',
      '-5',
      '%',
      "PP' OR 1=1",
      'é 1',
      'a\nb "c" \\ \t\u0001\u2028',
    ].flatMap((ref) => [
      step('egw', 'lookup', '--', ref),
      step('egw', 'lookup', '--json', '--', ref),
    ]),
  },
  {
    name: 'refused',
    steps: [
      'PTUK',
      'PTUK 1',
      'PTUK 1-2',
      'PP 0',
      'PP 0.1',
      'PP 0-1',
      'PP 99999999999999999999',
    ].flatMap((ref) => [
      refused('egw', 'lookup', ref),
      refused('egw', 'lookup', ref, '--json'),
      refused('egw', ref),
    ]),
  },
  {
    name: 'lookup flags',
    steps: [
      ...jsonForms(['egw', 'lookup'], ['SC 9.1']),
      ...refusedForms(['egw', 'lookup'], ['SC 9.1']),
    ],
  },
  {
    name: 'books',
    steps: [
      step('egw', 'books'),
      step('egw', 'books', '--json'),
      ...[
        'smith',
        'SMITH',
        'Uriah Smith',
        'Biblical Research',
        'Foreign Missions of the Seventh-day',
        'zzqx',
        '%',
      ].flatMap((author) => [
        step('egw', 'books', '--author', author),
        step('egw', 'books', `--author=${author}`, '--json'),
      ]),
      step('egw', 'books', '--author', ''),
      step('egw', 'books', '--author', ' '),
      step('egw', 'books', '--author', 'a', '--author', 'b'),
      step('egw', 'books', '--author'),
      step('egw', 'books', '--author', '--json'),
      step('egw', 'books', 'smith'),
      ...jsonForms(['egw', 'books'], ['--author', 'Litch']),
      ...refusedForms(['egw', 'books'], ['--author', 'Litch']),
    ],
  },
  {
    name: 'commentary',
    steps: [
      'Ruth 1:16',
      'Tit. 1:4',
      'obadiah 1:3',
      'philemon 1:6',
      'john 3:99',
      'song 2:1',
      'john 3',
      'john 3:16-18',
      'john 3-5',
      'ruth',
      'faith',
      'john 99:1',
    ].flatMap(commentary),
  },
  {
    name: 'commentary flags',
    steps: [
      ...jsonForms(['egw', 'commentary'], ['obadiah 1:3']),
      ...refusedForms(['egw', 'commentary'], ['obadiah 1:3']),
    ],
  },
  {
    name: 'group',
    steps: [
      step('egw'),
      step('egw', ' '),
      ...[
        'PP 351.1',
        'pp 351',
        'PP 351.1-5',
        'PP 351-352',
        'PP',
        'MR852',
        'PP 9999',
        'PP 351.900',
        'ZZQX 1',
        'ZZQX',
      ].map((ref) => step('egw', ref)),
      step('egw', 'PP', '351.1'),
      step('egw', '--json', 'PP 351.1'),
      step('egw', '--json', 'lookup', 'PP 351.1'),
      step('egw', '--help', 'books'),
      step('egw', '--bad', 'report', '--help'),
      step('egw', 'PP', 'books', 'x', '--bad'),
      step('egw', '--', 'ZZQX'),
      ...offline(refusedForms(['egw'], ['SC 9.1'])),
    ],
  },
  {
    name: 'study',
    steps: [
      step('egw', 'study'),
      step('egw', 'study', ' '),
      step('egw', 'study', '--dry-run', '--pioneers', '--full', '--lang', 'en'),
      step('egw', 'study', '--author', 'Smith', '--author', 'Litch'),
      step(
        'egw',
        'study',
        '--author=Smith',
        '--limit',
        '3',
        '--author',
        'Litch',
        '--export',
        'x.md',
      ),
      step('egw', 'study', '--author', 'Smith', '--author'),
      step('egw', 'study', '--author', 'a', '--author', 'b', '--limit', 'x'),
      step('egw', 'study', '--lang', 'en', '--lang', 'de'),
      step('egw', 'study', '--no-pioneers', '--dry-run=maybe'),
      ...['--limit', '--min-hits', '--scan', '--results'].flatMap((flag) =>
        INTEGERS.map((text) => step('egw', 'study', flag, text)),
      ),
      ...offline(refusedForms(['egw', 'study'], [])),
    ],
  },
  {
    name: 'report',
    watch: ['home/host-calls.log'],
    steps: [
      step('egw', 'report', '--web'),
      step('egw', 'report', '20261018T090012Z', '--web'),
      step('egw', 'report', '--web', 'a b/ü?#%'),
      step('egw', 'report', '--web', "-_.!~*'()"),
      step('egw', 'report', '--web', ''),
      step('egw', 'report', '--web=yes', 'latest'),
      step('egw', 'report', '--web=maybe'),
      step('egw', 'report', '--web', 'a', 'b'),
      ...offline(refusedForms(['egw', 'report'], ['--web'])),
    ],
  },
  {
    name: 'odd rows',
    steps: [ODD, LIVE].flatMap((file) =>
      on(file, [
        step('egw', 'books'),
        step('egw', 'books', '--json'),
        ...lookup('ODD'),
        ...lookup('ODD 1'),
        ...lookup('ODD 2'),
        ...lookup('ODD 2.1'),
        ...lookup('ODD 1-9'),
        ...lookup('LONG 7'),
        ...lookup('odd nbsp 3'),
        ...lookup('NONE'),
        ...lookup('TWO 1.1'),
        ...lookup('two 1'),
        refused('egw', 'lookup', 'TWO 9'),
        refused('egw', 'two'),
        ...commentary('john 3:16'),
        refused('egw', 'lookup', 'BADHEAD'),
        refused('egw', 'lookup', 'BADREF 4'),
        refused('egw', 'lookup', 'BADREF 5', '--json'),
        refused('egw', 'lookup', 'NOID 1'),
      ]),
    ),
  },
  {
    name: 'stores',
    steps: [
      ...on('../home/.bible/egw-paragraphs.db', lookup('PP 1.1')),
      ...on('', lookup('PP 1.1')),
      ...on('../home/.bible/none-1.db', [step('egw', 'books')]),
      ...on('../home/.bible/none-2.db', lookup('PP 1.1')),
      ...on('../home/.bible/none-3.db', commentary('john 3:16')),
      ...on('../home/.bible/none-4.db', [step('egw', 'PP'), step('egw', 'books', '--json')]),
      ...damaged('egw', 'books'),
      ...damaged('egw', 'lookup', 'PP 1.1'),
      ...damaged('egw', 'commentary', 'obadiah 1:3'),
    ],
  },
];

const CODES = [
  'DA',
  'GC',
  'MH',
  'SC',
  '1BC',
  '7BC',
  '1T',
  'EW',
  'DAR',
  'AA',
  'PK',
  'COL',
  'TM',
  'Ed',
  'BRHC89',
] as const;

/** A reference to one of the well known books, in some spelling and shape, now
 *  and then past the book's end. */
const reference = (g: ReturnType<typeof generator>): string => {
  const [first, ...rest] = CODES;
  const code = g.pick(first, ...rest);
  const page = 1 + (g.next() % 450);
  const number = 1 + (g.next() % 6);
  const space = g.pick(' ', ' ', '  ');
  const spelled = g.pick(code, code, code.toLowerCase());
  switch (g.next() % 6) {
    case 0:
      return `${spelled}${space}${page}`;
    case 1:
      return `${spelled}${space}${page}.${number}-${number + (g.next() % 4)}`;
    case 2:
      return `${spelled}${space}${page}-${page + (g.next() % 4)}`;
    default:
      return `${spelled}${space}${page}.${number}`;
  }
};

const generated = (g: ReturnType<typeof generator>): Step => {
  const json = g.pick([], ['--json']);
  switch (g.next() % 4) {
    case 0:
      return step('egw', 'commentary', verseQuery(g), ...json);
    case 1:
      return step('egw', reference(g));
    default:
      return step('egw', 'lookup', reference(g), ...json);
  }
};

/** Has not run out, so that the CLI asks for none before it prints `egw study`'s
 *  usage text. */
const UNEXPIRED_SIGN_IN = '{"accessToken":"none","expiresAt":99999999999999,"scope":""}';

/** `manna egw`'s lookups that need no network: lookup, books, commentary, a
 *  reference after `egw` itself, and of study and report the forms that ask
 *  nothing of it. */
export const suite: Suite = {
  stores: {},
  home: ['egw-paragraphs.db'],
  files: { 'data/tokens.json': UNEXPIRED_SIGN_IN },
  setup: (world) =>
    Effect.gen(function* () {
      yield* makeStore(world, { file: 'home/.bible/odd.db', sql: ODD_WRITINGS });
      yield* makeStore(world, {
        file: 'home/.bible/live.db',
        sql: `PRAGMA journal_mode = WAL; PRAGMA wal_autocheckpoint = 0; ${ODD_WRITINGS}`,
        live: true,
      });
      return { EGW_CLIENT_ID: 'none', EGW_CLIENT_SECRET: 'none' };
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
      ...Array.from({ length: 8 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 6 }, () => generated(g)),
      })),
    ];
  },
};
