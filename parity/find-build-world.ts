import { Array as Arr } from 'effect';
import { pioneerLine, type PioneerBook } from '@manna/core/pioneer-line';

import { generator } from './suite.ts';

/** A made corpus with the Bible it quotes: `paragraphs` is how many each book that
 *  the line reads has at most. */
export interface Made {
  readonly seed: number;
  readonly paragraphs: number;
  /** A book the list has no row for, and no others than it. */
  readonly stranger?: boolean;
  /** The older corpus: no local books and no relinks. */
  readonly older?: boolean;
}

const WORDS =
  "the and of to that in he shall unto his lord they be not with it all law grace sanctuary cleansed judgment beast patience saints faith mercy lord's angel kingdom heaven earth voice".split(
    ' ',
  );
const MONTHS = ['January', 'March', 'Apr.', 'May', 'June', 'July', 'Sept.', 'November', 'December'];
const CHAPTERS = [
  [1, 1],
  [1, 2],
  [19, 90],
  [19, 119],
  [27, 7],
  [27, 8],
  [43, 3],
  [49, 6],
  [62, 1],
  [66, 14],
] as const;
/** Books with what only a few rows of the list have. */
const ODD = new Set([934, 11194]);

const sql = (text: string) => `'${text.replaceAll("'", "''")}'`;
const insert = (table: string, rows: readonly string[]) =>
  Arr.chunksOf(rows, 400).map(
    (some) => `INSERT INTO ${table} VALUES ${some.map((row) => `(${row})`).join(',')};`,
  );

interface Paragraph {
  readonly code: string;
  readonly text: string;
  readonly ref: string;
}

/** A paragraph that the line of the book drops, or keeps in part, or whole. */
const textsBy = (g: ReturnType<typeof generator>, verses: readonly string[]) => {
  const word = () => WORDS[g.next() % WORDS.length] ?? 'the';
  const words = (least: number, most: number) =>
    Array.from({ length: least + (g.next() % (most - least + 1)) }, word).join(' ');
  const number = (most: number) => String(1 + (g.next() % most));
  const ordinal = () =>
    g.pick(
      '1st',
      '2d',
      '3rd',
      '9th',
      '18th',
      'first',
      'Second',
      'third',
      'twentieth',
      'twenty-first',
      'ninetieth',
      'hundred and nineteenth',
      'one hundred and third',
    );
  const verse = () => verses[g.next() % verses.length] ?? '';
  const part = () => {
    const all = verse().split(' ');
    const from = g.next() % all.length;
    return all.slice(from, from + 3 + (g.next() % 14)).join(' ');
  };
  const quoted = () =>
    g.pick(
      verse(),
      verse(),
      part(),
      part(),
      `${part()}... ${part()}`,
      `${part()} . . . ${part()}`,
      `${part()}… ${part()}`,
      `${part()}, ${word()}, ${part()}`,
      `‘${part()}’`,
      verse().toUpperCase(),
      words(2, 9),
    );
  const names = () =>
    g.pick(
      `Dan. ${g.pick('7', '8', 'viii')}:${number(28)}`,
      `Rev. xiv. ${number(20)}, ${number(20)}`,
      `John 3:${number(20)}-${number(20)}`,
      `Genesis 1, 2`,
      `verse ${number(9)}`,
      `the ${ordinal()} and ${ordinal()} verses of the ${ordinal()} chapter of Ephesians`,
      `the ${ordinal()} to the ${ordinal()} verse of the ${ordinal()} Psalm`,
      `${ordinal()} chapter of ${g.pick('Genesis', 'the book of Daniel', 'the gospel by John', 'First John', '1st John', 'the Revelation', 'Revelation')}, and ${ordinal()} verse`,
    );
  const sentence = (): string =>
    g.pick(
      `${words(3, 25)}. `,
      `${words(3, 25)}. `,
      `${words(12, 40)}; `,
      `“${quoted()}” `,
      `“${quoted()},” ${words(1, 6)}, “${quoted()}.” `,
      `“${quoted()} `,
      `${quoted()}” `,
      `(${names()}.) `,
      `${names()}: “${quoted()}” `,
      `${number(1900)} ${words(1, 4)} ${number(40)}. `,
      `[${g.pick('Retyped in 1958', 'see the compiled book', 'CD-ROM', 'Document File', 'his note', 'The editor, 1888')}] `,
      `[${words(2, 6)} [White Estate] ${words(1, 3)} `,
      `${words(1, 3)}] `,
      '😀 é ſaid Kelvin ',
    );
  const text = () => Array.from({ length: 1 + (g.next() % 5) }, sentence).join('');
  const changed = (old: string) => {
    const all = old.split(' ');
    return all
      .filter(() => g.next() % 12 !== 0)
      .map((each) => g.pick(each, each, each, each, each, each, each, word()))
      .join(' ');
  };
  const date = () =>
    `${g.pick(MONTHS[0] ?? '', ...MONTHS.slice(1))} ${number(28)}, ${g.pick('1845', '1888', '1901', '1915', '1924')}`;
  return { word, words, number, text, changed, date };
};

