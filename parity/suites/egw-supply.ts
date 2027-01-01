/* oxlint-disable effect/noNullish, effect/noUnsafeDictionaryType, effect/noTernary, effect/noKnownValueWidening -- the library's own JSON as it sends it, wrong and null values among it. */
import { Effect } from 'effect';

import {
  bibleLink,
  bookOf,
  FOLDERS,
  get,
  GRANTED,
  pageOf,
  sent,
  SHELVES,
  SIGNED_IN,
  TOKEN_FILE,
  writtenBy,
  zipOf,
  type Book,
} from '../egw-library-books.ts';
import { ASKED, HELD, serving, type Answer, type Library } from '../egw-library.ts';
import { bookRow, makeWritings, paragraphRow } from '../egw-writers-store.ts';
import { generator, type Environment, type Session, type Step, type Suite } from '../suite.ts';

const STORE = 'home/library.db';
const BARE = 'home/bare.db';
const DOWNLOAD = 'https://download.library.test/a.zip#hash=';

/** What the library answers for one book, at its own address and where a search
 *  for its code looks. */
const answers = (
  book: Book,
  rest: Readonly<{ [path: string]: Answer | ReadonlyArray<Answer> }>,
): Library => ({
  [get(`/content/books/${book.book_id}`)]: { json: book },
  [get(`/content/books?lang=en&search=${book.code}&limit=50`)]: pageOf([book]),
  ...Object.fromEntries(
    Object.entries(rest).map(([path, answer]) => [
      get(`/content/books/${book.book_id}/${path}`),
      answer,
    ]),
  ),
});

/** A book that the library sends as a zip of chapters. */
const zipped = (
  id: number,
  code: string,
  files: Readonly<{ [name: string]: unknown }>,
  more: Readonly<{ [key: string]: unknown }> = {},
): Library =>
  answers(bookOf(id, code, { download: `${DOWNLOAD}${id}AB`, ...more }), {
    download: zipOf(files),
  });

const line = (order: number, level = 2, id: string | null = null) => ({
  level,
  title: `Chapter ${order}`,
  para_id: id,
  puborder: order,
});

/** A book that the library sends a chapter at a time. */
const byChapter = (
  id: number,
  code: string,
  chapters: ReadonlyArray<ReadonlyArray<unknown>>,
  more: Readonly<{ [key: string]: unknown }> = {},
): Library =>
  answers(bookOf(id, code, more), {
    toc: { json: chapters.map((_, at) => line(at, 2, at % 2 === 0 ? `${id}.${at}` : null)) },
    ...Object.fromEntries(chapters.map((chapter, at) => [`chapter/${at}`, { json: chapter }])),
  });

const VERSES = (book: number) => [
  sent(book, 1, 'The First Chapter', { element_type: 'h2' }),
  sent(book, 2, `In ${bibleLink('Daniel 8:14')} and ${bibleLink('Daniel 8:14', 'verses 14, 17')}.`),
  sent(
    book,
    3,
    `${bibleLink('Romans 6:23', 'vs. 23, 1, 2')} says: “for the wages of sin is death”`,
  ),
  sent(book, 4, 'Last &amp; <em>least</em><br/>é😀 <span class="page-break" data-page="7"></span>'),
];

