/* oxlint-disable effect/noGlobals -- JSON.stringify writes the texts of stores that are made here and never decoded, a million ids at once. */

import { Database, type Statement } from 'bun:sqlite';
import { Effect, FileSystem, Path } from 'effect';

import { makeCorpus, makeModel } from '../parity/egw-vectors-world.ts';
import { findCorpus } from '../parity/find-build-world.ts';
import { makeStore } from '../parity/fixtures.ts';

/** Every store here is made from a seed, in the shape of an installed one: the
 *  owner's stores change from day to day, and a clone has none. */
const SEEDS = {
  bible: 42,
  writings: 7,
  vectors: 1888,
  question: 300,
  book: 1872,
  hymns: 1985,
  pioneers: 1844,
};

const VERSES_IN_A_CHAPTER = 26;
const PARAGRAPHS_IN_A_BOOK = 500;
const BOOKS_OF_WRITINGS = 100;
/** As many paragraphs as cite John 3:16 in the installed store of 2026-12-31. */
const CITING = 1139;
/** The rows of the installed vectors.bvi of 2026-12-31. */
const ROWS = 961_253;
const DIMENSIONS = 256;
const MODEL = 'EmbeddingGemma-300M/sentence-embedding/retrieval/256d-mrl/int8-fixed';

/** Whole numbers below 2^32, the same for the same seed (xorshift32). */
const numbers = (seed: number) => {
  let state = seed;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return state >>> 0;
  };
};

const VOCABULARY = (
  'the and of to that in he shall unto for his lord they be is him not them with it all thou was ' +
  'god which my me said but ye their have thee from as are when this were out by you up upon man ' +
  'israel king son people there hath then came house into her come one before your also day land ' +
  'men against now had children because went saying will every over earth kingdom heaven faith ' +
  'works law grace sanctuary cleansed judgment beast patience saints love mercy righteousness ' +
  'commandments testimony prophet vision covenant sacrifice priest temple altar spirit truth light'
).split(' ');

/** Texts of words, the first of the vocabulary the most frequent. */
const writer = (next: () => number) => (words: number) =>
  Array.from({ length: words }, () => {
    const at = Math.floor((next() / 2 ** 32) ** 2 * VOCABULARY.length);
    return VOCABULARY[at] ?? 'the';
  }).join(' ');

const BIBLE = `
CREATE TABLE books (number INTEGER PRIMARY KEY, name TEXT NOT NULL, abbreviation TEXT NOT NULL,
  testament TEXT NOT NULL, chapters INTEGER NOT NULL);
CREATE TABLE verses (book INTEGER NOT NULL, chapter INTEGER NOT NULL, verse INTEGER NOT NULL,
  version_code TEXT NOT NULL DEFAULT 'KJV', text TEXT NOT NULL,
  PRIMARY KEY (version_code, book, chapter, verse));
CREATE TABLE strongs (number TEXT PRIMARY KEY, language TEXT NOT NULL, lemma TEXT NOT NULL,
  transliteration TEXT, pronunciation TEXT, definition TEXT NOT NULL, kjv_definition TEXT);
CREATE TABLE strongs_verses (strongs_number TEXT NOT NULL, book INTEGER NOT NULL,
  chapter INTEGER NOT NULL, verse INTEGER NOT NULL, word_text TEXT, word_index INTEGER NOT NULL,
  PRIMARY KEY (strongs_number, book, chapter, verse, word_index));
CREATE INDEX idx_verses_book_chapter ON verses(version_code, book, chapter);
CREATE INDEX idx_strongs_verses_number ON strongs_verses(strongs_number);
CREATE VIRTUAL TABLE verses_fts USING fts5(
  text, book UNINDEXED, chapter UNINDEXED, verse UNINDEXED, version_code UNINDEXED,
  content=verses, content_rowid=rowid, tokenize='unicode61 remove_diacritics 1');
`;

