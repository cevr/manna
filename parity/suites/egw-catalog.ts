/* oxlint-disable effect/noNullish, effect/noGlobals -- the library's own JSON as it sends it, wrong and null values among it. */
import {
  bookOf,
  get,
  GRANTED,
  pageOf,
  SIGNED_IN,
  TOKEN,
  TOKEN_FILE,
} from '../egw-library-books.ts';
import { API, ASKED, serving, type Library } from '../egw-library.ts';
import { step, type Session, type Step, type Suite } from '../suite.ts';

const FULL = bookOf(127, 'AA', {
  title: 'The Acts of the Apostles “é” 😀',
  subtype: null,
  first_para: '127.1',
  description: 'About </p> & more\u2028',
  npages: 602.5,
  isbn: '',
  publisher: 'A Press',
  buy_link: 'https://x',
  folder_color_group: 'blue',
  cover: { small: null, large: 'https://l', other: 1 },
  files: { mp3: null, pdf: 'p', epub: 'e', mobi: 'm' },
  download: 'https://x/download?a=1#hash=ABCDEF01',
  last_modified: '2024-01-01',
  cite: null,
  original_book: null,
  translated_into: ['es', 'fr'],
  nelements: 3000,
  not_known: { a: 1 },
});
const LIST = [
  FULL,
  bookOf(84, 'PP'),
  bookOf(1965, 'KJV', { author: 'King James and a very great number of scholars', lang: 'en' }),
  bookOf(1234567, 'ALONGERCODE', { author: 'É. 😀 Writer of thirty-one or more ŝ', title: '' }),
  bookOf(85, '', { author: '' }),
];

/** An address with everything that an address writes otherwise. */
const ODD = "a b&c=d+é😀/~*'()!%";
const ODD_ASKED = 'a+b%26c%3Dd%2B%C3%A9%F0%9F%98%80%2F%7E*%27%28%29%21%25';

const LIBRARY: Library = {
  ...GRANTED,
  [get('/content/books?lang=en&limit=50')]: pageOf(LIST),
  [get('/content/books?lang=en&limit=1')]: pageOf(LIST),
  [get('/content/books?lang=en&limit=-1')]: pageOf(LIST),
  [get('/content/books?lang=en')]: pageOf(LIST),
  [get('/content/books?lang=en&limit=9')]: pageOf(LIST.slice(0, 2), '/content/books?page=2'),
  [get('/content/books?page=2')]: pageOf(LIST.slice(2, 3), `${API}/content/books?page=3`),
  [get('/content/books?page=3')]: pageOf([], 'content/books?page=4'),
  [get('/content/books?page=4')]: pageOf(LIST.slice(3)),
  [get('/content/books?lang=en&limit=2')]: pageOf(LIST.slice(0, 2), '/never'),
  [get(`/content/books?lang=en&search=${ODD_ASKED}&limit=50`)]: pageOf([FULL]),
  [get('/content/books?lang=en&search=none&limit=50')]: pageOf([]),
  [get('/content/books?lang=es&limit=50')]: [
    { status: 500, body: 'a bad day' },
    { status: 503, json: { detail: 'wait' } },
    pageOf(LIST),
  ],
  [get('/content/books?lang=de&limit=50')]: { status: 500, body: 'always' },
  [get('/content/books?lang=fr&limit=50')]: [{ body: '{ not json' }, pageOf([bookOf(1, 'F')])],
  [get('/content/books?lang=it&limit=50')]: pageOf([{ ...bookOf(1, 'I'), author: null }]),
  [get('/content/books?lang=pt&limit=50')]: { cut: true, json: 'x'.repeat(4000) },
  [get('/content/books?lang=ru&limit=50')]: { status: 204, body: '' },
};

const catalog = (...args: ReadonlyArray<string>): Step => step('egw', 'catalog', ...args);
const signedIn = (name: string, ...steps: ReadonlyArray<Step>): Session => ({
  name,
  steps,
  files: { [TOKEN_FILE]: SIGNED_IN },
  watch: [ASKED],
  tokens: TOKEN_FILE,
});
const withToken = (name: string, token: string, ...steps: ReadonlyArray<Step>): Session => ({
  ...signedIn(name, ...steps),
  files: { [TOKEN_FILE]: token },
});
const OLD = { accessToken: 'old', expiresAt: 1, scope: 'writings' };

/** A session for each language whose pages go wrong. */
const WRONG = ['de', 'it', 'pt', 'ru', 'nowhere'].map((lang) =>
  signedIn(`wrong: ${lang}`, { ...catalog('--lang', lang), fails: true }),
);

/** What the library answers for a token. */
const grants = (more: Library): Library => ({ ...LIBRARY, ...more });

/** `manna egw catalog`: the library's pages, and how the CLI signs in. */
export const suite: Suite = {
  stores: {},
  setup: serving((session) => {
    if (session === 'renewed without another')
      return grants({
        [TOKEN]: { json: { access_token: 'n', token_type: 'b', expires_in: 60.5, scope: '' } },
      });
    if (session.startsWith('renewed'))
      return grants({
        [TOKEN]: {
          json: {
            access_token: 'renewed',
            refresh_token: 'another "one"',
            token_type: 'Bearer',
            expires_in: 7200,
            scope: 'writings',
          },
        },
      });
    if (session === 'refused') return grants({ [TOKEN]: { status: 401, json: { error: 'no' } } });
    if (session === 'an odd grant') return grants({ [TOKEN]: { json: { access_token: 'a' } } });
    return LIBRARY;
  }),
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: () => [
    signedIn(
      'the lists',
      catalog(),
      catalog('--limit', '1'),
      catalog('--limit', '2'),
      catalog('--limit', '0'),
      catalog('--limit=-1'),
      catalog('--limit', '9'),
      catalog('--limit', '9', '--json'),
      catalog('--author', 'WHITE'),
      catalog('--author', 'é.'),
      catalog('--author', 'nobody'),
      catalog('--author', 'nobody', '--json'),
      catalog('-q', ODD),
      catalog('--search', 'none'),
      catalog('--search', ''),
      catalog('--json'),
    ),
    signedIn('a second try', catalog('--lang', 'es'), catalog('--lang', 'fr')),
    { ...signedIn('a first token', catalog(), catalog('--limit', '1')), files: {} },
    withToken('a new token', JSON.stringify(OLD), catalog()),
    withToken('renewed', JSON.stringify({ ...OLD, refreshToken: 'again&é' }), catalog()),
    withToken(
      'renewed without another',
      JSON.stringify({ ...OLD, refreshToken: 'again' }),
      catalog(),
    ),
    withToken('refused', JSON.stringify(OLD), { ...catalog(), fails: true }),
    withToken('an odd grant', JSON.stringify(OLD), { ...catalog(), fails: true }),
    withToken('no token', 'not json', { ...catalog(), fails: true }),
    withToken('half a token', '{"accessToken":""}', { ...catalog(), fails: true }),
    signedIn('nobody', { args: ['egw', 'catalog'], env: { EGW_CLIENT_ID: '' }, fails: true }),
    ...WRONG,
    {
      name: 'usage',
      steps: [
        { args: ['egw', 'catalog', '--limit', 'x'], usage: true },
        { args: ['egw', 'catalog', '--limit', '1.5'], usage: true },
        { args: ['egw', 'catalog', '--nothing'], usage: true },
        { args: ['egw', 'catalog', 'word'], usage: true },
        step('egw', 'catalog', '--help'),
      ],
    },
  ],
};
