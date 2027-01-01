/* oxlint-disable effect/noNullish, effect/noUnsafeDictionaryType, effect/noUnknownParameters, effect/noKnownValueWidening -- the files of a book as somebody writes them, wrong values among them. */
import { Effect, Schema } from 'effect';

import { cited, TEXTS } from '../egw-citations.ts';
import { makeEndless, makeOdd, STRUCK } from '../egw-odd-stores.ts';
import { bookRow, makeWritings, paragraphRow } from '../egw-writers-store.ts';
import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
} from '../suite.ts';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** The store that the setup makes, and one that is not there yet. */
const STORE = 'home/library.db';
const NEW = 'home/new/made.db';
const on = (file: string) => ['--db', `../${file}`];

const META = {
  code: 'TST',
  title: 'A Test Book',
  author: 'A. Writer',
  year: 1872,
  publisher: 'A Press',
  shelf: 'pioneers',
  source: { url: 'https://example.org/book.pdf', sha256: 'ab'.repeat(32) },
};

interface Paragraph {
  readonly page: number;
  readonly kind: string;
  readonly text: string;
  readonly [key: string]: unknown;
}

const bookOf = (
  folder: string,
  meta: unknown,
  paragraphs: ReadonlyArray<unknown>,
): Environment => ({
  [`work/${folder}/book.json`]: `${encodeJson(meta)}\n`,
  [`work/${folder}/paragraphs.jsonl`]: paragraphs.map((each) => `${encodeJson(each)}\n`).join(''),
});

const line = (text: string, more: Readonly<{ [key: string]: unknown }> = {}): Paragraph => ({
  page: 1,
  kind: 'paragraph',
  text,
  ...more,
});

const added = (folder: string, file: string, ...more: ReadonlyArray<string>): Step =>
  step('egw', 'add', folder, ...on(file), ...more);
const removed = (code: string, file: string, ...more: ReadonlyArray<string>): Step =>
  step('egw', 'remove', code, ...on(file), ...more);

const KIND_LINES = [
  line('The Chapter', { kind: 'heading' }),
  line('The Part', { kind: 'heading', level: 1 }),
  line('Under It', { kind: 'heading', level: 3, page: 2 }),
  line('Verse 14 and ch. 9:24.', { page: 2, place: 'Daniel 8' }),
  line('Verse 14 stands, and verse 3.', {
    page: 2,
    placed: [
      { printed: 'Verse 14', place: 'Dan. 8' },
      { printed: 'verse 3', place: 'I Cor. 13' },
    ],
  }),
  line('What is it? Rom. 6:23.', { page: 2, kind: 'question' }),
  line('Death. é😀 \u2028 "so"', { page: 3, kind: 'answer' }),
  line('A\tDan. 2:4\tB\nC\tverse 5\t7:9\nplain', { page: 3, kind: 'table' }),
  line('A note on Rev. xiv. 6, 7.', { page: 3, kind: 'note' }),
];

/** Every kind of paragraph, in one book. */
const KINDS = bookOf('kinds', META, KIND_LINES);

const changed = (over: Readonly<{ [key: string]: unknown }>) => ({ ...META, ...over });

