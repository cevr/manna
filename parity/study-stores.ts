/** Verses of Genesis 1 in the odd Bible, each with one row that no store should
 *  hold, and what is odd about it. */
const ODD_CROSS_REFERENCES = [
  [1, '43, 3, 0, NULL'],
  [2, '43, 3, 5, -1'],
  [3, '67, 1, 1, NULL'],
  [4, '43, 0, 1, NULL'],
] as const;
const ODD_WORDS = [
  [5, 'not json'],
  [6, '[1]'],
  [7, '{}'],
  [8, 'null'],
] as const;

/** A Bible of odd rows: what the owner's store has few of, or none. */
export const ODD_BIBLE = [
  `CREATE TABLE books (number INTEGER PRIMARY KEY, name TEXT, abbreviation TEXT, testament TEXT, chapters INTEGER);
   CREATE TABLE verses (book INTEGER, chapter INTEGER, verse INTEGER, version_code TEXT, text TEXT);
   CREATE TABLE cross_refs (book INTEGER, chapter INTEGER, verse INTEGER, ref_book INTEGER,
     ref_chapter INTEGER, ref_verse INTEGER, ref_verse_end INTEGER, source TEXT, preview_text TEXT);
   CREATE TABLE strongs (number TEXT, language TEXT, lemma TEXT, transliteration TEXT,
     pronunciation TEXT, definition TEXT, kjv_definition TEXT);
   CREATE TABLE verse_words (book INTEGER, chapter INTEGER, verse INTEGER, word_index INTEGER,
     word_text TEXT, strongs_numbers TEXT, italic INTEGER);
   CREATE TABLE strongs_verses (strongs_number TEXT, book INTEGER, chapter INTEGER, verse INTEGER,
     word_text TEXT, word_index INTEGER);
   CREATE TABLE margin_notes (book INTEGER, chapter INTEGER, verse INTEGER, note_index INTEGER,
     note_type TEXT, phrase TEXT, note_text TEXT);`,
  `INSERT INTO books VALUES (1, 'First', 'F', 'old', 50), (43, 'John', 'John', 'new', 21), (67, 'After', 'A', 'new', 1);`,
  `INSERT INTO verses VALUES (43, 3, 16, 'KJV', 'a "b" \\ 	 é😀'), (43, 3, 16, 'ASV', 'another'),
     (43, 3, 17, 'KJV', ''), (43, 3, 0, 'KJV', 'zero'), (43, 0, 1, 'KJV', 'no chapter'), (67, 1, 1, 'KJV', 'after');`,
  `INSERT INTO verse_words VALUES
     (43, 3, 16, 3, 'third', NULL, 2), (43, 3, 16, 1, 'fi"rst', '["H1","h02","G12a","g5","X1","","H10"]', 1),
     (43, 3, 16, 2, 'second', '["G12a"]', 0), (43, 3, 16, 4, '', '[]', 0), (43, 3, 16, 5, ' ', ' [ "H7" ] ', 1);`,
  `INSERT INTO cross_refs VALUES
     (43, 3, 16, 66, 12, 6, NULL, 'openbible', 'and the "woman"'), (43, 3, 16, 66, 12, NULL, NULL, 'tske', NULL),
     (43, 3, 16, 66, 12, 6, 9, 'other', ''), (43, 3, 16, 66, 12, NULL, 4, 'tske', ' ');`,
  `INSERT INTO margin_notes VALUES
     (43, 3, 16, 2, 'greek', 'b', 'second'), (43, 3, 16, 0, 'odd', 'a', 'first "q"'), (43, 3, 16, 7, 'name', '', ''),
     (1, 1, 9, -1, 'greek', 'x', 'y'), (1, 1, 10, -1, 'greek', 'x', 'y');
   INSERT INTO cross_refs VALUES (1, 1, 10, 43, 3, 0, NULL, 'tske', NULL);`,
  ...ODD_CROSS_REFERENCES.map(
    ([verse, target]) =>
      `INSERT INTO cross_refs VALUES (1, 1, ${verse}, ${target}, 'openbible', NULL);`,
  ),
  ...ODD_WORDS.map(
    ([verse, numbers]) =>
      `INSERT INTO verse_words VALUES (1, 1, ${verse}, 1, 'word', '${numbers}', 0);`,
  ),
  `INSERT INTO strongs VALUES ('H1', 'odd', '', NULL, NULL, '', NULL), ('G1', 'greek', 'α', 'a', 'al''-fah', 'first', '');`,
  `INSERT INTO strongs_verses VALUES
     ('H1', 43, 3, 16, 'z', 1), ('H1', 43, 3, 16, 'b', 2), ('H1', 43, 3, 17, NULL, 1), ('H1', 43, 9, 9, 'no verse', 1),
     ('H1', 44, 1, 1, 'no book', 1), ('G2', 43, 3, 16, 'no entry', 1), ('G67', 67, 1, 1, 'after', 1),
     ('G3', 43, 0, 1, 'no chapter', 1), ('G4', 43, 3, 16, 'good', 1), ('G4', 43, 3, 0, 'no verse', 1);`,
].join('\n');

