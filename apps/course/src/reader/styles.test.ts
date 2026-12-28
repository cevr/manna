import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Effect, FileSystem } from 'effect';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const css = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    return yield* fs.readFileString(`${import.meta.dir}/styles.css`);
  }).pipe(Effect.provide(BunServices.layer)),
);

/** The colours each theme sets: the light one, and the dark one the system asks for. */
const themes = [...css.matchAll(/:root[^{]*\{([^{}]*)\}/g)]
  .map((match) =>
    Object.fromEntries(
      [...(match[1] ?? '').matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [
        m[1] ?? '',
        m[2] ?? '',
      ]),
    ),
  )
  .filter((theme) => Object.hasOwn(theme, '--bg'));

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

describe('the theme', () => {
  test('reads at 4.5:1 or better, every text colour on every ground, light and dark', () => {
    expect(themes.length).toBe(2);
    const weak = themes.flatMap((theme, at) =>
      ['--ink', '--soft', '--green'].flatMap((text) =>
        ['--bg']
          .map((ground) => ({
            pair: `${String(at)}: ${text} on ${ground}`,
            ratio: contrast(theme[text] ?? '#000000', theme[ground] ?? '#000000'),
          }))
          .filter(({ ratio }) => ratio < 4.5),
      ),
    );
    const lit = themes.map((theme) =>
      contrast(theme['--ink'] ?? '#000000', theme['--lit'] ?? '#000000'),
    );
    expect(weak).toEqual([]);
    expect(Math.min(...lit)).toBeGreaterThan(4.5);
  });
});
