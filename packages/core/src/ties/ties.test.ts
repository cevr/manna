import { Database } from 'bun:sqlite';

import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { getBibleBook } from '../bible/canon.js';
import { buildPioneer, buildVerses } from '../find/index-bun.js';
import { keyVerse, verseKey } from '../find/rank.js';
import {
  pioneerLine,
  readBook,
  shownYear,
  type BookParagraph,
  type PioneerBook,
} from '../pioneer-line/index.js';
import { excerptOf, isBare } from './excerpt.js';
import { tiesReaderOf } from './index-bun.js';
import { tiesIn, type Tie, type TiesReader, type TieSource } from './rank.js';
import { inPassage, rankedTies } from './ranked.js';

const WORDS = ['grace', 'law', 'faith', 'judgment', 'sanctuary', 'rest', 'sabbath', 'light'];

const random = (seed: number) => {
  let state = seed;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
  const int = (below: number) => Math.floor(next() * below);
  const pick = <A>(values: readonly A[]): A => values[int(values.length)] as A;
  const words = (count: number) => Array.from({ length: count }, () => pick(WORDS)).join(' ');
  return { next, int, pick, words };
};

const BOOKS = [1, 23, 27, 66];

const printed = (key: number) => {
  const [book, chapter, verse] = keyVerse(key);
  return `${Option.getOrElse(
    Option.map(getBibleBook(book), (row) => row.name),
    () => '',
  )} ${chapter}:${verse}`;
};

const PAGE = 'SITI August 31,  1888, page 538.2';

const AUTHORS = [
  'A. T. Jones',
  'E. J. Waggoner',
  'Uriah Smith',
  'James White',
  'J. N. Andrews',
  'Joseph Bates',
];

type Rand = ReturnType<typeof random>;

const bookRow = (rand: Rand, id: number): PioneerBook => {
  const basis = rand.pick(['imprint', 'series', 'none'] as const);
  const row: PioneerBook = {
    id,
    code: `B${id}`,
    title: `Book ${id}`,
    author: AUTHORS[id - 1] ?? '',
    kind: 'book',
    ruling: rand.pick(['kept', 'kept', 'out', 'doubtful-out'] as const),
    rule: 'lifetime edition',
    yearFrom: 'fixture',
    yearBasis: basis,
  };
  if (id <= 2) return { ...row, year: 1850 + id, code: 'SITI', ruling: 'kept' };
  if (basis === 'series') return { ...row, yearRange: [1880, 1890] };
  if (rand.next() < 0.3) {
    return { ...row, year: 1850 + id, overlap: { code: 'X', pages: [[3, 4]], note: 'held by X' } };
  }
  return { ...row, year: 1850 + id };
};

interface Written {
  readonly ref: string;
  readonly text: string;
  readonly cited: readonly number[];
}

const written = (
  rand: Rand,
  row: PioneerBook,
  order: number,
  keys: readonly number[],
  shared: Written,
  prose: boolean,
): Written => {
  if (row.id <= 2 && order === 1) return shared;
  const cited = Array.from({ length: 1 + rand.int(3) }, () => rand.pick(keys));
  const ref = `${row.code} ${row.id}.${order}`;
  if (prose && rand.next() < 0.5) {
    return {
      ref,
      text: `${rand.words(5)}. ${cited.map((key) => `The ${rand.words(3)} of ${printed(key)} shows the ${rand.words(2)}.`).join(' ')}`,
      cited,
    };
  }
  if (prose) {
    return { ref, text: `${rand.words(5)}. Read ${cited.map(printed).join('; ')}.`, cited };
  }
  return {
    ref,
    text: `${rand.words(5)}. ${cited.map((key) => `Read ${printed(key)}.`).join(' ')} ${rand.words(3)}.`,
    cited,
  };
};

