import { Database } from 'bun:sqlite';

import {
  normalizeHeadword,
  sourceDefinition,
  WEBSTER_PROJECTION_VERSION,
  WEBSTER_SCHEMA_VERSION,
  WEBSTER_SOURCE,
} from '@manna/core/webster';

/** HTML of the kinds that the dictionary's source has. */
const HTML = [
  (word: string) =>
    `<p>${word.toUpperCase()}, n. [L. <em>${word}</em>.]</p><p>1. The state of it.</p>`,
  (word: string) => `${word}&nbsp;&amp; the&#39;rest<br/>in   two\nlines`,
  (word: string) => `<div><p>A <b>${word}</b></p><script>no()</script>&mdash;&lt;so&gt;</div>`,
  (word: string) => `<ol><li>${word}</li><li>2. é ü 漢 &copy &bogus; x</li></ol>`,
];

const TWICE = ['anticonstitutional', 'Counter-revolution', 'counter-Revolution '];
const TOLD = new Map([
  ['charity', '<p>Love. 1 Corinthians 8:1.</p>'],
  ['love', '<p>God is love 1 John 4:7.</p>'],
  ['prevent', '<p>Mine eyes prevent. Psalms 119:148.</p>'],
  ['dismayed', '<p>Disheartened; deprived of courage.</p>'],
]);

/** A dictionary that a census takes for the whole one: as many entries and
 *  keys, and every text what the source's HTML gives. Its words are made up. */
export const makeWebster = (file: string): void => {
  const db = new Database(file, { create: true });
  db.exec(`PRAGMA synchronous = OFF;
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE entries (id INTEGER PRIMARY KEY, headword TEXT, key TEXT, source_html TEXT, definition TEXT);
CREATE INDEX entries_key ON entries (key);
CREATE VIRTUAL TABLE entries_fts USING fts5 (headword, definition, content = 'entries', content_rowid = 'id');`);
  const fact = db.query('INSERT INTO meta VALUES (?, ?)');
  const entry = db.query('INSERT INTO entries VALUES (?, ?, ?, ?, ?)');
  const made = WEBSTER_SOURCE.records - TWICE.length - TWICE.length - TOLD.size + 1;
  const words = [
    ...TWICE,
    'Anticonstitutional',
    'counter-revolution',
    ...TOLD.keys(),
    ...Array.from({ length: made }, (_, n) => `${['Word', 'é-', 'x '][n % 3]}${n}`),
  ];
  db.transaction(() => {
    fact.run('schema_version', WEBSTER_SCHEMA_VERSION);
    fact.run('edition', WEBSTER_SOURCE.edition);
    fact.run('projection_version', WEBSTER_PROJECTION_VERSION);
    fact.run('source_url', WEBSTER_SOURCE.url);
    fact.run('source_revision', WEBSTER_SOURCE.revision);
    fact.run('source_sha256', WEBSTER_SOURCE.sha256);
    fact.run('licence', WEBSTER_SOURCE.licence);
    fact.run('source_records', String(WEBSTER_SOURCE.records));
    fact.run('notice', WEBSTER_SOURCE.notice);
    words.forEach((word, index) => {
      const html = TOLD.get(word) ?? HTML[index % HTML.length]?.(word) ?? '';
      entry.run(index + 1, word, normalizeHeadword(word), html, sourceDefinition(word, html));
    });
  })();
  db.exec("INSERT INTO entries_fts (entries_fts) VALUES ('rebuild')");
  db.close();
};

/** The least that is taken for the Scriptures: the books, every verse of the
 *  KJV, and something of each study beside them. */
export const BIBLE = `
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE books (id INTEGER PRIMARY KEY);
CREATE TABLE verses (id INTEGER PRIMARY KEY, version_code TEXT);
CREATE TABLE strongs (id INTEGER PRIMARY KEY);
CREATE TABLE cross_refs (id INTEGER PRIMARY KEY, source TEXT);
CREATE TABLE margin_notes (id INTEGER PRIMARY KEY);
CREATE TABLE topics (id INTEGER PRIMARY KEY);
WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 66) INSERT INTO books SELECT i FROM n;
WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 31102) INSERT INTO verses SELECT i, 'KJV' FROM n;
INSERT INTO verses VALUES (40000, 'ASV');
INSERT INTO strongs VALUES (1);
INSERT INTO cross_refs VALUES (1, 'openbible'), (2, 'tske');
INSERT INTO margin_notes VALUES (1);
INSERT INTO topics VALUES (1);`;
