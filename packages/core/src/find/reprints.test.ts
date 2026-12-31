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

/** One paragraph in its three parts, which printings cut at its start or its end. */
const HOPE = [
  'Many read of that promise and pass on without stopping to consider what it meant for a household so old.',
  'Yet the word had been given, and no delay of years could make it void; the servant who waited was to learn that patience is itself a gift, and that every hand laid upon the work to hasten it only added sorrow to the tent.',
  'Let the reader ask himself how often he has done the same and called it zeal.',
  'A steward may keep his accounts in good order and yet forget whose money fills the chest; so a church may count its members, its houses and its missions, and lose sight of the One by whose breath all of them live, until some morning finds the lamps burning over an empty room.',
];

/** Three extracts of one book of sermons, each a quotation under the same credit line. */
const SERMONS = [
  [
    'HST June 12,  1844, page 145.11',
    '“The world is asleep, immersed in the perishing things of this present passing life. The Church is dreaming of the conversion of the world, by means which never yet converted any one nation or city; and which were never intended for more than the taking of a people out of the world. Acts 15:14. The time is short—the danger is urgent—The Lord is at Hand!!!” Sermons on the Second Advent, p. 14, by the Rev. H. M’Neile, M. A',
  ],
  [
    'HST June 12,  1844, page 146.15',
    '* * * “In case of the first Advent, according to the predictions of the prophet, the events, as we have seen, proved the correctness of the literal interpretation. And so will it be in the case now before us. (See Luke 1:32; Acts 1:11.) To deny this, is to deal in a most arbitrary manner with the language of the prophets; assuming that nothing can be literally predicted but what has already been fulfilled.”—Sermons on the Second Advent, p. 71, by the Rev. H. McNeile, M. A.',
  ],
  [
    'HST June 12,  1844, page 146.19',
    '* * * “Consider this objection. Let us for a moment grant the supposition that it is only a providential movement, (viz. Luke 17:26-30 etc.) and then, I ask, where is His personal coming revealed in all the Bible? Where is there a passage left which predicts his personal coming? And surely that cardinal point of Christian truth, the coming of Jesus Christ in glory to judge the world, will not be denied altogether. Where then is it revealed? Select your passage; and whatever passage you select, we will show that it must be fulfilled at the commencement of the Millennium. If you deny our Lord’s personal coming at the commencement of the Millennium, we deny it altogether, and require you to prove it. If you do advance texts to prove it, we take the contexts of your proofs, and proceed to show that it must be at the commencement of the Millennium. This is of itself sufficient to refute the objection.”—Sermons on the Second Advent, p. 65, by the Rev. H. McNeile, M. A.',
  ],
] as const;

/** Two paragraphs of one page that open alike and quote different Scripture, and the page's later
 *  printing. */
const EMPTIED = [
  [
    'ARSH November 27,  1900, page 760.6',
    'He emptied himself so entirely that he could truly say: “The words that I speak unto you I speak not of myself.” John 14:10. “The word which ye hear is not mine.” John 14:24.',
  ],
  [
    'ARSH November 27,  1900, page 760.8',
    'He emptied himself so entirely that he could truly say that “no man [“no one,” literally] knoweth the Son, but the Father.” Matthew 11:27.',
  ],
  [
    'PTUK January 10,  1901, page 20.6',
    'He emptied Himself so entirely that he could truly say: “The words that I speak unto you I speak not of Myself.” John 14:10. “The word which ye hear is not Mine.” John 14:24.',
  ],
  [
    'PTUK January 10,  1901, page 20.8',
    'He emptied Himself so entirely that He could truly say that “no man [“no one,” literally] knoweth the Son, but the Father.” Matthew 11:27.',
  ],
] as const;

/** One paragraph printed three times, the second time bare, the first and third with a quotation
 *  each that the others lack; and a book's reworking of it, in other words. */
