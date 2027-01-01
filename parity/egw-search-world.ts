/* oxlint-disable no-restricted-imports -- the layout of the index, which only @manna/core writes */

import { Array as Arr, Effect, FileSystem, Path, Schedule, Schema } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import {
  DIMENSIONS,
  encodeVectorIndex,
  MODEL_FINGERPRINT,
  VectorBookRange,
  VectorManifest,
} from '../packages/core/src/search/vector-index.ts';
import { SCHEMA } from './egw-read-store.ts';
import { makeModel } from './egw-vectors-world.ts';
import { makeStore } from './fixtures.ts';
import { generator, type World } from './suite.ts';

const quoted = (value: string) => `'${value.replaceAll("'", "''")}'`;
const orNull = (value: string) => {
  if (value === '') return 'NULL';
  return quoted(value);
};

/** Two words that are in more than half of the paragraphs. */
export const TIED = ['the', 'and'];

/** One of two texts. */
const either = (first: boolean, one: string, other: string) => {
  if (first) return one;
  return other;
};

const WHITE = 'Ellen Gould White';
const ESTATE = 'Ellen G. White Estate';

/** Books of every kind that a search sees or leaves out: by their author, their
 *  type and their subtype, and which file of vectors they are in. Two share a code. */
const BOOKS = [
  { id: 1, code: 'GC', author: WHITE, type: 'book', subtype: '', part: 'vectors' },
  { id: 2, code: 'GCM', author: WHITE, type: 'book', subtype: 'ModernEnglish', part: 'vectors' },
  { id: 3, code: 'Ev', author: WHITE, type: '', subtype: 'devotional', part: 'vectors' },
  { id: 4, code: 'EST', author: ESTATE, type: 'topicalindex', subtype: '', part: 'vectors' },
  { id: 5, code: 'DAR', author: 'Uriah Smith', type: 'book', subtype: '', part: 'library' },
  { id: 6, code: 'RH', author: 'James White', type: 'periodical', subtype: '', part: 'library' },
  { id: 7, code: 'KJV', author: 'Bible', type: 'bible', subtype: '', part: 'reference' },
  {
    id: 8,
    code: 'DICT',
    author: 'William Smith',
    type: 'dictionary',
    subtype: '',
    part: 'reference',
  },
  { id: 9, code: 'TWO', author: WHITE, type: 'book', subtype: '', part: 'vectors' },
  { id: 10, code: 'two', author: 'J. N. Andrews', type: 'book', subtype: '', part: 'library' },
] as const;

const WORDS =
  'the and of to that in he shall unto his lord they be not with it all law grace sanctuary cleansed judgment beast patience saints faith\'s well-known café 漢字 😀 "quoted"'.split(
    ' ',
  );

/** Headings of chapters and of back matter, and what only reads like one. */
const TITLES = [
  'The Sanctuary',
  'Law and Grace',
  'Appendix A: Judgment of the Beast',
  'Scriptural Index of Grace',
  'Notes',
  'Contents of the Ark',
  'General Index.',
  'The Patience of the Saints',
  'List of Illustrations of the Sanctuary',
  'Appendicitis and the Law',
  'Bibliography of Grace',
  'Appendix—Cleansed',
] as const;

