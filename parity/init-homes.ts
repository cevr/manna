import { Effect, FileSystem, Option, Path, Record } from 'effect';

import { INDEX_TABLES } from '@manna/core/hymnal';
import { makeStore } from './fixtures.ts';
import { replaying, REQUESTS, type Answer } from './sabbath-school-replay.ts';
import { BIBLE, makeWebster } from './shipped-stores.ts';
import { generator, step, type Step, type Suite, type World } from './suite.ts';
import { PAGE, provenance, topicStores } from './topic-stores.ts';

const HYMNS = 'CREATE TABLE hymns (id INTEGER PRIMARY KEY);';
const INDEXED = HYMNS + INDEX_TABLES.map((name) => `CREATE TABLE ${name} (x);`).join('');

const numbered = (name: string) => provenance(`${name}-release`, `${name}-4`, '4');

/** What a store may be when `manna init` starts, as the SQL that makes it. Of
 *  topics it is over the empty store, of Webster over the whole one. */
const STORES = {
  bible: {
    numbered: BIBLE + numbered('bible'),
    unnumbered: BIBLE + provenance('bible-release', 'db-v1'),
    ...Record.map(
      {
        bookless: 'DELETE FROM books WHERE id = 7',
        verseless: 'DELETE FROM verses WHERE id = 31102',
        strongless: 'DELETE FROM strongs',
        openless: "DELETE FROM cross_refs WHERE source = 'openbible'",
        tskeless: "DELETE FROM cross_refs WHERE source = 'tske'",
        marginless: 'DELETE FROM margin_notes',
        topicless: 'DELETE FROM topics',
        unproved: "DELETE FROM meta WHERE key = 'corpus_digest'",
      },
      (sql) => `${BIBLE}${numbered('bible')}${sql};`,
    ),
  },
  topics: {
    numbered: PAGE + numbered('topics'),
    unnumbered: PAGE + provenance('workspace', 'topics-3'),
    unstamped: PAGE,
    empty: 'DELETE FROM topics;',
  },
  webster: {
    whole: '',
    numbered: numbered('webster'),
    unnumbered: provenance('packaged-webster', "it''s"),
    old: "UPDATE meta SET value = '1829' WHERE key = 'edition';",
    other: "UPDATE meta SET value = value || '.' WHERE key = 'notice';",
    blank: "UPDATE entries SET source_html = ' ' WHERE id = 900;",
    reworded: "UPDATE entries SET definition = definition || '.' WHERE id = 62391;",
    rekeyed: 'UPDATE entries SET key = upper(key) WHERE id = 900;',
    skipping: 'UPDATE entries SET id = 70000 WHERE id = 62391;',
    fewer: 'DELETE FROM entries WHERE id = 62391;',
    thrice: "UPDATE entries SET headword = 'love', key = 'love' WHERE id = 62391;",
    unfound: "INSERT INTO entries_fts (entries_fts) VALUES ('delete-all');",
    stale: "UPDATE entries_fts SET headword = 'changed' WHERE rowid = 900;",
  },
  hymnal: {
    indexed: INDEXED,
    unindexed: HYMNS,
    partly: INDEXED + 'DROP TABLE index_tunes;',
    none: 'CREATE TABLE other (x);',
  },
};

type Corpus = keyof typeof STORES;
const CORPORA = ['bible', 'topics', 'webster', 'hymnal'] as const satisfies ReadonlyArray<Corpus>;

/** A home's stores by name: one of STORES, `text` for a file that is no store,
 *  `orphan` for a log with no store, and a name with `+` for one whose last
 *  writes are in a log. */
export type Home = Readonly<{ [name in Corpus | 'egw-paragraphs']?: string }>;

let census: Option.Option<Uint8Array> = Option.none();

/** The whole dictionary, made once in a process. */
const webster = Effect.fn('webster')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  if (Option.isNone(census)) {
    yield* Effect.sync(() => makeWebster(file));
    census = Option.some(yield* fs.readFile(file));
  }
  yield* fs.writeFile(file, Option.getOrThrow(census));
});

/** When every store of a world was written: a local file's revision tells it. */
const WRITTEN = 1_767_225_600.1239;

const put = Effect.fn('put')(function* (
  world: World,
  file: string,
  corpus: Corpus | 'egw-paragraphs',
  kind: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const target = path.join(world.dir, file);
  yield* fs.makeDirectory(path.dirname(target), { recursive: true });
  if (kind === 'orphan') return yield* fs.writeFileString(`${target}-wal`, 'writes');
  if (kind === 'text' || corpus === 'egw-paragraphs')
    return yield* fs.writeFileString(target, 'no store\n');
  const live = kind.endsWith('+');
  const sql = new Map(Object.entries<string>(STORES[corpus])).get(kind.replace('+', '')) ?? '';
  const last = `PRAGMA journal_mode = WAL; ${sql}`;
  const made = Option.getOrElse(
    Option.liftPredicate(last, () => live),
    () => `SELECT 1; ${sql}`,
  );
  if (corpus === 'topics')
    yield* topicStores(
      world,
      { [file]: made },
      [file].filter(() => live),
    );
  else if (corpus === 'webster') {
    yield* webster(path.join(world.dir, 'webster-whole.db'));
    yield* makeStore(world, { file, from: 'webster-whole.db', sql: made, live });
  } else yield* makeStore(world, { file, sql: made, live });
  yield* fs.utimes(target, WRITTEN, WRITTEN);
});

