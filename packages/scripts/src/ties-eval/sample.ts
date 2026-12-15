/** FNV-1a over a string: the seeded order and the item ids of the test, the same on every host. */
export const fnv = (text: string): number => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
};

/** `fnv` as eight hex digits. */
export const fnvHex = (text: string): string => fnv(text).toString(16).padStart(8, '0');

/** The first `count` items in the order a seed gives their keys: drawing more keeps every
 *  item drawn before, and adding a candidate never reshuffles the rest. */
export const drawn = <A>(
  items: readonly A[],
  key: (item: A) => string,
  seed: number,
  count: number,
): readonly A[] =>
  items
    .map((item) => ({ item, rank: fnv(`${seed}:${key(item)}`), key: key(item) }))
    .toSorted((a, b) => a.rank - b.rank || a.key.localeCompare(b.key))
    .slice(0, count)
    .map(({ item }) => item);

/** A seeded stream of numbers in [0, 1) (mulberry32). */
export const stream = (seed: number) => {
  let state = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