const WRITINGS = `
CREATE TABLE books (book_id INTEGER PRIMARY KEY, book_code TEXT NOT NULL, book_title TEXT NOT NULL,
  book_author TEXT NOT NULL, paragraph_count INTEGER DEFAULT 0, created_at TEXT NOT NULL,
  book_type TEXT, book_subtype TEXT, folder_id INTEGER, section TEXT);
CREATE TABLE sync_status (book_id INTEGER PRIMARY KEY, book_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', error_message TEXT, last_attempt TEXT NOT NULL,
  paragraph_count INTEGER DEFAULT 0, source TEXT, revision TEXT, digest TEXT);
CREATE TABLE paragraphs (book_id INTEGER NOT NULL, ref_code TEXT NOT NULL, para_id TEXT,
  refcode_short TEXT, refcode_long TEXT, nodes_json TEXT NOT NULL, content_text TEXT NOT NULL,
  puborder INTEGER NOT NULL, element_type TEXT, element_subtype TEXT, page_number INTEGER,
  paragraph_number INTEGER, is_chapter_heading INTEGER DEFAULT 0, created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL, PRIMARY KEY (book_id, ref_code));
CREATE TABLE paragraph_bible_refs (para_book_id INTEGER NOT NULL, para_ref_code TEXT NOT NULL,
  bible_book INTEGER NOT NULL, bible_chapter INTEGER NOT NULL, bible_verse INTEGER,
  PRIMARY KEY (para_book_id, para_ref_code, bible_book, bible_chapter, bible_verse));
CREATE TABLE schema_versions (name TEXT PRIMARY KEY, version INTEGER NOT NULL);
CREATE TABLE local_books (book_id INTEGER PRIMARY KEY, book_code TEXT NOT NULL UNIQUE,
  digest TEXT NOT NULL, year INTEGER NOT NULL, publisher TEXT NOT NULL, source_url TEXT NOT NULL,
  source_sha256 TEXT NOT NULL, added_at TEXT NOT NULL);
CREATE TABLE link_revision (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
CREATE INDEX idx_books_author ON books(book_author);
CREATE INDEX idx_books_code ON books(book_code);
CREATE INDEX idx_paragraphs_book_id ON paragraphs(book_id);
CREATE INDEX idx_paragraphs_ref_code ON paragraphs(ref_code);
CREATE INDEX idx_paragraphs_puborder ON paragraphs(book_id, puborder);
CREATE INDEX idx_paragraphs_page ON paragraphs(book_id, page_number);
CREATE INDEX idx_paragraphs_chapter ON paragraphs(book_id, is_chapter_heading)
  WHERE is_chapter_heading = 1;
CREATE INDEX idx_pbr_bible ON paragraph_bible_refs(bible_book, bible_chapter, bible_verse);
CREATE INDEX idx_books_classification ON books(section, book_type, book_subtype);
CREATE INDEX idx_paragraphs_para_id ON paragraphs(para_id);
CREATE INDEX idx_paragraphs_refcode_key ON paragraphs(lower(replace(refcode_short, '  ', ' ')));
CREATE VIRTUAL TABLE paragraphs_fts USING fts5(content_text, refcode_short, book_id UNINDEXED,
  content=paragraphs, content_rowid=rowid);
INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);
`;

/** Makes a store at `file`: its tables, and the rows `fill` puts in, as one write. */
const store = (file: string, tables: string, fill: (into: (sql: string) => Statement) => void) =>
  Effect.acquireUseRelease(
    Effect.sync(() => new Database(file, { create: true })),
    (db) =>
      Effect.sync(() => {
        db.exec(tables);
        db.transaction(() => fill((sql) => db.query(sql)))();
      }),
    (db) => Effect.sync(() => db.close()),
  );

interface Book {
  readonly number: number;
  readonly name: string;
  readonly short: string;
  readonly chapters: number;
  readonly testament: string;
}

