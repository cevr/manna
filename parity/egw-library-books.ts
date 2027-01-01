/* oxlint-disable effect/noNullish, effect/noUnsafeDictionaryType, effect/noTernary, effect/noRuntimeTypeof, effect/noGlobals -- the library's own JSON as it sends it, wrong and null values among it. */
import { strToU8, zipSync } from 'fflate';

import { linked } from './egw-citations.ts';
import { API, AUTH, type Answer, type Library } from './egw-library.ts';
import type { generator } from './suite.ts';

type Fields = Readonly<{ [key: string]: unknown }>;

/** A book of the catalogue, every required field given. */
export const bookOf = (id: number, code: string, more: Fields = {}) => ({
  book_id: id,
  code,
  lang: 'en',
  type: 'book',
  title: `The Title of ${code}`,
  author: 'Ellen Gould White',
  npages: 10,
  pub_year: '1890',
  folder_id: 4,
  cover: {},
  files: {},
  permission_required: 'public',
  sort: 1,
  is_audiobook: false,
  nelements: 3,
  ...more,
});
export type Book = ReturnType<typeof bookOf>;

/** A paragraph as the library sends it. */
export const sent = (book: number, order: number, content: string, more: Fields = {}) => ({
  para_id: `${book}.${order}`,
  refcode_short: `B${book} ${Math.ceil(order / 5)}.${((order - 1) % 5) + 1}`,
  element_type: 'p',
  content,
  puborder: order,
  ...more,
});

const attribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

/** A link of the library to the Bible. */
export const bibleLink = (title: string, printed = title): string =>
  `<span class="egwlink egwlink_bible" data-link="1965.1" title="${attribute(title)}">${printed}</span>`;

/** Generated paragraphs, whose links are of every kind that the reader knows. */
export const writtenBy = (
  g: ReturnType<typeof generator>,
  book: number,
  count: number,
  first = 1,
) =>
  Array.from({ length: count }, (_, at) => {
    const order = first + at;
    if (at % 9 === 0)
      return sent(book, order, `Chapter ${order}`, {
        element_type: g.pick('h1', 'h2', 'H3', 'chapter', 'p'),
      });
    const links = Array.from({ length: (g.next() % 3) + 1 }, () => {
      const { title, printed, before, after } = linked(g);
      return `${before}${bibleLink(title, printed)}${after}`;
    }).join(g.pick(' ', '. ', '<br/>', ' <em>and</em> '));
    return sent(book, order, links, {
      element_type: g.pick('p', 'p', 'blockquote', '', null),
      element_subtype: g.pick('bodytext', '', null, 'center'),
      refcode_long: g.pick(null, `Book ${book}, p. ${order}`),
    });
  });

/** A download: each chapter a file of the zip. */
export const zipOf = (files: Readonly<{ [name: string]: unknown }>): Answer => ({
  body: zipSync(
    Object.fromEntries(
      Object.entries(files).map(([name, value]) => [
        name,
        strToU8(typeof value === 'string' ? value : JSON.stringify(value)),
      ]),
    ),
    { mtime: '2020-01-01T00:00:00' },
  ),
});

export const pageOf = (results: ReadonlyArray<unknown>, next: string | null = null): Answer => ({
  json: { count: results.length, ipp: 50, previous: null, next, results },
});

export const get = (path: string): string => `GET ${API}${path}`;
export const TOKEN = `POST ${AUTH}/connect/token`;

const folder = (id: number, name: string, more: Fields = {}) => ({
  folder_id: id,
  name,
  add_class: '',
  nbooks: 1,
  naudiobooks: 0,
  ...more,
});

/** The folders that say which shelf a book is on. */
export const FOLDERS = [
  folder(1, 'EGW Writings', {
    children: [
      folder(2, 'Books', { children: [folder(4, 'Conflict'), folder(5, 'Devotionals')] }),
      folder(6, 'Biography'),
    ],
  }),
  folder(3, 'Adventist Pioneer Library', { children: [folder(7, 'James White')] }),
  folder(8, 'Bible', { children: [folder(9, 'Bible Versions')] }),
  folder(11, 'Something Else', { sort_order: 1.5, parent_id: 2 }),
];
export const SHELVES: Library = { [get('/content/languages/en/folders')]: { json: FOLDERS } };

export const GRANTED: Library = {
  [TOKEN]: {
    json: { access_token: 'fresh', token_type: 'Bearer', expires_in: 3600, scope: 'writings' },
  },
};

/** A token that holds to the year 2100. */
export const SIGNED_IN = JSON.stringify({
  accessToken: 'kept',
  expiresAt: 4102444800000,
  scope: 'writings',
});
export const TOKEN_FILE = 'work/data/tokens.json';
