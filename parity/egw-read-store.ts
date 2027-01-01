import { Option, Schema } from 'effect';

/** The tables of `~/.bible/egw-paragraphs.db` as an install makes them. */
export const SCHEMA = `
CREATE TABLE books (
  book_id INTEGER PRIMARY KEY,
  book_code TEXT NOT NULL,
  book_title TEXT NOT NULL,
  book_author TEXT NOT NULL,
  paragraph_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL
  , book_type TEXT, book_subtype TEXT, folder_id INTEGER, section TEXT);
CREATE TABLE sync_status (
  book_id INTEGER PRIMARY KEY,
  book_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  error_message TEXT,
  last_attempt TEXT NOT NULL,
  paragraph_count INTEGER DEFAULT 0
  , source TEXT, revision TEXT, digest TEXT);
CREATE TABLE paragraphs (
  book_id INTEGER NOT NULL,
  ref_code TEXT NOT NULL,
  para_id TEXT,
  refcode_short TEXT,
  refcode_long TEXT,
  nodes_json TEXT NOT NULL,
  content_text TEXT NOT NULL,
  puborder INTEGER NOT NULL,
  element_type TEXT,
  element_subtype TEXT,
  page_number INTEGER,
  paragraph_number INTEGER,
  is_chapter_heading INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (book_id, ref_code),
  FOREIGN KEY (book_id) REFERENCES books(book_id)
  );
CREATE TABLE paragraph_bible_refs (
  para_book_id INTEGER NOT NULL,
  para_ref_code TEXT NOT NULL,
  bible_book INTEGER NOT NULL,
  bible_chapter INTEGER NOT NULL,
  bible_verse INTEGER,
  PRIMARY KEY (para_book_id, para_ref_code, bible_book, bible_chapter, bible_verse),
  FOREIGN KEY (para_book_id, para_ref_code) REFERENCES paragraphs(book_id, ref_code)
  );
CREATE VIRTUAL TABLE paragraphs_fts USING fts5(
  content_text,
  refcode_short,
  book_id UNINDEXED,
  content=paragraphs,
  content_rowid=rowid
  );
CREATE TABLE schema_versions (
  name TEXT PRIMARY KEY,
  version INTEGER NOT NULL
  );
CREATE TABLE local_books (
  book_id INTEGER PRIMARY KEY,
  book_code TEXT NOT NULL UNIQUE,
  digest TEXT NOT NULL,
  year INTEGER NOT NULL,
  publisher TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_sha256 TEXT NOT NULL,
  added_at TEXT NOT NULL
  );
CREATE TABLE link_revision (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  value TEXT NOT NULL
  );
CREATE INDEX idx_books_author
  ON books(book_author)
  ;
CREATE INDEX idx_books_code
  ON books(book_code)
  ;
CREATE INDEX idx_sync_status
  ON sync_status(status)
  ;
CREATE INDEX idx_paragraphs_book_id ON paragraphs(book_id);
CREATE INDEX idx_paragraphs_ref_code ON paragraphs(ref_code);
CREATE INDEX idx_paragraphs_puborder ON paragraphs(book_id, puborder);
CREATE INDEX idx_paragraphs_page ON paragraphs(book_id, page_number);
CREATE INDEX idx_paragraphs_chapter ON paragraphs(book_id, is_chapter_heading) WHERE is_chapter_heading = 1;
CREATE INDEX idx_pbr_bible ON paragraph_bible_refs(bible_book, bible_chapter, bible_verse);
CREATE INDEX idx_books_classification ON books(section, book_type, book_subtype);
CREATE INDEX idx_paragraphs_para_id ON paragraphs(para_id);
CREATE INDEX idx_paragraphs_refcode_key ON paragraphs(lower(replace(refcode_short, '  ', ' ')));
CREATE TRIGGER paragraphs_fts_after_insert
  AFTER INSERT ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(rowid, content_text, refcode_short, book_id)
  VALUES (new.rowid, new.content_text, new.refcode_short, new.book_id);
  END;
CREATE TRIGGER paragraphs_fts_after_delete
  AFTER DELETE ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(
  paragraphs_fts, rowid, content_text, refcode_short, book_id
  ) VALUES (
  'delete', old.rowid, old.content_text, old.refcode_short, old.book_id
  );
  END;
CREATE TRIGGER paragraphs_fts_after_update
  AFTER UPDATE ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(
  paragraphs_fts, rowid, content_text, refcode_short, book_id
  ) VALUES (
  'delete', old.rowid, old.content_text, old.refcode_short, old.book_id
  );
  INSERT INTO paragraphs_fts(rowid, content_text, refcode_short, book_id)
  VALUES (new.rowid, new.content_text, new.refcode_short, new.book_id);
  END;
`;

/** A field left out is a NULL in the store. */
interface Row {
  readonly book: number;
  readonly order: number;
  /** Its `para_id` is NULL: a row that nothing can name. */
  readonly nameless?: boolean;
  readonly short?: string;
  readonly long?: string;
  readonly page: number;
  readonly element?: string;
  readonly heading?: boolean;
  readonly nodes: ReadonlyArray<Schema.Json>;
}

const jsonOf = Schema.encodeSync(Schema.fromJsonString(Schema.Array(Schema.Json)));

const quoted = (words: string): string => `'${words.replaceAll("'", "''")}'`;

const orNull = (words: Option.Option<string>): string =>
  Option.match(words, { onNone: () => 'NULL', onSome: quoted });

const text = (words: string) => ({ _tag: 'Text', text: words });