const fixture = (seed: number, prose: boolean) => {
  const rand = random(seed);
  const bible = new Database(':memory:');
  bible.run('CREATE TABLE verses (book INT, chapter INT, verse INT, version_code TEXT, text TEXT)');
  const keys: number[] = [];
  for (const book of BOOKS) {
    for (let at = 1; at <= 6; at += 1) {
      bible.run('INSERT INTO verses VALUES (?, ?, ?, ?, ?)', [
        book,
        8,
        at,
        'KJV',
        `And ${rand.words(4)}.`,
      ]);
      keys.push(verseKey(book, 8, at));
    }
  }
  const egw = new Database(':memory:');
  egw.run('CREATE TABLE books (book_id INT, book_author TEXT, book_code TEXT, book_title TEXT)');
  egw.run(
    'CREATE TABLE paragraphs (book_id INT, ref_code TEXT, refcode_short TEXT, page_number INT, puborder INT, content_text TEXT)',
  );
  egw.run(
    'CREATE TABLE paragraph_bible_refs (para_book_id INT, para_ref_code TEXT, bible_book INT, bible_chapter INT, bible_verse INT)',
  );
  const list: PioneerBook[] = [];
  const paragraphs = new Map<number, BookParagraph[]>();
  const cites = new Map<string, Set<number>>();
  const pair = [keys[0] ?? 0, keys[1] ?? 0];
  const shared = {
    ref: PAGE,
    text: `The ${rand.words(3)} of ${printed(pair[0] ?? 0)}. So ${rand.words(2)}, ${printed(pair[1] ?? 0)}.`,
    cited: pair,
  };
  for (let id = 1; id <= 6; id += 1) {
    const row = bookRow(rand, id);
    list.push(row);
    egw.run('INSERT INTO books VALUES (?, ?, ?, ?)', [id, row.author, row.code, row.title]);
    const own: BookParagraph[] = [];
    for (let order = 1; order <= 14; order += 1) {
      const { ref, text, cited } = written(rand, row, order, keys, shared, prose);
      own.push({ code: `p${order}`, ref, order, page: order, text });
      egw.run('INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?)', [
        id,
        `p${order}`,
        ref,
        order,
        order,
        text,
      ]);
      for (const key of cited) {
        egw.run('INSERT INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)', [
          id,
          `p${order}`,
          ...keyVerse(key),
        ]);
        cites.set(`${id}|${ref}`, (cites.get(`${id}|${ref}`) ?? new Set()).add(key));
      }
    }
    paragraphs.set(id, own);
  }
  return { bible, egw, list, paragraphs, keys, cites };
};

const indexed = (seed: number, prose = false) => {
  const made = fixture(seed, prose);
  const verses = new Database(':memory:');
  buildVerses(made.bible, verses);
  const pioneer = new Database(':memory:');
  buildPioneer(made.egw, pioneer, made.list);
  const bookOf = (id: number) => Option.fromUndefinedOr(made.list.find((row) => row.id === id));
  return { ...made, reader: tiesReaderOf(verses, pioneer), bookOf };
};

type Indexed = ReturnType<typeof indexed>;

const keptRefsOf = ({ list, paragraphs }: Indexed) =>
  new Map(
    list.map((row) => {
      const own = paragraphs.get(row.id) ?? [];
      const read = readBook(row, own);
      return [
        row.id,
        new Set(own.filter((p) => read.kept.has(p.order)).map((p) => p.ref)),
      ] as const;
    }),
  );

const checkSource = (
  made: Indexed,
  kept: ReturnType<typeof keptRefsOf>,
  asked: number,
  tie: Tie,
  source: TieSource,
  author: Option.Option<string>,
) => {
  for (const filed of source.filed) {
    const row = made.list.find((one) => one.code === filed.code && one.author === filed.author);
    expect(row?.ruling).toBe('kept');
    expect(kept.get(row?.id ?? 0)?.has(source.ref)).toBe(true);
    const cited = made.cites.get(`${row?.id}|${source.ref}`);
    expect(cited?.has(asked) && cited.has(tie.key)).toBe(true);
    if (Option.isSome(author)) expect(filed.author.toLowerCase()).toContain('jones');
  }
  const first = made.list.find(
    (one) => one.code === source.filed[0]?.code && one.author === source.filed[0]?.author,
  );
  expect(source.year).toEqual(
    Option.flatMap(Option.fromUndefinedOr(first), (row) => shownYear(row, source.ref)),
  );
};

