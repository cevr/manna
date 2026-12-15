import { parseBibleQuery } from '@manna/core/bible';
import { BibleService } from '@manna/core/bible/service';
import { BibleDatabase } from '@manna/core/bible-db';
import { Effect, Option } from 'effect';

import type { FindItem, TiePair } from './extract.ts';
import { holds, type Span } from './refs.ts';

/** How deep a leg looks: the most results a reader scans. */
export const DEPTH = 10;

/** Where the verse meant came in a leg's results, 1 for first; 0 when it did not. */
export interface Ranked {
  readonly id: string;
  readonly rank: number;
}

/** The rank of the first result inside the spans. */
export const rankIn = (
  results: ReadonlyArray<{
    readonly book: number;
    readonly chapter: number;
    readonly verse: number;
  }>,
  spans: readonly Span[],
): number => results.findIndex((r) => holds(spans, r.book, r.chapter, r.verse)) + 1;

/** Today's find leg: the query as `manna verse "<query>"` takes it, through the call the
 *  command makes (`parseBibleQuery`, then `BibleService.search` with its default ten). A
 *  query that parses as a reference is a miss: the command prints a passage, not a search. */
export const findToday = Effect.fn('tiesEval.findToday')(function* (items: readonly FindItem[]) {
  const bible = yield* BibleService;
  return yield* Effect.forEach(items, (item) => {
    const parsed = parseBibleQuery(item.query);
    if (parsed._tag !== 'search') return Effect.succeed<Ranked>({ id: item.id, rank: 0 });
    return Effect.map(bible.search(parsed.query, DEPTH), (hits): Ranked => ({
      id: item.id,
      rank: rankIn(
        hits.map((hit) => hit.verse.reference),
        item.spans,
      ),
    }));
  });
});

/** Today's ties leg: the from-verse's first ten rows of bible.db `cross_refs`, in the order
 *  `BibleDatabase.getCrossRefs` returns them; a row naming a chapter alone holds any verse
 *  of it. */
export const tiesToday = Effect.fn('tiesEval.tiesToday')(function* (pairs: readonly TiePair[]) {
  const db = yield* BibleDatabase;
  return yield* Effect.forEach(pairs, (pair) => {
    const [book, chapter, verse] = pair.fromVerse;
    return Effect.map(db.getCrossRefs(book, chapter, verse), (rows): Ranked => {
      const at = rows.slice(0, DEPTH).findIndex((row) => {
        const first = Option.getOrElse(row.verse, () => 0);
        const last = Option.getOrElse(row.verseEnd, () => first);
        return pair.toSpans.some(
          ([b, c, v, e]) =>
            b === row.book && c === row.chapter && (first === 0 || (v <= last && e >= first)),
        );
      });
      return { id: pair.id, rank: at + 1 };
    });
  });
});

/** The share of ranks at or above `k`, as a percentage with one decimal. */
export const hitRate = (ranks: readonly number[], k: number): string => {
  if (ranks.length === 0) return '-';
  const hits = ranks.filter((rank) => rank > 0 && rank <= k).length;
  return `${((100 * hits) / ranks.length).toFixed(1)}%`;
};
