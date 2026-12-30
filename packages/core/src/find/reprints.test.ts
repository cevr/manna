import { Database } from 'bun:sqlite';

import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { pioneerLine, type PioneerBook } from '../pioneer-line/index.js';
import { tiesReaderOf } from '../ties/index-bun.js';
import { tiesIn } from '../ties/rank.js';
import { buildPioneer, buildVerses } from './build-bun.js';
import { FIND_WIDTH, findIn, keyVerse, verseKey } from './rank.js';
import { readerOf, versesOf } from './reader-bun.js';

const KJV: readonly (readonly [number, string])[] = [
  [
    verseKey(1, 16, 1),
    "Now Sarai Abram's wife bare him no children: and she had an handmaid, an Egyptian, whose name was Hagar.",
  ],
  [
    verseKey(1, 16, 2),
    'And Sarai said unto Abram, Behold now, the LORD hath restrained me from bearing: I pray thee, go in unto my maid; it may be that I may obtain children by her. And Abram hearkened to the voice of Sarai.',
  ],
  [
    verseKey(66, 3, 21),
    'To him that overcometh will I grant to sit with me in my throne, even as I also overcame, and am set down with my Father in his throne.',
  ],
  [
    verseKey(66, 21, 7),
    'He that overcometh shall inherit all things; and I will be his God, and he shall be my son.',
  ],
];

const GEN_16_1 = verseKey(1, 16, 1);
const GEN_16_2 = verseKey(1, 16, 2);
const REV_3_21 = verseKey(66, 3, 21);
const REV_21_7 = verseKey(66, 21, 7);

const SARAI =
  'Sarai, however, did not put her expectation upon the word of God only. She resorted to a device of her own to bring forth seed. She said to him, “The Lord hath restrained me from bearing: I pray thee, go in unto my maid; it may be that I may obtain children by her.” Gen. 16:2.';

const HAGAR =
  'But still the time passed, and no child was seen; for “Sarai Abram’s wife bare him no children.” But Sarai “had an handmaid, an Egyptian, whose name was Hagar. And Sarai said unto Abram, Behold now, the Lord hath restrained me from bearing: I pray thee, go in unto my maid; it may be that I may obtain children by her.” Genesis 16:1, 2. Thus Hagar comes upon the scene, and is brought into the story.';

const EGYPTIAN =
  'Now Sarai Abram’s wife bare him no children; and she had an handmaid, an Egyptian, whose name was Hagar. And Sarai said unto Abram, behold now, the Lord hath restrained me from bearing; I pray thee go in unto my maid; it may be that I may obtain children by her. And Abram hearkened unto the voice of Sarai.” 1Genesis 16:1, 2.';

const VICTORY =
  'All the promises of final happiness are to the overcomer, Rev. 3:21, and he inherits all things, Rev. 21:7. An overcomer is one who gains victories, and the inheriting is not the overcoming; that is only the reward.';

const PAPER = {
  author: 'Alonzo Trevier Jones',
  title: 'The Advent Review and Sabbath Herald',
  kind: 'periodical',
  rule: "the author's articles in a periodical, each dated",
  yearBasis: 'series',
} as const;

const book = (id: number, code: string, more: Partial<PioneerBook>): PioneerBook => ({
  id,
  code,
  title: `Book ${code}`,
  author: 'Ellet Joseph Waggoner',
  kind: 'book',
  ruling: 'kept',
  rule: 'lifetime edition',
  yearFrom: 'fixture',
  yearBasis: 'imprint',
  ...more,
});

const LESSONS = book(1, 'LOF_ATJ', {
  ...PAPER,
  yearRange: [1889, 1900],
  title: 'Lessons on Faith',
  kind: 'book',
  rule: 'articles of the line, gathered later',
});

interface Paragraph {
  readonly book: PioneerBook;
  readonly ref: string;
  readonly text: string;
  readonly cites: readonly number[];
}

