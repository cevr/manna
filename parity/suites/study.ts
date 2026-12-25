import { Effect } from 'effect';

import { ODD_WRITINGS } from '../egw-read-store.ts';
import { STARTED, watchPrograms } from '../find-world.ts';
import { makeStore } from '../fixtures.ts';
import { failing } from '../notes-shelf.ts';
import { INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { ODD_BIBLE, ODD_COMMENTS } from '../study-stores.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';
import { verseQuery } from '../verse-query.ts';

const both = (...args: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('study', ...args),
  step('study', ...args, '--json'),
];
const verse = (text: string) => both('verse', text);
const strongs = (...args: ReadonlyArray<string>) => both('strongs', ...args);

/** The commands read `~/.bible` alone, whatever `BIBLE_DB_PATH` says: another
 *  store is another home. */
const at = (home: string, steps: ReadonlyArray<Step>): ReadonlyArray<Step> =>
  steps.map((each) => ({ ...each, env: { HOME: `$WORLD/home/cases/${home}` } }));

const FIXED: ReadonlyArray<Omit<Session, 'watch'>> = [
  {
    name: 'verses',
    steps: [
      'Dan 8:13',
      'dan 7:25',
      'John 1:1',
      'john 3:16',
      'Matthew 27:54',
      'Rom 1:25',
      'col 2:8',
      'Ps 23:1',
      '  gen   1:1 ',
      'Jude 1:3',
      'song 2:1',
      '3 john 1:14',
      'john 3:99',
      'john 3:9007199254740991',
    ].flatMap(verse),
  },
  {
    name: 'no verse',
    steps: ['john 3', 'john 3:16-18', 'john 3-5', 'ruth', 'faith', '', ' ', 'john 99:1', 'john 3:0']
      .concat(['dan 8:13.', 'jude 3', 'a "b"\n\u0007'])
      .flatMap(verse),
  },
  {
    name: 'numbers',
    steps: [
      ...['G26', 'h26', 'H430', 'g3588', 'H8548', 'G99999', 'H1', 'G5624', 'H8674'].flatMap(
        (number) => strongs(number),
      ),
      ...['G0026', '26', 'X1', '', 'H1234a', ' H1', 'H1 ', 'H', 'H1.0', 'love'].flatMap((number) =>
        strongs(number),
      ),
      ...strongs('H430', '--limit', '3'),
      ...strongs('--limit=1', 'G26'),
      ...strongs('G26', '--limit', '106'),
      ...strongs('G26', '--limit', '107'),
    ],
  },
  {
    name: 'limits',
    steps: [
      ...INTEGERS.map((text) => step('study', 'strongs', 'H26', '--limit', text)),
      ...INTEGERS.map((text) => step('study', 'strongs', `--limit=${text}`, 'H26', '--json')),
      step('study', 'strongs', '--limit', '0'),
      step('study', 'strongs', 'H26', '--limit', '-1e2'),
      step('study', 'strongs', 'H26', '--limit', '-2.0'),
      step('study', 'strongs', 'H26', '--limit', '0', '--json=maybe'),
      step('study', 'strongs', 'H26', 'more', '--limit', '0'),
      step('study', 'strongs', 'H26', '--bad', '--limit', '0'),
      step('study', 'strongs', 'H26', '--limit', '1', '--limit', '0'),
      step('study', 'strongs', 'H26', '--limit'),
      step('study', 'strongs', 'H26', '--limit', '--json'),
      step('study', 'strongs', 'H26', '--no-limit'),
      step('study', 'strongs', 'H26', '--limt', '3'),
    ],
  },
  {
    name: 'flags',
    steps: [
      ...jsonForms(['study', 'verse'], ['ruth 1:1']),
      ...refusedForms(['study', 'verse'], ['ruth 1:1']),
      ...jsonForms(['study', 'strongs'], ['H26']),
      ...refusedForms(['study', 'strongs'], ['H26', '--limit', '1']),
      step('study', 'verse'),
      step('study', 'verse', 'dan', '8:13'),
      step('study', 'verse', 'ruth 1:1', 'a', 'b'),
      step('study', 'verse', 'ruth 1:1', '--limit', '1'),
      step('study', 'strongs'),
      step('study', 'strongs', 'G26', 'G27'),
    ],
  },
  {
    name: 'group',
    steps: [
      step('study'),
      step('study', '--json'),
      step('study', '--limit', '1'),
      step('study', 'verses'),
      step('study', 'strong', 'G26'),
      step('study', 'nothing', 'like', 'it'),
      step('study', '--bad', 'verse', 'ruth 1:1'),
      step('study', '--json', 'verse', 'ruth 1:1'),
      step('study', '--help', 'verse'),
      ...refusedForms(['study'], ['verse', 'ruth 1:1']),
    ],
  },
  {
    name: 'other stores named',
    steps: [step('study', 'verse', 'ruth 1:1'), step('study', 'strongs', 'H26')].map((each) => ({
      ...each,
      env: { BIBLE_DB_PATH: '../nothing.db', EGW_PARAGRAPH_DB: '../nothing.db' },
    })),
  },
  {
    name: 'odd rows',
    steps: at('odd', [
      ...['john 3:16', 'john 3:17', 'john 3:18'].flatMap(verse),
      ...Array.from({ length: 27 }, (_, i) => verse(`gen 1:${i + 1}`)).flat(),
      ...['H1', 'G1', 'G2', 'G3', 'G4', 'G67'].flatMap((number) => strongs(number)),
      ...strongs('G4', '--limit', '1'),
    ]),
  },
  {
    name: 'stores',
    steps: [
      ...at('none', [...verse('ruth 1:1'), ...strongs('H26')]),
      ...at('no-bible', [...verse('ruth 1:1'), ...strongs('H26')]),
      ...at('no-italics', verse('john 3:16')),
      ...at('no-writings', verse('ruth 1:1')),
      ...at('empty-writings', verse('ruth 1:1')),
      ...at('damaged-bible', [...verse('ruth 1:1'), ...strongs('H26')]),
      ...at('damaged-writings', verse('ruth 1:1')),
    ],
  },
];

const drawn = (g: ReturnType<typeof generator>): Step => {
  const json = g.pick([], ['--json']);
  switch (g.next() % 3) {
    case 0: {
      const limit = g.pick([], ['--limit', String(1 + (g.next() % 200))]);
      return step(
        'study',
        'strongs',
        `${g.pick('G', 'H', 'g')}${1 + (g.next() % 8800)}`,
        ...limit,
        ...json,
      );
    }
    case 1:
      return step('study', 'verse', verseQuery(g), ...json);
    default:
      return step(
        'study',
        'verse',
        `${g.pick('gen', 'ps', 'isa', 'dan', 'matt', 'john', 'rom', 'heb', 'rev')} ${1 + (g.next() % 12)}:${1 + (g.next() % 20)}`,
        ...json,
      );
  }
};

/** `manna study`: a verse's words, references, notes and writings, and a word
 *  of Strong's dictionary, from stores the world has. */
export const suite: Suite = {
  stores: {},
  home: ['bible.db', 'egw-paragraphs.db'],
  files: {
    '../home/cases/none/keep': '',
    '../home/cases/empty-writings/.bible/egw-paragraphs.db': '',
    '../home/cases/damaged-bible/.bible/bible.db': 'no database '.repeat(100),
    '../home/cases/damaged-writings/.bible/egw-paragraphs.db': 'no database '.repeat(100),
  },
  setup: (world) =>
    Effect.gen(function* () {
      const writings = ODD_WRITINGS + ODD_COMMENTS;
      yield* makeStore(world, { file: 'home/cases/odd/.bible/bible.db', sql: ODD_BIBLE });
      yield* makeStore(world, { file: 'home/cases/odd/.bible/egw-paragraphs.db', sql: writings });
      for (const home of ['no-writings', 'empty-writings', 'damaged-writings']) {
        yield* makeStore(world, { file: `home/cases/${home}/.bible/bible.db`, sql: ODD_BIBLE });
      }
      yield* makeStore(world, {
        file: 'home/cases/no-italics/.bible/bible.db',
        sql: `${ODD_BIBLE}\nALTER TABLE verse_words DROP COLUMN italic;`,
      });
      for (const home of ['no-bible', 'damaged-bible', 'no-italics']) {
        yield* makeStore(world, {
          file: `home/cases/${home}/.bible/egw-paragraphs.db`,
          sql: writings,
        });
      }
      yield* watchPrograms(world);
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
    const sessions: ReadonlyArray<Omit<Session, 'watch'>> = [
      ...FIXED,
      ...Array.from({ length: 6 }, (_, i) => ({
        name: `seed-${seed}-${i}`,
        steps: Array.from({ length: 8 }, () => drawn(g)),
      })),
    ];
    return sessions.map((session) => ({
      ...session,
      steps: session.steps.map(failing),
      watch: [STARTED],
    }));
  },
};