const jsonOf = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** A store's rows for a seed, and its paragraphs' names by file of vectors. */
export const corpusOf = (seed: number) => {
  const { next, pick } = generator(seed);
  /** The first words are the commonest, and none is in half of the paragraphs:
   *  such words weigh the same, and a tie falls by the last bit of a score
   *  (ergo/search/DIFFERENCES.md). */
  const written = (words: number) =>
    Array.from({ length: words }, () => {
      const at = Math.min(next() % WORDS.length, next() % WORDS.length);
      return WORDS[at] ?? '';
    }).join(' ');
  const [title, ...titles] = TITLES;
  const names: Array<{ readonly part: string; readonly name: string }> = [];
  const rows = BOOKS.flatMap((book) =>
    Array.from({ length: 36 }, (_, order) => {
      const heading = order === 0 || next() % 7 === 0;
      const { nodes, words } = (() => {
        if (heading) {
          const text = pick(title, ...titles);
          return { nodes: [{ _tag: 'Text', text }], words: text };
        }
        const [text, emphasis] = [written(1 + (next() % 30)), written(next() % 4)];
        if (next() % 9 === 0) return { nodes: [], words: `${text} grace` };
        const children = [{ _tag: 'Text', text: emphasis }];
        return {
          nodes: [{ _tag: 'Text', text }, { _tag: 'LineBreak' }, { _tag: 'Emphasis', children }],
          words: `${text} ${emphasis}`,
        };
      })();
      const reference = `${String(1 + Math.floor(order / 4))}.${String(order % 4)}`;
      const para = either(next() % 12 === 0, '', quoted(`${String(book.id)}.${String(order)}`));
      const short = either(next() % 12 === 0, '', `${book.code} ${reference}`);
      const raw = either(para.length > 2, para.slice(1, -1), `#r${String(order)}`);
      names.push({ part: book.part, name: `${book.code}:${raw}` });
      const element = (() => {
        if (heading) return pick('h1', 'h2', 'h3', 'h4', 'h5', 'H2');
        return 'p';
      })();
      const values = [
        String(book.id),
        quoted(`r${String(order)}`),
        either(para === '', 'NULL', para),
        orNull(short),
        quoted(jsonOf(nodes)),
        quoted(words),
        String(order + 1),
        quoted(element),
        orNull(pick('', '', '', 'date', 'Salutation', 'poem')),
        String(Number(heading)),
      ];
      return `(${values.join(', ')}, '', '')`;
    }),
  );
  const books = BOOKS.map(
    (book) =>
      `(${String(book.id)}, ${quoted(book.code)}, ${quoted(`The Title of ${book.code}`)}, ${quoted(book.author)}, 36, '', ${orNull(book.type)}, ${orNull(book.subtype)})`,
  );
  const sql = [
    'PRAGMA foreign_keys = OFF; PRAGMA journal_mode = DELETE; BEGIN;',
    SCHEMA,
    "INSERT INTO schema_versions VALUES ('egw_paragraphs', 3);",
    `INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at, book_type, book_subtype) VALUES ${books.join(',\n')};`,
    ...Arr.chunksOf(rows, 200).map(
      (some) =>
        `INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text, puborder, element_type, element_subtype, is_chapter_heading, created_at, updated_at) VALUES ${some.join(',\n')};`,
    ),
    'COMMIT;',
  ].join('\n');
  return { sql, names };
};

/** Makes `file`, the index of the paragraphs named, with vectors no model made. */
const makeIndex = Effect.fn('makeIndex')(function* (
  file: string,
  paragraphs: ReadonlyArray<string>,
  seed: number,
  fingerprint: string = MODEL_FINGERPRINT,
) {
  const fs = yield* FileSystem.FileSystem;
  const { next } = generator(seed);
  const codes = Arr.dedupe(paragraphs.map((name) => name.slice(0, name.indexOf(':'))));
  const books = codes.map((bookCode) => {
    const at = (name: string) => name.startsWith(`${bookCode}:`);
    return VectorBookRange.make({
      bookCode,
      offset: paragraphs.findIndex(at),
      count: paragraphs.filter(at).length,
    });
  });
  const vectors = Int8Array.from(
    { length: paragraphs.length * DIMENSIONS },
    () => ((next() >>> 8) % 255) - 127,
  );
  const manifest = VectorManifest.make({ books, paragraphIds: paragraphs });
  yield* fs.writeFile(file, new Uint8Array(encodeVectorIndex({ fingerprint, manifest, vectors })));
});