/** The canon as the port has it: a book's number, names, chapters and testament. */
const canonOf = (text: string): ReadonlyArray<Book> =>
  [
    ...text.matchAll(
      /Number: (\d+), Name: "([^"]+)", Abbreviation: "([^"]+)", Chapters: (\d+), Testament: (\w+)/g,
    ),
  ].map(([, number, name = '', short = '', chapters, testament = '']) => ({
    number: Number(number),
    name,
    short,
    chapters: Number(chapters),
    testament: testament.toLowerCase(),
  }));

/** The Bible: 66 books, 30,914 verses, 14,197 entries of Strong's and 371,000 places of
 *  them, 209 of H157, which has 208 in the installed store. */
const bible = (file: string, canon: ReadonlyArray<Book>) =>
  store(file, BIBLE, (into) => {
    const next = numbers(SEEDS.bible);
    const words = writer(next);
    const addBook = into('INSERT INTO books VALUES (?, ?, ?, ?, ?)');
    const addVerse = into("INSERT INTO verses VALUES (?, ?, ?, 'KJV', ?)");
    const addEntry = into('INSERT INTO strongs VALUES (?, ?, ?, ?, ?, ?, ?)');
    const addPlace = into('INSERT OR IGNORE INTO strongs_verses VALUES (?, ?, ?, ?, ?, ?)');
    const entries = [
      ...Array.from({ length: 8674 }, (_, i) => `H${i + 1}`),
      ...Array.from({ length: 5523 }, (_, i) => `G${i + 1}`),
    ];
    for (const number of entries) {
      let language = 'greek';
      if (number.startsWith('H')) language = 'hebrew';
      const sound = words(1);
      addEntry.run(number, language, words(1), sound, sound, words(13), words(6));
    }
    let count = 0;
    for (const { number, name, short, chapters, testament } of canon) {
      addBook.run(number, name, short, testament, chapters);
      for (let chapter = 1; chapter <= chapters; chapter++)
        for (let verse = 1; verse <= VERSES_IN_A_CHAPTER; verse++) {
          addVerse.run(number, chapter, verse, words(26));
          for (let word = 0; word < 12; word++) {
            const entry = entries[next() % entries.length] ?? 'H1';
            addPlace.run(entry, number, chapter, verse, words(1), word);
          }
          if (count % 148 === 0) addPlace.run('H157', number, chapter, verse, 'love', 12);
          count += 1;
        }
    }
    into("INSERT INTO verses_fts(verses_fts) VALUES ('rebuild')").run();
  });

/** The writings: 100 books of 500 paragraphs, 5 to a page. */
const writings = (file: string) =>
  store(file, WRITINGS, (into) => {
    const next = numbers(SEEDS.writings);
    const words = writer(next);
    const addBook = into("INSERT INTO books VALUES (?, ?, ?, ?, ?, '', 'book', NULL, NULL, 'egw')");
    const addSync = into(
      "INSERT INTO sync_status (book_id, book_code, status, last_attempt, paragraph_count) VALUES (?, ?, 'success', '', ?)",
    );
    const addParagraph = into(
      "INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'p', NULL, ?, ?, 0, '', '')",
    );
    const addCitation = into('INSERT OR IGNORE INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)');
    const every = Math.floor((BOOKS_OF_WRITINGS * PARAGRAPHS_IN_A_BOOK) / CITING);
    let count = 0;
    for (let book = 1; book <= BOOKS_OF_WRITINGS; book++) {
      let code = `BK${book}`;
      if (book === 84) code = 'PP';
      if (book <= 7) code = `${book}BC`;
      let author = 'Ellen Gould White';
      if (book % 3 === 0) author = 'Uriah Smith';
      addBook.run(book, code, `The Book of ${words(3)}`, author, PARAGRAPHS_IN_A_BOOK);
      addSync.run(book, code, PARAGRAPHS_IN_A_BOOK);
      for (let order = 1; order <= PARAGRAPHS_IN_A_BOOK; order++) {
        const page = 300 + Math.floor((order - 1) / 5);
        const at = 1 + ((order - 1) % 5);
        const id = `${book}.${order}`;
        const [before, middle, after] = [words(24), words(3), words(24)];
        const nodes = [
          { _tag: 'Text', text: `${before} ` },
          { _tag: 'Emphasis', style: 'italic', children: [{ _tag: 'Text', text: middle }] },
          { _tag: 'Text', text: ` ${after}` },
        ];
        const refcode = `${code} ${page}.${at}`;
        addParagraph.run(
          book,
          id,
          id,
          refcode,
          `The Book, p. ${page}.${at}`,
          JSON.stringify(nodes),
          `${before} ${middle} ${after}`,
          order,
          page,
          at,
        );
        addCitation.run(book, id, 1 + (next() % 66), 1 + (next() % 20), 1 + (next() % 26));
        if (count % every === 0 && count < every * CITING) addCitation.run(book, id, 43, 3, 16);
        count += 1;
      }
    }
    into("INSERT INTO paragraphs_fts(paragraphs_fts) VALUES ('rebuild')").run();
  });

