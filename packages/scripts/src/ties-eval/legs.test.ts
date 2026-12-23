import { Database } from 'bun:sqlite';
import type { PioneerBook } from '@manna/core/pioneer-line';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { anyOf, citedVerses, contentWords, keyVerse, nearest, verseKey } from '@manna/core/find';
import {
  buildPioneer,
  buildVerses,
  listMismatch,
  looseParagraphs,
  looseVerses,
  refsOf,
} from '@manna/core/find/bun';
import { rankedTies } from '@manna/core/ties';
import { tiesReaderOf } from '@manna/core/ties/bun';
import { pooled } from './pooled.ts';
import type { FindItem } from './extract.ts';
import { findLines } from './legs.ts';
import { fusion, rankOfKeys, type Listed } from './fusion.ts';
import { rulingLines } from './scratch.ts';
import { cell, median, rate, reciprocal } from './stats.ts';
import { interval } from './interval.ts';
import { bestOn, fused, weightGrid } from './tune.ts';
import { bareId } from './paragraph-id.ts';
import { witnessPool } from './witness-pool.ts';
import { claimOf, quotes } from './witness-claim.ts';

const GEN_1_1 = verseKey(1, 1, 1);
const JOHN_3_16 = verseKey(43, 3, 16);
const ROM_6_23 = verseKey(45, 6, 23);

/** A tiny bible.db and egw-paragraphs.db, the columns the scratch builders read. */
const corpora = () => {
  const bible = new Database(':memory:');
  bible.run('CREATE TABLE verses (book INT, chapter INT, verse INT, version_code TEXT, text TEXT)');
  const verse = bible.prepare('INSERT INTO verses VALUES (?, ?, ?, ?, ?)');
  verse.run(1, 1, 1, 'KJV', 'In the beginning God created the heaven and the earth.');
  verse.run(43, 3, 16, 'KJV', 'For God so loved the world, that he gave his only begotten Son.');
  verse.run(
    45,
    6,
    23,
    'KJV',
    'For the wages of sin is death; but the gift of God is eternal life.',
  );
  verse.run(45, 6, 23, 'ASV', 'not the KJV');
  const egw = new Database(':memory:');
  egw.run(
    'CREATE TABLE books (book_id INT, book_author TEXT, book_code TEXT, book_title TEXT, book_type TEXT, book_subtype TEXT, section TEXT)',
  );
  egw.run(
    'CREATE TABLE paragraphs (book_id INT, ref_code TEXT, refcode_short TEXT, page_number INT, puborder INT, content_text TEXT)',
  );
  egw.run(
    'CREATE TABLE paragraph_bible_refs (para_book_id INT, para_ref_code TEXT, bible_book INT, bible_chapter INT, bible_verse INT)',
  );
  egw.run(
    "INSERT INTO books VALUES (1, 'Uriah Smith', 'DAR', 'Daniel and the Revelation', 'book', '', ''), (2, 'LeRoy Edwin Froom', 'PFOF1', 'Prophetic Faith', 'book', '', ''), (3, 'Ellen G. White Estate', 'BR-ASI9', 'Bible Readings', 'book', '', 'reference')",
  );
  const para = egw.prepare('INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?)');
  para.run(1, 'g', 'DAR i.1', 0, 1, 'Eternal life, says the later foreword a publisher added.');
  para.run(1, 'a', 'DAR 1.1', 1, 2, 'The gift of eternal life is free, as love gave the Son.');
  para.run(1, 'b', 'DAR 1.2', 1, 3, 'Creation and the love of God.');
  para.run(
    1,
    'e',
    'DAR July 2, 1904, page 9.1',
    9,
    4,
    'Eternal life, a note added after his death.',
  );
  para.run(1, 'f', 'DAR 120.1', 120, 5, 'Eternal life, on a page another kept book holds.');
  para.run(1, 'h', 'DAR 221.1', 221, 6, '[CD-ROM Editor’s Note: Eternal life, see the CD-ROM.]');
  para.run(
    1,
    'i',
    'DAR 222.1',
    222,
    7,
    'Grace in his text. [CD-ROM Editor’s Note: a page corrected.]',
  );
  para.run(2, 'c', 'PFOF1 1.1', 1, 1, 'Love gave the Son, a later author says.');
  para.run(3, 'd', 'BR-ASI9 1.1', 1, 1, 'Eternal life is the gift, says a later reading.');
  const ref = egw.prepare('INSERT INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)');
  ref.run(1, 'a', 45, 6, 23);
  ref.run(1, 'a', 43, 3, 16);
  ref.run(1, 'b', 1, 1, 1);
  ref.run(1, 'b', 43, 3, 16);
  egw.run(
    "INSERT INTO paragraph_bible_refs (para_book_id, para_ref_code, bible_book, bible_chapter) VALUES (1, 'b', 43, 3)",
  );
  ref.run(1, 'e', 43, 3, 16);
  ref.run(1, 'g', 43, 3, 16);
  ref.run(1, 'f', 43, 3, 16);
  ref.run(1, 'h', 43, 3, 16);
  ref.run(1, 'i', 43, 3, 16);
  ref.run(2, 'c', 43, 3, 16);
  ref.run(3, 'd', 45, 6, 23);
  return { bible, egw };
};

