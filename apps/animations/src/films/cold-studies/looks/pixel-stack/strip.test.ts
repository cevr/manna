import { describe, expect, test } from 'bun:test';

import { DAY_RGB, fixedIndex, shadeIndex } from './palette.ts';
import { stripOf, unstrip } from './strip.ts';

/** A slicer's sheet of `count` slices of `w` × `d`, each pixel painted by `paint` (undefined clear). */
const sheetOf = (
  w: number,
  d: number,
  count: number,
  paint: (x: number, y: number, z: number) => readonly [number, number, number] | undefined,
): Uint8Array => {
  const rgba = new Uint8Array(w * count * d * 4);
  for (let z = 0; z < count; z++)
    for (let y = 0; y < d; y++)
      for (let x = 0; x < w; x++) {
        const c = paint(x, y, z);
        if (c !== undefined) rgba.set([...c, 255], (y * w * count + z * w + x) * 4);
      }
  return rgba;
};

const rgbOf = (index: number): readonly [number, number, number] => {
  const c = DAY_RGB[index];
  if (c === undefined) return [0, 0, 0];
  return [c[0], c[1], c[2]];
};

describe('a slice strip', () => {
  test('keeps each slice cell the colour the slicer drew, by its nearest palette index', () => {
    const sage = shadeIndex('sage', 1);
    const soil = shadeIndex('soil', 0);
    const rgba = sheetOf(3, 2, 2, (x, y, z) => {
      if (z === 0) return x === 1 ? rgbOf(soil) : undefined;
      return y === 0 ? rgbOf(sage) : [rgbOf(sage)[0] + 3, rgbOf(sage)[1] - 2, rgbOf(sage)[2]];
    });
    const s = stripOf(rgba, 6, 2, 2);
    expect([s.w, s.d, s.h]).toEqual([3, 2, 2]);
    expect([...unstrip(s)]).toEqual([0, soil, 0, 0, soil, 0, sage, sage, sage, sage, sage, sage]);
  });

  test('never takes a carved colour to the page, which the page would swallow', () => {
    const rgba = sheetOf(1, 1, 1, () => rgbOf(fixedIndex('page')));
    expect(unstrip(stripOf(rgba, 1, 1, 1))[0]).not.toBe(fixedIndex('page'));
  });

  test('codes a run longer than one byte holds', () => {
    const ink = fixedIndex('ink');
    const rgba = sheetOf(20, 20, 1, () => rgbOf(ink));
    expect(unstrip(stripOf(rgba, 20, 20, 1)).every((c) => c === ink)).toBe(true);
  });
});