/** What a book of the made corpus holds. */
const paragraphsOf = (
  g: ReturnType<typeof generator>,
  make: ReturnType<typeof textsBy>,
  book: PioneerBook,
  most: number,
  printed: string[],
): readonly Paragraph[] => {
  const codes = [...(book.apparatus ?? []), ...(book.writers ?? [])].flatMap(({ from, to }) => [
    from,
    to,
  ]);
  const ends = new Set(codes);
  const held = book.ruling === 'kept' && (ODD.has(book.id) || g.next() % 9 === 0);
  let count = ends.size;
  if (held) count += 2 + (g.next() % most);
  const fresh = Array.from({ length: count - ends.size }, (_, at) => `${book.id}.${9000 + at}`);
  /** The ends of a range stay in their order, with other paragraphs between. */
  const order = [...ends];
  for (const code of fresh) order.splice(g.next() % (order.length + 1), 0, code);
  const motto = `“${make.words(3, 8)}”`;
  let item = make.date();
  let run = g.next() % 400;
  return order.map((code) => {
    if (g.next() % 7 === 0) item = make.date();
    const old = printed[run % Math.max(printed.length, 1)] ?? make.text();
    run = g.pick(run + 1, run + 1, run + 1, run + 1, g.next() % 4000);
    const text = g.pick(
      make.text(),
      make.text(),
      old,
      old,
      make.changed(old),
      make.changed(old),
      motto,
      make.date(),
      `${make.number(40)}. ${make.words(2, 9)}`,
      '',
    );
    printed.push(text);
    return {
      code,
      text,
      ref: g.pick(
        `RH ${item}, par. ${make.number(20)}`,
        `RH ${item}, par. ${make.number(20)}`,
        `Lt ${make.number(99)}, 1897, par. ${make.number(9)}`,
        `${book.code} ${make.number(200)}.${make.number(9)}`,
      ),
    };
  });
};

/** The SQL of a made corpus, and of the bible.db that it quotes. */
export const findCorpus = ({ seed, paragraphs, stranger, older }: Made) => {
  const g = generator(seed);
  const plain = textsBy(g, ['']);
  const verses = CHAPTERS.flatMap(([book, chapter]) =>
    Arr.range(1, 20).map((verse) => ({
      book,
      chapter,
      verse,
      text: `${plain.words(g.pick(2, 5, 8), 30)}${g.pick('.', ';', ', \u2019tis.')}`,
    })),
  );
  const bible = [
    'CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT);',
    'CREATE TABLE verses (book INTEGER, chapter INTEGER, verse INTEGER, version_code TEXT, text TEXT);',
    ...insert('meta', ["'made', NULL", `'seed', '${seed}'`]),
    ...insert(
      'verses',
      verses.flatMap(({ book, chapter, verse, text }) => [
        `${book}, ${chapter}, ${verse}, 'KJV', ${sql(text)}`,
        `${book}, ${chapter}, ${verse}, 'WEB', 'another'`,
      ]),
    ),
  ].join('\n');

  const make = textsBy(
    g,
    verses.map(({ text }) => text),
  );
  const list = pioneerLine().books.filter((book) => book.local !== true);
  const printed: string[] = [];
  const books: string[] = [];
  const rows: string[] = [];
  const links: string[] = [];
  for (const book of list) {
    books.push(`${book.id}, ${sql(book.code)}, ${sql(book.title)}, ${sql(book.author)}`);
    const linked = g.next() % 3 === 0;
    paragraphsOf(g, make, book, paragraphs, printed).forEach(({ code, text, ref }, at) => {
      const page = g.pick('NULL', String(1 + (g.next() % 900)));
      const short = g.pick('NULL', sql(ref), sql(ref), sql(ref));
      rows.push(`${book.id}, ${sql(code)}, ${short}, ${at * 2 + 1}, ${page}, ${sql(text)}`);
      if (linked && g.next() % 3 === 0) {
        const verse = verses[g.next() % verses.length];
        links.push(
          `${book.id}, ${sql(code)}, ${verse?.book}, ${verse?.chapter}, ${verse?.verse}`,
          `${book.id}, ${sql(code)}, 66, 14, ${g.pick('NULL', '12', String(verse?.verse))}`,
        );
      }
    });
  }
  if (stranger === true) books.push("999999, 'NEW', 'A new book', 'Someone'");
  const writings = [
    'CREATE TABLE books (book_id INTEGER PRIMARY KEY, book_code TEXT, book_title TEXT, book_author TEXT);',
    'CREATE TABLE paragraphs (book_id INTEGER, ref_code TEXT, refcode_short TEXT, puborder INTEGER, page_number INTEGER, content_text TEXT, PRIMARY KEY (book_id, ref_code));',
    'CREATE INDEX by_order ON paragraphs (book_id, puborder);',
    'CREATE TABLE paragraph_bible_refs (para_book_id INTEGER, para_ref_code TEXT, bible_book INTEGER, bible_chapter INTEGER, bible_verse INTEGER);',
    'CREATE TABLE schema_versions (name TEXT, version INTEGER);',
    'CREATE TABLE sync_status (book_id INTEGER, revision TEXT, digest TEXT, paragraph_count INTEGER, last_attempt TEXT);',
    ...insert('schema_versions', [`'corpus', ${seed}`, "'older', NULL"]),
    ...insert('sync_status', ["1, NULL, 'd', 3, '2026'", "2, 'r', NULL, NULL, '2027'"]),
    ...insert('books', books),
    ...insert('paragraphs', rows),
    ...insert('paragraph_bible_refs', links),
  ];
  if (older !== true) {
    writings.push(
      'CREATE TABLE local_books (book_code TEXT, digest TEXT);',
      'CREATE TABLE link_revision (value TEXT);',
      ...insert('link_revision', ["'one'"]),
    );
  }
  return { bible, writings: writings.join('\n') };
};