/** One of each thing that a book or its download can be wrong in, by code. */
const WRONG: Readonly<{ [code: string]: Library }> = {
  GONE: { [get('/content/books/200')]: { status: 403, body: 'not yours' } },
  OTHER: { [get('/content/books/201')]: { json: bookOf(999, 'ELSE') } },
  NOTOC: answers(bookOf(202, 'NOTOC'), { toc: { json: [] } }),
  BADTOC: answers(bookOf(203, 'BADTOC'), { toc: { json: [{ level: 'x' }] } }),
  NOCHAP: answers(bookOf(204, 'NOCHAP'), { toc: { json: [line(5)] } }),
  EMPTY: byChapter(205, 'EMPTY', [[], []]),
  NOID: byChapter(206, 'NOID', [[sent(206, 1, 'a', { para_id: null })]]),
  BADHTML: byChapter(207, 'BADHTML', [[sent(207, 1, 'a', { puborder: null })]]),
  NOZIP: answers(bookOf(208, 'NOZIP', { download: DOWNLOAD }), { download: { body: 'no zip' } }),
  NOFILE: zipped(209, 'NOFILE', { 'readme.json': [], '20.1.json': [], '209.1.txt': '' }),
  BADFILE: zipped(210, 'BADFILE', { '210.1.json': '{"not": "a list"' }),
  LISTLESS: zipped(211, 'LISTLESS', { '211.1.json': { not: 'a list' } }),
  ODDLINE: zipped(212, 'ODDLINE', { '212.1.json': [sent(212, 1, 'a'), { content: 3 }] }),
  NONE: zipped(213, 'NONE', { '213.1.json': [] }),
  NODOWN: answers(bookOf(214, 'NODOWN', { download: DOWNLOAD }), {}),
  ORDER: byChapter(215, 'ORDER', [[sent(215, 1, 'a'), sent(215, 2, 'b', { puborder: 2.5 })]]),
  PAGE: byChapter(216, 'PAGE', [[sent(216, 1, 'a', { refcode_short: 'X 0.1' })]]),
  CUT: { [get('/content/books/217')]: { cut: true, json: 'x'.repeat(4000) } },
  NOTJSON: { [get('/content/books/218')]: { body: '<html>' } },
  NOCODE: { [get('/content/books/219')]: { json: bookOf(219, '') } },
  LACKS: { [get('/content/books/220')]: { json: { book_id: 220 } } },
  '1SDABC': { [get('/content/books/12515')]: { status: 403, json: { detail: 'subscribe' } } },
};
const idOf = (code: string): number => {
  if (code === '1SDABC') return 12515;
  return 200 + Object.keys(WRONG).indexOf(code);
};
const wrongBooks = Object.keys(WRONG).map((code) => bookOf(idOf(code), code));
const allWrong: Library = Object.assign({}, ...Object.values(WRONG));

/** Two books: one the store has, which changed, and a new one. */
const PP = bookOf(84, 'PP', { last_modified: '2024-05-05', subtype: ' Devotional ' });
const changing: Library = {
  ...answers(PP, {
    toc: { json: [line(1), line(2, 1, '84.2'), line(3, 1, '')] },
    'chapter/1': { json: VERSES(84) },
    'chapter/2': { json: [...VERSES(84).slice(2), sent(84, 5, 'Five')] },
    'chapter/3': { json: [sent(84, 6, 'Six', { refcode_short: '', refcode_long: 'PP, page 6' })] },
  }),
  [get('/content/books?lang=en&search=pp&limit=50')]: pageOf([PP]),
  [get('/content/books/84')]: [
    { json: PP },
    { json: PP },
    { json: PP },
    { json: { ...PP, last_modified: '2024-06-06', title: 'A New Title', type: ' ', author: ' ' } },
  ],
  [get('/content/books/84/chapter/3')]: [
    { json: [sent(84, 6, 'Six')] },
    { json: [sent(84, 6, 'Six')] },
    { json: [sent(84, 6, 'Six, edited'), sent(84, 7, 'Seven')] },
  ],
};

const long = (book: number, count: number, first: number) =>
  Array.from({ length: count }, (_, at) => sent(book, first + at, `${at} `.repeat(20_000)));

const held = byChapter(300, 'LONG', [long(300, 12, 1), long(300, 2, 20)]);
const HELD_LIBRARY: Library = { ...held, [get('/content/books/300/chapter/1')]: { held: true } };

/** A library of `books`, each from a seed, and its catalogue in two pages. */
const generated = (seed: number) => {
  const made = Array.from({ length: 6 }, (_, at): readonly [Book, Library] => {
    const g = generator(seed * 50 + at);
    const id = 400 + at;
    const code = ['1BC', 'GC', '7BC', 'SR', 'BC4', 'CH'][at] ?? 'X';
    const more = {
      type: g.pick('book', 'bibleCommentary', 'periodical'),
      folder_id: g.pick(4, 6, 7, 9, 11, 77),
      author: g.pick('Ellen Gould White', 'James White', 'Ellen G. White Estate'),
      subtype: g.pick(null, '', 'ModernEnglish'),
    };
    if (at % 2 === 0) {
      const chapters = [writtenBy(g, id, 12), writtenBy(g, id, 9, 11)];
      return [bookOf(id, code, more), byChapter(id, code, chapters, more)];
    }
    const files = {
      [`${id}.10.json`]: writtenBy(g, id, 8, 25),
      [`${id}.2.json`]: writtenBy(g, id, 15),
      'info.json': {},
    };
    const book = { ...more, download: `${DOWNLOAD}${id}` };
    return [bookOf(id, code, book), zipped(id, code, files, more)];
  });
  const books = made.map(([book]) => book);
  const library: Library = Object.assign(
    {
      [get('/content/books?lang=en')]: pageOf(books.slice(0, 4), '/content/books?page=2'),
      [get('/content/books?page=2')]: pageOf(books.slice(4)),
    },
    ...made.map(([, each]) => each),
  );
  return library;
};

