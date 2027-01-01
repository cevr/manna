/* oxlint-disable effect/noNullish, effect/noUnsafeDictionaryType, effect/noTernary, effect/noGlobals -- the library's own JSON as it sends it, wrong and null values among it. */
import { Effect } from 'effect';

import {
  bookOf,
  get,
  GRANTED,
  pageOf,
  sent,
  FOLDERS,
  SHELVES,
  SIGNED_IN,
  TOKEN,
  TOKEN_FILE,
  writtenBy,
  type Book,
} from '../egw-library-books.ts';
import { ASKED, HELD, serving, type Answer, type Library } from '../egw-library.ts';
import { bookRow, makeWritings, paragraphRow } from '../egw-writers-store.ts';
import { generator, type Session, type Step, type Suite } from '../suite.ts';

const STORE = 'home/library.db';
const EXPORTED = 'work/corpus.md';

type Fields = Readonly<{ [key: string]: unknown }>;

/** A paragraph that the library's own search found. */
const hit = (code: string, more: Fields = {}) => ({
  lang: 'en',
  pub_code: code,
  pub_name: `The Title of ${code}`,
  ...more,
});

const found = (
  results: ReadonlyArray<unknown>,
  total = results.length,
  more: Fields = {},
): Answer => ({
  json: { next: null, previous: null, total, count: results.length, results, ...more },
});

const search = (query: string, more: string): string => get(`/search?query=${query}${more}`);

/** Where a book is looked for by the title that its hits give. */
const byTitle = (code: string, lang = 'en'): string =>
  get(`/content/books?lang=${lang}&search=The+Title+of+${code}&limit=50`);

/** A book that the library finds by its title and sends a chapter at a time. */
const shelved = (book: Book, chapters: ReadonlyArray<ReadonlyArray<unknown>>): Library => ({
  [byTitle(book.code, book.lang)]: pageOf([book]),
  [get(`/content/books/${book.book_id}`)]: { json: book },
  [get(`/content/books/${book.book_id}/toc`)]: {
    json: chapters.map((_, at) => ({
      level: 2,
      title: `Chapter ${at}`,
      para_id: `${book.book_id}.${at}`,
      puborder: at,
    })),
  },
  ...Object.fromEntries(
    chapters.map((chapter, at) => [
      get(`/content/books/${book.book_id}/chapter/${at}`),
      { json: chapter },
    ]),
  ),
});

const times = (count: number, code: string) => Array.from({ length: count }, () => hit(code));

const PAGES = '&lang=en&limit=20';
const SCAN = '&lang=en&limit=100';

const EVERY_KEY = {
  weight: 1.5,
  extra: 'not kept',
  action_required: 'purchase',
  group: 'books',
  snippet: '<em>Grace</em> and <b class="x">peace</b>\n  be < yours > "é😀" &amp; more',
  pub_year: '1888',
  refcode_short: 'GC 1.1',
  refcode_long: 'The Great Controversy (1888), p. 1 (Ellen G. White) ',
  para_id: '132.1',
  index: 0,
};

/** What a search of the library itself answers. */
const SEARCHED: Library = {
  [search('grace', PAGES)]: found(
    [
      hit('GC', EVERY_KEY),
      hit('DA', {
        refcode_short: null,
        refcode_long: 'Of one (A) (B',
        snippet: null,
        para_id: null,
      }),
      hit('AA', { refcode_long: '(() ', snippet: `${'wide é😀 '.repeat(60)}<i>`, pub_year: null }),
      hit('PP', { refcode_long: 'Nobody ()', snippet: ' a\u00a0b\ufeff<br/>\u2003c ', weight: 0 }),
      hit('SC', { refcode_short: '', refcode_long: 'x (one) two)', snippet: 'a<b<c>d>e' }),
    ],
    1234.5,
    { next: '/search?page=2', more: 1 },
  ),
  [search('grace+%26+p%C3%A9ace%2F%22x%22', '&lang=es&limit=3')]: found([hit('ES')]),
  [search('grace', '&lang=en')]: found([hit('ALL')]),
  [search('grace', '&limit=20')]: found([hit('ANY')]),
  [search('grace', '&lang=en&limit=-4')]: { status: 422, json: { detail: 'limit' } },
  [search('nothing', PAGES)]: found([]),
  [search('twice', PAGES)]: [
    { status: 500, body: 'a bad day' },
    { status: 503, body: '' },
    found([hit('GC')]),
  ],
  [search('down', PAGES)]: { status: 500, body: 'always' },
  [search('cut', PAGES)]: { cut: true, json: 'x'.repeat(4000) },
  [search('odd', PAGES)]: { body: '{ not json' },
  [search('less', PAGES)]: found([{ lang: 'en', pub_code: 'GC' }]),
  [search('nullish', PAGES)]: found([
    hit('GC', { group: null, action_required: null, weight: null, index: null }),
  ]),
  [search('texts', PAGES)]: found([hit('GC', { weight: '1' })]),
  [search('endless', PAGES)]: { json: { previous: null, total: 0, count: 0, results: [] } },
};