const WHITE = 'Ellen Gould White';
const ESTATE = 'Ellen G. White Estate';

/** What the odd writings say of verses, besides the rows of `ODD_WRITINGS`:
 *  `John 3:17` is cited by every kind of book, and each verse of Genesis 1 from
 *  the 21st by one whose code or title is empty. */
const BOOKS = [
  [20, '7ABC', 'Supplement', WHITE],
  [21, '5BC', 'Volume Five', 'A. Nonymous'],
  [22, 'BCL', 'Battle Creek Letters', WHITE],
  [23, '9BC', 'No Such Volume', ESTATE],
  [24, 'MHC', 'Henry', 'Matthew Henry'],
  [25, 'NT', '', WHITE],
  [26, '', 'No Code', ESTATE],
  [27, '1BC', '', WHITE],
  [28, 'MANY', 'Thirty of Them', WHITE],
] as const;

const cited = (book: number, order: number, refcode: string, chapter: number, verse: number) => {
  let bible = 43;
  if (chapter === 1) bible = 1;
  return `INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, refcode_long, nodes_json,
     content_text, puborder, created_at, updated_at)
   VALUES (${book}, '${book}.${order}', '${book}.${order}', ${refcode}, NULL,
     '[{"_tag":"Text","text":"of ${book}, ${order}"}]', '', ${order}, '', '');
   INSERT INTO paragraph_bible_refs VALUES (${book}, '${book}.${order}', ${bible}, ${chapter}, ${verse});`;
};

export const ODD_COMMENTS = [
  ...BOOKS.map(
    ([id, code, title, author]) =>
      `INSERT INTO books (book_id, book_code, book_title, book_author, created_at)
       VALUES (${id}, '${code}', '${title}', '${author}', '');`,
  ),
  ...[20, 21, 22, 23, 24].map((id) => cited(id, 1, `'B${id} 1.1'`, 3, 17)),
  cited(20, 2, 'NULL', 3, 17),
  cited(22, 2, "''", 3, 17),
  cited(25, 1, "'NT 1.1'", 1, 21),
  cited(25, 2, 'NULL', 1, 22),
  cited(26, 1, "'NC 1.1'", 1, 23),
  cited(27, 1, "'1BC 1.1'", 1, 24),
  cited(26, 2, 'NULL', 1, 25),
  ...Array.from({ length: 30 }, (_, i) => cited(28, i + 1, `'MANY ${i + 1}'`, 1, 26)),
  ...Array.from({ length: 25 }, (_, i) => cited(28, i + 31, `'MANY ${i + 31}'`, 1, 27)),
  cited(25, 9, "'NT 9'", 1, 27),
].join('\n');