const SYNC = { ...PP, code: 'PP' };
const MOVED = [
  bookOf(60, 'KEPT', { pub_year: '1900' }),
  bookOf(61, 'HASH', { download: `${DOWNLOAD}BB` }),
  bookOf(62, 'YEAR', { pub_year: '1901' }),
  bookOf(63, 'NEW', { lang: 'en' }),
];
const moved: Library = Object.assign(
  { [get('/content/books?lang=en')]: pageOf([...MOVED, bookOf(64, 'BLANK')]) },
  ...[...MOVED, bookOf(64, 'BLANK')].map((book) =>
    answers(book, {
      toc: { json: [line(1)] },
      'chapter/1': { json: VERSES(book.book_id) },
      download: zipOf({ [`${book.book_id}.1.json`]: VERSES(book.book_id) }),
    }),
  ),
);

const libraryOf = (session: string): Library => {
  const shelves = { ...GRANTED, ...SHELVES };
  if (session.startsWith('generated'))
    return { ...shelves, ...generated(Number(session.slice(10))) };
  if (session.startsWith('moved')) return { ...shelves, ...moved };
  if (session === 'killed while it stores') return { ...shelves, ...HELD_LIBRARY };
  if (session === 'killed, then again')
    return {
      ...shelves,
      ...held,
      [get('/content/books/300/chapter/1')]: [{ held: true }, { json: long(300, 2, 20) }],
    };
  if (session === 'no folders')
    return {
      ...GRANTED,
      ...changing,
      [get('/content/languages/en/folders')]: { status: 500, body: '' },
    };
  if (session === 'folders later')
    return {
      ...GRANTED,
      ...changing,
      [get('/content/languages/en/folders')]: [{ json: [{ folder_id: 1 }] }, { json: FOLDERS }],
    };
  if (session === 'nothing there')
    return { ...shelves, [get('/content/books?lang=en')]: pageOf([]) };
  return {
    ...shelves,
    ...changing,
    ...allWrong,
    ...zipped(85, 'ZIP', {
      '85.10.json': VERSES(85).slice(3),
      '85.9.json': VERSES(85).slice(0, 3),
    }),
    [get('/content/books?lang=en')]: pageOf([SYNC, ...wrongBooks]),
    [get('/content/books?lang=en&search=two&limit=50')]: pageOf([
      bookOf(1, 'TWO'),
      bookOf(2, 'Two', { author: 'Another' }),
      bookOf(3, 'TWOS'),
    ]),
    [get('/content/books?lang=en&search=none&limit=50')]: pageOf([bookOf(3, 'NONESUCH')]),
  };
};

const run = (file: string, ...args: ReadonlyArray<string>): Step => ({
  args: ['egw', ...args],
  env: { EGW_PARAGRAPH_DB: `../${file}` },
});
const on = (name: string, file: string, steps: ReadonlyArray<Step>): Session => ({
  name,
  steps,
  files: { [TOKEN_FILE]: SIGNED_IN },
  databases: [file],
  watch: [ASKED],
});
const downloads = (name: string, file: string, ...args: ReadonlyArray<ReadonlyArray<string>>) =>
  on(
    name,
    file,
    args.map((each) => run(file, 'download', ...each)),
  );
const one = ['--concurrency', '1'];

/** `manna egw download` and `manna egw sync`: what they ask, what they say and
 *  what the store holds after them. */
