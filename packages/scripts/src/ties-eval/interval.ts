import { stream } from './sample.ts';

/** How many resamples the bootstrap draws for one interval. */
const RESAMPLES = 2000;

/** Whether a rank counts as a hit at depth `k`: found, and at or above `k`. */
export const hit = (rank: number, k: number): boolean => rank > 0 && rank <= k;

/** A 95% percentile bootstrap interval for the hit rate at `k`, seeded so a rerun prints the
 *  same bounds: `RESAMPLES` draws of the items with replacement, the 2.5th and 97.5th rates. */
export const interval = (
  ranks: readonly number[],
  k: number,
  seed: number,
): readonly [low: number, high: number] => {
  if (ranks.length === 0) return [0, 0];
  const next = stream(seed);
  const hits = ranks.map((rank) => Number(hit(rank, k)));
  const rates = Array.from({ length: RESAMPLES }, () => {
    let sum = 0;
    for (let draw = 0; draw < hits.length; draw += 1) {
      sum += hits[Math.floor(next() * hits.length)] ?? 0;
    }
    return sum / hits.length;
  }).toSorted((a, b) => a - b);
  return [rates[Math.floor(0.025 * RESAMPLES)] ?? 0, rates[Math.ceil(0.975 * RESAMPLES) - 1] ?? 0];
};