const said = (book: number, count: number, text: string, more: Fields = {}) =>
  Array.from({ length: count }, (_, at) =>
    sent(book, at + 1, `${text} ${'and so on '.repeat(at * 9)}`, more),
  );

/** The books on the plagues: most hits, as many hits, one of another author, one
 *  that is installed, one whose title finds no such code, and one hit alone. */
const PLAGUES: Library = {
  [search('last+plagues', SCAN)]: found([
    ...times(2, 'DR'),
    ...times(2, 'NOWHERE'),
    ...times(4, 'ew'),
    hit('ONCE'),
    ...times(3, 'HAVE'),
    ...times(2, 'JW'),
    ...times(2, 'MODERN'),
  ]),
  ...shelved(bookOf(501, 'DR', { author: 'Uriah Smith' }), [
    said(501, 3, 'The seven last <em>plagues</em> are poured out.'),
    [sent(501, 9, 'The plagues, again; and the last of them.', { refcode_short: null })],
  ]),
  ...shelved(bookOf(502, 'EW', { title: 'Early Writings' }), [
    said(502, 5, 'Of the plagues that are last &amp; worst.'),
    [sent(502, 8, 'The last plagues.', { refcode_short: null, refcode_long: 'Early Writings 8' })],
  ]),
  [byTitle('ew')]: pageOf([bookOf(7, 'EWX'), bookOf(502, 'EW', { title: 'Early Writings' })]),
  [byTitle('HAVE')]: pageOf([bookOf(84, 'HAVE', { title: 'Held Already' })]),
  [byTitle('NOWHERE')]: pageOf([bookOf(3, 'ELSEWHERE')]),
  ...shelved(bookOf(503, 'JW', { author: 'James Springer White' }), [
    said(503, 2, 'Plagues. Last.'),
  ]),
  ...shelved(bookOf(504, 'MODERN', { subtype: 'ModernEnglish' }), [
    said(504, 2, 'The last plagues in new words.'),
  ]),
  ...shelved(bookOf(505, 'ONCE'), [said(505, 1, 'One plague, the last.')]),
};

/** Books that fail in turn, and one that does not. */
const FAILING: Library = {
  [search('last+plagues', SCAN)]: found(
    ['CUT', 'GONE', 'HOLLOW', 'WRONG', 'GOOD'].flatMap((code) => times(2, code)),
  ),
  ...shelved(bookOf(511, 'CUT'), [said(511, 4, 'The last plagues'), []]),
  [get('/content/books/511/chapter/1')]: { cut: true, json: 'x'.repeat(4000) },
  [byTitle('GONE')]: pageOf([bookOf(512, 'GONE')]),
  [get('/content/books/512')]: { status: 403, body: 'not yours' },
  ...shelved(bookOf(513, 'HOLLOW'), [[], []]),
  ...shelved(bookOf(514, 'WRONG'), [[{ content: 3 }]]),
  ...shelved(bookOf(515, 'GOOD'), [said(515, 2, 'The last plagues, whole.')]),
};

/** A hundred hits, then a page of fewer, or no more by what the library says. */
const PAGED: Library = {
  [search('many', SCAN)]: found(times(100, 'MANY'), 130),
  [search('many', '&lang=en&limit=100&offset=100')]: found(times(30, 'MORE'), 130),
  [search('many', '&lang=en&limit=50&offset=100')]: found(times(20, 'SOME'), 130),
  [search('many', '&lang=en&limit=7')]: found(times(7, 'FEW'), 130),
  [search('whole', SCAN)]: found(times(100, 'MANY'), 100),
  [search('breaks', SCAN)]: found(times(100, 'MANY'), 300),
  [search('breaks', '&lang=en&limit=100&offset=100')]: { status: 500, body: 'always' },
  ...Object.fromEntries(
    ['MANY', 'MORE', 'SOME', 'FEW'].map((code, at) => [
      byTitle(code),
      pageOf([bookOf(520 + at, code)]),
    ]),
  ),
  [search('twin', SCAN)]: found(times(2, 'TWIN')),
  [search('%E2%80%94', SCAN)]: found(times(2, 'TWIN')),
  [byTitle('TWIN')]: pageOf([bookOf(85, 'TWIN')]),
  [search('catalogue', SCAN)]: found([...times(3, 'FEW'), ...times(2, 'LOST')]),
  [byTitle('LOST')]: { status: 500, body: 'always' },
};