const HYMNAL = `
PRAGMA user_version = 2;
CREATE TABLE topics (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE hymns (id INTEGER PRIMARY KEY, title TEXT, kind TEXT);
CREATE TABLE hymn_topics (hymn_id INTEGER, topic_id INTEGER);
CREATE TABLE stanzas (id INTEGER PRIMARY KEY, hymn_id INTEGER, ordinal INTEGER, verse_id INTEGER);
CREATE TABLE lines (stanza_id INTEGER, ordinal INTEGER, text TEXT);
CREATE INDEX stanzas_hymn ON stanzas (hymn_id);
CREATE INDEX lines_stanza ON lines (stanza_id);
CREATE INDEX hymn_topics_hymn ON hymn_topics (hymn_id);
`;

/** The hymnal: 695 hymns of four stanzas and a refrain, without the indexes of its book. */
const hymnal = (file: string) =>
  store(file, HYMNAL, (into) => {
    const words = writer(numbers(SEEDS.hymns));
    const addTopic = into('INSERT INTO topics VALUES (?, ?)');
    for (let topic = 1; topic <= 60; topic++) addTopic.run(topic, words(2));
    const addHymn = into("INSERT INTO hymns VALUES (?, ?, 'hymn')");
    const addPlace = into('INSERT INTO hymn_topics VALUES (?, ?)');
    const addStanza = into('INSERT INTO stanzas VALUES (?, ?, ?, ?)');
    const addLine = into('INSERT INTO lines VALUES (?, ?, ?)');
    let stanza = 0;
    for (let hymn = 1; hymn <= 695; hymn++) {
      addHymn.run(hymn, `Hymn of ${words(3)}`);
      addPlace.run(hymn, 1 + (hymn % 60));
      for (const [ordinal, verse] of [1, -1, 2, 3, 4].entries()) {
        stanza += 1;
        addStanza.run(stanza, hymn, ordinal, verse);
        for (let line = 0; line < 4; line++) addLine.run(stanza, line, words(7));
      }
    }
  });

/** The vector artifact (ergo/vectors/artifact.ergo has its form), of the installed one's size. */
const vectors = () => {
  const next = numbers(SEEDS.vectors);
  const books: Array<{ bookCode: string; offset: number; count: number }> = [];
  const paragraphIds: Array<string> = [];
  while (paragraphIds.length < ROWS) {
    const book = books.length + 1;
    const offset = paragraphIds.length;
    const count = Math.min(200 + (next() % 1800), ROWS - offset);
    books.push({ bookCode: `BK${book}`, offset, count });
    for (let order = 1; order <= count; order++) paragraphIds.push(`${10_000 + book}.${order}`);
  }
  const model = Buffer.from(MODEL);
  const manifest = Buffer.from(JSON.stringify({ books, paragraphIds }));
  const rows = new Uint32Array((ROWS * DIMENSIONS) / 4).map(next);
  const head = Buffer.alloc(18);
  head.write('BVI1');
  head.writeUInt16LE(1, 4);
  head.writeUInt16LE(DIMENSIONS, 6);
  head.writeUInt32LE(ROWS, 8);
  head.writeUInt16LE(model.length, 12);
  head.writeUInt32LE(manifest.length, 14);
  return Buffer.concat([head, model, manifest, new Uint8Array(rows.buffer)]);
};

