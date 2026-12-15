import { stream } from './sample.ts';

/** How many resamples the bootstrap draws for one interval. */
export const RESAMPLES = 2000;

/** Whether a rank counts as a hit at depth `k`: found, and at or above `k`. */
export const hit = (rank: number, k: number): boolean => rank > 0 && rank <= k;

/** The share of ranks at or above `k`, from 0 to 1; 0 for no ranks. */
export const rate = (ranks: readonly number[], k: number): number => {
  if (ranks.length === 0) return 0;
  return ranks.filter((rank) => hit(rank, k)).length / ranks.length;
};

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

/** The middle value, the mean of the two middle ones for an even count; 0 for none. */
export const median = (values: readonly number[]): number => {
  if (values.length === 0) return 0;
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[middle] ?? 0;
  return ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2;
};

const percent = (share: number): string => `${Math.round(100 * share)}`;

/** One cell of the table: the hit rate at `k` with its interval, `43 [31-55]`. */
export const cell = (ranks: readonly number[], k: number, seed: number): string => {
  if (ranks.length === 0) return '-';
  const [low, high] = interval(ranks, k, seed);
  return `${percent(rate(ranks, k))} [${percent(low)}-${percent(high)}]`;
};

/** Mean reciprocal rank inside depth `k`: what tuning on dev maximizes. */
export const reciprocal = (ranks: readonly number[], k: number): number => {
  if (ranks.length === 0) return 0;
  const sum = ranks.reduce((total, rank) => total + Number(hit(rank, k)) / Math.max(rank, 1), 0);
  return sum / ranks.length;
};
