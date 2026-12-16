import { Database } from 'bun:sqlite';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Option } from 'effect';

import { citedVerses, coCited, keyVerse, verseKey } from './cocite.ts';
import { pooled } from './embed.ts';
import type { FindItem } from './extract.ts';
import { findLines, fusion, rankOfKeys, type Listed } from './legs.ts';
import {
  buildPioneer,
  buildVerses,
  citingOf,
  looseParagraphs,
  looseVerses,
  refsOf,
  rulingLines,
} from './scratch.ts';
import { DEATHS, LINE_AUTHORS, ruling } from './pioneer-books.ts';
import { cell, interval, median, rate, reciprocal } from './stats.ts';
import { bestOn, fused, weightGrid } from './tune.ts';
import { nearest } from './vectors.ts';
import { bareId } from './witness-score.ts';
import { claimOf, quotes, witnessPool } from './witness.ts';
import { anyOf, contentWords } from './words.ts';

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
  egw.run('CREATE TABLE paragraphs (book_id INT, ref_code TEXT, content_text TEXT)');
  egw.run(
    'CREATE TABLE paragraph_bible_refs (para_book_id INT, para_ref_code TEXT, bible_book INT, bible_chapter INT, bible_verse INT)',
  );
  egw.run(
    "INSERT INTO books VALUES (1, 'Uriah Smith', 'DAR', 'Daniel and the Revelation', 'book', '', ''), (2, 'LeRoy Edwin Froom', 'PFOF1', 'Prophetic Faith', 'book', '', ''), (3, 'Ellen G. White Estate', 'BR-ASI9', 'Bible Readings', 'book', '', 'reference')",
  );
  const para = egw.prepare('INSERT INTO paragraphs VALUES (?, ?, ?)');
  para.run(1, 'a', 'The gift of eternal life is free, as love gave the Son.');
  para.run(1, 'b', 'Creation and the love of God.');
  para.run(2, 'c', 'Love gave the Son, a later author says.');
  para.run(3, 'd', 'Eternal life is the gift, says a later reading.');
  const ref = egw.prepare('INSERT INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)');
  ref.run(1, 'a', 45, 6, 23);
  ref.run(1, 'a', 43, 3, 16);
  ref.run(1, 'b', 1, 1, 1);
  ref.run(1, 'b', 43, 3, 16);
  egw.run(
    "INSERT INTO paragraph_bible_refs (para_book_id, para_ref_code, bible_book, bible_chapter) VALUES (1, 'b', 43, 3)",
  );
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
        coCited(ROM_6_23, [
          [ROM_6_23, JOHN_3_16],
          [ROM_6_23, GEN_1_1, JOHN_3_16],
        ]),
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
      expect(buildPioneer(egw, pioneer)).toEqual({ paragraphs: 2, refs: 4, books: 1 });
      expect(rulingLines(pioneer)).toEqual([
        '  excluded: by the White Estate (1 books, 1 paragraphs, 1 citations)',
        '    BR-ASI9 1/1',
        '  kept: an author on the line (1 books, 2 paragraphs, 4 citations)',
        '    DAR 2/4',
      ]);
      const found = looseParagraphs(pioneer)('eternal life', 5);
      expect(found.length).toBe(1);
      expect(refsOf(pioneer)(found[0] ?? '')).toEqual([JOHN_3_16, ROM_6_23]);
      expect(citingOf(pioneer)(JOHN_3_16).length).toBe(2);
    }),
  );

  it.effect(
    'keeps her lifetime books, articles and letters on the pioneer line, and no compilation',
    () =>
      Effect.sync(() => {
        const book = (
          author: string,
          code: string,
          type = 'book',
          subtype = '',
          section = 'egw-writings',
        ) => ({ author, code, title: code, type, subtype, section });
        const verdicts = [
          book('Ellen Gould White', 'GC'),
          book('Ellen Gould White', '5T'),
          book('Ellen Gould White', 'PH026'),
          book('Ellen Gould White', 'RH', 'periodical', 'no pagebreaks'),
          book('Ellen Gould White', '10LtMs', 'manuscript', 'LtMs'),
          book('Ellen Gould White', 'CD'),
          book('Ellen Gould White', 'Mar', 'book', 'devotional'),
          book('Ellen Gould White', 'LtsIdx'),
          book('Ellen Gould White', '10MR'),
          book('Ellen Gould White', 'LS'),
          book('Ellen G. White Estate', '365D'),
          book('LeRoy Edwin Froom', 'PFOF1'),
          book('Uriah Smith', 'DAR'),
        ].map((b) => `${b.code} ${ruling(b).verdict}`);
        expect(verdicts).toEqual([
          'GC kept',
          '5T kept',
          'PH026 kept',
          'RH kept',
          '10LtMs kept',
          'CD excluded',
          'Mar excluded',
          'LtsIdx excluded',
          '10MR doubtful',
          'LS doubtful',
          '365D excluded',
          'PFOF1 excluded',
          'DAR kept',
        ]);
      }),
  );

  it.effect("leaves out, as doubtful, every edition of its author's death year or later", () =>
    Effect.sync(() => {
      const book = (author: string, code: string, title = code) => ({
        author,
        code,
        title,
        type: 'book',
        subtype: '',
        section: 'egw-writings',
      });
      const rulings = [
        book('Uriah Smith', 'DAR'),
        book('Uriah Smith', 'DAR1909'),
        book('Uriah Smith', 'FPSDA'),
        book('Joseph Harvey Waggoner', 'FEE'),
        book('Ellet Joseph Waggoner', 'BRHC99'),
        book('Ellen Gould White', 'GW92', 'Gospel Workers (1892/1893 ed.)'),
        book('Ellen Gould White', 'GW', 'Gospel Workers (1915 ed.)'),
      ].map((b) => {
        const rule = ruling(b);
        return [`${b.code} ${rule.verdict}`, rule.detail].filter(Boolean).join(': ');
      });
      expect(rulings).toEqual([
        'DAR kept',
        'DAR1909 doubtful: edition 1909, its author died 1903',
        'FPSDA doubtful: edition 1903, its author died 1903',
        'FEE doubtful: edition 1890, its author died 1889',
        'BRHC99 kept',
        'GW92 kept',
        'GW doubtful: edition 1915, its author died 1915',
      ]);
      expect(LINE_AUTHORS.filter((author) => !DEATHS.get(author)?.source)).toEqual([]);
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
