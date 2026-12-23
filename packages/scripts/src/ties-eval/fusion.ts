import { keyVerse } from '@manna/core/find';
import type { FindItem } from './extract.ts';
import type { Span } from './refs.ts';
import { rankIn } from './score.ts';
import { bestOn, fused, weightGrid } from './tune.ts';

/** How many results a leg hands to fusion and the reranker. */
export const POOL = 50;

/** One leg's answer per item: where the meant verse came (0 for not at all) and how long it took. */
export interface Scored {
  readonly name: string;
  readonly seed?: string;
  readonly about: string;
  readonly ranks: ReadonlyMap<string, number>;
  readonly ms: ReadonlyMap<string, number>;
}

/** A leg that returns a ranked verse list per item, kept for fusion. */
export interface Listed extends Scored {
  readonly lists: ReadonlyMap<string, readonly number[]>;
}

const verseOf = (key: number) => {
  const [book, chapter, verse] = keyVerse(key);
  return { book, chapter, verse };
};

/** Where the first verse inside the spans comes in a list of verse keys, 1 for first. */
export const rankOfKeys = (keys: readonly number[], spans: readonly Span[]): number =>
  rankIn(keys.map(verseOf), spans);

export const withRanks = (leg: Omit<Listed, 'ranks'>, items: readonly FindItem[]): Listed => ({
  ...leg,
  ranks: new Map(
    items.map((item) => [item.id, rankOfKeys(leg.lists.get(item.id) ?? [], item.spans)]),
  ),
});

/** Fuses legs' lists per item at weights tuned on the dev items only. */
export const fusion = (
  name: string,
  legs: readonly Listed[],
  items: readonly FindItem[],
): Listed => {
  const dev = items.filter((item) => item.split === 'dev');
  const listsOf = (item: FindItem) => legs.map((leg) => leg.lists.get(item.id) ?? []);
  const weights = bestOn(weightGrid(legs.length, [1, 0.5, 2, 3]), (vector) =>
    dev.map((item) => rankOfKeys(fused(listsOf(item), vector), item.spans)),
  );
  const lists = new Map(
    items.map((item) => [item.id, fused(listsOf(item), weights).slice(0, POOL)]),
  );
  const ms = new Map(
    items.map((item) => [item.id, legs.reduce((sum, leg) => sum + (leg.ms.get(item.id) ?? 0), 0)]),
  );
  return withRanks(
    {
      name,
      about: `reciprocal-rank fusion (core fuse, k 60) of ${legs.map((leg) => leg.name).join(' + ')}, weights ${weights.join(' / ')} tuned on dev; ms is the legs' sum`,
      lists,
      ms,
    },
    items,
  );
};