/** An index of these paragraphs, each its book's next one, asked as `find` and `ties` ask it. */
const indexOf = (paragraphs: readonly Paragraph[]) => {
  const bible = new Database(':memory:');
  bible.run('CREATE TABLE verses (book INT, chapter INT, verse INT, version_code TEXT, text TEXT)');
  for (const [key, text] of KJV)
    bible.run("INSERT INTO verses VALUES (?, ?, ?, 'KJV', ?)", [...keyVerse(key), text]);
  const egw = new Database(':memory:');
  egw.run('CREATE TABLE books (book_id INT, book_author TEXT, book_code TEXT, book_title TEXT)');
  egw.run(
    'CREATE TABLE paragraphs (book_id INT, ref_code TEXT, refcode_short TEXT, page_number INT, puborder INT, content_text TEXT)',
  );
  egw.run(
    'CREATE TABLE paragraph_bible_refs (para_book_id INT, para_ref_code TEXT, bible_book INT, bible_chapter INT, bible_verse INT)',
  );
  const books = [...new Set(paragraphs.map((one) => one.book))];
  for (const { id, author, code, title } of books)
    egw.run('INSERT INTO books VALUES (?, ?, ?, ?)', [id, author, code, title]);
  paragraphs.forEach(({ book: { id }, ref, text, cites }, at) => {
    egw.run('INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?)', [id, ref, ref, at, at, text]);
    for (const key of cites)
      egw.run('INSERT INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)', [
        id,
        ref,
        ...keyVerse(key),
      ]);
  });
  const verses = new Database(':memory:');
  buildVerses(bible, verses);
  verses.run('CREATE TABLE vectors (width INTEGER NOT NULL, data BLOB NOT NULL)');
  verses.run('INSERT INTO vectors (width, data) VALUES (?, ?)', [
    FIND_WIDTH,
    new Int8Array(KJV.length * FIND_WIDTH),
  ]);
  const pioneer = new Database(':memory:');
  buildPioneer(egw, pioneer, books, [...versesOf(verses).values()]);
  const bookOf = (id: number) => Option.fromUndefinedOr(books.find((row) => row.id === id));
  const reader = readerOf(verses, pioneer);
  const tiesReader = tiesReaderOf(verses, pioneer);
  return {
    find: (query: string, key: number) =>
      findIn(
        reader,
        { query, vector: new Int8Array(FIND_WIDTH), limit: 15, book: Option.none() },
        bookOf,
      ).find((result) => result.key === key)?.pioneers ?? [],
    ties: (verse: number, author: Option.Option<string> = Option.none()) =>
      tiesIn(tiesReader, { verses: [verse], limit: 15, author }, bookOf),
  };
};

/** Each shown paragraph's ref, with the refs of the other printings named under it. */
const named = (
  shown: readonly {
    readonly ref: string;
    readonly reprints?: readonly { readonly ref: string }[];
  }[],
) => shown.map(({ ref, reprints = [] }) => [ref, ...reprints.map((one) => one.ref)]);

const ARSH_1899 = 'ARSH January 24,  1899, page 56.7';
const ARSH_1900 = 'ARSH June 5,  1900, page 361.2';