const CONFIRMATORY = [
  [
    'ARSH April 24,  1856, page 12.11',
    'Confirmatory of this position is the significant fact that whenever the sacred writers would point out the true God in distinction from false gods of every description, an appeal is made to the fourth commandment. See 2 Kings 19:15; 2 Chronicles 2:12; Nehemiah 9:6; Psalm 115:15; 121:2; 124:8; 134:3; 146:6; Isaiah 37:16; 42:5; 44:24; 45:12; Job 9:8; Isaiah 51:13; Jeremiah 10:10-12, which we present in full. “But the Lord is the true God, he is the living God, and an everlasting King: at his wrath the earth shall tremble, and the nations shall not be able to abide his indignation. Thus shall ye say unto them, The gods that have not made the heavens and the earth, even they shall perish from the earth, and from under these heavens. He hath made the earth by his power, he hath established the world by his wisdom, and hath stretched out the heavens by his discretion. See also Psalm 96:5; Jeremiah 32:17; 51:15; Acts 4:24; 14:15; 17:23, etc., etc.',
  ],
  [
    'ARSH September 9,  1862, page 117.8',
    'Confirmatory of this position is the significant fact that whenever the sacred writers would point out the true God in distinction from false gods of every description, an appeal is made to the fourth commandment. See 2 Kings 19:15; 2 Chronicles 2:12; Nehemiah 9:6; Psalm 115:15; 121:2; 124:8; 134:3; 146:6; Isaiah 37:16; 42:5; 44:24; 45:12; Job 9:8; Isaiah 51:13; Jeremiah 10:10-12; Psalm 96:5; Jeremiah 32:17; 51:15; Acts 4:24; 14:15; 17:23, etc., etc.',
  ],
  [
    'ARSH September 22,  1863, page 129.14',
    'Yes the Sabbath is God’s memorial-a memorial of his creative power. “Thy name, O Lord, endureth for ever; and thy memorial, O Lord, throughout all generations.” Psalm 135:13. One who has thoroughly canvassed this whole question has said. Confirmatory of this position is the significant fact that whenever the sacred writers would point out the true God in distinction from false gods of every description, an appeal is made to the fourth commandment. See 2 Kings 19:15; 2 Chronicles 2:12; Nehemiah 9:6; Psalm 115:15; 121:2; 124:8; 134:3; 146:6; Isaiah 37:16; 42:5; 44:24; 45:12; 51:13; Job 9:8; Jeremiah 10:10-12; 32:17; 51:15; Psalm 96:5; Acts 4:24; 14:15; 17:23, etc., etc.',
  ],
  [
    'DAR 441.3',
    'In harmony with this idea, the significant fact is to be noticed that whenever the sacred writers wish to point out the true God in distinction from false gods of every description, an appeal is made to the great facts of creation, upon which the fourth commandment is based. (See 2 Kings 19:15; 2 Chronicles 2:12; Nehemiah 9:6; Psalms 115:4-7, 15; 121:2; 124:8; 134:3; 146:6; Isaiah 37:16; 42:5; 44:24; 45:12; Job 9:8; Isaiah 51:13; Jeremiah 10:10-12; Psalms 96:5; Jeremiah 32:17; 51:15; Acts 4:24; 14:15; 17:23, 24, etc.)',
  ],
] as const;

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
  buildPioneer(
    egw,
    pioneer,
    books,
    [...versesOf(verses)].map(([key, text]) => ({ key, text })),
  );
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
          text: VICTORY,
          cites: [REV_21_7],
        },
        {
          book: book(2, 'LAST', { year: 1895 }),
          ref: 'LAST 1.1',
          text: VICTORY,
          cites: [REV_3_21],
        },
      ]);
      expect(named(find('overcomer victories', REV_3_21))).toEqual([['LAST 1.1', 'FIRST 1.1']]);
      expect(named(find('overcomer victories', REV_21_7))).toEqual([['FIRST 1.1', 'LAST 1.1']]);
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

  it.effect('is not another extract under the same credit line', () =>
    Effect.sync(() => {
      const herald = book(1, 'HST', { ...PAPER, year: 1844 });
      const cites = [GEN_16_1, GEN_16_2];
      const { ties } = indexOf(SERMONS.map(([ref, text]) => ({ book: herald, ref, text, cites })));
      expect(named(ties(GEN_16_1)[0]?.sources ?? []).toSorted()).toEqual(
        SERMONS.map(([ref]) => [ref]),
      );
    }),
  );

  it.effect('is not a paragraph that opens alike and quotes other Scripture', () =>
    Effect.sync(() => {
      const review = book(1, 'ARSH', { ...PAPER, year: 1900 });
      const truth = book(2, 'PTUK', { ...PAPER, year: 1901 });
      const cites = [GEN_16_1, GEN_16_2];
      const printed = (paper: PioneerBook, page: readonly (readonly [string, string])[]) =>
        page.map(([ref, text]) => ({ book: paper, ref, text, cites }));
      const { ties } = indexOf([
        ...printed(review, EMPTIED.slice(0, 2)),
        ...printed(truth, EMPTIED.slice(2)),
      ]);
      expect(named(ties(GEN_16_1)[0]?.sources ?? []).toSorted()).toEqual([
        [EMPTIED[0][0], EMPTIED[2][0]],
        [EMPTIED[1][0], EMPTIED[3][0]],
      ]);
    }),
  );

  it.effect('is one text when two printings add different quotations to a third', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const smith = { author: 'Uriah Smith' };
      const white = { author: 'James Springer White' };
      const books = [
        book(1, 'ARSH', { ...PAPER, ...smith, year: 1856 }),
        book(2, 'ARSH', { ...PAPER, ...white, year: 1862 }),
        book(3, 'ARSH', { ...PAPER, ...white, year: 1863 }),
        book(4, 'DAR', { ...smith, year: 1897 }),
      ] as const;
      const [quoting, bare, leading, reworked] = CONFIRMATORY;
      const { ties } = indexOf([
        { book: books[0], ref: quoting[0], text: quoting[1], cites },
        { book: books[1], ref: bare[0], text: bare[1], cites },
        { book: books[2], ref: leading[0], text: leading[1], cites },
        { book: books[3], ref: reworked[0], text: reworked[1], cites },
      ]);
      const [tie] = ties(GEN_16_1);
      expect(named(tie?.sources ?? [])).toEqual([[quoting[0], bare[0], leading[0]], [reworked[0]]]);
      expect(tie?.paragraphs).toBe(2);
      expect(tie?.authors).toEqual(['Uriah Smith']);
    }),
  );

  it.effect('leaves the short paragraph beside it one text when only its quotation differs', () =>
    Effect.sync(() => {
      const verse = `“${KJV[1]?.[1]}” Gen. 16:2.`;
      const cites = [GEN_16_1, GEN_16_2];
      const first = book(1, 'B1', { year: 1891 });
      const second = book(2, 'B2', { year: 1892 });
      const quoting = (at: number) => `${VICTORY} “${KJV[at]?.[1]}”`;
      const { ties } = indexOf([
        { book: first, ref: 'B1 1.1', text: quoting(0), cites: [REV_3_21, REV_21_7] },
        { book: first, ref: 'B1 1.2', text: verse, cites },
        { book: second, ref: 'B2 7.1', text: quoting(2), cites: [REV_3_21, REV_21_7] },
        { book: second, ref: 'B2 7.2', text: verse, cites },
      ]);
      const beside = ties(GEN_16_1).find((tie) => tie.key === GEN_16_2);
      expect(named(beside?.sources ?? [])).toEqual([['B1 1.2', 'B2 7.2']]);
      expect(ties(REV_3_21)[0]?.paragraphs).toBe(2);
    }),
  );

  it.effect('is one text still when a printing leaves its quotation out', () =>
    Effect.sync(() => {
      const cites = [REV_3_21, REV_21_7];
      const { ties } = indexOf([
        { book: book(1, 'A', { year: 1890 }), ref: 'A 1.1', text: VICTORY, cites },
        {
          book: book(2, 'B', { year: 1891 }),
          ref: 'B 1.1',
          text: `${VICTORY} “${KJV[2]?.[1]}”`,
          cites,
        },
      ]);
      expect(named(ties(REV_3_21)[0]?.sources ?? [])).toEqual([['A 1.1', 'B 1.1']]);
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

  it.effect('is one text whatever stands between it and the paragraph it is known by', () =>
    Effect.sync(() => {
      const verse = `“${KJV[1]?.[1]}” Gen. 16:2.`;
      const known = [REV_3_21, REV_21_7];
      const lines = ['a', 'b', 'c'].map((one) => `“${KJV[3]?.[1]}” ${one} ${one} ${one}.`);
      const page = (paper: PioneerBook, between: readonly string[]) => [
        { book: paper, ref: `${paper.code} 1.1`, text: VICTORY, cites: known },
        ...between.map((text, at) => ({
          book: paper,
          ref: `${paper.code} 2.${at}`,
          text,
          cites: [REV_21_7],
        })),
        {
          book: paper,
          ref: `${paper.code} 3.1`,
          text: verse,
          cites: [GEN_16_1, GEN_16_2],
        },
      ];
      const { ties } = indexOf([
        ...page(book(1, 'LIFSK', { year: 1888 }), []),
        ...page(book(2, 'LS88', { year: 1889 }), lines),
      ]);
      expect(named(ties(GEN_16_1)[0]?.sources ?? [])).toEqual([['LIFSK 3.1', 'LS88 3.1']]);
    }),
  );

  it.effect('is one text with every printing of it, though not each two are alike', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const texts = [
        HOPE.slice(1, 2),
        HOPE.slice(0, 2),
        HOPE.slice(0, 3),
        HOPE.toReversed(),
        HOPE.toReversed(),
      ].map((parts) => parts.join(' '));
      const { ties } = indexOf(
        texts.map((text, at) => ({
          book: book(at + 1, `B${at}`, { year: 1890 + at }),
          ref: `B${at} 1.1`,
          text,
          cites,
        })),
      );
      expect(named(ties(GEN_16_1)[0]?.sources ?? [])).toEqual([
        ['B0 1.1', 'B1 1.1', 'B2 1.1', 'B3 1.1', 'B4 1.1'],
      ]);
    }),
  );

  it.effect('is not another row of a list in its book, told by the numbers it prints', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const sons = (name: string, many: string, at: string) =>
        `• ${name} had ${many} sons, whose descendants formed the tribe which bore his name. ${at}.`;
      const rows = [
        ['CIS 292.3', sons('Reuben', 'four', '1 Chronicles 5:3')],
        ['CIS 298.2', sons('Simeon', 'six', 'Genesis 46:10')],
        ['CIS 304.3', sons('Levi', 'three', 'Genesis 46:11')],
      ] as const;
      const first = book(1, 'CIS', { year: 1914 });
      const again = book(2, 'CIS2', { year: 1920 });
      const { ties } = indexOf([
        ...rows.map(([ref, text]) => ({ book: first, ref, text, cites })),
        { book: again, ref: 'CIS2 9.1', text: sons('Reuben', 'four', '1 Chronicles v, 3'), cites },
      ]);
      expect(named(ties(GEN_16_1)[0]?.sources ?? []).toSorted()).toEqual([
        ['CIS 292.3', 'CIS2 9.1'],
        ['CIS 298.2'],
        ['CIS 304.3'],
      ]);
    }),
  );

  it.effect('does not join an introduction to the quotation that a third prints after it', () =>
    Effect.sync(() => {
      const cites = [GEN_16_1, GEN_16_2];
      const known = [REV_3_21, REV_21_7];
      const quotation = `“${KJV.map(([, text]) => text).join(' ')}”`;
      const paragraph = (id: number, at: number, text: string, of = cites) => ({
        book: book(id, `B${id}`, { year: 1890 + id }),
        ref: `B${id} 1.${at}`,
        text,
        cites: of,
      });
      const { ties } = indexOf([
        paragraph(1, 1, VICTORY, known),
        paragraph(1, 2, quotation),
        paragraph(2, 1, VICTORY, known),
        paragraph(2, 2, `${HOPE[0]} ${quotation}`),
        paragraph(3, 1, `${HOPE[0]}`),
      ]);
      const beside = ties(GEN_16_1).find((tie) => tie.key === GEN_16_2);
      expect(named(beside?.sources ?? []).toSorted()).toEqual([['B1 1.2', 'B2 1.2'], ['B3 1.1']]);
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
