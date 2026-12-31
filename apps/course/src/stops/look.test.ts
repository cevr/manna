import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect } from 'bun:test';
import { Effect, FileSystem } from 'effect';
import { it } from 'effect-bun-test';

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const channel = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return [((channel + 0.055) / 1.055) ** 2.4, channel / 12.92][Number(channel <= 0.040_45)] ?? 0;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].toSorted((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The colours a sheet gives the look, in light and then in dark. */
const palettes = (css: string) =>
  [...css.matchAll(/\.look \{([^}]*)\}/g)]
    .map(([, body = '']) =>
      Object.fromEntries(
        [...body.matchAll(/--look-(\w+): (#[0-9a-f]{6})/g)].map(([, name = '', hex = '']) => [
          name,
          hex,
        ]),
      ),
    )
    .filter((palette) => Object.keys(palette).length > 0);

const PAIRS = [
  ['ink', 'ground'],
  ['ink', 'cell'],
  ['ink', 'hit'],
  ['mute', 'ground'],
  ['mute', 'cell'],
  ['mute', 'hit'],
  ['accent', 'ground'],
  ['accent', 'cell'],
] as const;

describe('the tour’s look', () => {
  it.effect('sets its words at 4.5 to 1 or better on every ground, light and dark', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const schemes = palettes(yield* fs.readFileString(`${import.meta.dir}/look.css`));
      expect(schemes.length).toBe(2);
      const faint = schemes.flatMap((scheme) =>
        PAIRS.filter(
          ([words, ground]) => !(contrast(scheme[words] ?? '', scheme[ground] ?? '') >= 4.5),
        ),
      );
      expect(faint).toEqual([]);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});