describe('a paragraph printed more than once', () => {
  it.effect('takes one of a verse’s places, its earliest printing named with the others', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const { find } = indexOf([
        { book: LESSONS, ref: 'LOF_ATJ 25.3', text: SARAI, cites: [GEN_16_2] },
        {
          book: book(2, 'ARSH', { ...PAPER, year: 1899 }),
          ref: ARSH_1899,
          text: SARAI,
          cites: [GEN_16_2],
        },
        { book: book(3, 'ARSH', { ...PAPER, year: 1900 }), ref: ARSH_1900, text: HAGAR, cites },
        { book: book(4, 'EVCO', { year: 1901 }), ref: 'EVCO 74.1', text: EGYPTIAN, cites },
      ]);
      const shown = find('Sarai did not put her expectation upon the word of God only', GEN_16_2);
      expect(named(shown)).toEqual([[ARSH_1899, 'LOF_ATJ 25.3'], [ARSH_1900], ['EVCO 74.1']]);
      expect(shown[0]?.reprints[0]).toMatchObject({
        title: 'Lessons on Faith',
        author: 'Alonzo Trevier Jones',
        year: Option.some('1889–1900'),
      });
    }),
  );

  it.effect('speaks for a verse in the earliest printing that cites it', () =>
    Effect.sync(() => {
      const { find } = indexOf([
        {
          book: book(1, 'FIRST', { year: 1890 }),
          ref: 'FIRST 1.1',
          text: SARAI,
          cites: [GEN_16_1],
        },
        { book: book(2, 'LAST', { year: 1895 }), ref: 'LAST 1.1', text: SARAI, cites: [GEN_16_2] },
      ]);
      expect(named(find('Sarai expectation', GEN_16_2))).toEqual([['LAST 1.1', 'FIRST 1.1']]);
      expect(named(find('Sarai expectation', GEN_16_1))).toEqual([['FIRST 1.1', 'LAST 1.1']]);
    }),
  );

  it.effect('counts once in ties, in the printing by the author asked for', () =>
    Effect.sync(() => {
      const cites = [REV_3_21, REV_21_7];
      const { ties } = indexOf([
        { book: book(1, 'BOOK', { year: 1895 }), ref: 'BOOK 9.2', text: VICTORY, cites },
        {
          book: book(2, 'SITI', { ...PAPER, year: 1889, author: 'Uriah Smith' }),
          ref: 'SITI March 25,  1889, page 183.4',
          text: VICTORY,
          cites,
        },
      ]);
      const [tie] = ties(REV_3_21);
      expect([tie?.paragraphs, tie?.authors]).toEqual([1, ['Uriah Smith']]);
      expect(named(tie?.sources ?? [])).toEqual([['SITI March 25,  1889, page 183.4', 'BOOK 9.2']]);
      const [asked] = ties(REV_3_21, Option.some('Waggoner'));
      expect(named(asked?.sources ?? [])).toEqual([
        ['BOOK 9.2', 'SITI March 25,  1889, page 183.4'],
      ]);
    }),
  );

  it.effect('is not another paragraph that quotes the same long text', () =>
    Effect.sync(() => {
      const verse = KJV[1]?.[1] ?? '';
      const quoted = HAGAR.slice(HAGAR.indexOf('And Sarai said'), HAGAR.indexOf('” Genesis'));
      const saying = VICTORY.replace(', Rev. 3:21,', '').replace(', Rev. 21:7', '');
      const own = [
        'Unbelief always finds a way of its own, and calls it prudence, though heaven has promised better things to patience.',
        'Here the bondage of the covenant from Sinai begins, for the flesh undertook what only the promise could ever perform.',
      ];
      for (const shared of [verse, `“${quoted}”`, `“${saying}”`]) {
        const { find, ties } = indexOf(
          own.map((words, at) => ({
            book: book(at + 1, `B${at}`, { year: 1890 + at }),
            ref: `B${at} 1.1`,
            text: `${words} ${shared} Gen. 16:1, 2.`,
            cites: [GEN_16_1, GEN_16_2],
          })),
        );
        expect(named(find('promise prudence', GEN_16_2)).toSorted()).toEqual([
          ['B0 1.1'],
          ['B1 1.1'],
        ]);
        expect(ties(GEN_16_1)[0]?.paragraphs).toBe(2);
      }
    }),
  );

  it.effect('does not join two paragraphs through a third that runs them together', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const { ties } = indexOf([
        { book: book(1, 'A', { year: 1890 }), ref: 'A 1.1', text: SARAI, cites },
        { book: book(1, 'A', { year: 1890 }), ref: 'A 1.2', text: VICTORY, cites },
        { book: book(2, 'B', { year: 1891 }), ref: 'B 1.1', text: `${SARAI} ${VICTORY}`, cites },
      ]);
      expect(ties(GEN_16_1)[0]?.paragraphs).toBeGreaterThan(1);
    }),
  );

  it.effect('is known by the paragraph beside it when it is all Scripture', () =>
    Effect.sync(() => {
      const verse = `“${KJV[1]?.[1]}” Gen. 16:2.`;
      const cites = [GEN_16_1, GEN_16_2];
      const first = book(1, 'B1', { year: 1891 });
      const second = book(2, 'B2', { year: 1892 });
      const third = book(3, 'B3', { year: 1893 });
      const { ties } = indexOf([
        { book: first, ref: 'B1 1.1', text: VICTORY, cites: [REV_3_21] },
        { book: first, ref: 'B1 1.2', text: verse, cites },
        { book: second, ref: 'B2 7.1', text: VICTORY, cites: [REV_3_21] },
        { book: second, ref: 'B2 7.2', text: verse, cites },
        { book: third, ref: 'B3 4.1', text: verse, cites },
      ]);
      expect(named(ties(GEN_16_1)[0]?.sources ?? []).toSorted()).toEqual([
        ['B1 1.2', 'B2 7.2'],
        ['B3 4.1'],
      ]);
    }),
  );
});

describe('a book more than one wrote', () => {
  it.effect(
    'names E. J. Waggoner for his chapters of Lessons on Faith, and Jones for the rest',
    () =>
      Effect.sync(() => {
        const row = pioneerLine().books.find((one) => one.code === 'LOF_ATJ');
        const cites = [GEN_16_1, GEN_16_2];
        const chapters = [
          ['LOF_ATJ 7', 'amber'],
          ['LOF_ATJ 12.3', 'birch'],
          ['LOF_ATJ 13.1', 'cedar'],
          ['LOF_ATJ 45', 'dover'],
          ['LOF_ATJ 48.2', 'elder'],
          ['LOF_ATJ 49.1', 'flint'],
          ['LOF_ATJ 65', 'grove'],
          ['LOF_ATJ 77.2', 'heron'],
          ['LOF_ATJ 78.1', 'ivory'],
        ] as const;
        expect(row).toBeDefined();
        if (!row) return;
        const { find, ties } = indexOf(
          chapters.map(([ref, text]) => ({
            book: row,
            ref,
            text: `${text}. Gen. 16:1, 2.`,
            cites,
          })),
        );
        const author = (word: string) => find(word, GEN_16_2).map((one) => one.author);
        const [jones, waggoner] = ['Alonzo Trevier Jones', 'Ellet Joseph Waggoner'];
        expect(chapters.flatMap(([, word]) => author(word))).toEqual([
          waggoner,
          waggoner,
          jones,
          waggoner,
          waggoner,
          jones,
          waggoner,
          waggoner,
          jones,
        ]);
        expect(ties(GEN_16_1)[0]?.authors.toSorted()).toEqual([jones, waggoner]);
        expect(ties(GEN_16_1, Option.some('waggoner'))[0]?.paragraphs).toBe(6);
      }),
  );
});
