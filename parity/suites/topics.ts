import { Effect } from 'effect';

import { makeStore } from '../fixtures.ts';
import { jsonForms, refusedForms } from '../parser-forms.ts';
import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
} from '../suite.ts';

const both = (env: Environment = {}): ReadonlyArray<Step> => [
  { args: ['topics', 'status'], env },
  { args: ['topics', 'status', '--json'], env },
];

/** The rows an install writes, and the generation of a published release. */
const provenance = (revision = 'topics-2026.12') => `
INSERT OR REPLACE INTO meta (key, value) VALUES
  ('corpus_source', 'packaged'), ('corpus_revision', '${revision}'),
  ('corpus_digest', 'sha256:${'ab'.repeat(32)}');`;
const generation = (text: string) =>
  `${provenance()} INSERT INTO meta (key, value) VALUES ('corpus_generation', '${text}');`;
const PAGE = `
INSERT INTO topics VALUES ('grace', 'Grace', '[]', '[]', 1);
INSERT INTO topic_aliases VALUES ('grace', 'Grace', 'grace', 1);`;

/** Homes whose installed topics each session reads: what `~/.bible/topics.db`
 *  is there, as SQL over the installed one. */
const HOMES = {
  installed: PAGE + generation('7'),
  ungenerated: PAGE + provenance('topics é "quoted"'),
  worded: PAGE + generation('seven'),
  blank: PAGE + generation(''),
  spaced: PAGE + generation(' 12 '),
  hexadecimal: PAGE + generation('0x10'),
  exponent: PAGE + generation('1e3'),
  fraction: PAGE + generation('1.5'),
  empty: `DELETE FROM topic_aliases; DELETE FROM topics;${generation('7')}`,
  aliasless: `${PAGE}${generation('7')} DELETE FROM topic_aliases;`,
  sourceless: `${PAGE}${generation('7')} DELETE FROM meta WHERE key = 'corpus_source';`,
  newer: `${PAGE}${generation('7')} UPDATE meta SET value = '2' WHERE key = 'schema_major';`,
  worded_major: `${PAGE}${generation('7')} UPDATE meta SET value = 'one' WHERE key = 'schema_major';`,
  spaced_major: `${PAGE}${generation('7')} UPDATE meta SET value = ' 1 ' WHERE key = 'schema_major';`,
  edgeless: `${PAGE}${generation('7')} DROP TABLE topic_edges;`,
  journaled: `PRAGMA journal_mode = WAL;${PAGE}${generation('7')}`,
};

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'group',
    steps: [
      step('topics'),
      step('topics', '--json'),
      step('topics', 'stats'),
      step('topics', 'updat', '--json'),
      step('topics', 'nothing'),
      step('topics', '--', 'status'),
      step('topics', '--json', 'status'),
      step('topics', '--bad', 'status', '--worse'),
      step('topics', '--bad', 'update'),
      step('topics', '--help', 'update'),
      step('topics', '--help', 'status'),
      ...refusedForms(['topics'], []),
    ],
  },
  { name: 'flags of status', steps: jsonForms(['topics', 'status'], []) },
  {
    name: 'refused of status',
    steps: [step('topics', 'status', 'x'), step('topics', 'status', 'x', 'y')].concat(
      refusedForms(['topics', 'status'], []),
    ),
  },
  {
    name: 'installed',
    steps: Object.keys(HOMES).flatMap((name) => both({ HOME: `../homes/${name}` })),
  },
  {
    name: 'nothing installed',
    steps: [...both(), ...both({ HOME: '../homes/none' }), ...both({ HOME: '../homes/broken' })],
  },
  {
    name: 'addresses',
    steps: [
      '',
      'http://github.com/x',
      'https://github.com.evil.example/x',
      'https://github.com:8443/x',
      'https://github.com:443/x',
      'https://user@github.com/x',
      'HTTPS://GitHub.com/x',
      ' https://github.com/x',
      'https://objects.githubusercontent.com/x',
      'file:///etc/hosts',
      'not an address',
      '/x',
    ].flatMap((url) => both({ BIBLE_CONTENT_MANIFEST_URL: url })),
  },
];

const generated = (g: ReturnType<typeof generator>): Step => ({
  args: g.pick(['topics', 'status'], ['topics', 'status', '--json']),
  env: {
    HOME: `../homes/${g.pick('none', ...Object.keys(HOMES))}`,
    BIBLE_CONTENT_MANIFEST_URL: g.pick(
      'https://github.com/x',
      'https://github.com/a b?c#d',
      'https://example.com/x',
      'github.com/x',
    ),
  },
});

/** `manna topics` and `manna topics status`, with no way to the manifest: a
 *  proxy nothing listens on. What a manifest that arrives means is held by
 *  `manifest-record.ts`. `topics update` is not ported, so it has no steps. */
export const suite: Suite = {
  stores: {},
  home: ['topics.db'],
  setup: (world) =>
    Effect.gen(function* () {
      yield* Effect.forEach(Object.entries(HOMES), ([name, sql]) =>
        makeStore(world, {
          file: `homes/${name}/.bible/topics.db`,
          from: 'home/.bible/topics.db',
          sql,
          live: name === 'journaled',
        }),
      );
      yield* makeStore(world, {
        file: 'homes/broken/.bible/topics.db',
        sql: 'CREATE TABLE other (x);',
      });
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
      ...Array.from({ length: 3 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 6 }, () => generated(g)),
      })),
    ];
  },
};
