import { Effect } from 'effect';

import { makeStore } from '../fixtures.ts';
import { brokenStore, INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const both = (...args: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('webster', ...args),
  step('webster', ...args, '--json'),
];

const EDITION = '../home/.bible/edition.db';

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'words',
    steps: [
      'love',
      ' Grace\u00a0',
      'CHARITY',
      'closest',
      'camest',
      'cometh',
      'runnest',
      'hearkeneth',
      'loveth',
      'eth',
      'beth',
      'Seth',
      'zebeth',
      'art',
      'doest',
      'abodest',
      'zzqx',
      'zzqxeth',
      '',
      "a'",
      'é',
      'İ',
      'a"b\\\n',
    ].flatMap((word) => both(word)),
  },
  {
    name: 'searches',
    steps: [
      ['mercy', 'grace', '--limit', '2'],
      ['mercy grace', '--limit', '2'],
      ['Divine FAVOR', '--limit', '3'],
      ['word', 'OR', 'grace', '--limit', '1'],
      ['"grace"', '--limit', '1'],
      ['definition', ':', 'love', '--limit', '1'],
      ['zzqx'],
      ['***'],
      [''],
      ['', 'a'],
      ['æther', '--limit', '2'],
      ['ἀγάπη'],
      ['benevolence'],
    ].flatMap((args) => both('search', ...args)),
  },
  {
    name: 'limits',
    steps: [
      ...INTEGERS.filter((text) => !['0', '-0', '-1', '9007199254740991'].includes(text)).map(
        (text) => step('webster', 'search', 'grace', '--limit', text),
      ),
      step('webster', 'search', 'grace', '--limit', '100'),
      step('webster', 'search', 'grace', '--limit'),
      step('webster', 'search', '--limit', '1', '--limit', '1', 'grace'),
      step('webster', 'search', '--json=x', '--limit', 'x', 'grace'),
      step('webster', 'search', '--json=x', '--limit', 'x'),
      ...['0', '-1', '101', '9007199254740991'].flatMap((limit) => [
        { args: ['webster', 'search', 'grace', '--limit', limit], usage: true },
        { args: ['webster', 'search', '***', '--limit', limit], usage: true },
      ]),
    ],
  },
  {
    name: 'group',
    steps: [
      step('webster'),
      step('webster', '--json'),
      step('webster', 'grace', 'mercy'),
      step('webster', 'a', 'b', 'c"d\u0001'),
      step('webster', 'grace', 'search'),
      step('webster', 'serch'),
      step('webster', '--', 'search'),
      step('webster', '--', 'grace', '--json'),
      step('webster', '--json', 'search', 'grace'),
      step('webster', '--json', 'true', 'search', '--bad', 'x'),
      step('webster', '--no-json', 'search', 'grace'),
      step('webster', '--bad', 'search', 'grace'),
      step('webster', '--bad', 'grace'),
      step('webster', '--limit', '3', 'grace'),
      step('webster', 'search'),
      step('webster', 'search', '--json'),
      step('webster', 'search', '--', '--json', '--limit', '1'),
      step('webster', '--help', 'search'),
    ],
  },
  { name: 'flags of webster', steps: jsonForms(['webster'], ['charity']) },
  { name: 'flags of search', steps: jsonForms(['webster', 'search'], ['wormwood']) },
  { name: 'refused of webster', steps: refusedForms(['webster'], ['charity']) },
  { name: 'refused of search', steps: refusedForms(['webster', 'search'], ['wormwood']) },
  {
    name: 'stores',
    steps: [
      { args: ['webster', 'charity'], env: { WEBSTER_DB_PATH: '' } },
      { args: ['webster', '--bad'], env: { WEBSTER_DB_PATH: '../nothing-here.db' } },
      { args: ['webster', 'charity'], env: { WEBSTER_DB_PATH: EDITION }, usage: true },
      ...brokenStore('WEBSTER_DB_PATH', 'webster'),
      ...brokenStore('WEBSTER_DB_PATH', 'webster', 'charity'),
      ...brokenStore('WEBSTER_DB_PATH', 'webster', 'search', 'charity'),
    ],
  },
];

const generated = (g: ReturnType<typeof generator>): Step => {
  const json = g.pick([], ['--json']);
  const word = () =>
    g.pick('grace', 'justify', 'faith', 'repentance', 'covenant', 'hope', 'temple', 'zzqx');
  const verb = () => g.pick('love', 'com', 'sit', 'run', 'give', 'seek', 'hear', 'bless', 'tak');
  return g.pick(
    () => step('webster', word(), ...json),
    () => step('webster', `${verb()}${g.pick('eth', 'est', 'th', 'teth', 'neth')}`, ...json),
    () => step('webster', 'search', word(), ...json, '--limit', String(1 + (g.next() % 6))),
    () => step('webster', 'search', word(), verb(), ...json, '--limit', '4'),
  )();
};

/** `manna webster`: headwords, King James forms and searches of the
 *  definitions, then generated uses. */
export const suite: Suite = {
  stores: {},
  home: ['webster.db'],
  setup: (world) =>
    Effect.as(
      makeStore(world, {
        file: 'home/.bible/edition.db',
        from: 'home/.bible/webster.db',
        sql: "UPDATE meta SET value = 'another' WHERE key = 'edition';",
      }),
      {},
    ),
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
      ...Array.from({ length: 5 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 6 }, () => generated(g)),
      })),
    ];
  },
};
