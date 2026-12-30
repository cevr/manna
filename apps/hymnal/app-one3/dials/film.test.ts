import { describe, expect, test } from 'bun:test';

import { type Frame, midFade, readFilm, type Rgb, seenOf, shareOf, solidOf, spanOf } from './film';

const GROUND: Rgb = [241, 240, 230];
const TEXT: Rgb = [30, 30, 30];
const PANEL: Rgb = [120, 160, 150];

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

/** A 100 by 10 frame: page text in columns 10 to 39 on every row, and the panel over columns `from` to `to` at `solid`. */
const frame = (from: number, to: number, solid: number): Frame => ({
  width: 100,
  height: 10,
  at: (x) => {
    const page = (x >= 10 && x < 40 && TEXT) || GROUND;
    return (x >= from && x <= to && mix(page, PANEL, solid)) || page;
  },
});

const shut = frame(0, -1, 0);
const shown = frame(20, 80, 1);

describe("the dials' panel read from its film", () => {
  test('a shut frame spans nothing and is not seen', () => {
    expect(spanOf(shut, shut, 5)).toEqual({ left: -1, right: -1, width: 0 });
    expect(shareOf(shut, shut, shown)).toBe(0);
    expect(readFilm([shut], shut, shown, 5)).toEqual([{ width: 0, share: 0 }]);
  });
  test('the page under the panel never reads as panel: a half-size solid panel reads half its width', () => {
    const [read] = readFilm([frame(35, 65, 1)], shut, shown, 5);
    expect(read?.width).toBe(0.5);
    expect(read?.share).toBe(1);
  });
  test('a frame is seen when the panel is half solid where it is drawn, whatever its size', () => {
    const reads = readFilm(
      [frame(35, 65, 0.3), frame(30, 70, 0.6), frame(20, 80, 1)],
      shut,
      shown,
      5,
    );
    expect(reads.map((r) => r.share)).toEqual([expect.closeTo(0.3, 1), expect.closeTo(0.6, 1), 1]);
    expect(reads.map((r) => r.share >= 0.5)).toEqual([false, true, true]);
    expect(seenOf(reads).map((r) => r.width)).toEqual([40 / 60, 1]);
  });
  test('a panel shown at its full width from its first seen frame reads 1 there (no spring)', () => {
    const reads = readFilm([shut, frame(20, 80, 0.6), shown], shut, shown, 5);
    expect(seenOf(reads)[0]?.width).toBe(1);
  });
  test('a change beside the panel (the key button pressed) is no panel: not seen, not mid-fade', () => {
    const pressed: Frame = {
      ...shut,
      at: (x, y) => (x >= 70 && x < 80 && mix(GROUND, PANEL, 0.3)) || shut.at(x, y),
    };
    const reads = readFilm([pressed], shut, shown, 5);
    expect(seenOf(reads)).toEqual([]);
    expect(midFade(reads)).toBe(0);
  });
  test('a solid panel reads solid though the key button beside it is pressed', () => {
    const both: Frame = {
      ...shut,
      at: (x, y) => (x >= 70 && x < 80 && mix(GROUND, PANEL, 0.3)) || frame(20, 69, 1).at(x, y),
    };
    expect(readFilm([both], shut, shown, 5)[0]?.share).toBe(1);
  });
  test('two names on one fading panel are equally solid in every frame, one over the page’s dark words and one over bare ground', () => {
    const NAME: Rgb = [90, 103, 97];
    const film = (solid: number): Frame => ({
      ...shut,
      at: (x, y) => mix(shut.at(x, y), NAME, solid),
    });
    const overWords = [12, 20, 38].map((x) => [x, 5] as const);
    const overGround = [50, 60, 70].map((x) => [x, 5] as const);
    for (const solid of [0, 0.11, 0.25, 0.5, 0.75, 0.86, 1])
      for (const pixels of [overWords, overGround])
        expect(solidOf(film(solid), shut, film(1), pixels)).toBeCloseTo(solid, 1);
  });
  test('a name late on a solid panel reads unseen there', () => {
    const name = [50, 60, 70].map((x) => [x, 5] as const);
    const late: Frame = { ...shut, at: () => GROUND };
    const named: Frame = { ...shut, at: () => TEXT };
    expect(solidOf(late, shut, named, name)).toBe(0);
  });
  test('a close that fades counts its frames mid-fade; one that shrinks solid counts none', () => {
    const fading = [0.85, 0.7, 0.5, 0.35, 0.2].map((s, k) => frame(20 + 2 * k, 80 - 2 * k, s));
    const solid = [0, 1, 2, 3, 4].map((k) => frame(20 + 6 * k, 80 - 6 * k, 1));
    expect(midFade(readFilm(fading, shut, shown, 5))).toBe(5);
    expect(midFade(readFilm([...solid, shut], shut, shown, 5))).toBe(0);
  });
});
