import { Database } from 'bun:sqlite';
import { BIBLE_BOOKS } from '@manna/core/bible';
import { Array as Arr, Effect, FileSystem, Path, Schema } from 'effect';

import { generator, type World } from './suite.ts';

type Generator = ReturnType<typeof generator>;

/** A passage of the stores, and how a document cites it. */
const Passage = Schema.Struct({ cited: Schema.String, text: Schema.String });
type Passage = typeof Passage.Type;

const Verse = Schema.Struct({
  book: Schema.Finite,
  chapter: Schema.Finite,
  verse: Schema.Finite,
  text: Schema.String,
});

type Alter = (words: ReadonlyArray<string>, g: Generator) => ReadonlyArray<string>;

/** The ways a quotation is, or is not, what its source says. `exact` and what
 *  only typography changes are verified; the rest are near ones. */
const ALTERED = {
  exact: (words) => words,
  uppercase: (words) => words.map((word) => word.toUpperCase()),
  'no signs': (words) => words.map((word) => word.replace(/[^\p{L}\p{N}']/gu, '')),
  'other signs': (words) => words.map((word) => `${word},`),
  'curly marks': (words) => words.map((word) => word.replaceAll("'", '’').normalize('NFD')),
  'an accent': (words) => words.map((word) => word.replace(/e/, 'é')),
  'no apostrophe': (words) => words.map((word) => word.replaceAll(/['’]/g, '')),
  'more space': (words) => words.flatMap((word) => [word, '']),
  'cut at a letter': (words) => [...words.slice(0, -1), (words.at(-1) ?? '').slice(0, 2)],
  'an inserted word in brackets': (words, g) =>
    words.toSpliced(g.next() % words.length, 0, '[he said]'),
  'a word in brackets': (words, g) => {
    const at = g.next() % words.length;
    return words.with(at, `[${words[at]}]`);
  },
  'an open bracket': (words, g) => words.toSpliced(g.next() % words.length, 0, '['),
  'dots for words': (words) => [...words.slice(0, 2), '...', ...words.slice(4)],
  'an ellipsis for words': (words) => [...words.slice(0, 2), '…', ...words.slice(4)],
  'an ellipsis at the end': (words) => [...words, '…'],
  'one word less': (words, g) => words.toSpliced(g.next() % words.length, 1),
  'one word more': (words, g) => words.toSpliced(g.next() % words.length, 0, 'verily'),
  'one word changed': (words, g) => words.with(g.next() % words.length, 'verily'),
  'one letter changed': (words, g) => {
    const at = g.next() % words.length;
    return words.with(at, `x${(words[at] ?? '').slice(1)}`);
  },
  'two words the other way': (words, g) => {
    const at = g.next() % Math.max(1, words.length - 1);
    return [...words.slice(0, at), ...words.slice(at, at + 2).toReversed(), ...words.slice(at + 2)];
  },
  absent: () => ['no', 'store', 'has', 'these', 'words', 'zzqx'],
} satisfies { readonly [way: string]: Alter };
const { exact, ...others } = ALTERED;

/** Some words after each other of a text, now and then more than a witness may
 *  have. A quotation mark would end the quotation. */
const taken = (text: string, g: Generator): ReadonlyArray<string> => {
  const words = text
    .replaceAll('"', '')
    .split(/\s+/)
    .filter((word) => word !== '');
  const count = g.pick(5, 8, 12, 24, 30, 31, 40);
  const from = g.next() % Math.max(1, words.length - count + 1);
  return words.slice(from, from + count);
};

/** A line that quotes `of` and says that `named` is where it is from. */
const quoted = (g: Generator, kind: 'verse' | 'witness', of: Passage, named: Passage) => {
  const altered = g.pick<Alter>(exact, exact, exact, ...Object.values(others));
  const quote = altered(taken(of.text, g), g).join(' ');
  const gloss = g.pick(' — gloss', '', ' — a "gloss"', ' not a gloss');
  if (kind === 'verse') return `- _${named.cited}._ "${quote}"${gloss}`;
  const marker = g.pick('SOP', 'PIONEER Waggoner,', 'PIONEER Himes, Bliss,');
  return `[${marker} ${named.cited}] "${quote}"${gloss}`;
};

/** Documents that quote verses and paragraphs drawn from the world's stores:
 *  whole and altered, from where they say and from elsewhere. Each is
 *  `work/drawn-<seed>-<number>.md`. The stores are the world's own clones, opened
 *  to write because SQLite opens one that has a log in no other way. */
export const writeDrawn = Effect.fn('writeDrawn')(function* (
  { dir }: World,
  seeds: ReadonlyArray<number>,
  documents: number,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const open = (name: string) =>
    Effect.acquireRelease(
      Effect.sync(() => new Database(path.join(dir, 'home/.bible', name), { readwrite: true })),
      (db) => Effect.sync(() => db.close()),
    );
  const bible = (yield* open('bible.db')).query(
    "SELECT book, chapter, verse, text FROM verses WHERE version_code = 'KJV' AND rowid >= ? LIMIT 1",
  );
  const writings = (yield* open('egw-paragraphs.db')).query(
    `SELECT refcode_short AS cited, content_text AS text FROM paragraphs
     WHERE rowid >= ? AND refcode_short <> '' AND length(content_text) > 60 LIMIT 1`,
  );
  const verse = (g: Generator): Passage => {
    const found = Schema.decodeUnknownSync(Verse)(bible.get(1 + (g.next() % 31_000)));
    const book = BIBLE_BOOKS[found.book - 1];
    const name = g.pick(book?.name ?? '', book?.abbreviation ?? '');
    return { cited: `${name} ${found.chapter}:${found.verse}`, text: found.text };
  };
  const witness = (g: Generator): Passage =>
    Schema.decodeUnknownSync(Passage)(writings.get(1 + (g.next() % 2_900_000)));
  const line = (g: Generator): string => {
    const [kind, draw] = g.pick(['verse', verse] as const, ['witness', witness] as const);
    const of = draw(g);
    if (g.next() % 8 === 0) return quoted(g, kind, of, draw(g));
    return quoted(g, kind, of, of);
  };
  yield* Effect.forEach(seeds, (seed) => {
    const g = generator(seed * 7919);
    return Effect.forEach(Arr.range(1, documents), (number) => {
      const lines = Array.from({ length: 12 }, () => line(g));
      return fs.writeFileString(
        path.join(dir, 'work', `drawn-${seed}-${number}.md`),
        `# Drawn\n\n${lines.join('\n')}\n`,
      );
    });
  });
}, Effect.scoped);
