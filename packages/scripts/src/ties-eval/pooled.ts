/** Pools one row of token states: the first token (`cls`) or the mask-weighted mean. */
export const pooled = (input: {
  readonly states: Float32Array;
  readonly mask: ArrayLike<number | bigint>;
  readonly row: number;
  readonly tokens: number;
  readonly width: number;
  readonly pooling: 'cls' | 'mean';
}): Float32Array => {
  const { states, mask, row, tokens, width } = input;
  const base = row * tokens * width;
  if (input.pooling === 'cls') return states.slice(base, base + width);
  const out = new Float32Array(width);
  let count = 0;
  for (let token = 0; token < tokens; token += 1) {
    if (Number(mask[row * tokens + token]) === 0) continue;
    count += 1;
    for (let axis = 0; axis < width; axis += 1) {
      out[axis] = (out[axis] ?? 0) + (states[base + token * width + axis] ?? 0);
    }
  }
  return out.map((value) => value / Math.max(count, 1));
};
