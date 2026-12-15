import { fuse } from '@manna/core/search';

import { reciprocal } from './stats.ts';

/** One leg's ranked verse keys per item, best first. */
export type Lists = ReadonlyMap<string, readonly number[]>;

/** The repo's reciprocal-rank fusion of the legs' lists for one item, at the given weights. */
export const fused = (
  lists: readonly (readonly number[])[],
  weights: readonly number[],
): readonly number[] =>
  fuse(lists.map((ids, at) => ({ ids: ids.map(String), weight: weights[at] ?? 1 }))).map((hit) =>
    Number(hit.id),
  );

/** Every weight vector over `legs` legs from `grid`, the first leg held at 1 (RRF is scale-free). */
export const weightGrid = (legs: number, grid: readonly number[]): readonly (readonly number[])[] =>
  Array.from({ length: legs - 1 }).reduce<readonly (readonly number[])[]>(
    (vectors) => vectors.flatMap((vector) => grid.map((weight) => [...vector, weight])),
    [[1]],
  );

/** The setting that ranks best on the items given (dev only), by mean reciprocal rank inside the
 *  first ten; the first listed wins a tie, so put the plainest setting first. */
export const bestOn = <S>(
  settings: readonly S[],
  ranksFor: (setting: S) => readonly number[],
): S => {
  const scored = settings.map((setting) => ({ setting, score: reciprocal(ranksFor(setting), 10) }));
  return scored.reduce((best, next) => {
    if (next.score > best.score) return next;
    return best;
  }).setting;
};