/** Books that the format refuses, by what is wrong. */
const WRONG: Readonly<{ [folder: string]: Environment }> = {
  empty: bookOf('empty', META, []),
  code: bookOf('code', changed({ code: 'has space' }), KIND_LINES),
  untitled: bookOf('untitled', changed({ title: '' }), KIND_LINES),
  padded: bookOf('padded', changed({ title: ' a ' }), KIND_LINES),
  year: bookOf('year', changed({ year: 12.5 }), KIND_LINES),
  'year-text': bookOf('year-text', changed({ year: '1872' }), KIND_LINES),
  'year-late': bookOf('year-late', changed({ year: 10000 }), KIND_LINES),
  shelf: bookOf('shelf', changed({ shelf: 'Not A Shelf' }), KIND_LINES),
  url: bookOf('url', changed({ source: { url: 'ftp://x', sha256: 'ab'.repeat(32) } }), KIND_LINES),
  sha: bookOf('sha', changed({ source: { url: 'https://x', sha256: 'AB' } }), KIND_LINES),
  sourceless: bookOf('sourceless', changed({ source: null }), KIND_LINES),
  note: bookOf('note', changed({ source: { ...META.source, note: 5 } }), KIND_LINES),
  list: bookOf('list', [], KIND_LINES),
  bare: bookOf('bare', {}, KIND_LINES),
  'not-json': {
    'work/not-json/book.json': '{ "code": ',
    'work/not-json/paragraphs.jsonl': '',
  },
  'line-not-json': {
    ...bookOf('line-not-json', META, []),
    'work/line-not-json/paragraphs.jsonl': `${encodeJson(line('One'))}\n\n  \nnot json\n`,
  },
  'no-book': { 'work/no-book/paragraphs.jsonl': '' },
  'no-paragraphs': { 'work/no-paragraphs/book.json': encodeJson(META) },
  backwards: bookOf('backwards', META, [line('One', { page: 2 }), line('Two')]),
  page: bookOf('page', META, [line('One', { page: 0 })]),
  pageless: bookOf('pageless', META, [{ kind: 'paragraph', text: 'One' }]),
  kind: bookOf('kind', META, [line('One'), line('Two', { kind: 'verse' })]),
  text: bookOf('text', META, [line('')]),
  spaced: bookOf('spaced', META, [line('One ')]),
  level: bookOf('level', META, [line('One', { kind: 'heading', level: 4 })]),
  place: bookOf('place', META, [line('One', { place: 'Daniel 13' })]),
  placed: bookOf('placed', META, [line('One', { placed: [{ printed: 'One', place: 'nowhere' }] })]),
  'placed-short': bookOf('placed-short', META, [line('One', { placed: [{ printed: 'One' }] })]),
  'placed-text': bookOf('placed-text', META, [line('One', { placed: 'One' })]),
};

/** The text of a generated book: a line of it is a paragraph, or a table. */
const generated = (seed: number, book: number): Environment => {
  const g = generator(seed * 100 + book);
  const paragraphs = Array.from({ length: 40 }, (_, at): Paragraph => {
    const page = Math.floor(at / 7) + 1;
    const place = g.pick({}, {}, { place: 'Daniel 8' }, { place: 'Rev. 14' }, { place: 'Jude 1' });
    if (at % 13 === 5)
      return {
        page,
        kind: 'table',
        text: `${cited(g)}\t${cited(g)}\n${cited(g)}\tverse 3\t${cited(g)}`,
        ...place,
      };
    return { page, kind: 'paragraph', text: cited(g), ...place };
  });
  return bookOf('generated', changed({ code: `G${book}` }), paragraphs);
};

