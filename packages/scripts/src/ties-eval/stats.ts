import { hit, interval } from './interval.ts';

/** The share of ranks at or above `k`, from 0 to 1; 0 for no ranks. */
export const rate = (ranks: readonly number[], k: number): number => {
  if (ranks.length === 0) return 0;
  return ranks.filter((rank) => hit(rank, k)).length / ranks.length;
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
