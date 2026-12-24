/**
 * What the compiler is given for each hymn, built one way for the compile
 * script and for the test that compiles every hymn fresh: the row's title
 * and verses from source-text.json, the MIDI file's bytes, why it is held back (if
 * it is), and where its refrain is sung (`data/fixes/refrains.json`, read
 * off each refrain hymn's page: source text cannot say it). Every refrain hymn
 * is listed there, and only those: a refrain with no place, or a place for a
 * hymn with no refrain, is refused, never filled with a default. The counts
 * the page prints for words sung both ways come from
 * `data/fixes/page-counts.json`, and the notes it gives a syllable from
 * `data/fixes/page-slurs.json`, and the notes of its tune where the reader
 * does not give them from `data/fixes/tunes.json`, each record read off its page.
 */

import { Effect, Schema } from 'effect';

import pageCountsFile from '../data/fixes/page-counts.json' with { type: 'json' };
import pageSlursFile from '../data/fixes/page-slurs.json' with { type: 'json' };
import pagesFile from '../data/pages.json' with { type: 'json' };
import type { compile } from '../src/compile.js';
import { Order } from '../src/hymn.js';
import { PageCounts } from '../src/page-count.js';
import { PageSlurs } from '../src/page-slur.js';
import { PAGE_TUNES } from '../src/tune.js';

type Source = Parameters<typeof compile>[0];

/** Hymns held back as plain text, each with its reason. */
export const HELD: ReadonlyMap<number, string> = new Map(
  [225, 262, 403, 453, 580].map((n) => [n, 'verse split misplaced, spot check 2026-10-17']),
);

const Refrains = Schema.fromJsonString(
  Schema.Struct({
    print: Schema.String,
    hymns: Schema.Array(Schema.Struct({ number: Schema.Int, order: Order, from: Schema.String })),
  }),
);

/** Where each listed hymn's refrain is sung, from the text of `data/fixes/refrains.json`. */
export const decodeOrders = (text: string) =>
  Schema.decodeEffect(Refrains)(text).pipe(
    Effect.map(({ hymns }) => new Map(hymns.map((hymn) => [hymn.number, hymn.order]))),
  );

/** A hymn whose refrain `refrains.json` does not place, or a place it lists for a hymn with no refrain. */
class RefrainPlaceError extends Schema.TaggedError<RefrainPlaceError>()('RefrainPlaceError', {
  number: Schema.Int,
  reason: Schema.Literals(['a refrain with no place', 'a place with no refrain']),
}) {}

/** Every page count `data/fixes/page-counts.json` records, by hymn. */
export const PAGE_COUNTS: ReadonlyMap<number, Source['counts']> = Map.groupBy(
  Schema.decodeSync(PageCounts)(JSON.stringify(pageCountsFile)).places,
  (place) => place.hymn,
);

/** Every page slur `data/fixes/page-slurs.json` records, by hymn. */
export const PAGE_SLURS: ReadonlyMap<number, Source['slurs']> = Map.groupBy(
  Schema.decodeSync(PageSlurs)(JSON.stringify(pageSlursFile)).places,
  (place) => place.hymn,
);

/** The scan pages hymnary.org withholds, or serves another page's scan for. */
const UNSHOWN_SCANS: ReadonlySet<number> = new Set([
  ...pagesFile.scan.withheld,
  ...pagesFile.scan.copies.map(({ page }) => page),
]);

/** The page images `data/pages.json` lists for hymn n, named as a record names them: a scan page only where hymnary.org shows its own print. */
const pagesOf = (n: number): ReadonlyArray<string> => [
  ...pagesFile.engravings.filter(({ hymns }) => hymns.includes(n)).map(({ file }) => file),
  ...pagesFile.photos
    .filter(({ hymns }) => hymns.includes(n))
    .map(({ file }) => `photos/sdah-1985/${file}`),
  ...pagesFile.scans
    .filter(({ page, hymns }) => hymns.includes(n) && !UNSHOWN_SCANS.has(page))
    .map(({ page }) => `p${String(page).padStart(3, '0')}.jpg`),
];

/** Hymn n's source: its row, its MIDI file, its held reason, where its refrain is sung, the counts, slurs and tune notes its page prints, and its pages. */
export const sourceOf = (
  row: {
    readonly number: number;
    readonly name: string;
    readonly verses: Source['verses'];
  },
  midi: Uint8Array,
  orders: ReadonlyMap<number, Order>,
  counts: ReadonlyMap<number, Source['counts']> = PAGE_COUNTS,
  slurs: ReadonlyMap<number, Source['slurs']> = PAGE_SLURS,
  tunes: ReadonlyMap<number, Source['tunes']> = PAGE_TUNES,
): Effect.Effect<Source, RefrainPlaceError> => {
  const order = orders.get(row.number);
  const refrain = row.verses.some((verse) => verse.id < 0);
  if (refrain && order === undefined)
    return Effect.fail(
      RefrainPlaceError.make({ number: row.number, reason: 'a refrain with no place' }),
    );
  if (!refrain && order !== undefined)
    return Effect.fail(
      RefrainPlaceError.make({ number: row.number, reason: 'a place with no refrain' }),
    );
  return Effect.succeed({
    book: 'sdah-1985',
    number: row.number,
    title: row.name,
    verses: row.verses,
    midi,
    held: HELD.get(row.number),
    order,
    counts: counts.get(row.number),
    slurs: slurs.get(row.number),
    tunes: tunes.get(row.number),
    pages: pagesOf(row.number),
  });
};
