/**
 * The King James Version as the paragraph database holds it: one of its
 * books, a paragraph a verse.
 */

import { Array as Arr, Effect, Option } from 'effect';
import type * as SqlClient from 'effect/sql/SqlClient';

import { BIBLE_BOOKS } from '../bible/canon.js';
import { bibleOf } from '../bible/quoted.js';

/** The platform's book of the King James Version, whose paragraphs are its
 *  verses ("KJV — Exodus 19:3"): a ScriptureRef's dataLink names one. */
export const KJV_BOOK_ID = 1965;

/** Each canon book's name as the KJV book's paragraphs print it: no spaces
 *  and the Psalms in the singular ("KJV — 1Samuel 3:4", "KJV — SongofSolomon
 *  2:1", "KJV — Psalm 23:1"), while a ScriptureRef's title keeps the canon's. */
const KJV_NAMES: ReadonlyMap<string, string> = new Map(
  BIBLE_BOOKS.map((book) => [
    book.name,
    book.name.replaceAll(' ', '').replace(/^Psalms$/, 'Psalm'),
  ]),
);

/** The KJV paragraph's short refcode for a ScriptureRef title ("1 Samuel 3:4"
 *  is "KJV — 1Samuel 3:4"). */
export const kjvRefcode = (title: string): string => {
  const at = title.lastIndexOf(' ');
  const name = title.slice(0, at);
  return `KJV — ${KJV_NAMES.get(name) ?? name}${title.slice(at)}`;
};

/** The database's KJV, read from its KJV book's paragraphs ("KJV — 1Samuel 3:4"), as a
 *  reader asks it which verses a text quotes; none until that book is downloaded. */
export const kjvQuotations = Effect.fn('KjvText.quotations')(function* (sql: SqlClient.SqlClient) {
  const rows = yield* sql<{ readonly refcode_short: string; readonly content_text: string }>`
    SELECT refcode_short, content_text FROM paragraphs WHERE book_id = ${KJV_BOOK_ID}
  `;
  const books = new Map(
    BIBLE_BOOKS.map((book) => [kjvRefcode(`${book.name} 1:1`).slice(6, -4), book.number]),
  );
  const verses = rows.flatMap((row) => {
    const found = /^KJV — (.+) (\d+):(\d+)$/.exec(row.refcode_short);
    return Option.toArray(
      Option.map(Option.fromUndefinedOr(books.get(found?.[1] ?? '')), (book) => ({
        book,
        chapter: Number(found?.[2]),
        verse: Number(found?.[3]),
        text: row.content_text,
      })),
    );
  });
  return Option.map(Option.liftPredicate(verses, Arr.isReadonlyArrayNonEmpty), bibleOf);
});
