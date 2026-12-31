import { Array as Arr, Option } from 'effect';
import { keyVerse, verseKey } from '@manna/core/find';
import { pioneerLine } from '@manna/core/pioneer-line';
import { citationsIn } from '@manna/core/ties';

import { generator } from './suite.ts';

const g = generator(1888);

/** The small canon of the made indexes: chapters that citations below name. */
const CHAPTERS = [
  [27, 8],
  [43, 3],
  [45, 3],
  [45, 8],
  [58, 8],
  [66, 14],
] as const;

const WORDS = 'faith works law grace beast sanctuary cleansed days love world wrath patience';
const word = () => {
  const [first = 'faith', ...rest] = WORDS.split(' ');
  return g.pick(first, ...rest);
};
const words = (most: number) =>
  Array.from({ length: 1 + (g.next() % most) }, () => word()).join(' ');

/** Few words, so that several verses score alike in the ranking by words. */
const verses = CHAPTERS.flatMap(([book, chapter]) =>
  Arr.range(1, 25).map((verse) => ({ key: verseKey(book, chapter, verse), text: words(4) })),
);

const digits = (most: number) => String(1 + (g.next() % most));
const chapter = () => g.pick('8', '3', '14', '1', '008');
const tail = () =>
  g.pick(
    '',
    '',
    `-${digits(25)}`,
    `–${digits(25)}`,
    `, ${digits(25)}`,
    ` , ${digits(9)} - ${digits(25)}`,
    `,${digits(9)},${digits(9)}`,
    `-${digits(25)}, ${digits(9)}`,
    ', 1888',
    '-1000',
    ',',
  );
const book = () =>
  g.pick(
    'Dan.',
    'Daniel',
    'dan',
    'John',
    '1 John',
    '1John',
    'Rom.',
    'ROMANS',
    'Romans\u00a0',
    'Heb.',
    'Hebrews',
    'Rev',
    'Rev.  ',
    'Revelation',
    'Song of Solomon',
    'Chapter',
    'and',
    'verse',
    '',
    'é',
    '4 John',
  );
const citation = () =>
  `${book()}${g.pick(' ', ' ', '', '. ')}${chapter()}${g.pick(':', ':', ' : ')}${digits(25)}${tail()}`;

/** What sentences, excerpts and bare lists turn on. */
const piece = (): string =>
  g.pick(
    citation(),
    citation(),
    citation(),
    citation(),
    `${words(12)}. `,
    `${words(30)}! `,
    `The ${words(9)}?" "Then `,
    `(${citation()}.) And `,
    '. The ',
    '.’ “When ',
    ' Mr. White and Eld. J. N. Andrews ',
    ' vs. Rome. ',
    ' see also Rom. ',
    ' Read ',
    ' 😀 ',
    '\n\t \u2028',
    'é\u00a0à ',
    '… ',
    '_and_ 3with 4rd ',
    `${'longword'.repeat(45)} `,
    '; ',
  );
const paragraphText = () => Array.from({ length: 1 + (g.next() % 14) }, piece).join('');

const ROWS = pioneerLine().books;
const sample = (kept: boolean) =>
  ROWS.filter((row) => (row.ruling === 'kept') === kept).filter(
    (row, at) => at % 60 === 0 || row.yearBasis === 'series',
  );
const [firstKept, ...kept] = sample(true);
const [firstOut, ...out] = sample(false);
const bookId = (): number => {
  if (g.next() % 8 === 0 && firstOut) return g.pick(firstOut, ...out.slice(0, 6)).id;
  return (firstKept && g.pick(firstKept, ...kept.slice(0, 24)).id) || 1;
};

const reference = () =>
  g.pick(
    `RH July ${digits(31)}, 18${digits(89).padStart(2, '0')}, par. ${digits(9)}`,
    `GCB February 23,  1893, page ${digits(400)}.${digits(9)}`,
    `Lt ${digits(99)}, 19${digits(14).padStart(2, '0')}, par. ${digits(9)}`,
    `GC ${digits(600)}.${digits(9)}`,
    `gc ${digits(600)}.${digits(9)}`,
    `DAR1909 ${digits(9)}.${digits(9)}`,
    `PTUK Sept. 1,1892`,
  );

const known = new Set(verses.map(({ key }) => key));

/** The verses a paragraph is indexed under: those its text names, in a book of
 *  the canon when it says none, and one it does not print. */
const citedIn = (text: string): readonly number[] => {
  const [home] = g.pick(CHAPTERS[0], ...CHAPTERS.slice(1));
  const named = citationsIn(text).flatMap((each) =>
    each.verses.map((verse) =>
      verseKey(
        Option.getOrElse(each.book, () => home),
        each.chapter,
        verse,
      ),
    ),
  );
  const other = verses[g.next() % verses.length]?.key ?? 0;
  return [...new Set([...named, other])].filter((key) => known.has(key)).toSorted((a, b) => a - b);
};

