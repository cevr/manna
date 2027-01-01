import { Schema } from 'effect';

import { corpusOf } from './egw-search-world.ts';
import { ODD_BIBLE } from './study-stores.ts';
import { generator } from './suite.ts';

const json = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
const quoted = (value: string) => `'${value.replaceAll("'", "''")}'`;

const WORDS =
  "the and of to that in he shall unto his lord they be not with it all law grace sanctuary cleansed judgment beast patience saints faith's ΛΟΓΟΣ café 漢字".split(
    ' ',
  );

/** Chapters that the Bible of these cases has, with the last verse of each. */
const CHAPTERS = [
  [1, 1, 12],
  [1, 2, 9],
  [1, 49, 4],
  [1, 50, 6],
  [2, 1, 5],
  [27, 7, 28],
  [27, 8, 27],
  [27, 9, 3],
  [43, 3, 18],
  [66, 14, 12],
] as const;

interface Index {
  readonly id: string;
  readonly name: string;
  readonly others?: string;
  readonly sections: ReadonlyArray<ReadonlyArray<string>>;
}

/** Topics of the topical index, and passages whose names are none. */
const INDEX: ReadonlyArray<Index> = [
  {
    id: 'nave.grace',
    name: 'GRACE',
    sections: [
      ['["Dan.8.13"]', '["Dan.8.13-Dan.8.14","Gen.1.1"]', '[]'],
      ['["Dan.8.13"]', '["John.3.16","Gen.49.3-Exod.1.2","Dan.7.28-Dan.8.2"]'],
      [],
      ['["Rev.14.12","3John.1.4","Gen.2.01"]', '["Gen.1.12-Gen.2.2","Dan.9.1","Gen.1.11"]'],
    ],
  },
  {
    id: 'nave.sanctuary',
    name: 'SANCTUARY of the Lord',
    others: '["TABERNACLE","100% café_"]',
    sections: [
      ['["Nowhere.1.1","Gen.1","Gen.1.2-Gen.1.1","Gen.1.1-Gen.1.2-Gen.1.3","Gen.1.1-x"]'],
      ['["gen.1.1-Rev.22.21","Gen.1.2-Gen.1.2"," Gen.1.1","Gen.1.9","Gen.1.1.1","DAN.8.14"]'],
    ],
  },
  { id: 'nave.saints', name: 'SAINTS', sections: [['["Ps.1.1-Ps.13.1","Ps.1.1-Ps.12.1"]']] },
  { id: 'law', name: 'LAW OF GOD', sections: [['["Gen.1.3"]']] },
  { id: 'nave.zero', name: 'ZERO', sections: [['["Gen.1.0"]']] },
  { id: 'nave.broken', name: 'BROKEN', sections: [['["Gen.1.1"]'], ['not json']] },
  { id: 'nave.crossed', name: 'CROSSED', sections: [['["Gen.1.4"]']] },
  { id: 'nave.silent', name: 'λόγος 漢字', sections: [] },
];