/** A trigger of `slow.db` never lets the last write of the book end. */
const KILLED: Session = {
  name: 'killed while it writes',
  files: KINDS,
  databases: ['home/slow.db'],
  steps: [
    { ...added('kinds', 'home/slow.db'), killed: STRUCK },
    removed('nothing', 'home/slow.db'),
  ],
};

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'kinds',
    files: KINDS,
    databases: [STORE],
    steps: [
      added('kinds', STORE, '--dry-run'),
      added('kinds', STORE),
      added('kinds', STORE),
      added('kinds', STORE, '--json'),
    ],
  },
  {
    name: 'a new store',
    files: {
      ...KINDS,
      ...bookOf('again', changed({ title: 'Another Title' }), KIND_LINES.slice(3)),
    },
    databases: [NEW],
    steps: [
      step('egw', 'remove', 'TST', ...on(NEW)),
      added('kinds', NEW, '--dry-run', '--json'),
      { ...added('kinds', NEW), usage: true },
    ],
  },
  {
    name: 'a store made by add',
    files: {
      ...KINDS,
      ...bookOf('again', changed({ title: 'Another Title' }), KIND_LINES.slice(3)),
    },
    databases: ['home/made.db'],
    steps: [
      added('kinds', 'home/made.db', '--json'),
      added('again', 'home/made.db', '--json'),
      added('again', 'home/made.db'),
    ],
  },
  {
    name: 'by the environment',
    files: KINDS,
    databases: ['home/.bible/egw-paragraphs.db', STORE],
    steps: [
      step('egw', 'add', './kinds/'),
      { args: ['egw', 'add', 'kinds'], env: { EGW_PARAGRAPH_DB: '../home/library.db' } },
      step('egw', 'remove', 'tst'),
    ],
  },
  {
    name: 'every text of the reader',
    files: bookOf('texts', META, [
      ...TEXTS.cited.map((text) => line(text)),
      ...TEXTS.cited.slice(0, 60).map((text) => line(text, { place: 'Daniel 8' })),
    ]),
    databases: [STORE],
    steps: [added('texts', STORE, '--json')],
  },
  {
    name: 'no KJV',
    files: KINDS,
    databases: ['home/bare.db'],
    steps: [added('kinds', 'home/bare.db'), added('kinds', 'home/bare.db', '--dry-run', '--json')],
  },
  {
    name: 'collisions',
    files: {
      ...KINDS,
      ...bookOf('taken', changed({ code: 'pp' }), KIND_LINES),
      ...bookOf('lower', changed({ code: 'tst' }), KIND_LINES),
      ...bookOf('hyphen', changed({ code: 'A-1' }), KIND_LINES),
    },
    databases: [STORE],
    steps: [
      added('taken', STORE),
      added('taken', STORE, '--dry-run', '--json'),
      added('kinds', STORE),
      added('lower', STORE),
      added('hyphen', STORE),
      removed('nothing', STORE),
      removed('PP', STORE),
      removed('tst', STORE),
      removed('tst', STORE),
      removed('a-1', STORE, '--json'),
    ],
  },
  {
    name: 'not a store',
    files: KINDS,
    trees: ['home/odd'],
    steps: [
      added('kinds', 'home/odd/text.db'),
      added('kinds', 'home/odd/text.db', '--dry-run'),
      removed('TST', 'home/odd/text.db'),
      added('kinds', 'home/odd/other.db'),
      added('kinds', 'home/odd/other.db', '--dry-run'),
      removed('TST', 'home/odd/other.db'),
      removed('TST', 'home/odd/nothing.db'),
    ],
  },
  {
    name: 'an older layout',
    files: KINDS,
    databases: ['home/older.db'],
    steps: [added('kinds', 'home/older.db')],
  },
  ...Object.entries(WRONG).map(([folder, files]): Session => ({
    name: `refused: ${folder}`,
    files,
    databases: ['home/bare.db'],
    steps: [added(folder, 'home/bare.db')],
  })),
  {
    name: 'usage',
    files: KINDS,
    steps: [
      { args: ['egw', 'add'], usage: true },
      { args: ['egw', 'add', 'nowhere'], usage: true },
      { args: ['egw', 'add', 'kinds/book.json'], usage: true },
      { args: ['egw', 'add', 'kinds', '--nothing'], usage: true },
      { args: ['egw', 'remove'], usage: true },
      { args: ['egw', 'remove', 'a', 'b'], usage: true },
    ],
  },
  KILLED,
];

/** `manna egw add` and `manna egw remove`: what they say and what the store holds
 *  after them. */
export const suite: Suite = {
  stores: { BIBLE_DB_PATH: 'packages/core/data/bible.db' },
  setup: Effect.fn('writings')(function* (world) {
    yield* makeWritings(world, {
      file: STORE,
      sql: [
        bookRow(84, 'PP', 'Patriarchs and Prophets'),
        paragraphRow(84, 'PP', 1, '[{"_tag":"Text","text":"One"}]'),
      ],
    });
    yield* makeWritings(world, { file: 'home/bare.db', bare: true });
    yield* makeEndless(world, {
      file: 'home/slow.db',
      when: 'AFTER INSERT ON paragraphs WHEN new.puborder = 8',
    });
    yield* makeOdd(world);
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
  sessions: (seed) => [
    ...FIXED,
    ...Array.from({ length: 6 }, (_, book): Session => ({
      name: `seed-${seed}-${book}`,
      files: generated(seed, book),
      databases: [STORE],
      steps: [added('generated', STORE, '--json')],
    })),
  ],
};
