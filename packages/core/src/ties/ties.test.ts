import { Database } from 'bun:sqlite';

import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { getBibleBook } from '../bible/canon.js';
import { buildPioneer, buildVerses } from '../find/index-bun.js';
import { keyVerse, verseKey } from '../find/rank.js';
import {
  readBook,
  shownYear,
  type BookParagraph,
  type PioneerBook,
} from '../pioneer-line/index.js';
import { excerptOf } from './excerpt.js';
import { tiesReaderOf } from './index-bun.js';
import { TIES_SHOWN, tiesIn, type Tie, type TieSource } from './rank.js';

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
): Written => {
  if (row.id <= 2 && order === 1) return shared;
  const cited = Array.from({ length: 1 + rand.int(3) }, () => rand.pick(keys));
  return {
    ref: `${row.code} ${row.id}.${order}`,
    text: `${rand.words(5)}. ${cited.map((key) => `Read ${printed(key)}.`).join(' ')} ${rand.words(3)}.`,
    cited,
  };
};

const fixture = (seed: number) => {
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
      const { ref, text, cited } = written(rand, row, order, keys, shared);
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

const indexed = (seed: number) => {
  const made = fixture(seed);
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

const checkTies = (found: readonly Tie[], asked: number, limit: number) => {
  expect(found.length <= limit).toBe(true);
  found.forEach((tie, at) => {
    expect(tie.key).not.toBe(asked);
    expect(tie.kind).toBe('together');
    expect(at === 0 || (found[at - 1]?.paragraphs ?? 0) >= tie.paragraphs).toBe(true);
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
});