/** How many verses from an asked verse its own passage reaches. */
const PASSAGE_SPAN = 9;

/** How many sources a tie shows. */
const TIES_SHOWN = 3;

const sameChapterNear = (asked: number, key: number) => {
  const [book, chapter, verse] = keyVerse(asked);
  const [otherBook, otherChapter, otherVerse] = keyVerse(key);
  return (
    book === otherBook && chapter === otherChapter && Math.abs(verse - otherVerse) <= PASSAGE_SPAN
  );
};

const tierOf = (tie: Tie) =>
  2 * Number(tie.authors.length <= 1 || tie.paragraphs <= 1) + Number(tie.passage);

const checkTies = (found: readonly Tie[], asked: number, limit: number) => {
  expect(found.length <= limit).toBe(true);
  found.forEach((tie, at) => {
    expect(tie.key).not.toBe(asked);
    expect(tie.kind).toBe('together');
    expect(tie.passage).toBe(sameChapterNear(asked, tie.key));
    const before = found[at - 1];
    if (before) {
      expect(tierOf(before) <= tierOf(tie)).toBe(true);
      if (tierOf(before) === tierOf(tie)) {
        expect(before.authors.length >= tie.authors.length).toBe(true);
      }
    }
    expect(tie.sources.length <= Math.min(TIES_SHOWN, tie.paragraphs)).toBe(true);
  });
};

