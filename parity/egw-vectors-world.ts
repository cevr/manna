/* oxlint-disable no-restricted-imports -- the layout of the index, which only @manna/core writes */

import { Array as Arr, Effect, FileSystem, Path } from 'effect';

import {
  DIMENSIONS,
  encodeVectorIndex,
  MODEL_FINGERPRINT,
  VectorBookRange,
  VectorManifest,
} from '../packages/core/src/search/vector-index.ts';
import { SCHEMA } from './egw-read-store.ts';
import { smallModel } from './egw-vectors-model.ts';
import { makeStore } from './fixtures.ts';
import { generator, type World } from './suite.ts';

/** How large a corpus is, and which of its two editions: the second is the first
 *  after some of its books were changed. */
export interface Corpus {
  readonly seed: number;
  readonly books: number;
  readonly paragraphs: number;
  readonly second?: boolean;
}

const quoted = (value: string) => `'${value.replaceAll("'", "''")}'`;

/** Books that stand in each tier and each part, by what decides it: a number of
 *  the pioneer line's kept books, the KJV's, a local book's code, a type and an author. */
const PLACED = [
  { id: 3, code: 'ExV', author: 'Ellen Gould White', type: 'book' },
  { id: 1, code: 'CME', author: 'Ellen Gould White', type: 'book' },
  { id: 1965, code: 'KJV', author: 'Bible', type: 'bible' },
  { id: 9001, code: 'OWN', author: 'A Local Author', type: 'dictionary' },
  { id: 9002, code: 'TWICE', author: 'Uriah Smith', type: 'book' },
  { id: 9003, code: 'TWICE', author: 'James White', type: 'periodical' },
  { id: 9004, code: 'DICT', author: 'William Smith', type: 'dictionary' },
  { id: 9005, code: 'INDEX', author: 'Ellen G. White Estate', type: 'topicalindex' },
  { id: 9006, code: 'EST', author: 'Ellen G. White Estate', type: 'book' },
  { id: 9007, code: 'ODD "é" \\', author: 'J. N. Andrews', type: 'pamphlet' },
  { id: 9008, code: '\u{1F600}', author: 'J. N. Andrews', type: 'NULL' },
  { id: 9009, code: '\uFB01', author: 'J. N. Andrews', type: 'scriptindex' },
  { id: 9010, code: 'EMPTY', author: 'J. N. Andrews', type: 'book' },
] as const;

const WORDS =
  'the and of to that in he shall unto for his lord they be is him not them with it all thou was law grace sanctuary cleansed judgment beast patience saints café 漢字 😀'.split(
    ' ',
  );

/** Texts no store should hold and some do: none, white space of JavaScript's kind
 *  alone and around a text, an entity, a text that holds a line, and one so long
 *  that the model reads its beginning. */
const ODD = [
  '',
  ' \u00a0\ufeff\t',
  '\u3000 at the edges \u2028',
  '\u0085 not white space \u0085',
  'two\nlines',
  'a',
  'word '.repeat(900),
  'length '.repeat(2400),
] as const;