const HYMNAL_URL = 'https://raw.githubusercontent.com/cevr/manna/main/packages/core/data/hymnal.db';

const init = (home: string, ...flags: ReadonlyArray<string>): Step => ({
  ...step('init', ...flags),
  env: { HOME: `$WORLD/homes/${home}` },
});

const SEEDS = [42, 7];

/** Homes drawn by a seed, with what is run in each. */
const drawn = (seed: number, count: number) => {
  const g = generator(seed);
  return Array.from({ length: count }, (_, n) => {
    const topics = g.pick('', 'numbered', 'unnumbered', 'empty', 'text', 'unnumbered+', 'orphan');
    const hymnal = g.pick('', 'indexed', 'unindexed', 'partly', 'none', 'text', 'unindexed+');
    const home: Home = {
      bible: 'numbered',
      webster: g.pick('text', 'numbered', ''),
      topics,
      hymnal,
      'egw-paragraphs': g.pick('', 'text'),
    };
    const flags = g.pick<ReadonlyArray<ReadonlyArray<string>>>(
      [[], ['--force']],
      [['--force'], []],
      [['--force'], ['--force']],
    );
    return { name: `seed-${seed}-${n}`, home, flags };
  });
};

/** `manna init` over these homes, with files of the checkout in the working
 *  directory (`shipped`), and what a server on this machine has in place of
 *  GitHub. The release of the Scriptures is never there: its digest is part of the
 *  program, and the file is not part of the repository. */
export const initSuite = (input: {
  readonly homes: Readonly<{ [name: string]: Home }>;
  /** The homes that a second run with `--force` follows the first in. */
  readonly forced: ReadonlyArray<string>;
  readonly shipped: Home;
  readonly hymnal: string;
  readonly answer?: Answer;
  readonly drawn: number;
}): Suite => {
  const all = SEEDS.flatMap((seed) => drawn(seed, input.drawn));
  return {
    stores: {},
    bare: true,
    setup: (world, session) =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const homes = [
          ...Object.entries(input.homes),
          ...all.map(({ name, home }) => [name, home] as const),
        ];
        yield* Effect.forEach(homes, ([name, home]) =>
          Effect.forEach([...CORPORA, 'egw-paragraphs' as const], (corpus) => {
            const kind = home[corpus] ?? '';
            if (kind === '') return Effect.void;
            return put(world, `homes/${name}/.bible/${corpus}.db`, corpus, kind);
          }),
        );
        yield* Effect.forEach(['topics', 'webster'] as const, (corpus) => {
          const kind = input.shipped[corpus] ?? '';
          if (kind === '') return Effect.void;
          return put(world, `work/packages/core/data/${corpus}.db`, corpus, kind);
        });
        yield* fs.makeDirectory(path.join(world.dir, 'homes/linked/.bible'), { recursive: true });
        yield* fs.symlink(
          path.join(world.dir, 'homes/away/.bible/topics.db'),
          path.join(world.dir, 'homes/linked/.bible/topics.db'),
        );
        yield* put(world, 'pages/hymnal.db', 'hymnal', input.hymnal);
        const body = yield* fs.readFile(path.join(world.dir, 'pages/hymnal.db'));
        return yield* replaying({
          [HYMNAL_URL]: { body, ...input.answer },
          'https://github.com/*': { status: '404 Not Found' },
        })(world, session);
      }),
    mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
    sessions: (seed) => {
      const own = all.filter(({ name }) => name.startsWith(`seed-${seed}-`));
      const names = [...Object.keys(input.homes), ...own.map(({ name }) => name)];
      return [
        {
          name: 'init',
          steps: [
            ...Object.keys(input.homes).flatMap((name) => [
              init(name),
              ...[init(name, '--force')].filter(() => input.forced.includes(name)),
            ]),
            ...own.flatMap(({ name, flags }) => flags.map((each) => init(name, ...each))),
          ].map((each) => ({ ...each, fails: true })),
          digests: names.flatMap((name) =>
            CORPORA.flatMap((corpus) =>
              ['.building', '.building-wal', '.provenance.json', ''].map(
                (tail) => `homes/${name}/.bible/${corpus}.db${tail}`,
              ),
            ),
          ),
          watch: [REQUESTS],
        },
      ];
    },
  };
};