describe('manna ties', () => {
  it.effect('shows kept, readBook-kept sources citing both verses, best first, a page once', () =>
    Effect.sync(() => {
      let shown = 0;
      for (let seed = 1; seed <= 3; seed += 1) {
        const made = indexed(seed);
        const kept = keptRefsOf(made);
        const rand = random(seed * 31);
        for (const asked of made.keys) {
          const limit = 1 + rand.int(12);
          const author = Option.liftPredicate('jones', () => rand.next() < 0.2);
          const found = tiesIn(made.reader, { verses: [asked], limit, author }, made.bookOf);
          checkTies(found, asked, limit);
          for (const tie of found) {
            for (const source of tie.sources) {
              shown += 1;
              checkSource(made, kept, asked, tie, source, author);
            }
          }
        }
        const page = tiesIn(
          made.reader,
          { verses: [made.keys[0] ?? 0], limit: 50, author: Option.none() },
          made.bookOf,
        )
          .find((tie) => tie.key === made.keys[1])
          ?.sources.filter((source) => source.ref === PAGE);
        expect(page?.length).toBe(1);
        expect(page?.[0]?.filed.map((row) => row.author)).toEqual([
          'A. T. Jones',
          'E. J. Waggoner',
        ]);
      }
      expect(shown > 50).toBe(true);
    }),
  );

  it.effect('a range counts each paragraph once and never ties inside itself', () =>
    Effect.sync(() => {
      const made = indexed(9);
      const range = made.keys.slice(0, 3);
      const found = tiesIn(
        made.reader,
        { verses: range, limit: 50, author: Option.none() },
        made.bookOf,
      );
      expect(found.length > 0).toBe(true);
      expect(found.some((tie) => range.includes(tie.key))).toBe(false);
    }),
  );

  it.effect("excerpts the sentences that hold both citations, in the paragraph's words", () =>
    Effect.sync(() => {
      const dan = verseKey(27, 8, 14);
      const rev = verseKey(66, 14, 12);
      const text =
        'The first sentence says little. The 2300 days of Dan. 8:14 end in 1844. Then came the message of Revelation 14:6-12, the third angel. A last word.';
      expect(excerptOf(text, [dan], rev)).toEqual({
        text: 'The 2300 days of Dan. 8:14 end in 1844. Then came the message of Revelation 14:6-12, the third angel.',
        gap: Option.some(1),
        oneCitation: false,
      });
      expect(excerptOf('A list:\nDaniel 8:14,\n Revelation 14:12.', [dan], rev).text).toBe(
        'A list: Daniel 8:14, Revelation 14:12.',
      );
      expect(excerptOf('See John 8:14 and Rev. 14:12.', [dan], rev).text).toBe(
        'See John 8:14 and Rev. 14:12.',
      );
      expect(Option.isNone(excerptOf('See John 8:14 and Rev. 14:12.', [dan], rev).gap)).toBe(true);
    }),
  );

  it.effect('shows a source that is more than a citation list first when the tie has one', () =>
    Effect.sync(() => {
      let checked = 0;
      for (let seed = 4; seed <= 6; seed += 1) {
        const made = indexed(seed, true);
        const kept = keptRefsOf(made);
        const texts = new Map(
          made.list.flatMap((row) =>
            (made.paragraphs.get(row.id) ?? [])
              .filter((one) => kept.get(row.id)?.has(one.ref) && row.ruling === 'kept')
              .map((one) => [`${row.id}|${one.ref}`, one.text] as const),
          ),
        );
        for (const asked of made.keys) {
          const found = tiesIn(
            made.reader,
            { verses: [asked], limit: 50, author: Option.none() },
            made.bookOf,
          );
          checkTies(found, asked, 50);
          for (const tie of found) {
            const prose = [...texts].some(
              ([at, text]) =>
                made.cites.get(at)?.has(asked) &&
                made.cites.get(at)?.has(tie.key) &&
                !isBare(excerptOf(text, [asked], tie.key).text),
            );
            if (!prose) continue;
            checked += 1;
            expect(isBare(tie.sources[0]?.excerpt ?? '')).toBe(false);
          }
        }
      }
      expect(checked > 20).toBe(true);
    }),
  );

  it.effect('ranks agreement over repetition, the passage after, thin ties last', () =>
    Effect.sync(() => {
      const dan14 = verseKey(27, 8, 14);
      const dan13 = verseKey(27, 8, 13);
      const rev = verseKey(66, 14, 12);
      const gen = verseKey(1, 2, 3);
      const unit = (author: string, text: string, verses: readonly number[]) => ({
        text,
        verses: new Set(verses),
        books: [{ author }],
      });
      const ranked = rankedTies(
        [dan14],
        [
          unit('Andrews', 'The sanctuary of Daniel 8:13, 14 is the one of Revelation 14:12.', [
            dan13,
            dan14,
            rev,
          ]),
          unit('Smith', 'The cleansing of Daniel 8:14 and Daniel 8:13 and Revelation 14:12.', [
            dan13,
            dan14,
            rev,
          ]),
          unit('Bates', 'The days of Daniel 8:14 end; Genesis 2:3 the rest.', [dan14, gen]),
        ],
      );
      expect(ranked.map((tie) => [tie.key, tie.passage, tie.thin])).toEqual([
        [rev, false, false],
        [dan13, true, false],
        [gen, false, true],
      ]);
      expect(ranked[1]?.vote).toBeCloseTo(0.25 / 3 + 1 / 3);
      expect(ranked[0]?.vote).toBeCloseTo(2 / 3);
    }),
  );

  it.effect('ranks a tie more authors make above one with more paragraphs from fewer', () =>
    Effect.sync(() => {
      const asked = verseKey(27, 8, 14);
      const many = verseKey(66, 14, 7);
      const agreed = verseKey(58, 9, 24);
      const unit = (author: string, verses: readonly number[]) => ({
        text: '',
        verses: new Set([asked, ...verses]),
        books: [{ author }],
      });
      const ranked = rankedTies(
        [asked],
        [
          unit('Andrews', [many]),
          unit('Andrews', [many]),
          unit('Andrews', [many]),
          unit('Smith', [many]),
          unit('White', [agreed]),
          unit('Bates', [agreed]),
          unit('Loughborough', [agreed]),
        ],
      );
      expect(ranked.map((tie) => [tie.key, tie.paragraphs, tie.authors])).toEqual([
        [agreed, 3, 3],
        [many, 4, 2],
      ]);
      expect((ranked[1]?.vote ?? 0) > (ranked[0]?.vote ?? 0)).toBe(true);
    }),
  );

  it.effect(
    "holds a tie 9 verses away in the asked chapter as its passage, not 10 or the next chapter's",
    () =>
      Effect.sync(() => {
        const asked = verseKey(27, 8, 5);
        const nine = verseKey(27, 8, 14);
        const ten = verseKey(27, 8, 15);
        const nextChapter = verseKey(27, 9, 14);
        expect([nine, ten, nextChapter].map((key) => inPassage([asked], key))).toEqual([
          true,
          false,
          false,
        ]);
        const ranked = rankedTies(
          [asked],
          ['Andrews', 'Smith'].map((author) => ({
            text: '',
            verses: new Set([asked, nine, ten, nextChapter]),
            books: [{ author }],
          })),
        );
        expect(new Map(ranked.map((tie) => [tie.key, tie.passage]))).toEqual(
          new Map([
            [ten, false],
            [nextChapter, false],
            [nine, true],
          ]),
        );
      }),
  );

  it.effect('calls an excerpt bare when only citations and pointers are left', () =>
    Effect.sync(() => {
      expect(isBare('See Hebrews 8:1, 2; and 9:24.')).toBe(true);
      expect(isBare('Read Exodus 20:9-11; 31:13-18; Isaiah 58:13, 14.')).toBe(true);
      expect(isBare('Revelation 16:12-16. 19:19-21. 11 The hail storm.')).toBe(true);
      expect(
        isBare(
          'The 2300 days of Daniel 8:14 end in 1844, when the judgment of Revelation 14:7 opens.',
        ),
      ).toBe(false);
    }),
  );

  it.effect('orders equal-author ties by vote, a long list voting less, then canonically', () =>
    Effect.sync(() => {
      const asked = verseKey(27, 8, 14);
      const rev = verseKey(66, 14, 12);
      const gen = verseKey(1, 2, 3);
      const list = [verseKey(2, 20, 8), verseKey(2, 20, 9), verseKey(2, 20, 10)];
      const unit = (author: string, verses: readonly number[]) => ({
        text: '',
        verses: new Set([asked, ...verses]),
        books: [{ author }],
      });
      const byVote = rankedTies(
        [asked],
        [
          unit('Smith', [rev]),
          unit('White', [rev]),
          unit('Bates', [gen, ...list]),
          unit('Andrews', [gen, ...list]),
        ],
      );
      expect(byVote.slice(0, 2).map((tie) => [tie.key, tie.authors])).toEqual([
        [rev, 2],
        [gen, 2],
      ]);
      expect(byVote[0]?.vote).toBeCloseTo(1);
      expect(byVote[1]?.vote).toBeCloseTo(0.4);
      const canonical = rankedTies([asked], [unit('Smith', [rev, gen]), unit('White', [rev, gen])]);
      expect(canonical.map((tie) => tie.key)).toEqual([gen, rev]);
    }),
  );

  it.effect(
    'discounts a vote only when every printed citation of the verse holds an asked one',
    () =>
      Effect.sync(() => {
        const asked = verseKey(27, 8, 14);
        const dan13 = verseKey(27, 8, 13);
        const [ranked] = rankedTies(
          [asked],
          [
            {
              text: 'The question of Daniel 8:13, 14 is asked twice; Daniel 8:13 asks it alone.',
              verses: new Set([asked, dan13]),
              books: [{ author: 'Smith' }],
            },
          ],
        );
        expect(ranked?.vote).toBeCloseTo(0.5);
      }),
  );

  it.effect('calls a tie thin when one author makes it, or one paragraph', () =>
    Effect.sync(() => {
      const asked = verseKey(27, 8, 14);
      const oneAuthor = verseKey(19, 1, 1);
      const oneParagraph = verseKey(19, 1, 2);
      const agreed = verseKey(19, 1, 3);
      const thin = new Map(
        rankedTies(
          [asked],
          [
            { text: '', verses: new Set([asked, oneAuthor]), books: [{ author: 'Andrews' }] },
            { text: '', verses: new Set([asked, oneAuthor]), books: [{ author: 'Andrews' }] },
            {
              text: '',
              verses: new Set([asked, oneParagraph]),
              books: [{ author: 'Jones' }, { author: 'Waggoner' }],
            },
            { text: '', verses: new Set([asked, agreed]), books: [{ author: 'Smith' }] },
            { text: '', verses: new Set([asked, agreed]), books: [{ author: 'White' }] },
          ],
        ).map((tie) => [tie.key, tie.thin]),
      );
      expect(thin).toEqual(
        new Map([
          [agreed, false],
          [oneAuthor, true],
          [oneParagraph, true],
        ]),
      );
    }),
  );

  it.effect('shows a verse a source only quotes by its words, and says which one it is', () =>
    Effect.sync(() => {
      const dan = verseKey(27, 8, 14);
      const rev = verseKey(66, 14, 7);
      const words = 'He cried, “Fear God, and give glory to him.”';
      const text = `Before it. Daniel 8:14 is the time. ${words} After it.`;
      const quoted = new Map([[rev, text.indexOf('Fear')]]);
      expect(excerptOf(text, [dan], rev, quoted).text).toBe(`Daniel 8:14 is the time. ${words}`);
      const kept = pioneerLine().books.find((row) => row.ruling === 'kept');
      const reader: TiesReader = {
        citing: () => [
          {
            id: 1,
            book: 1,
            ref: 'B1 1.1',
            text,
            verses: [dan, rev],
            quoted,
            writer: Option.none(),
            printing: { witness: 1, place: 0 },
          },
        ],
        printings: () => [],
        verseText: () => 'verse',
      };
      const quotedWhere = (asked: number) =>
        tiesIn(reader, { verses: [asked], limit: 1, author: Option.none() }, () =>
          Option.fromUndefinedOr(kept),
        ).flatMap((tie) => tie.sources.map((source) => source.quoted));
      expect(quotedWhere(dan)).toEqual([['Revelation 14:7']]);
      expect(quotedWhere(rev)).toEqual([['Revelation 14:7']]);
    }),
  );

  it.effect('holds the passage in its own book, on both sides, beside any asked verse', () =>
    Effect.sync(() => {
      expect(inPassage([verseKey(27, 8, 5)], verseKey(66, 8, 7))).toBe(false);
      expect(
        [verseKey(27, 8, 6), verseKey(27, 8, 5)].map((key) =>
          inPassage([verseKey(27, 8, 15)], key),
        ),
      ).toEqual([true, false]);
      expect(inPassage([verseKey(27, 8, 1), verseKey(27, 8, 2)], verseKey(27, 8, 11))).toBe(true);
    }),
  );

  it.effect(
    'orders sources prose first, then tighter citations, earlier years, ref, new authors',
    () =>
      Effect.sync(() => {
        const dan13 = verseKey(27, 8, 13);
        const dan14 = verseKey(27, 8, 14);
        const SAME =
          'The question of Daniel 8:13 has its answer in Daniel 8:14, the cleansing of the sanctuary.';
        const RANGE =
          'The saint asked how long, Daniel 8:13, 14, and the answer was the cleansing of the sanctuary.';
        const APART =
          'The question of Daniel 8:13 is asked by a saint in the vision. The answer of Daniel 8:14 is the cleansing of the sanctuary.';
        const ONE =
          'The cleansing of the sanctuary at Daniel 8:14 is the hour of the judgment of God.';
        const sources = (
          paragraphs: readonly {
            ref: string;
            text: string;
            author: string;
            year: number;
            book?: number;
            ruling?: PioneerBook['ruling'];
          }[],
        ) => {
          const books = paragraphs.map((one, at): PioneerBook => ({
            id: one.book ?? at + 1,
            code: `K${one.book ?? at + 1}`,
            title: 'Kept',
            author: one.author,
            kind: 'book',
            ruling: one.ruling ?? 'kept',
            rule: 'lifetime edition',
            yearFrom: 'fixture',
            yearBasis: 'imprint',
            year: one.year,
          }));
          const reader: TiesReader = {
            citing: () =>
              paragraphs.map((one, at) => ({
                id: at + 1,
                book: one.book ?? at + 1,
                ref: one.ref,
                text: one.text,
                verses: [dan13, dan14],
                quoted: new Map(),
                writer: Option.none(),
                printing: { witness: at + 1, place: 0 },
              })),
            printings: () => [],
            verseText: () => 'verse',
          };
          const [tie] = tiesIn(reader, { verses: [dan14], limit: 1, author: Option.none() }, (id) =>
            Option.fromUndefinedOr(books.find((row) => row.id === id)),
          );
          return tie?.sources.map((source) => [source.ref, source.filed.length]) ?? [];
        };
        const first = (a: string, aYear: number, b: string, bYear: number) =>
          sources([
            { ref: 'A', text: a, author: 'X', year: aYear },
            { ref: 'B', text: b, author: 'Y', year: bYear },
          ]).map(([ref]) => ref);
        expect(first('Read Daniel 8:13; Daniel 8:14.', 1840, APART, 1860)).toEqual(['B', 'A']);
        expect(first(ONE, 1840, RANGE, 1860)).toEqual(['B', 'A']);
        expect(first(RANGE, 1840, SAME, 1860)).toEqual(['B', 'A']);
        expect(first(APART, 1840, SAME, 1860)).toEqual(['B', 'A']);
        expect(first(SAME, 1860, SAME, 1840)).toEqual(['B', 'A']);
        expect(
          sources([
            { ref: 'B', text: SAME, author: 'X', year: 1850 },
            { ref: 'A', text: SAME, author: 'Y', year: 1850 },
          ]).map(([ref]) => ref),
        ).toEqual(['A', 'B']);
        expect(
          sources([
            { ref: 'A', text: SAME, author: 'X', year: 1840 },
            { ref: 'B', text: SAME, author: 'X', year: 1841 },
            { ref: 'C', text: SAME, author: 'Y', year: 1850 },
            { ref: 'D', text: SAME, author: 'Z', year: 1851 },
          ]).map(([ref]) => ref),
        ).toEqual(['A', 'C', 'D']);
        expect(
          sources([
            { ref: 'A', text: SAME, author: 'X', year: 1840, book: 1 },
            { ref: 'A', text: SAME, author: 'X', year: 1840, book: 1 },
          ]),
        ).toEqual([['A', 1]]);
        expect(
          sources([
            { ref: 'A', text: SAME, author: 'X', year: 1850 },
            { ref: 'B', text: SAME, author: 'Y', year: 1840, ruling: 'out' },
          ]),
        ).toEqual([['A', 1]]);
      }),
  );

  it.effect(
    'holds the order of sources the shipped terms set, and the author case-insensitive',
    () =>
      Effect.sync(() => {
        const dan13 = verseKey(27, 8, 13);
        const dan14 = verseKey(27, 8, 14);
        const gen = verseKey(1, 2, 3);
        const SAME =
          'The question of Daniel 8:13 has its answer in Daniel 8:14, the cleansing of the sanctuary.';
        const RANGE =
          'The saint asked how long, Daniel 8:13, 14, and the answer was the cleansing of the sanctuary.';
        const stub = (
          paragraphs: readonly {
            ref: string;
            text: string;
            author: string;
            year?: number;
            book: number;
            verses?: readonly number[];
          }[],
        ) => {
          const books = paragraphs.map((one): PioneerBook => ({
            id: one.book,
            code: `K${one.book}`,
            title: 'Kept',
            author: one.author,
            kind: 'book',
            ruling: 'kept',
            rule: 'lifetime edition',
            yearFrom: 'fixture',
            yearBasis: (['none', 'imprint'] as const)[Number('year' in one)] ?? 'none',
            year: one.year,
          }));
          const reader: TiesReader = {
            citing: () =>
              paragraphs.map((one, at) => ({
                id: at + 1,
                book: one.book,
                ref: one.ref,
                text: one.text,
                verses: one.verses ?? [dan13, dan14],
                quoted: new Map(),
                writer: Option.none(),
                printing: { witness: at + 1, place: 0 },
              })),
            printings: () => [],
            verseText: () => 'verse',
          };
          return (limit: number, author: Option.Option<string> = Option.none()) =>
            tiesIn(reader, { verses: [dan14], limit, author }, (id) =>
              Option.fromUndefinedOr(books.find((row) => row.id === id)),
            );
        };
        const refs = (ties: readonly Tie[]) =>
          ties[0]?.sources.map((source) => [source.ref, source.filed.length]) ?? [];
        expect(
          refs(
            stub([
              {
                ref: 'A',
                text: 'Read Daniel 8:13; Daniel 8:14.',
                author: 'X',
                year: 1840,
                book: 1,
              },
              { ref: 'B', text: RANGE, author: 'Y', year: 1860, book: 2 },
            ])(1),
          ),
        ).toEqual([
          ['B', 1],
          ['A', 1],
        ]);
        expect(
          refs(
            stub([
              { ref: 'A', text: SAME, author: 'X', book: 1 },
              { ref: 'B', text: SAME, author: 'Y', year: 1860, book: 2 },
            ])(1),
          ),
        ).toEqual([
          ['B', 1],
          ['A', 1],
        ]);
        expect(
          refs(
            stub([
              { ref: 'A', text: SAME, author: 'X', year: 1840, book: 1 },
              { ref: 'B', text: SAME, author: 'X', year: 1841, book: 2 },
              { ref: 'B', text: SAME, author: 'Y', year: 1841, book: 3 },
              { ref: 'C', text: SAME, author: 'Z', year: 1850, book: 4 },
            ])(1),
          ),
        ).toEqual([
          ['A', 1],
          ['B', 2],
          ['C', 1],
        ]);
        const andrews = stub([
          { ref: 'A', text: SAME, author: 'J. N. Andrews', year: 1853, book: 1 },
          { ref: 'B', text: SAME, author: 'Uriah Smith', year: 1854, book: 2 },
          {
            ref: 'C',
            text: SAME,
            author: 'James White',
            year: 1855,
            book: 3,
            verses: [dan14, gen],
          },
        ]);
        expect(andrews(10, Option.some('ANDREWS')).map((tie) => refs([tie]))).toEqual([[['A', 1]]]);
        expect(andrews(10).map((tie) => tie.key)).toEqual([dan13, gen]);
        expect(andrews(-1)).toEqual([]);
      }),
  );

  it.effect(
    'reads a range: a citation holding one asked verse discounts, a thin tie under the passage',
    () =>
      Effect.sync(() => {
        const lev = (verse: number) => verseKey(3, 16, verse);
        const [ranged] = rankedTies(
          [lev(15), lev(16)],
          [
            {
              text: 'The atonement of Leviticus 16:15, 17 is made in the holy place.',
              verses: new Set([lev(15), lev(17)]),
              books: [{ author: 'Smith' }],
            },
          ],
        );
        expect(ranged?.vote).toBeCloseTo(0.125);
        const dan14 = verseKey(27, 8, 14);
        const dan13 = verseKey(27, 8, 13);
        const gen = verseKey(1, 2, 3);
        const ranked = rankedTies(
          [dan14],
          [
            { text: '', verses: new Set([dan14, dan13]), books: [{ author: 'Smith' }] },
            { text: '', verses: new Set([dan14, dan13]), books: [{ author: 'White' }] },
            {
              text: '',
              verses: new Set([dan14, gen]),
              books: [{ author: 'Jones' }, { author: 'Waggoner' }, { author: 'Haskell' }],
            },
          ],
        );
        expect(ranked.map((tie) => [tie.key, tie.passage, tie.thin, tie.authors])).toEqual([
          [dan13, true, false, 2],
          [gen, false, true, 3],
        ]);
      }),
  );
});