const texts = Array.from({ length: 700 }, () => ({ text: paragraphText(), ref: reference() }));
/** A page filed under two authors' books is there twice, one text and reference, a group of two. */
const single = [...texts, ...texts.slice(0, 90)].map((each, at) => ({
  id: at + 1,
  book: bookId(),
  ...each,
  verses: citedIn(each.text),
  writer: '',
  witness: (at % texts.length) + 1,
  place: Math.floor(at / texts.length),
}));

/** Paragraphs of the made index printed again: each group's first is one of `single`, its others
 *  stand under other references and books, a few with a word cut and a verse the first lacks, a few
 *  under a writer of their own. */
const reprinted = single.slice(100, 220).flatMap((first) =>
  Arr.range(1, 1 + (g.next() % 3)).map((place) => ({
    ...first,
    book: bookId(),
    ref: reference(),
    text: `${first.text}${g.pick('', '', ' Amen.')}`,
    verses: g.pick(first.verses, first.verses, citedIn(first.text)),
    writer: g.pick('', '', 'Ellet Joseph Waggoner', 'É. J. Waggoner'),
    witness: first.id,
    place,
  })),
);
const paragraphs = [
  ...single,
  ...reprinted.map((each, at) => ({ ...each, id: single.length + at + 1 })),
];

/** How a made paragraph cites a verse, and where a quoted one's words start: of the verses its text
 *  prints nowhere it only quotes two in three, somewhere in it. */
const citationOf = (id: number, key: number, text: string) => {
  const [, chapterOf, verse] = keyVerse(key);
  const printed = citationsIn(text).some(
    (each) => each.chapter === chapterOf && each.verses.includes(verse),
  );
  if (printed || (id + key) % 3 === 0) return "'linked', NULL";
  return `'quoted', ${(id * 31 + key) % text.length}`;
};

const sql = (text: string) => `'${text.replaceAll("'", "''")}'`;
const rows = (table: string, values: readonly string[]) =>
  `INSERT INTO ${table} VALUES ${values.map((value) => `(${value})`).join(', ')};`;

/** A stamp as an index keeps it. */
export const stampSql = (stamp: Readonly<Record<string, string>>) =>
  `CREATE TABLE built_from (key TEXT PRIMARY KEY, value TEXT NOT NULL);${rows(
    'built_from',
    Object.entries(stamp).map(([key, value]) => `${sql(key)}, ${sql(value)}`),
  )}`;

const vectorOf = (key: number) => {
  if (keyVerse(key)[2] % 5 === 0) return '01ff'.repeat(128);
  return '80007f02'.repeat(64);
};

/** A verse index of the small canon. Its vectors are of two values, so that many
 *  verses are as near as others. */
export const VERSES_SQL = `
CREATE TABLE verses (key INTEGER PRIMARY KEY, text TEXT NOT NULL);
CREATE VIRTUAL TABLE verses_fts USING fts5(text, content=verses, content_rowid=key, tokenize='porter unicode61 remove_diacritics 1');
CREATE TABLE vectors (width INTEGER NOT NULL, data BLOB NOT NULL);
${rows(
  'verses',
  verses.map(({ key, text }) => `${key}, ${sql(text)}`),
)}
INSERT INTO verses_fts(verses_fts) VALUES ('rebuild');
INSERT INTO vectors VALUES (256, X'${verses.map(({ key }) => vectorOf(key)).join('')}');
`;

/** A pioneer index of made paragraphs. */
export const PIONEER_SQL = `
CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL, book INTEGER NOT NULL, ref TEXT NOT NULL, writer TEXT NOT NULL, witness INTEGER NOT NULL, place INTEGER NOT NULL);
CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL, kind TEXT NOT NULL, at INTEGER);
CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='porter unicode61 remove_diacritics 1');
${rows(
  'paras',
  paragraphs.map(
    ({ id, book: of, ref, text, writer, witness, place }) =>
      `${id}, ${sql(text)}, ${of}, ${sql(ref)}, ${sql(writer)}, ${witness}, ${place}`,
  ),
)}
${rows(
  'refs',
  paragraphs.flatMap(({ id, text, verses: cited }) =>
    cited.map((key) => `${id}, ${key}, ${citationOf(id, key, text)}`),
  ),
)}
INSERT INTO paras_fts(paras_fts) VALUES ('rebuild');
CREATE INDEX refs_para ON refs (para);
CREATE INDEX refs_verse ON refs (verse);
CREATE INDEX paras_witness ON paras (witness, place);
`;

/** The stamped tables of a store of the writings of before local books. */
export const WRITINGS_SQL = `
CREATE TABLE schema_versions (name TEXT PRIMARY KEY, version INTEGER NOT NULL);
CREATE TABLE sync_status (book_id INTEGER PRIMARY KEY, revision TEXT, digest TEXT, paragraph_count INTEGER, last_attempt TEXT NOT NULL);
CREATE TABLE link_revision (id INTEGER PRIMARY KEY, value TEXT NOT NULL);
INSERT INTO schema_versions VALUES ('writings', 3), ('links', 12);
INSERT INTO sync_status VALUES (2, NULL, 'd', 4, '2026-01-01'), (1, 'é', NULL, NULL, '');
`;