const long = (book: number, count: number, first: number) =>
  Array.from({ length: count }, (_, at) =>
    sent(book, first + at, `The last plagues ${at} ${'of old '.repeat(3_000)}`),
  );

/** A study that stops while its second book comes: a request that is held until
 *  the processes are killed. */
const KILLED: Library = {
  [search('last+plagues', SCAN)]: found([...times(3, 'FIRST'), ...times(2, 'SECOND')]),
  ...shelved(bookOf(531, 'FIRST'), [long(531, 3, 1)]),
  ...shelved(bookOf(532, 'SECOND'), [long(532, 12, 1), long(532, 2, 20)]),
};
const SECOND = get('/content/books/532/chapter/1');

/** Books from a seed, their hits in any order, all on one subject. */
const generated = (seed: number): Library => {
  const g = generator(seed * 70);
  const codes = ['1BC', 'GC', 'SR', 'AY', 'HS', 'Ev'];
  const books = codes.map((code, at) =>
    bookOf(600 + at, code, {
      author: g.pick('Ellen Gould White', 'James White', 'Uriah Smith', 'Joseph Bates'),
      subtype: g.pick(null, '', 'ModernEnglish', 'TopIndex'),
      type: g.pick('book', 'periodical', 'bibleCommentary'),
      title: `${code}: ${g.pick('of old', 'é😀', 'a "word"')}`,
    }),
  );
  const results = Array.from({ length: 60 }, () => {
    const code = codes[g.next() % codes.length] ?? '';
    return hit(code, {
      refcode_short: g.pick(null, `${code} 1.1`),
      refcode_long: g.pick(null, 'Of it (An Author)', 'Of it'),
      snippet: g.pick(null, 'the <em>verse</em>', '  so  '),
      weight: g.next() / 1e9,
    });
  });
  return Object.assign(
    { [search('see', SCAN)]: found(results), [search('see', PAGES)]: found(results.slice(0, 20)) },
    ...books.map((book) => ({
      ...shelved(book, [
        writtenBy(g, book.book_id, 14).map((each, at) =>
          at % 2 === 0 ? { ...each, content: `See ${each.content}` } : each,
        ),
      ]),
      [byTitle(book.code)]: pageOf([book]),
    })),
  );
};

/** The folders with a null wherever a field may be left out. */
const NULLED = [
  ...FOLDERS.map((each) => ({ ...each, sort_order: null, parent_id: null })),
  { folder_id: 12, name: 'Empty', add_class: '', nbooks: 0, naudiobooks: 0, children: null },
];

const libraryOf = (session: string): Library => {
  const shelves = { ...GRANTED, ...SHELVES };
  if (session.startsWith('generated'))
    return { ...shelves, ...generated(Number(session.slice(10))) };
  if (session === 'refused') return { [TOKEN]: { status: 401, json: { error: 'no' } } };
  if (session === 'refused, and cut') return { [TOKEN]: { cut: true, json: 'x'.repeat(4000) } };
  if (session === 'study, folders of nulls')
    return { ...shelves, ...PLAGUES, [get('/content/languages/en/folders')]: { json: NULLED } };
  if (session.startsWith('some books fail')) return { ...shelves, ...FAILING };
  if (session === 'killed') return { ...shelves, ...KILLED, [SECOND]: { held: true } };
  if (session === 'killed, then again')
    return { ...shelves, ...KILLED, [SECOND]: [{ held: true }, { json: long(532, 2, 20) }] };
  return { ...shelves, ...SEARCHED, ...PLAGUES, ...PAGED };
};

const on = (name: string, steps: ReadonlyArray<Step>, file = STORE): Session => ({
  name,
  steps: steps.map((each) => ({ ...each, env: { EGW_PARAGRAPH_DB: `../${file}`, ...each.env } })),
  files: { [TOKEN_FILE]: SIGNED_IN },
  databases: [file],
  watch: [ASKED, EXPORTED],
  tokens: TOKEN_FILE,
});
const withToken = (token: string, session: Session): Session => ({
  ...session,
  files: { [TOKEN_FILE]: token },
});
const EXPIRED = JSON.stringify({ accessToken: 'old', expiresAt: 1, scope: 'writings' });

const remote = (...args: ReadonlyArray<string>): Step => ({
  args: ['egw', 'search', ...args, '--remote'],
});
const study = (...args: ReadonlyArray<string>): Step => ({ args: ['egw', 'study', ...args] });
const fails = (each: Step): Step => ({ ...each, fails: true });
const PLAGUE = ['last', 'plagues'];

/** `manna egw search --remote` and `manna egw study <subject>`: what they ask of the
 *  library, what they say, the file they write and what the store holds after. */