/** A Bible: some chapters, their words, their cross-references, and topics. */
export const bibleOf = (seed: number) => {
  const { next } = generator(seed);
  const words = (count: number) =>
    Array.from({ length: count }, () => WORDS[next() % WORDS.length] ?? '').join(' ');
  const verses = CHAPTERS.flatMap(([book, chapter, last]) =>
    Array.from({ length: last }, (_, i) => ({ book, chapter, verse: i + 1, text: words(9) })),
  );
  const more = Array.from({ length: 260 }, (_, i) => ({
    id: `more.${i}`,
    name: `M${String(i).padStart(3, '0')} ${words(2)}`,
    sections: [],
  }));
  let section = 0;
  const topics = [...INDEX, ...more].flatMap(({ id, name, others = '[]', sections }: Index) => [
    `INSERT INTO topics VALUES (${quoted(id)}, ${quoted(name)}, ${quoted(others)});`,
    ...sections.flatMap((references, position) => {
      section += 1;
      return [
        `INSERT INTO topic_sections VALUES (${section}, ${quoted(id)}, 'part', ${position});`,
        ...references.map(
          (osis, at) =>
            `INSERT INTO topic_references VALUES (NULL, ${section}, 'raw', ${quoted(osis)}, ${at});`,
        ),
      ];
    }),
  ]);
  return [
    ODD_BIBLE,
    `DELETE FROM verses; DELETE FROM strongs;
     CREATE VIRTUAL TABLE verses_fts USING fts5(text, book UNINDEXED, chapter UNINDEXED, verse UNINDEXED,
       version_code UNINDEXED, content=verses, content_rowid=rowid, tokenize='unicode61 remove_diacritics 1');
     CREATE TABLE topics (id TEXT PRIMARY KEY, name TEXT NOT NULL, alternative_names TEXT NOT NULL);
     CREATE TABLE topic_sections (id INTEGER PRIMARY KEY, topic_id TEXT, label TEXT, position INTEGER);
     CREATE TABLE topic_references (id INTEGER PRIMARY KEY, section_id INTEGER, raw TEXT, osis TEXT, position INTEGER);`,
    ...verses.flatMap(({ book, chapter, verse, text }) => [
      `INSERT INTO verses VALUES (${book}, ${chapter}, ${verse}, 'KJV', ${quoted(text)});`,
      ...text
        .split(' ')
        .map(
          (word, i) =>
            `INSERT INTO verse_words VALUES (${book}, ${chapter}, ${verse}, ${i + 20}, ${quoted(word)}, ${quoted(json([`H${next() % 40}`, `g${next() % 40}`, 'H12a'].slice(0, next() % 4)))}, 0);`,
        ),
      ...Array.from(
        { length: next() % 6 },
        () =>
          `INSERT INTO cross_refs VALUES (${book}, ${chapter}, ${verse}, ${1 + (next() % 66)}, ${1 + (next() % 4)}, ${['NULL', 1, 2][next() % 3] ?? 3}, NULL, ${["'tske'", "'openbible'"][next() % 2] ?? "'x'"}, ${['NULL', '\'a "preview"\''][next() % 2] ?? 'NULL'});`,
      ),
    ]),
    ...Array.from(
      { length: 39 },
      (_, i) =>
        `INSERT INTO strongs VALUES ('${['H', 'G'][i % 2] ?? 'H'}${i + 1}', '${['hebrew', 'greek'][i % 2] ?? 'greek'}', 'λ${i}', NULL, 'p', 'd "${i}"', NULL);`,
    ),
    `INSERT INTO verses_fts(verses_fts) VALUES ('rebuild');
     DELETE FROM cross_refs WHERE book = 1 AND chapter = 1 AND verse < 11;
     INSERT INTO cross_refs VALUES (1, 1, 4, 43, 0, 1, NULL, 'openbible', NULL),
       (1, 1, 1, 67, 1, 1, NULL, 'tske', NULL), (1, 1, 1, 27, 8, 14, 15, 'tske', 'so');`,
    ...topics,
  ].join('\n');
};

/** The writings: those of a search, every paragraph with an id, some on verses of
 *  the Bible above, and two books of which there is only a name. */
export const writingsOf = (seed: number) => `${corpusOf(seed).sql}
  UPDATE paragraphs SET para_id = ref_code WHERE para_id IS NULL;
  INSERT INTO paragraph_bible_refs SELECT book_id, ref_code, 27, 8, 13 FROM paragraphs WHERE puborder % 9 = 1;
  INSERT INTO paragraph_bible_refs SELECT book_id, ref_code, 43, 3, 16 FROM paragraphs WHERE puborder % 17 = 2;
  INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at)
    VALUES (70, 'AA', 'Acts', 'Ellen Gould White', 0, 'then'), (71, 'TBI', 'Bliss', 'Sylvester Bliss', 0, 'then');
  UPDATE books SET paragraph_count = 36 WHERE book_id < 11;`;