export const suite: Suite = {
  stores: { BIBLE_DB_PATH: 'packages/core/data/bible.db' },
  setup: (world, session) =>
    Effect.gen(function* () {
      const environment: Environment = yield* serving(libraryOf)(world, session);
      const held84 = [
        bookRow(84, 'PP', 'An Old Title'),
        paragraphRow(84, 'PP', 1, '[{"_tag":"Text","text":"One"}]'),
        paragraphRow(84, 'PP', 90, '[{"_tag":"Text","text":"Ninety"}]'),
        "INSERT INTO paragraph_bible_refs VALUES (84, '84.1', 27, 8, 14), (84, '84.90', 1, 1, NULL);",
      ];
      const others = MOVED.slice(0, 3).flatMap(({ book_id, code }) => [
        bookRow(book_id, code, code),
        paragraphRow(book_id, code, 1, '[{"_tag":"Text","text":"One"}]'),
      ]);
      const recorded = [
        "(60, 'KEPT', 'success', NULL, '2020-01-01T00:00:00.000Z', 1, 'egw-api', '1900', NULL)",
        "(61, 'HASH', 'success', NULL, '2020-01-01T00:00:00.000Z', 1, 'egw-api', 'zip:aa', NULL)",
        "(62, 'YEAR', 'failed', 'x', '2020-01-01T00:00:00.000Z', 1, 'egw-api', '1901', NULL)",
      ];
      yield* makeWritings(world, { file: STORE, sql: held84 });
      yield* makeWritings(world, {
        file: BARE,
        bare: true,
        sql: [
          ...others,
          bookRow(64, 'BLANK', 'Nothing in it').replace(', 1, ', ', 0, '),
          bookRow(70, 'LOCAL', 'Only here'),
          `INSERT INTO sync_status VALUES ${recorded.join(', ')};`,
        ],
      });
      return environment;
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
    downloads('by chapter', STORE, ['PP'], ['pp'], ['--id', '84'], ['PP', '--lang', 'en']),
    downloads('by zip', STORE, ['ZIP'], ['--id', '85']),
    downloads('without the KJV', BARE, ['ZIP'], ['PP']),
    downloads('no one book', STORE, ['two'], ['none'], [], ['--lang', 'en']),
    downloads('a store that is not there', 'home/new/made.db', ['ZIP']),
    downloads('folders later', STORE, ['PP']),
    on('no folders', STORE, [{ ...run(STORE, 'download', 'PP'), fails: true }]),
    ...Object.keys(WRONG).map((code) =>
      on(`wrong: ${code}`, BARE, [
        { ...run(BARE, 'download', '--id', String(idOf(code))), fails: true },
      ]),
    ),
    on('all that is wrong', STORE, [
      run(STORE, 'sync', ...one),
      run(STORE, 'sync', ...one, '--json'),
    ]),
    on('moved', BARE, [
      run(BARE, 'sync', ...one),
      run(BARE, 'sync', ...one, '--recheck', '1'),
      run(BARE, 'sync', '-c', '1', '--recheck', '9', '--json'),
      run(BARE, 'sync', ...one, '--recheck=-3'),
    ]),
    on('moved, refreshed', BARE, [run(BARE, 'sync', ...one, '--refresh', '--recheck', '2')]),
    on('nothing there', BARE, [
      run(BARE, 'sync'),
      run(BARE, 'sync', '--json'),
      { ...run(BARE, 'sync', '--concurrency', '0'), fails: true },
      { ...run(BARE, 'sync', '--lang', 'xx'), fails: true },
    ]),
    {
      ...on('killed while it stores', BARE, [
        { ...run(BARE, 'download', '--id', '300'), killed: HELD },
      ]),
      watch: [],
    },
    {
      ...on('killed, then again', BARE, [
        { ...run(BARE, 'download', '--id', '300'), killed: HELD },
        run(BARE, 'download', '--id', '300'),
      ]),
      watch: [],
    },
    on(`generated ${seed}`, STORE, [run(STORE, 'sync', ...one, '--json')]),
    on(`generated ${seed + 1}`, BARE, [run(BARE, 'sync', ...one)]),
    {
      name: 'usage',
      steps: [
        { args: ['egw', 'download', '--id', 'x'], usage: true },
        { args: ['egw', 'download', 'a', 'b'], usage: true },
        { args: ['egw', 'sync', 'a'], usage: true },
        { args: ['egw', 'sync', '--recheck', 'x'], usage: true },
      ],
    },
  ],
};