export const suite: Suite = {
  stores: {},
  setup: (world, session) =>
    Effect.gen(function* () {
      const environment = yield* serving(libraryOf)(world, session);
      yield* makeWritings(world, {
        file: STORE,
        sql: [
          bookRow(84, 'HAVE', 'Held Already', 'Joseph Bates'),
          paragraphRow(84, 'HAVE', 1, '[{"_tag":"Text","text":"One"}]'),
          bookRow(85, 'TWIN', 'The First Twin', 'Uriah Smith'),
          bookRow(86, 'twin', 'The Last Twin', 'James White'),
          paragraphRow(85, 'TWIN', 1, '[{"_tag":"Text","text":"A twin is told"}]'),
          "UPDATE paragraphs SET content_text = 'A twin is told' WHERE book_id = 85;",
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
    on('remote', [
      remote('grace'),
      remote('grace', '--json'),
      remote('grace', '&', 'péace/"x"', '--lang', 'es', '--limit=3'),
      remote('grace', '--limit', '0'),
      remote('grace', '--lang', ''),
      remote('grace', '--full', '--book', 'GC', '--scope', 'all', '--apparatus'),
      remote('nothing'),
      remote('nothing', '--json'),
      remote('nullish'),
      remote('nullish', '--json'),
      remote('twice', '--json'),
      remote(),
      remote(' '),
    ]),
    on('remote, a store that is not there', [remote('grace')], 'home/new/made.db'),
    ...['down', 'cut', 'odd', 'less', 'texts', 'endless', 'unknown'].map((query) =>
      on(`remote, wrong: ${query}`, [fails(remote(query))]),
    ),
    on('remote, a limit below none', [fails(remote('grace', '--limit=-4'))]),
    withToken(EXPIRED, on('refused', [fails(remote('grace')), fails(study(...PLAGUE))])),
    withToken(EXPIRED, on('signs in again', [remote('grace'), study('many', '--dry-run')])),
    withToken('', on('refused, and cut', [fails(study(...PLAGUE))])),
    on('study', [
      study(...PLAGUE, '--export', 'corpus.md'),
      study(...PLAGUE, '--export', 'corpus.md', '--full', '--results', '4'),
    ]),
    on('study, a store that is not there', [study(...PLAGUE, '--limit=2')], 'home/new/made.db'),
    on('study, folders of nulls', [study(...PLAGUE, '--limit=2')]),
    on('study, listed', [
      study(...PLAGUE, '--dry-run'),
      study(...PLAGUE, '--dry-run', '--min-hits', '1', '--limit', '3'),
      study(...PLAGUE, '--dry-run', '--min-hits', '5'),
      study(...PLAGUE, '--dry-run', '--limit', '0'),
      study(...PLAGUE, '--dry-run', '--author', 'SMITH', '--author', 'bates'),
      study(...PLAGUE, '--dry-run', '--pioneers', '--author', 'bates'),
      study('nothing', '--dry-run', '--scan=0'),
      fails(study(...PLAGUE, '--dry-run', '--lang', 'de')),
    ]),
    on('study, pioneers', [
      study(...PLAGUE, '--pioneers', '--results', '3', '--export=corpus.md'),
      study(...PLAGUE, '--author', 'nobody at all'),
      study(...PLAGUE, '--author', ''),
    ]),
    on('study, scanned', [
      study('many', '--dry-run'),
      study('many', '--dry-run', '--scan', '150'),
      study('many', '--dry-run', '--scan', '7'),
      study('whole', '--dry-run', '--scan', '500'),
      fails(study('breaks')),
    ]),
    on('study, one code of two books', [study('twin'), fails(study('—'))]),
    on('study, no catalogue', [fails(study('catalogue', '--dry-run'))]),
    on('study, no results asked', [fails(study(...PLAGUE, '--results', '0'))]),
    on('study, results below none', [fails(study(...PLAGUE, '--results=-2'))]),
    on('study, nowhere to export', [fails(study(...PLAGUE, '--export', 'no/such/corpus.md'))]),
    on('some books fail', [study(...PLAGUE), study(...PLAGUE, '--limit', '2')]),
    { ...on('killed', [{ ...study(...PLAGUE), killed: HELD }]) },
    on('killed, then again', [{ ...study(...PLAGUE), killed: HELD }, study(...PLAGUE)]),
    on(`generated ${seed}`, [
      remote('see'),
      remote('see', '--json'),
      study('see', '--limit', '4', '--export', 'corpus.md'),
      study('see', '--author', 'white', '--results', '5', '--full', '--export', 'corpus.md'),
    ]),
    on('usage', [
      { ...study('a', '--limit', 'x'), usage: true },
      { ...study('a', '--export'), usage: true },
      { ...study('a', '--nope'), usage: true },
      { ...remote('a', '--limit', '1.5'), usage: true },
      { ...remote('a', '--scope', 'none'), usage: true },
    ]),
  ],
};