/** The one question the vector scan is asked. */
const question = () => {
  const next = numbers(SEEDS.question);
  const query = Array.from({ length: DIMENSIONS }, () => (next() % 255) - 127);
  return `scan\t{"query":[${query.join(',')}],"topK":10,"books":null}\n`;
};

/** The corpora `egw vectors` runs over, by the name of their folder: 60 books, two
 *  of each kind a build places apart, of so many paragraphs each. */
const CORPORA = { unbuilt: 50, built: 1000 };

/** How many paragraphs each book of the pioneer line has in the corpus of `find`, at most. */
const OF_A_PIONEER = 40;

/** A book for `manna egw add`: 600 paragraphs, each with two citations to read. */
const LOCAL_BOOK = { paragraphs: 600, onAPage: 5 };
const localBook = () => {
  const next = numbers(SEEDS.book);
  const words = writer(next);
  const lines = Array.from({ length: LOCAL_BOOK.paragraphs }, (_, index) => {
    const [chapter, verse] = [1 + (next() % 12), 1 + (next() % 20)];
    const text = `${words(20)} (Dan. ${chapter}:${verse}, ${verse + 1}) ${words(20)}; see verse ${verse}.`;
    return JSON.stringify({
      page: 1 + Math.floor(index / LOCAL_BOOK.onAPage),
      kind: 'paragraph',
      text,
    });
  });
  const meta = {
    code: 'BENCH',
    title: 'The Book of the Bench',
    author: 'A. Writer',
    year: 1872,
    publisher: 'A Press',
    shelf: 'pioneers',
    source: { url: 'https://example.org/book.pdf', sha256: 'ab'.repeat(32) },
  };
  return { meta: `${JSON.stringify(meta)}\n`, paragraphs: `${lines.join('\n')}\n` };
};

/** What `find` names its index of the Bible by. */
const META = 'CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);';

/** Makes a HOME with an installed Bible, writings and hymnal, one with what
 *  `find` makes its indexes of, and in `folder` the vector
 *  artifact, its question and a book to add, the corpora, and a small model made
 *  from a seed. */
export const makeStores = Effect.fn('makeStores')(function* (folder: string, root: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const installed = path.join(folder, 'home/.bible');
  yield* fs.makeDirectory(installed, { recursive: true });
  const canon = canonOf(yield* fs.readFileString(path.join(root, 'ergo/bible/canon.ergo')));
  yield* bible(path.join(installed, 'bible.db'), canon);
  yield* writings(path.join(installed, 'egw-paragraphs.db'));
  yield* fs.writeFile(path.join(folder, 'vectors.bvi'), vectors());
  yield* fs.writeFileString(path.join(folder, 'question'), question());
  const world = { dir: folder, env: {} };
  yield* makeModel(world, 'models');
  yield* Effect.forEach(Object.entries(CORPORA), ([name, paragraphs]) =>
    makeCorpus(world, `${name}/egw-paragraphs.db`, { seed: 42, books: 60, paragraphs }),
  );
  yield* hymnal(path.join(installed, 'hymnal.db'));
  yield* fs.makeDirectory(path.join(folder, 'found/.bible'), { recursive: true });
  yield* makeStore(world, {
    from: 'home/.bible/bible.db',
    file: 'found/.bible/bible.db',
    sql: META,
  });
  yield* makeStore(world, {
    file: 'found/.bible/egw-paragraphs.db',
    sql: findCorpus({ seed: SEEDS.pioneers, paragraphs: OF_A_PIONEER }).writings,
  });
  const { meta, paragraphs } = localBook();
  yield* fs.makeDirectory(path.join(folder, 'book'));
  yield* fs.writeFileString(path.join(folder, 'book/book.json'), meta);
  yield* fs.writeFileString(path.join(folder, 'book/paragraphs.jsonl'), paragraphs);
});
