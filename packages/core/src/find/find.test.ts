import { Database } from 'bun:sqlite';

import { BunServices } from '@effect/platform-bun';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Exit, FileSystem, Option, Path } from 'effect';

import {
  readBook,
  shownYear,
  type BookParagraph,
  type PioneerBook,
} from '../pioneer-line/index.js';
import type { Encode } from './encoder-transformers.js';
import { openIndexes } from './index-bun.js';
import { buildFind, buildPioneer, buildVerses } from './build-bun.js';
import { readerOf } from './reader-bun.js';
import { FIND_WIDTH, findIn, keyVerse, verseKey } from './rank.js';

const VOCAB = [
  'grace',
  'law',
  'faith',
  'judgment',
  'sanctuary',
  'rest',
  'sabbath',
  'light',
  'mercy',
  'kingdom',
  'cleansed',
  'covenant',
];

const RULES = [
  'lifetime edition',
  'her periodical articles, each dated',
  'a Millerite paper, its issues dated',
];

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
  const words = (count: number) => Array.from({ length: count }, () => pick(VOCAB)).join(' ');
  return { next, int, pick, words };
};

const when = <A extends object>(hit: boolean, value: A): Partial<A> => {
  if (hit) return value;
  return {};
};

const either = <A>(hit: boolean, yes: A, no: A): A => {
  if (hit) return yes;
  return no;
};

interface Fixture {
  readonly bible: Database;
  readonly egw: Database;
  readonly list: readonly PioneerBook[];
  readonly paragraphs: ReadonlyMap<number, readonly BookParagraph[]>;
}

const BOOKS = [1, 19, 23, 45, 66];

