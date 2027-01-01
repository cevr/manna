import { Effect } from 'effect';

import { makeStore } from '../fixtures.ts';
import { failing } from '../notes-shelf.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';
import { topicStores } from '../topic-stores.ts';
import { bibleOf, PAGES, UNREADABLE, writingsOf } from '../wiki-stores.ts';

const both = (...args: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('wiki', ...args),
  step('wiki', ...args, '--json'),
];
const fails = (...args: ReadonlyArray<string>) => failing(step('wiki', ...args));

const at = (home: string, steps: ReadonlyArray<Step>): ReadonlyArray<Step> =>
  steps.map((each) => ({ ...each, env: { HOME: `../homes/${home}` } }));

/** What each line asks of a home whose stores are not as they should be. */
const ASKED = [
  ...both('topics', '--query', 'grace'),
  ...both('topic', 'grace'),
  ...both('topic', 'nave.sanctuary'),
  ...both('matches', 'the law of grace'),
  ...both('lookup', 'grace', '--context', 'dan 8:13'),
];
const LOOKUPS = ASKED.slice(8);
const REFUSED = ASKED.slice(0, 8).map((each) => ({ ...each, fails: true }));

const TEXTS = [
  'The law, of;  grace and grace sanctuary cleansed.',
  'λόγος ΛΌΓΟΣ logos ΛΟΓΟΣ 漢字漢字 漢字 😀 x😀',
  "GRACE Grace grace graces faith's faith saints; patience",
  'İ i̇ i',
  '  patience,,saints  ',
  'lawgrace law-grace grace_law',
  '',
  ' ',
  '!?',
];

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'topics',
    steps: [
      ...both('topics'),
      ...['grace', 'GRACE', ' %law_ ', '', '%', 'café', '漢字', 'zzz', "'", 'M00', 'nave.'].flatMap(
        (query) => both('topics', '--query', query),
      ),
    ],
  },
  {
    name: 'topic',
    steps: [
      ...['grace', 'law', 'logos', 'plain', 'nave.grace', 'nave.sanctuary', 'nave.saints'],
      ...['nave.broken', 'nave.silent', 'more.3', 'nowhere', 'Grace', ' '],
    ].flatMap((slug) => both('topic', slug)),
  },
  {
    name: 'no topic',
    steps: [...UNREADABLE, 'nave.zero', 'nave.crossed', ''].map((slug) => fails('topic', slug)),
  },
  { name: 'matches', steps: TEXTS.flatMap((text) => both('matches', text)) },
  {
    name: 'lookup',
    steps: [
      ...[
        'law',
        'Grace',
        'gra',
        'gr',
        'grace san',
        'the law of grace',
        'law  of\n grace',
        'saints,',
      ],
      ...['ΛΌΓΟΣ', '漢字', '漢', '100%', '%', '!', '"law" grace', "faith's", 'zzz', 'sanctuary c'],
    ].flatMap((text) => both('lookup', text)),
  },
  {
    name: 'context',
    steps: ['dan 8:13', 'Gen 1:5', 'gen 1:1', 'john 3:16', 'john 3:99'].flatMap((place) =>
      ['law', 'the and of to', 'word', 'fi"rst second third'].flatMap((text) =>
        both('lookup', text, '--context', place),
      ),
    ),
  },
  {
    name: 'refused',
    steps: [
      step('wiki'),
      step('wiki', 'nothing'),
      step('wiki', 'topic'),
      fails('lookup', ''),
      fails('lookup', ' \n'),
      fails('lookup', 'law', '--context', 'dan 8'),
      fails('lookup', '', '--context', 'law'),
    ],
  },
  ...['no-pages', 'no-writings', 'damaged-writings', 'newer', 'edgeless'].map((home) => ({
    name: home,
    steps: at(home, ASKED),
  })),
  ...['no-bible', 'damaged-bible', 'damaged-pages', 'majorless'].map((home) => ({
    name: home,
    steps: at(home, [...REFUSED, ...LOOKUPS]),
  })),
];

const PHRASES = [
  ...['law', 'grace', 'sanctuary', 'cleansed', 'saints', 'patience', 'beast', 'judgment', 'of'],
  ...["faith's", 'ΛΟΓΟΣ', 'café', '漢字', ',', 'GRACE'],
];

/** `manna wiki`: the written topic pages and the topical index, with what the
 *  other stores hold on each. */
export const suite: Suite = {
  stores: {},
  files: {
    '../homes/damaged-bible/.bible/bible.db': 'no database '.repeat(100),
    '../homes/damaged-pages/.bible/topics.db': 'no database '.repeat(100),
    '../homes/damaged-writings/.bible/egw-paragraphs.db': 'no database '.repeat(100),
  },
  mutants: ['drop-newline', 'swap-status', 'reorder-keys', 'drop-stderr', 'empty'],
  setup: (world) =>
    Effect.gen(function* () {
      const homes = (...names: ReadonlyArray<string>) =>
        names.map((name) => `homes/${name}/.bible`);
      const odd = homes('no-writings', 'damaged-writings', 'newer', 'majorless');
      const bibled = [...odd, ...homes('no-pages', 'damaged-pages', 'edgeless')];
      const written = homes('no-pages', 'damaged-pages', 'edgeless', 'newer', 'majorless');
      const [bible, writings] = ['home/.bible/bible.db', 'home/.bible/egw-paragraphs.db'];
      yield* makeStore(world, { file: bible, sql: bibleOf(7) });
      yield* makeStore(world, { file: writings, sql: writingsOf(7) });
      for (const folder of bibled)
        yield* makeStore(world, {
          file: `${folder}/bible.db`,
          from: bible,
          sql: 'PRAGMA user_version',
        });
      for (const folder of [...written, ...homes('no-bible', 'damaged-bible')])
        yield* makeStore(world, {
          file: `${folder}/egw-paragraphs.db`,
          from: writings,
          sql: 'PRAGMA user_version',
        });
      yield* topicStores(world, {
        'home/.bible/topics.db': PAGES,
        ...Object.fromEntries(
          homes('no-writings', 'damaged-writings', 'no-bible', 'damaged-bible').map((folder) => [
            `${folder}/topics.db`,
            PAGES,
          ]),
        ),
        'homes/newer/.bible/topics.db': `${PAGES} UPDATE meta SET value = '2' WHERE key = 'schema_major';`,
        'homes/majorless/.bible/topics.db': `${PAGES} DELETE FROM meta;`,
        'homes/edgeless/.bible/topics.db': `${PAGES} DELETE FROM topic_edges; DELETE FROM topic_aliases;`,
      });
      return {};
    }),
  sessions: (seed) => {
    const g = generator(seed);
    const [first = '', ...rest] = PHRASES;
    const words = (most: number) =>
      Array.from({ length: 1 + (g.next() % most) }, () => g.pick(first, ...rest)).join(' ');
    return [
      ...FIXED,
      {
        name: `seed-${seed}`,
        steps: Array.from({ length: 40 }, () => {
          const json = g.pick<ReadonlyArray<string>>([], ['--json']);
          switch (g.next() % 4) {
            case 0:
              return step('wiki', 'topics', '--query', g.pick(first, ...rest), ...json);
            case 1:
              return step('wiki', 'topic', g.pick('grace', 'law', 'plain', words(2)), ...json);
            case 2:
              return step('wiki', 'matches', words(12), ...json);
            default: {
              const verse = `${g.pick('dan 8', 'dan 7', 'john 3', 'gen 1')}:${1 + (g.next() % 20)}`;
              return step('wiki', 'lookup', words(3), '--context', verse, ...json);
            }
          }
        }),
      },
    ];
  },
};