const BLOCKS = [
  { _tag: 'heading', level: 2, content: [{ _tag: 'text', text: 'Of "grace" 😀' }], extra: 1 },
  {
    _tag: 'paragraph',
    content: [
      { text: 'a', _tag: 'emphasis' },
      { _tag: 'strong', text: '' },
      { _tag: 'scripture', text: 'Dan 8', reference: 'Dan 8:13', more: [] },
      { _tag: 'citation', text: 'AA 12', refcode: 'AA 12.1' },
      { _tag: 'citation', text: 'DAR', refcode: ' tbi  4' },
    ],
  },
  {
    _tag: 'list',
    ordered: false,
    items: [
      [],
      [
        { _tag: 'link', text: '', href: '/topic' },
        { _tag: 'citation', text: 'AA', refcode: 'AA 12.1' },
        { _tag: 'citation', text: 'GC', refcode: 'GC 5' },
        { _tag: 'citation', text: 'AA', refcode: 'aa' },
        { _tag: 'citation', text: '?', refcode: 'XX 5' },
        { _tag: 'citation', text: '?', refcode: 'two 5' },
        { _tag: 'citation', text: '?', refcode: ' ' },
      ],
    ],
  },
  { _tag: 'blockquote', content: [] },
];

const page = (slug: string, title: string, body: string, position: number) =>
  `INSERT INTO topics VALUES (${[slug, title, '[]', body].map(quoted).join(', ')}, ${position});`;

/** The blocks of a page that no reader takes, by the page's name. */
const UNREAD = {
  text: 'not json',
  object: '{}',
  kind: '[{"_tag":"table"}]',
  level: '[{"_tag":"heading","level":5,"content":[]}]',
  levelless: '[{"_tag":"heading","content":[]}]',
  ordered: '[{"_tag":"list","ordered":"no","items":[]}]',
  cited: '[{"_tag":"paragraph","content":[{"_tag":"citation","text":"","refcode":"A"}]}]',
  linked: '[{"_tag":"paragraph","content":[{"_tag":"link","text":"","href":""}]}]',
};

/** Names of pages that end in a failure. */
export const UNREADABLE = Object.keys(UNREAD).map((name) => `odd-${name}`);

/** The written pages, their phrases, their edges and their topics of the index. */
export const PAGES = [
  page('grace', 'Grace', json(BLOCKS), 2),
  page('law', 'The "Law"', '[{"_tag":"heading","level":4.0,"content":[]}]', 1),
  page('logos', 'Λόγος 漢字', '[]', 4),
  page('plain', 'Patience of 100%_', '[]', 3),
  ...Object.entries(UNREAD).map(([name, body], i) => page(`odd-${name}`, name, body, 10 + i)),
  `INSERT INTO topic_aliases VALUES
     ('grace', 'grace', 'grace', 1), ('Grace', 'GRACE', 'grace', 0), ('law', 'the law', 'law', 0),
     ('law of grace', 'Law of Grace', 'law', 0), ('grace sanctuary', 'x', 'plain', 0), ('patience, saints', 'Patience', 'plain', 1),
     ('saints', 'saints', 'plain', 0), ('ΛΟΓΟΣ', 'λόγος', 'logos', 1), ('漢字', '漢字', 'logos', 0), ('😀', 'joy', 'logos', 0),
     ('faith''s', 'faith', 'plain', 0), ('sanctuary cleansed', 'sanctuary', 'nave.sanctuary', 0), (' ; ', 'none', 'law', 0),
     ('İ', 'i', 'logos', 0), ('graces', 'graces', 'logos', 0);
   INSERT INTO topic_edges VALUES
     ('grace', 'law', 'authored', 2), ('grace', 'nave.grace', 'authored', 1), ('grace', 'grace', 'authored', 0),
     ('grace', 'plain', 'backlink', 0), ('grace', 'law', 'backlink', 1), ('logos', 'grace', 'authored', 3),
     ('plain', 'grace', 'authored', 1), ('law', 'nave.zero', 'authored', 1), ('plain', 'nave.saints', 'authored', 1);
   INSERT INTO topic_catalog_keys VALUES ('grace', 'nave.grace', 'override'), ('plain', 'nave.absent', 'name'),
     ('logos', 'nave.sanctuary', 'name');`,
].join('\n');