const book = (id: number, code: string, title: string, author: string, count: number): string =>
  `INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at)
   VALUES (${id}, ${quoted(code)}, ${quoted(title)}, ${quoted(author)}, ${count}, '2026-01-01');`;

const paragraph = (row: Row): string => {
  const name = `${row.book}.${row.order}`;
  const values = [
    row.book,
    quoted(name),
    orNull(Option.liftPredicate(name, () => row.nameless !== true)),
    orNull(Option.fromUndefinedOr(row.short)),
    orNull(Option.fromUndefinedOr(row.long)),
    quoted(jsonOf(row.nodes)),
    quoted('not what the nodes say'),
    row.order,
    orNull(Option.fromUndefinedOr(row.element)),
    row.page,
    Number(row.heading === true),
    quoted(''),
    quoted(''),
  ];
  return `INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, refcode_long, nodes_json,
   content_text, puborder, element_type, page_number, is_chapter_heading, created_at, updated_at)
   VALUES (${values.join(', ')});`;
};

const comment = (id: number, order: number): string =>
  `INSERT INTO paragraph_bible_refs VALUES (${id}, '${id}.${order}', 43, 3, 16);`;

const ODD_PARAGRAPHS: ReadonlyArray<Row> = [
  {
    book: 1,
    order: 1,
    short: 'ODD 1',
    page: 1,
    element: 'Title',
    heading: true,
    nodes: [text('One')],
  },
  {
    book: 1,
    order: 2,
    short: 'ODD 1.1',
    page: 1,
    element: 'p',
    nodes: [
      text('a "b" \\ \t\u0001 '),
      { _tag: 'LineBreak' },
      { _tag: 'PageBreak', page: 2 },
      { _tag: 'PageBreak', page: 1.5 },
      { _tag: 'Emphasis', children: [text('em '), { _tag: 'Emphasis', children: [text('in')] }] },
      { _tag: 'Comment', children: [text(' comment')] },
      { _tag: 'ScriptureRef', title: 'John 3:16', dataLink: '1.2', children: [text(' verse')] },
      { _tag: 'BookRef', title: 'PP', dataLink: '1.3', children: [text(' book')] },
      { _tag: 'Unknown', tag: 'x', className: 'y', children: [text(' \u2028é😀\u007f')] },
    ],
  },
  {
    book: 1,
    order: 3,
    long: 'Odd Rows 1.2',
    page: 1,
    nodes: [text('long')],
  },
  { book: 1, order: 4, page: 1, element: 'p', nodes: [] },
  { book: 1, order: 5, short: 'ODD 2', page: 2, element: 'h2', nodes: [] },
  { book: 1, order: 6, short: 'ODD 2.1', page: 2, element: 'h3', nodes: [text('not the first')] },
  {
    book: 1,
    order: 7,
    page: 3,
    element: 'Chapter',
    heading: true,
    nodes: [text('Three')],
  },
  {
    book: 1,
    order: 8,
    short: 'ODD\u00a0nbsp  3',
    page: 3,
    element: 'p',
    nodes: [text('spaces')],
  },
  {
    book: 1,
    order: 9,
    short: 'Odd NBSP 3.4',
    page: 9,
    element: 'p',
    nodes: [text('more spaces')],
  },
  { book: 1, order: 10, short: 'ODD 9.007', page: 9, element: 'p', nodes: [text('zeroes')] },
  { book: 3, order: 1, short: 'LONG 7.1', page: 7, element: 'heading', nodes: [text('heading')] },
  { book: 5, order: 1, short: 'TWO 1.1', page: 1, element: 'p', nodes: [text('first')] },
  { book: 6, order: 1, short: 'two 1.1', page: 1, element: 'p', nodes: [text('second')] },
  { book: 7, order: 1, short: 'BADHEAD 1', page: 1, element: 'h2', heading: true, nodes: [] },
  { book: 8, order: 1, short: '', page: 4, element: 'p', nodes: [text('empty')] },
  { book: 8, order: 2, short: 'BADREF 0.1', page: 5, element: 'p', nodes: [text('zero')] },
  {
    book: 9,
    order: 1,
    nameless: true,
    short: 'NOID 1.1',
    page: 1,
    element: 'p',
    nodes: [text('none')],
  },
];

/** What the owner's store has few of, or none: every kind of node, a paragraph
 *  whose text is not its `content_text`, no short reference code, a code that
 *  two books have in two cases, a long author, a page whose heading has no
 *  text, characters that a table counts as two; and rows the CLI refuses. */
export const ODD_WRITINGS = [
  SCHEMA,
  "INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);",
  book(1, 'ODD', 'Odd "Rows" \\ <é>', 'A. Nonymous', 9),
  book(2, 'LONGERTHANTEN', 'Long', 'Ten Thousand Authors of 😀😀 and More', 0),
  book(3, 'LONG', '\u2028Line', 'Abcdefghijklmnopqrstuvwxyz0😀0123', 123456789),
  book(4, 'NONE', 'Nothing in It', 'éèê 耶穌', 0),
  book(5, 'TWO', 'First', 'B', 1),
  book(6, 'two', 'Second', 'b', 1),
  book(7, 'BADHEAD', 'A Heading of Nothing', 'C', 1),
  book(8, 'BADREF', 'Codes That Cite Nothing', 'C', 2),
  book(9, 'NOID', 'No Identifier', 'C', 1),
  ...ODD_PARAGRAPHS.map(paragraph),
  comment(1, 2),
  comment(1, 4),
  comment(6, 1),
  comment(9, 1),
].join('\n');