const item = (id: string, query: string, spans: FindItem['spans'], split: FindItem['split']) =>
  ({
    id,
    group: 'gloss',
    query,
    verse: '',
    spans,
    file: 'f.md',
    line: 1,
    split,
    ops: [],
  }) satisfies FindItem;

describe('the leg harness', () => {
  it.effect('scores hit rates, intervals and medians the same on every run', () =>
    Effect.sync(() => {
      const ranks = [1, 2, 0, 11, 3];
      expect(rate(ranks, 1)).toBe(0.2);
      expect(rate(ranks, 3)).toBe(0.6);
      expect(rate(ranks, 10)).toBe(0.6);
      expect(interval(ranks, 3, 7)).toEqual(interval(ranks, 3, 7));
      const [low, high] = interval(ranks, 3, 7);
      expect(low <= 0.6 && high >= 0.6).toBe(true);
      expect(cell([], 1, 1)).toBe('-');
      expect(cell([1, 1, 1, 1], 1, 1)).toBe('100 [100-100]');
      expect(median([3, 1, 2])).toBe(2);
      expect(median([4, 1, 3, 2])).toBe(2.5);
      expect(reciprocal([1, 2, 0, 20], 10)).toBe(0.375);
    }),
  );

  it.effect('turns a query into an OR of its content words, quoted', () =>
    Effect.sync(() => {
      expect(contentWords("The Lord's anointed, and THE lord")).toEqual(['lord', 'anointed']);
      expect(anyOf(['lord', 'or'])).toBe('"lord" OR "or"');
      expect(anyOf(contentWords('the and of'))).toBe('');
    }),
  );

  it.effect('counts the verses the found paragraphs cite, and the verses cited together', () =>
    Effect.sync(() => {
      const refs = new Map([
        ['p1', [JOHN_3_16, ROM_6_23]],
        ['p2', [ROM_6_23]],
        ['p3', [GEN_1_1]],
      ]);
      const refsOf = (p: string) => refs.get(p) ?? [];
      const paragraphs = ['p1', 'p2', 'p3'];
      expect(citedVerses({ paragraphs, refsOf, depth: 3, weighing: 'count' })).toEqual([
        ROM_6_23,
        GEN_1_1,
        JOHN_3_16,
      ]);
      expect(citedVerses({ paragraphs, refsOf, depth: 1, weighing: 'rank' })).toEqual([
        JOHN_3_16,
        ROM_6_23,
      ]);
      expect(
        rankedTies(
          [ROM_6_23],
          [new Set([ROM_6_23, JOHN_3_16]), new Set([ROM_6_23, GEN_1_1, JOHN_3_16])].map(
            (verses, at) => ({ verses, text: '', books: [{ author: `author ${at}` }] }),
          ),
        ).map((tie) => tie.key),
      ).toEqual([JOHN_3_16, GEN_1_1]);
      expect(keyVerse(JOHN_3_16)).toEqual([43, 3, 16]);
    }),
  );

  it.effect('builds the stemmed verse index and the pioneer index from the corpora', () =>
    Effect.sync(() => {
      const { bible, egw } = corpora();
      const verses = new Database(':memory:');
      expect(buildVerses(bible, verses)).toBe(3);
      expect(looseVerses(verses)('the wages of sinning', 5)).toEqual([ROM_6_23]);
      expect(looseVerses(verses)('the and', 5)).toEqual([]);
      const pioneer = new Database(':memory:');
      const row = (id: number, code: string, ruling: PioneerBook['ruling'], rule: string) => ({
        id,
        code,
        title: code,
        author: '',
        kind: 'book',
        ruling,
        rule,
        yearFrom: 'none in the book',
        yearBasis: 'none' as const,
      });
      const list: readonly PioneerBook[] = [
        {
          ...row(1, 'DAR', 'kept', 'lifetime edition'),
          until: '1903-03-06',
          overlap: { code: 'X', pages: [[100, 130]], note: 'held by X' },
          apparatus: [{ from: 'g', to: 'g', what: 'a later foreword' }],
        },
        row(2, 'PFOF1', 'out', 'later writer, off the line'),
        row(3, 'BR-ASI9', 'doubtful-out', 'lifetime first publication not shown'),
      ];
      expect(buildPioneer(egw, pioneer, list)).toEqual({
        paragraphs: 3,
        refs: 5,
        books: 1,
        leftOut: { apparatus: 1, 'after-death': 1, overlap: 1, 'later-note': 1 },
      });
      expect(
        pioneer
          .query(
            "SELECT count(*) AS n FROM paras WHERE text LIKE '%later foreword%' OR text LIKE '%CD-ROM%'",
          )
          .get(),
      ).toEqual({ n: 0 });
      expect(pioneer.query("SELECT text FROM paras WHERE text LIKE '%his text%'").get()).toEqual({
        text: 'Grace in his text.',
      });
      expect(rulingLines(pioneer)).toEqual([
        '  doubtful-out: lifetime first publication not shown (1 books, 1 paragraphs, 1 citations)',
        '    BR-ASI9 1/1: Bible Readings',
        '  kept: lifetime edition (1 books, 7 paragraphs, 9 citations)',
        '    DAR 7/9',
        '  out: later writer, off the line (1 books, 1 paragraphs, 1 citations)',
        '    PFOF1 1/1',
      ]);
      expect(listMismatch(egw, list)).toEqual(Option.none());
      expect(listMismatch(egw, [...list.slice(0, 2), row(4, 'GONE', 'out', 'gone')])).toEqual(
        Option.some(
          'the pioneer list does not match the corpus: no row for 3 BR-ASI9; rows for books it lacks: 4 GONE',
        ),
      );
      expect(
        listMismatch(egw, [
          {
            ...row(1, 'DAR', 'kept', 'lifetime edition'),
            apparatus: [{ from: 'g', to: 'zz', what: '' }],
          },
          ...list.slice(1),
        ]),
      ).toEqual(
        Option.some(
          'the pioneer list does not match the corpus: no row for none; rows for books it lacks: none; apparatus ref codes the corpus lacks: 1 DAR zz',
        ),
      );
      const found = looseParagraphs(pioneer)('eternal life', 5);
      expect(found.length).toBe(1);
      expect(refsOf(pioneer)(found[0] ?? 0)).toEqual([JOHN_3_16, ROM_6_23]);
      expect(tiesReaderOf(verses, pioneer).citing([JOHN_3_16]).length).toBe(3);
    }),
  );

  it.effect('finds the nearest rows by dot product, leaving one out', () =>
    Effect.sync(() => {
      const matrix = Float32Array.from([1, 0, 0, 1, 0.7, 0.7]);
      const query = Float32Array.from([1, 0]);
      expect(nearest({ matrix, dims: 2, query, k: 2 })).toEqual([0, 2]);
      expect(nearest({ matrix, dims: 2, query, k: 2, skip: 0 })).toEqual([2, 1]);
      const states = Float32Array.from([1, 2, 3, 4, 9, 9]);
      expect([
        ...pooled({ states, mask: [1, 1, 0], row: 0, tokens: 3, width: 2, pooling: 'mean' }),
      ]).toEqual([2, 3]);
      expect([
        ...pooled({ states, mask: [1, 1, 0], row: 0, tokens: 3, width: 2, pooling: 'cls' }),
      ]).toEqual([1, 2]);
    }),
  );

  it.effect('fuses lists at weights tuned on dev and prints each cell with its count', () =>
    Effect.sync(() => {
      expect(
        fused(
          [
            [1, 2],
            [2, 3],
          ],
          [1, 1],
        ),
      ).toEqual([2, 1, 3]);
      expect(weightGrid(3, [1, 2]).length).toBe(4);
      expect(bestOn(['a', 'b'], (s) => [Number(s === 'b') + 1].map((r) => 3 - r))).toBe('b');
      const items = [
        item('d', 'q', [[45, 6, 23, 23]], 'dev'),
        item('h', 'q', [[1, 1, 1, 1]], 'held-out'),
      ];
      const leg = (name: string, d: number[], h: number[]): Listed => {
        const lists = new Map([
          ['d', d],
          ['h', h],
        ]);
        return {
          name,
          about: name,
          lists,
          ms: new Map([
            ['d', 1],
            ['h', 2],
          ]),
          ranks: new Map(items.map((i) => [i.id, rankOfKeys(lists.get(i.id) ?? [], i.spans)])),
        };
      };
      const a = leg('a', [GEN_1_1, ROM_6_23], [GEN_1_1]);
      const b = leg('b', [ROM_6_23], [JOHN_3_16, GEN_1_1]);
      const both = fusion('a+b', [a, b], items);
      expect(both.ranks.get('d')).toBe(1);
      expect(both.ms.get('h')).toBe(4);
      const lines = findLines(both, items);
      expect(lines[2]).toContain('gloss    dev       1    100 [100-100]');
      expect(lines[3]).toContain('gloss    held-out  1');
    }),
  );

  it.effect('draws a witness claim in his words, never a quote of its paragraph', () =>
    Effect.sync(() => {
      expect(
        claimOf(
          '- **12MR 219.4** — When power is allied with wickedness (Rev 13:11) it serves "the dragon" agencies.',
        ),
      ).toBe('When power is allied with wickedness it serves agencies.');
      expect([bareId('DA:130.3740'), bareId('130.3740')]).toEqual(['130.3740', '130.3740']);
      expect(
        quotes('he said the law of God stands forever', 'The law of God stands forever.'),
      ).toBe(true);
      expect(quotes('the law endures', 'The law of God stands forever.')).toBe(false);
      const resolve = (refcode: string) =>
        Option.liftPredicate(
          { paragraph: '1.2', text: 'Christ ministers in the most holy place.' },
          () => refcode === 'GC 479.3',
        );
      const files = [
        {
          path: 'packages/cli/outputs/studies/a.md',
          text: [
            '- The judgment opened when the high priest entered the inner room (GC 479.3)',
            '- Another claim about the inner room and its priest here (GC 479.3)',
            '- A claim about the furniture of the first room inside it (DAR 12.1)',
            '> "Christ ministers in the most holy place." GC 479.3',
          ].join('\n'),
        },
      ];
      const { pool, dropped } = witnessPool(files, resolve);
      expect(pool.map((w) => [w.query, w.paragraph])).toEqual([
        ['The judgment opened when the high priest entered the inner room', '1.2'],
      ]);
      expect(dropped).toEqual([
        ['a heading, quote or table row', 1],
        ['paragraph already drawn', 1],
        ['refcode outside the Ellen White scope', 1],
      ]);
    }),
  );
});