const NAMES = `
CREATE TABLE topics (id TEXT PRIMARY KEY, name TEXT NOT NULL, alternative_names TEXT NOT NULL);
INSERT INTO topics VALUES ('grace', 'GRACE', '[]'), ('law', 'LAW', '["GRACE OF LAW"]'),
  ('beast', 'BEAST', '[]'), ('sanctuary', 'SANCTUARY', '[]'), ('patience', 'PATIENCE', '["GRACE"]'),
  ('saints', 'SAINTS', '["GRACE"]'), ('zeal', 'ZEAL', '["GRACE"]'), ('faith', 'FAITH', '["GRACE"]');`;

const pagesOf = (major: string) => `
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT INTO meta VALUES ('schema_major', '${major}');
CREATE TABLE topics (slug TEXT PRIMARY KEY, title TEXT NOT NULL, thesis_ast TEXT NOT NULL, body_ast TEXT NOT NULL, position INTEGER NOT NULL);
INSERT INTO topics VALUES ('the-law', 'The Law of Grace', '[]', '[]', 2),
  ('grace', 'Saving Grace', '[]', '[]', 1), ('mark-of-the-beast', 'The Mark', '[]', '[]', 3);`;

/** What each home holds beside the store of the writings. `other` is of another
 *  model and of later topics, `cut` has a file of vectors that ends too soon. */
const HOMES = {
  home: { parts: ['vectors', 'library', 'reference'], topics: '1', names: true },
  'homes/bare': { parts: [], topics: '', names: false },
  'homes/other': { parts: ['vectors'], topics: '2', names: true },
  'homes/cut': { parts: ['vectors', 'library'], topics: 'one', names: true },
  'homes/white': { parts: ['vectors'], topics: '', names: true },
  'homes/asked': { parts: ['vectors', 'library'], topics: '', names: true },
  'homes/retired': { parts: ['vectors'], topics: '', names: true },
} as const;

const fileOf = (part: string) => {
  if (part === 'vectors') return 'vectors.bvi';
  return `vectors.${part}.bvi`;
};

const daemon = Effect.fn('daemon')(function* (world: World, home: string, fingerprint: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const folder = path.join(world.dir, home);
  yield* spawner.spawn(
    ChildProcess.make(
      process.execPath,
      [path.join(import.meta.dir, 'egw-search-daemon.ts'), fingerprint],
      {
        cwd: folder,
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'ignore',
        forceKillAfter: '5 seconds',
      },
    ),
  );
  yield* fs
    .stat(path.join(folder, '.bible/search-daemon.sock'))
    .pipe(Effect.retry({ schedule: Schedule.spaced('20 millis'), times: 500 }));
});

/** The homes, the small model in `models`, and the two stand-in daemons: this
 *  manna's and another's. */
export const makeHomes = Effect.fn('makeHomes')(function* (world: World) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const corpus = corpusOf(42);
  yield* makeModel(world, 'models');
  yield* Effect.forEach(Object.entries(HOMES), ([home, { parts, topics, names }]) =>
    Effect.gen(function* () {
      const folder = path.join(world.dir, home, '.bible');
      yield* makeStore(world, { file: `${home}/.bible/egw-paragraphs.db`, sql: corpus.sql });
      if (names) yield* makeStore(world, { file: `${home}/.bible/bible.db`, sql: NAMES });
      if (topics !== '')
        yield* makeStore(world, { file: `${home}/.bible/topics.db`, sql: pagesOf(topics) });
      yield* Effect.forEach(parts, (part, at) => {
        const held = corpus.names.filter((each) => each.part === part).map((each) => each.name);
        const print = either(home === 'homes/other', 'another model', MODEL_FINGERPRINT);
        return makeIndex(path.join(folder, fileOf(part)), held, at + 1, print);
      });
    }),
  );
  yield* fs.truncate(path.join(world.dir, 'homes/cut/.bible/vectors.library.bvi'), 9000);
  yield* daemon(world, 'homes/asked', `${MODEL_FINGERPRINT}+wire.2`);
  yield* daemon(world, 'homes/retired', 'another model+wire.1');
  return { BIBLE_MODEL_CACHE: path.join(world.dir, 'models') };
});
