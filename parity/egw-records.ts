/* oxlint-disable effect/noNullish, effect/noUnsafeDictionaryType, effect/noTernary, effect/noGlobals -- it makes JSON as a foreign API might send it, null keys and keys of the wrong kind included. */
import { picker } from './html.ts';
import type { generator } from './suite.ts';

type Generator = ReturnType<typeof generator>;

/** A reference code as readers type it, and texts close to one. */
export const references = (g: Generator): string => {
  const pick = picker(g);
  const book = () => pick('PP', 'gc', 'Ed', '1T', '2SM', 'LDE', 'P P', 'É', 'a_b', '');
  const number = () => pick('351', '1', '0', '007', '12', 'x', '', '٣');
  const space = () => pick(' ', ' ', '', '  ', '\u00a0', '\t', '\n');
  const joined = () => pick('-', '-', ' - ', '–', '--');
  const page = () =>
    pick(
      () => '',
      number,
      () => `${number()}.${number()}`,
      () => number() + joined() + number(),
      () => `${number()}.${number()}${joined()}${number()}`,
      () => `${number()}.${number()}.${number()}`,
      () => 'the great controversy',
    )();
  return space() + book() + space() + page() + space();
};

export const elementTypes = (g: Generator): string => {
  const pick = picker(g);
  const type = pick(
    'h1',
    'h3',
    'h6',
    'h7',
    'h0',
    'h',
    'h10',
    'p',
    '',
    'chapter',
    'heading',
    'title',
    'addressee',
    'bibletext',
    'center',
    'date',
    'devotionaltext',
    'egwsignatureline',
    'introquote',
    'letterhead',
    'ltaddress',
    'ltaddressee',
    'ltdate',
    'ltplace',
    'ltpubinfo',
    'ltsalutation',
    'msdate',
    'msplace',
    'mspubinfo',
    'mssalutation',
    'mstitle',
    'periodicalauthor',
    'picture',
    'place',
    'right',
    'salutation',
    'signaturedate',
    'signatureline',
    'signatureplace',
    'signaturesource',
    'thoughtbreak',
    'standard-indented',
    'poem',
  );
  return pick(type, type, type.toUpperCase(), ` ${type}`, `${type}\n`);
};

/** A record as the API might send it, and the question that reads it: each key
 *  as it should be, or null, empty, left out or of another kind.
 *  A count is whole: the port refuses 1.5 books, which the original reads. */
export const apiRecords = (g: Generator): readonly [string, string] => {
  const pick = picker(g);
  const wrong = () => pick<unknown>(null, 5, 'x', '', true, [], {});
  /** Now and then a key goes wrong; more often it is left out if it may be. */
  const record = (keys: Record<string, unknown>, optional: Record<string, unknown> = {}) => {
    const spoiled = pick(0, 0, 0, 1);
    const [first = '', ...others] = Object.keys({ ...keys, ...optional });
    const at = pick(first, ...others);
    const entries = [
      ...Object.entries(keys),
      ...Object.entries(optional).flatMap(([key, value]) =>
        pick(0, 1) === 0 ? [] : [[key, value] as const],
      ),
      ['a_key_not_known', [1, { a: null }]] as const,
    ];
    return Object.fromEntries(
      entries.flatMap(([key, value]) => {
        if (spoiled === 0 || key !== at) return [[key, value] as const];
        return pick(0, 1) === 0 || STAYS.has(key) ? [[key, wrong()] as const] : [];
      }),
    );
  };
  const text = () => pick<string | null>('text', 'text', '', null);
  const texts = (...keys: ReadonlyArray<string>) =>
    Object.fromEntries(keys.map((key) => [key, text()]));
  const paraId = () => pick('84.155', '84.155', '12.', '7', 'a.b.9', '.3', '84.1x', '', null);
  const folder = (depth: number): unknown =>
    record(
      { folder_id: 1, name: 'n', add_class: '', nbooks: 2, naudiobooks: 0 },
      {
        sort_order: 3,
        parent_id: 4,
        children: depth === 0 ? [] : [folder(depth - 1), folder(depth - 1)],
      },
    );
  const hit = () =>
    record(
      { lang: 'en', pub_code: 'PP', pub_name: 'n' },
      {
        index: 1,
        weight: 1.5,
        group: 'g',
        action_required: 'a',
        ...texts('para_id', 'refcode_long', 'refcode_short', 'pub_year', 'snippet'),
      },
    );
  const [kind, made] = pick<() => readonly [string, unknown]>(
    () => [
      'paragraph',
      record(
        { puborder: pick(1, 2.5, 900), para_id: paraId(), refcode_short: text() },
        {
          content: pick('<em>a</em> b', '', null, 'a &amp; b<br>'),
          ...texts('id_prev', 'id_next', 'refcode_1', 'refcode_2', 'refcode_3', 'refcode_4'),
          ...texts('refcode_long', 'element_type', 'element_subtype'),
        },
      ),
    ],
    () => [
      'contents',
      record(
        { level: 2, puborder: pick(1, 2.5, 900) },
        { para_id: paraId(), ...texts('title', 'refcode_short', 'dup', 'mp3') },
      ),
    ],
    () => [
      'book',
      record(
        {
          book_id: 1,
          code: 'PP',
          lang: 'en',
          type: 'book',
          title: 't',
          author: 'a',
          npages: 9,
          pub_year: '1890',
          folder_id: 2,
          cover: record({}, texts('small', 'large')),
          files: record({}, texts('mp3', 'pdf', 'epub', 'mobi')),
          permission_required: pick('public', 'hidden', 'authenticated', 'purchased', 'secret'),
          sort: 1,
          is_audiobook: false,
          nelements: 5,
        },
        {
          translated_into: pick<unknown>(['es', 'fr'], [], null),
          ...texts('subtype', 'first_para', 'description', 'isbn', 'publisher', 'buy_link'),
          ...texts('folder_color_group', 'download', 'last_modified', 'cite', 'original_book'),
        },
      ),
    ],
    () => ['folder', folder(2)],
    () => ['language', record({ code: 'en', name: 'n', direction: pick('ltr', 'rtl', 'ttb') })],
    () => [
      'search',
      record({ next: text(), previous: text(), total: 2, count: 1, results: [hit(), hit()] }),
    ],
    () => [
      'token',
      record(
        { access_token: 'a', token_type: 'b', expires_in: 60, scope: 's' },
        { refresh_token: 'r' },
      ),
    ],
  )();
  return [kind, JSON.stringify(made)];
};

/** Keys a paragraph always has here: the original refuses a paragraph without
 *  one, though its schema means to read that as no value, as the port does. */
const STAYS = new Set(['para_id', 'refcode_short']);
