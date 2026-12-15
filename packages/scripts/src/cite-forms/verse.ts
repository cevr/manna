import type { Database } from 'bun:sqlite';
import { Option, Schema } from 'effect';

import type { Verse } from './spans.ts';

/** How many words in a row a paragraph must share with a verse to show it quotes that verse. */
export const QUOTED_RUN = 6;

const Rows = Schema.Array(Schema.Struct({ text: Schema.String }));
const decodeRows = Schema.decodeUnknownSync(Rows);

/** A KJV verse's text in a bible.db, none when it has no such verse. */
export const kjvText = (database: Database, verse: Verse): Option.Option<string> =>
  Option.map(
    Option.fromUndefinedOr(
      decodeRows(
        database
          .query(
            "select text from verses where version_code = 'KJV' and book = ? and chapter = ? and verse = ?",
          )
          .all(verse.book, verse.chapter, verse.verse),
      )[0],
    ),
    (row) => row.text,
  );

const AllRows = Schema.Array(
  Schema.Struct({
    book: Schema.Finite,
    chapter: Schema.Finite,
    verse: Schema.Finite,
    text: Schema.String,
  }),
);
const decodeAll = Schema.decodeUnknownSync(AllRows);

/** Every KJV verse in a bible.db by "book|chapter|verse". */
export const kjvAll = (database: Database): ReadonlyMap<string, string> =>
  new Map(
    decodeAll(
      database
        .query("select book, chapter, verse, text from verses where version_code = 'KJV'")
        .all(),
    ).map((row) => [`${String(row.book)}|${String(row.chapter)}|${String(row.verse)}`, row.text]),
  );

const words = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** The longest run of words a paragraph and a verse share, in order. */
export const sharedRun = (paragraph: string, verse: string): number => {
  const left = words(paragraph);
  const right = words(verse);
  let best = 0;
  let previous = Array.from({ length: right.length + 1 }, () => 0);
  for (const word of left) {
    const current = [0];
    right.forEach((other, index) => {
      let run = 0;
      if (word === other) run = (previous[index] ?? 0) + 1;
      current.push(run);
      best = Math.max(best, run);
    });
    previous = current;
  }
  return best;
};

/** Whether a paragraph quotes a verse: it shares `QUOTED_RUN` words in a row with it, or the
 *  whole of a shorter verse. */
export const quotes = (paragraph: string, verse: string): boolean =>
  sharedRun(paragraph, verse) >= Math.min(QUOTED_RUN, words(verse).length);