const fixture = (seed: number): Fixture => {
  const rand = random(seed);
  const bible = new Database(':memory:');
  bible.run('CREATE TABLE verses (book INT, chapter INT, verse INT, version_code TEXT, text TEXT)');
  bible.run('CREATE TABLE meta (key TEXT, value TEXT)');
  bible.run("INSERT INTO meta VALUES ('created_at', 'fixture')");
  const verse = bible.prepare('INSERT INTO verses VALUES (?, ?, ?, ?, ?)');
  const keys: number[] = [];
  for (const book of BOOKS) {
    for (let at = 1; at <= 8; at += 1) {
      verse.run(book, 1 + (at % 3), at, 'KJV', `And ${rand.words(5)} for ever.`);
      keys.push(verseKey(book, 1 + (at % 3), at));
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
  const insertBook = egw.prepare('INSERT INTO books VALUES (?, ?, ?, ?)');
  const insertPara = egw.prepare('INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?)');
  const insertRef = egw.prepare('INSERT INTO paragraph_bible_refs VALUES (?, ?, ?, ?, ?)');
  const list: PioneerBook[] = [];
  const paragraphs = new Map<number, BookParagraph[]>();
  for (let id = 1; id <= 6; id += 1) {
    const code = `B${id}`;
    const rule = rand.pick(RULES);
    const basis = rand.pick(['imprint', 'text-bound', 'series', 'none'] as const);
    const row: PioneerBook = {
      id,
      code,
      title: `Book ${id}`,
      author: rand.pick(['Uriah Smith', 'James White', 'Ellen G. White']),
      kind: 'book',
      ruling: rand.pick(['kept', 'kept', 'out', 'doubtful-out'] as const),
      rule,
      yearFrom: 'fixture',
      yearBasis: basis,
      ...when(basis === 'series', { yearRange: [1880, 1890] as const }),
      ...when(basis !== 'series', { year: 1850 + id }),
      ...when(rand.next() < 0.5, { until: '1888-06-30' }),
      ...when(rand.next() < 0.4, {
        overlap: { code: 'X', pages: [[3, 4] as const], note: 'held by X' },
      }),
      ...when(rand.next() < 0.4, {
        apparatus: [{ from: 'p1', to: 'p2', what: 'a later preface' }],
      }),
    };
    list.push(row);
    insertBook.run(id, row.author, code, row.title);
    const own: BookParagraph[] = [];
    for (let order = 1; order <= 12; order += 1) {
      const dated = rand.next() < 0.6;
      const ref = either(
        dated,
        `${code} ${rand.pick(['March', 'July'])} ${1 + rand.int(27)}, ${1880 + rand.int(15)}, page ${order}.1`,
        `${code} ${order}.1`,
      );
      const later = rand.next() < 0.1;
      const text = either(
        later,
        `[CD-ROM Editor's Note: ${rand.words(3)}.]`,
        `${rand.words(6)}${either(rand.next() < 0.2, ' [Compiled book note: added.]', '')}`,
      );
      const paragraph = { code: `p${order}`, ref, order, page: order, text };
      own.push(paragraph);
      insertPara.run(id, paragraph.code, ref, order, order, text);
      for (let cite = 0; cite < 1 + rand.int(3); cite += 1) {
        const [book, chapter, number] = keyVerse(rand.pick(keys));
        insertRef.run(id, paragraph.code, book, chapter, number);
      }
    }
    paragraphs.set(id, own);
  }
  return { bible, egw, list, paragraphs };
};

const vectorsOf = (db: Database, seed: number) => {
  const rand = random(seed);
  const count =
    db.query<{ readonly n: number }, []>('SELECT count(*) AS n FROM verses').get()?.n ?? 0;
  const matrix = Int8Array.from({ length: count * FIND_WIDTH }, () => rand.int(255) - 127);
  db.run('CREATE TABLE vectors (width INTEGER NOT NULL, data BLOB NOT NULL)');
  db.prepare('INSERT INTO vectors (width, data) VALUES (?, ?)').run(FIND_WIDTH, matrix);
};

describe('manna find', () => {
  it.effect(
    'shows only kept paragraphs, each with its shownYear, best first and no more than asked',
    () =>
      Effect.sync(() => {
        let shownCount = 0;
        let wordCount = 0;
        for (let seed = 1; seed <= 12; seed += 1) {
          const { bible, egw, list, paragraphs } = fixture(seed);
          const verses = new Database(':memory:');
          buildVerses(bible, verses);
          vectorsOf(verses, seed);
          const pioneer = new Database(':memory:');
          buildPioneer(egw, pioneer, list);
          const reader = readerOf(verses, pioneer);
          const bookOf = (id: number) => Option.fromUndefinedOr(list.find((row) => row.id === id));
          const keptRefs = new Map(
            list.map((row) => {
              const own = paragraphs.get(row.id) ?? [];
              const read = readBook(row, own);
              return [
                row.code,
                new Set(own.filter((p) => read.kept.has(p.order)).map((p) => p.ref)),
              ] as const;
            }),
          );
          const rand = random(seed * 7919);
          for (let ask = 0; ask < 15; ask += 1) {
            const limit = 1 + rand.int(15);
            const book = Option.liftPredicate(rand.pick(BOOKS), () => rand.next() < 0.3);
            const vector = Int8Array.from({ length: FIND_WIDTH }, () => rand.int(255) - 127);
            const results = findIn(
              reader,
              { query: rand.words(1 + rand.int(3)), vector, limit, book },
              bookOf,
            );
            expect(results.length <= limit).toBe(true);
            results.forEach((result, at) => {
              shownCount += result.pioneers.length;
              wordCount += result.words.length;
              expect(at === 0 || (results[at - 1]?.score ?? 0) >= result.score).toBe(true);
              if (Option.isSome(book)) expect(keyVerse(result.key)[0]).toBe(book.value);
              expect(result.pioneers.length <= 3).toBe(true);
              for (const shown of result.pioneers) {
                const row = list.find((candidate) => candidate.code === shown.code);
                expect(row?.ruling).toBe('kept');
                expect(keptRefs.get(shown.code)?.has(shown.ref)).toBe(true);
                expect(shown.year).toEqual(
                  Option.flatMap(Option.fromUndefinedOr(row), (found) =>
                    shownYear(found, shown.ref),
                  ),
                );
              }
            });
          }
        }
        expect(shownCount > 50 && wordCount > 50).toBe(true);
      }),
  );

  it.effect(
    'cites a verse a kept paragraph has in quotation marks, once, by the first of link, print and quotation',
    () =>
      Effect.sync(() => {
        const [gen, creed, just, rev, isaiah, jeremiah] = [
          verseKey(1, 6, 1),
          verseKey(1, 9, 29),
          verseKey(45, 1, 17),
          verseKey(66, 14, 12),
          verseKey(23, 45, 11),
          verseKey(24, 33, 2),
        ];
        const scripture = [
          { key: gen, text: 'And it came to pass, when men began to multiply on the earth,' },
          { key: creed, text: 'And it came to pass, after many days had been, that he died.' },
          {
            key: isaiah,
            text: 'Thus saith the LORD, the Holy One of Israel, and his Maker, Ask me of things to come',
          },
          {
            key: jeremiah,
            text: 'Thus saith the LORD the maker thereof, the LORD that formed it, to establish it;',
          },
          {
            key: just,
            text: 'For therein is the righteousness of God revealed from faith to faith: as it is written, The just shall live by faith.',
          },
          {
            key: rev,
            text: 'Here is the patience of the saints: here are they that keep the commandments of God, and the faith of Jesus.',
          },
        ];
        const REV =
          'Here is the patience of the saints; here are they that keep the commandments of God';
        const texts = [
          `The third angel cries, “${REV}, and the faith of Jesus.” Amen.`,
          'He said, “The seventh day is the Sabbath of the fourth commandment, and we keep it.”',
          'So we read, “And it came to pass,” and again, “Thus saith the Lord,” and no more.',
          `Rev. 14:12: “${REV}.”`,
          `Hear it: “${REV}.”`,
          `He wrote with no marks: ${REV}, and the faith of Jesus.`,
          'Faith is all: “The just shall live by faith.” “The just shall live by faith.”',
        ];
        const { egw, list } = fixture(3);
        egw.run("INSERT INTO books VALUES (7, 'Uriah Smith', 'B7', 'Book 7')");
        const insert = egw.prepare('INSERT INTO paragraphs VALUES (7, ?, ?, ?, ?, ?)');
        texts.forEach((text, at) => insert.run(`p${at}`, `B7 ${at}.1`, at, at, text));
        egw.run("INSERT INTO paragraph_bible_refs VALUES (7, 'p4', 66, 14, 12)");
        const row: PioneerBook = {
          id: 7,
          code: 'B7',
          title: 'Book 7',
          author: 'Uriah Smith',
          kind: 'book',
          ruling: 'kept',
          rule: 'fixture',
          yearFrom: 'fixture',
          yearBasis: 'none',
        };
        const db = new Database(':memory:');
        buildPioneer(egw, db, [...list, row], scripture);
        const cited = db
          .query<
            {
              readonly ref: string;
              readonly verse: number;
              readonly kind: string;
              readonly at: number;
            },
            []
          >(
            'SELECT p.ref, r.* FROM refs r JOIN paras p ON p.id = r.para WHERE p.book = 7 ORDER BY p.ref, r.verse',
          )
          .all();
        expect(
          cited.map(({ ref, verse, kind, at }) => [
            ref,
            verse,
            kind,
            Option.getOrElse(Option.fromNullishOr(at), () => 'whole'),
          ]),
        ).toEqual([
          ['B7 0.1', rev, 'quoted', 'The third angel cries, “'.length],
          ['B7 3.1', rev, 'printed', 'whole'],
          ['B7 4.1', rev, 'linked', 'whole'],
          ['B7 6.1', just, 'quoted', 'Faith is all: “'.length],
        ]);
      }),
  );

  it.effect(
    'reads a kept book with no linked citation by the references it prints, and every other by its links',
    () =>
      Effect.sync(() => {
        const indexed = (
          ruling: PioneerBook['ruling'],
          texts: readonly string[],
          linked: readonly number[] = [],
        ) => {
          const { egw, list } = fixture(3);
          egw.run("INSERT INTO books VALUES (7, 'Uriah Smith', 'B7', 'Book 7')");
          const insert = egw.prepare('INSERT INTO paragraphs VALUES (7, ?, ?, ?, ?, ?)');
          texts.forEach((text, at) => insert.run(`p${at}`, `B7 ${at}.1`, at, at, text));
          const link = egw.prepare('INSERT INTO paragraph_bible_refs VALUES (7, ?, 45, 1, 17)');
          for (const at of linked) link.run(`p${at}`);
          const row: PioneerBook = {
            id: 7,
            code: 'B7',
            title: 'Book 7',
            author: 'Uriah Smith',
            kind: 'book',
            ruling,
            rule: 'fixture',
            yearFrom: 'fixture',
            yearBasis: 'none',
          };
          const db = new Database(':memory:');
          buildPioneer(egw, db, [...list, row]);
          const cited = db
            .query<{ readonly book: number; readonly ref: string; readonly verse: number }, []>(
              'SELECT p.book, p.ref, r.verse FROM refs r JOIN paras p ON p.id = r.para ORDER BY 1, 2, 3',
            )
            .all();
          return {
            own: cited.filter((each) => each.book === 7).map((each) => [each.ref, each.verse]),
            others: cited.filter((each) => each.book !== 7),
            counted: db
              .query<{ readonly paragraphs: number; readonly refs: number }, []>(
                'SELECT paragraphs, refs FROM books WHERE id = 7',
              )
              .get(),
          };
        };
        const texts = [
          'The just shall live by faith. Rom. 1:17. By faith, Heb. xi. 5, 6, and Rom. 1:17 again.',
          'No verse is named here.',
          'As the fifteenth verse of the third chapter of Genesis has it.',
          'Isa. xiv. 12, 13: “How art thou fallen from heaven”',
          'The application of Rev. iii, 7, 8, to the Sanctuary.',
          'The whole of Ps. 23 is his.',
          'See page 14, and pages 3:16 of the book.',
          'He wrote on May 5, 1898, at 10:30.',
          'John 3 was the third prisoner of that name, and Mark 10, 15 cents the poorer.',
          'Brother John, 3:16 p.m., spoke; Mr. James, 12 years old, left on March 3.',
        ];
        const printed = indexed('kept', texts);
        expect(printed.own).toEqual([
          ['B7 0.1', verseKey(45, 1, 17)],
          ['B7 0.1', verseKey(58, 11, 5)],
          ['B7 0.1', verseKey(58, 11, 6)],
          ['B7 2.1', verseKey(1, 3, 15)],
          ['B7 3.1', verseKey(23, 14, 12)],
          ['B7 3.1', verseKey(23, 14, 13)],
          ['B7 4.1', verseKey(66, 3, 7)],
          ['B7 4.1', verseKey(66, 3, 8)],
        ]);
        expect(printed.counted).toEqual({ paragraphs: 4, refs: 8 });
        const linked = indexed('kept', texts, [1]);
        expect(linked.own).toEqual([['B7 1.1', verseKey(45, 1, 17)]]);
        const out = indexed('out', texts);
        expect(out.own).toEqual([]);
        expect(out.counted).toEqual({ paragraphs: 0, refs: 0 });
        expect(printed.others.length).toBeGreaterThan(0);
        expect(linked.others).toEqual(printed.others);
        expect(out.others).toEqual(printed.others);
      }),
  );

  it.effect('builds once, then does no work; a changed source makes the index stale', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const { join } = yield* Path.Path;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'find-test-' });
      const { bible, egw, list } = fixture(3);
      egw.run(
        'CREATE TABLE sync_status (book_id INT, revision TEXT, digest TEXT, paragraph_count INT, last_attempt TEXT)',
      );
      egw.run('CREATE TABLE schema_versions (name TEXT, version INT)');
      const paths = {
        dir: join(dir, 'data'),
        bible: join(dir, 'bible.db'),
        writings: join(dir, 'egw.db'),
        models: join(dir, 'models'),
      };
      bible.run(`VACUUM INTO '${paths.bible}'`);
      egw.run(`VACUUM INTO '${paths.writings}'`);
      const encode: Encode = (texts) =>
        Effect.succeed(
          texts.map((text) =>
            Float32Array.from({ length: 768 }, (_, at) => ((text.length + at) % 7) - 3),
          ),
        );
      const missing = yield* Effect.exit(openIndexes(paths));
      expect(Exit.isFailure(missing) && String(missing.cause).includes('manna find --build')).toBe(
        true,
      );
      const first = yield* buildFind(paths, Effect.succeed(encode), list);
      expect(first.map((one) => one.built)).toEqual([true, true]);
      const second = yield* buildFind(paths, Effect.succeed(encode), list);
      expect(second.map((one) => one.built)).toEqual([false, false]);
      expect(second[0]?.said).toContain('nothing to do');
      const opened = yield* openIndexes(paths);
      expect(readerOf(opened.verses, opened.pioneer).verseText(0)).toBe('');
      const changed = new Database(paths.bible);
      changed.run("UPDATE meta SET value = 'rebuilt'");
      changed.close();
      const stale = yield* Effect.exit(openIndexes(paths));
      expect(
        Exit.isFailure(stale) &&
          String(stale.cause).includes('bible.db changed') &&
          String(stale.cause).includes('manna find --build'),
      ).toBe(true);
    }).pipe(Effect.scoped, Effect.provide(BunServices.layer)),
  );

  it.effect('a corpus relinked, or given or losing a local book, makes the index stale', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const { join } = yield* Path.Path;
      const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'find-stale-' });
      const { bible, egw, list } = fixture(4);
      egw.run(
        'CREATE TABLE sync_status (book_id INT, revision TEXT, digest TEXT, paragraph_count INT, last_attempt TEXT)',
      );
      egw.run('CREATE TABLE schema_versions (name TEXT, version INT)');
      const paths = {
        dir: join(dir, 'data'),
        bible: join(dir, 'bible.db'),
        writings: join(dir, 'egw.db'),
        models: join(dir, 'models'),
      };
      bible.run(`VACUUM INTO '${paths.bible}'`);
      egw.run(`VACUUM INTO '${paths.writings}'`);
      const encode: Encode = (texts) => Effect.succeed(texts.map(() => new Float32Array(768)));
      const build = buildFind(paths, Effect.succeed(encode), list);
      const corpusRun = Effect.fn('corpusRun')(function* (sql: string) {
        const corpus = new Database(paths.writings);
        corpus.run(sql);
        corpus.close();
        const opened = yield* Effect.exit(openIndexes(paths));
        const stale = Option.match(Exit.getCause(opened), { onNone: () => '', onSome: String });
        const rebuilt = (yield* build).map((one) => one.built);
        yield* openIndexes(paths);
        return { stale, rebuilt };
      });
      yield* build;
      const current = { stale: '', rebuilt: [false, false] };
      const outdated = {
        stale: expect.stringMatching(/egw-paragraphs\.db changed[^]*manna find --build/u),
        rebuilt: [false, true],
      };
      expect(
        yield* corpusRun('CREATE TABLE link_revision (id INTEGER PRIMARY KEY, value TEXT)'),
      ).toEqual(current);
      expect(yield* corpusRun("INSERT INTO link_revision VALUES (1, 'first')")).toEqual(outdated);
      expect(yield* corpusRun("UPDATE link_revision SET value = 'second'")).toEqual(outdated);
      expect(yield* corpusRun('CREATE TABLE local_books (book_code TEXT, digest TEXT)')).toEqual(
        current,
      );
      expect(yield* corpusRun("INSERT INTO local_books VALUES ('MINE', 'sha256:a')")).toEqual(
        outdated,
      );
      expect(yield* corpusRun("UPDATE local_books SET digest = 'sha256:b'")).toEqual(outdated);
      expect(yield* corpusRun('DROP TABLE local_books')).toEqual(outdated);
    }).pipe(Effect.scoped, Effect.provide(BunServices.layer)),
  );
});
