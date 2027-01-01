import { Effect, Option, Schema } from 'effect';

import { linked, TEXTS } from '../egw-citations.ts';
import { makeEndless, makeOdd, STRUCK } from '../egw-odd-stores.ts';
import { bookRow, makeWritings, paragraphRow } from '../egw-writers-store.ts';
import type { StoredNode } from '../html.ts';
import { generator, type Session, type Step, type Suite } from '../suite.ts';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
type Generator = ReturnType<typeof generator>;

const STORE = 'home/library.db';
const BARE = 'home/bare.db';

const text = (value: string): StoredNode => ({ _tag: 'Text', text: value });
const link = (title: string, ...children: ReadonlyArray<StoredNode>): StoredNode => ({
  _tag: 'ScriptureRef',
  title,
  dataLink: '1965.1',
  children,
});
const strong = (...children: ReadonlyArray<StoredNode>): StoredNode => ({
  _tag: 'Unknown',
  tag: 'strong',
  className: '',
  children,
});

/** A generated paragraph's tree: links among text, at any depth. */
const tree = (g: Generator): ReadonlyArray<StoredNode> => {
  const pieces = Array.from({ length: (g.next() % 4) + 1 }, (): ReadonlyArray<StoredNode> => {
    const { title, printed, before, after } = linked(g);
    const half = Math.floor(printed.length / 2);
    const cited = g.pick(
      link(title, text(printed)),
      link(title, text(printed)),
      link(title, text(printed.slice(0, half)), {
        _tag: 'Emphasis',
        children: [text(printed.slice(half))],
      }),
    );
    return g.pick<ReadonlyArray<StoredNode>>(
      [text(before), cited, text(after)],
      [strong(cited), text(after)],
      [text(' '), strong(text(before), cited), { _tag: 'LineBreak' }, text(after)],
      [
        { _tag: 'Emphasis', children: [cited, text(after)] },
        { _tag: 'PageBreak', page: 7 },
      ],
      [{ _tag: 'BookRef', title, dataLink: '1.1', children: [text(before), cited] }, text(after)],
      [{ _tag: 'Comment', children: [text(before)] }, cited, cited, text(after)],
    );
  });
  return pieces.flat();
};

/** One paragraph for each text of the original's tests, as a link's own words and
 *  as the words after one. */
const everyText = (book: number, code: string): ReadonlyArray<string> =>
  TEXTS.linked.flatMap((each, at) => [
    paragraphRow(
      book,
      code,
      at * 2 + 1,
      encodeJson([text('In '), link('Daniel 8:13', text(each)), text('. So.')]),
    ),
    paragraphRow(
      book,
      code,
      at * 2 + 2,
      encodeJson([strong(link(each, text('verses 4, 9, 14'))), text(` ${each}`)]),
    ),
  ]);

const BOOKS = [
  [500, 'GC'],
  [501, '1BC'],
  [502, '7BC'],
  [503, '1BC'],
  [504, 'NEW'],
] as const;

/** Books of generated paragraphs, with links that the store has wrong. */
const generated = (seed: number): ReadonlyArray<string> =>
  BOOKS.flatMap(([book, code], at) => {
    const g = generator(seed * 10 + at);
    return [
      bookRow(book, code, `Book ${String(9 - at)}`, g.pick('A', 'B')),
      ...Array.from({ length: 60 }, (_, order) =>
        paragraphRow(
          book,
          code,
          order + 1,
          encodeJson(tree(g)),
          g.pick('p', 'p', 'p', 'p', 'h3', 'H2', 'blockquote'),
        ),
      ),
      `INSERT INTO paragraph_bible_refs VALUES (${book}, '${book}.1', 1, 1, 1), (${book}, '${book}.2', 9, 9, NULL);`,
    ];
  });

const relink = (file: string, ...codes: ReadonlyArray<string>): Step => ({
  args: ['egw', 'relink', ...codes],
  env: { EGW_PARAGRAPH_DB: `../${file}` },
});
const on = (name: string, file: string, ...steps: ReadonlyArray<Step>): Session => ({
  name,
  steps,
  databases: [file],
});

const seedOf = (session: string): Option.Option<number> =>
  Option.filter(Option.some(Number(session.split(' ').at(-1))), Number.isInteger);

/** `manna egw relink`: the links that it reads from the paragraphs in the store. */
export const suite: Suite = {
  stores: { BIBLE_DB_PATH: 'packages/core/data/bible.db' },
  setup: (world, session) =>
    Effect.gen(function* () {
      const books = Option.match(seedOf(session), { onNone: () => [], onSome: generated });
      const sql = [
        ...books,
        bookRow(510, 'ALL', 'Every Text'),
        ...everyText(510, 'ALL'),
        bookRow(511, '3BC', 'Every Text of a Volume'),
        ...everyText(511, '3BC'),
        bookRow(512, 'None', 'No Paragraph'),
      ];
      yield* makeWritings(world, { file: STORE, sql });
      yield* makeWritings(world, { file: BARE, sql, bare: true });
      yield* makeWritings(world, {
        file: 'home/broken.db',
        bare: true,
        sql: [
          bookRow(520, 'OK', 'Fine'),
          paragraphRow(520, 'OK', 1, encodeJson([link('John 3:16', text('John 3:16'))])),
          bookRow(521, 'BAD', 'Broken', 'Z'),
          paragraphRow(521, 'BAD', 1, '[{"_tag":"Nothing"}]'),
        ],
      });
      yield* makeEndless(world, {
        file: 'home/slow.db',
        when: 'AFTER INSERT ON paragraph_bible_refs WHEN new.bible_verse = 17',
        sql: [
          bookRow(530, 'SLOW', 'Slow'),
          paragraphRow(
            530,
            'SLOW',
            1,
            encodeJson([
              link('John 3:16', text('John 3:16')),
              link('John 3:17', text('John 3:17')),
            ]),
          ),
          "INSERT INTO paragraph_bible_refs VALUES (530, '530.1', 1, 1, 1);",
        ],
      });
      yield* makeOdd(world);
      return {};
    }),
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: (seed) => [
    on('every text', STORE, relink(STORE, 'all', '3bc'), relink(STORE, 'ALL')),
    on('every text, without the KJV', BARE, relink(BARE)),
    on(
      'names',
      STORE,
      relink(STORE, 'none'),
      relink(STORE, 'nothing'),
      relink(STORE, 'KJV', 'nothing', 'none', 'NONE'),
    ),
    on('a broken paragraph', 'home/broken.db', { ...relink('home/broken.db'), fails: true }),
    on('a new store', 'home/new/made.db', relink('home/new/made.db')),
    on('an older layout', 'home/older.db', relink('home/older.db')),
    {
      name: 'not a store',
      trees: ['home/odd'],
      steps: [{ ...relink('home/odd/text.db'), fails: true }],
    },
    on('another store', 'home/odd/other.db', relink('home/odd/other.db')),
    on(
      'killed while it writes',
      'home/slow.db',
      { ...relink('home/slow.db'), killed: STRUCK },
      relink('home/slow.db', 'nothing'),
    ),
    ...Array.from({ length: 3 }, (_, at) => on(`seed ${seed + at}`, STORE, relink(STORE))),
    on(`without the KJV, seed ${seed}`, BARE, relink(BARE, '1bc', 'new')),
    { name: 'usage', steps: [{ args: ['egw', 'relink', '--nothing'], usage: true }] },
  ],
};