/** The rows of a corpus as an install holds them. */
const corpusOf = ({ seed, books, paragraphs, second = false }: Corpus) => {
  const { next, pick } = generator(seed);
  const [first = 'the', ...rest] = WORDS;
  const written = (words: number) =>
    Array.from({ length: words }, () => pick(first, ...rest)).join(' ');
  const shared = Array.from({ length: 12 }, () => written(9));
  const [common = '', ...others] = shared;
  const more = Array.from({ length: Math.max(0, books - PLACED.length) }, (_, at) => ({
    id: 10_000 + at,
    code: `BK${String(at)}`,
    author: pick('Uriah Smith', 'Ellen Gould White', 'J. N. Andrews', 'Ellen G. White Estate'),
    type: pick('book', 'periodical', 'manuscript', 'dictionary'),
  }));
  const rows = [...PLACED, ...more].slice(0, Math.max(books, PLACED.length)).flatMap((book) => {
    const type = quoted(book.type).replace("'NULL'", 'NULL');
    const lines = [
      `(${String(book.id)}, ${quoted(book.code)}, 'A Title', ${quoted(book.author)}, 0, '', ${type})`,
    ];
    if (book.code === 'EMPTY') return [{ book: lines, paragraphs: [] }];
    const own = Array.from({ length: paragraphs }, (_, at) => {
      const text = (() => {
        const kind = next() % 10;
        if (kind === 0) return pick(common, ...others);
        if (kind === 1 && at < 40) return pick(...ODD);
        return written(1 + (next() % 60));
      })();
      const id = String(at + 1);
      let paraId = quoted(`${String(book.id)}.${id}`);
      if (next() % 50 === 0) paraId = pick('NULL', "''");
      let short = quoted(`${book.code} ${id}`);
      if (next() % 50 === 0) short = pick('NULL', "''");
      const changed = next() % 40 === 0;
      let shown = text;
      if (changed && second) shown = `${text} changed`;
      let updated = '2020-01-01T00:00:00.000Z';
      if (changed) updated = '2999-01-01T00:00:00.000Z';
      return `(${String(book.id)}, ${quoted(`r${id}`)}, ${paraId}, ${short}, '[]', ${quoted(shown)}, ${String(paragraphs - at)}, 0, '', '${updated}')`;
    });
    return [{ book: lines, paragraphs: own }];
  });
  const names = [...PLACED, ...more].flatMap(({ code, id }) =>
    Array.from({ length: paragraphs }, (_, at) => `${code}:${String(id)}.${String(at + 1)}`),
  );
  const into = (table: string, values: ReadonlyArray<string>) =>
    Arr.chunksOf(values, 500).map((some) => `INSERT INTO ${table} VALUES ${some.join(',\n')};`);
  const sql = [
    'PRAGMA foreign_keys = OFF; PRAGMA journal_mode = DELETE; BEGIN;',
    SCHEMA,
    "INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);",
    "INSERT INTO local_books VALUES (9001, 'OWN', '', 1850, '', '', '', '');",
    ...into(
      'books (book_id, book_code, book_title, book_author, paragraph_count, created_at, book_type)',
      rows.flatMap((row) => row.book),
    ),
    ...into(
      'paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text, puborder, is_chapter_heading, created_at, updated_at)',
      rows.flatMap((row) => row.paragraphs),
    ),
    'COMMIT;',
  ].join('\n');
  return { sql, names };
};

/** Makes a corpus at `file`, under the world's folder. */
export const makeCorpus = (world: World, file: string, corpus: Corpus) =>
  makeStore(world, { file, sql: corpusOf(corpus).sql });

/** Makes the index of Ellen White's books in `folder` as another build left it:
 *  vectors that no model made, for most paragraphs of `corpus` and some it lacks. */
export const makeIndex = Effect.fn('makeIndex')(function* (
  world: World,
  folder: string,
  corpus: Corpus,
  fingerprint: string = MODEL_FINGERPRINT,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const { next } = generator(corpus.seed + 1);
  const paragraphIds = corpusOf(corpus).names.filter(() => next() % 5 !== 0);
  paragraphIds.push('GONE:1.1');
  const bytes = encodeVectorIndex({
    fingerprint,
    manifest: VectorManifest.make({
      books: [VectorBookRange.make({ bookCode: 'ALL', offset: 0, count: paragraphIds.length })],
      paragraphIds,
    }),
    vectors: Int8Array.from(
      { length: paragraphIds.length * DIMENSIONS },
      () => (next() >>> 8) % 127,
    ),
  });
  yield* fs.makeDirectory(path.join(world.dir, folder), { recursive: true });
  yield* fs.writeFile(path.join(world.dir, folder, 'vectors.bvi'), new Uint8Array(bytes));
});

/** Makes the small model at `folder`, under the world's folder, as a cache of
 *  models holds it. Its tokenizer is the one the tests of `ergo/embed` read. */
export const makeModel = Effect.fn('makeModel')(function* (
  world: World,
  folder: string,
  ofBatch = true,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const model = path.join(world.dir, folder, 'onnx-community/embeddinggemma-300m-ONNX');
  yield* fs.makeDirectory(path.join(model, 'onnx'), { recursive: true });
  yield* fs.copyFile(
    path.join(import.meta.dir, '../ergo/embed/testdata/tokenizer.json'),
    path.join(model, 'tokenizer.json'),
  );
  yield* fs.writeFileString(
    path.join(model, 'config.json'),
    '{"model_type":"gemma3_text","transformers.js_config":{"use_external_data_format":{"model.onnx":true}}}',
  );
  yield* fs.writeFileString(path.join(model, 'onnx/model.onnx_data'), '');
  yield* fs.writeFileString(
    path.join(model, 'tokenizer_config.json'),
    '{"tokenizer_class":"GemmaTokenizer","pad_token":"<pad>","padding_side":"right"}',
  );
  yield* fs.writeFile(
    path.join(model, 'onnx/model.onnx'),
    smallModel(400, generator(300).next, ofBatch),
  );
});
