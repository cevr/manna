import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { Effect, FileSystem } from 'effect';

import { DENSEST, layout } from './layout.ts';
import { entries } from './records.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const css = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    return yield* fs.readFileString(`${import.meta.dir}/styles.css`);
  }).pipe(Effect.provide(BunServices.layer)),
);

/** Every innermost rule of the sheet: its selector and its declarations. */
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
  selector: (match[1] ?? '').trim(),
  body: match[2] ?? '',
}));

/** The custom properties the chart's root is given, the first in light, the one under the dark scheme in dark. */
const themes = rules
  .filter((rule) => rule.selector === ':scope')
  .map((rule) =>
    Object.fromEntries(
      [...rule.body.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [
        m[1] ?? '',
        m[2] ?? '',
      ]),
    ),
  )
  .filter((theme) => Object.keys(theme).length > 0);

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const channel = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return [((channel + 0.055) / 1.055) ** 2.4, channel / 12.92][Number(channel <= 0.040_45)] ?? 0;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].toSorted((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
};

const TEXT = [
  '--text',
  '--text-2',
  '--text-3',
  '--ink-ink',
  '--ink-miller',
  '--ink-snow',
  '--ink-later',
  '--ink-rule',
  '--focus',
] as const;
const GROUNDS = ['--paper', '--paper-2'] as const;

/** The rules that set the chart's running labels and years, and the reader's labels. */
const running = rules.filter((rule) =>
  /\.lbl|\.past-ref|\.provenance|\.reader-hand|\.reckon|\.depth\b/.test(rule.selector),
);

describe('the theme', () => {
  test('has a light and a dark ground', () => {
    expect(themes.length).toBe(2);
  });

  test.each(themes.map((theme, index) => ({ theme, name: ['light', 'dark'][index] })))(
    'every text colour reads at 4.5:1 or better on its ground, $name',
    ({ theme }) => {
      const weak = TEXT.flatMap((token) =>
        GROUNDS.map((ground) => ({
          pair: `${token} on ${ground}`,
          ratio: contrast(theme[token] ?? '#000000', theme[ground] ?? '#000000'),
        })),
      ).filter(({ ratio }) => ratio < 4.5);
      expect(weak).toEqual([]);
    },
  );

  test('no running label is set in small capitals, smaller than its floor, faded or turned', () => {
    const found = running.flatMap((rule) => {
      const sizes = [...rule.body.matchAll(/font-size:\s*([^;]+);/g)].map((m) =>
        (m[1] ?? '').trim(),
      );
      const small = sizes.filter(
        (size) =>
          !/^var\(--lbl-font/.test(size) && !(size.endsWith('px') && Number.parseFloat(size) >= 13),
      );
      const caps = /var\(--caps\)|small-caps/.test(rule.body);
      const turned = /rotate\(|writing-mode/.test(rule.body);
      const faded = [...rule.body.matchAll(/opacity:\s*([\d.]+)/g)].some((m) => {
        const value = Number(m[1]);
        return value > 0 && value < 1;
      });
      return [
        ...small.map((size) => `${rule.selector}: font-size ${size}`),
        ...[`${rule.selector}: small capitals`].filter(() => caps),
        ...[`${rule.selector}: faded`].filter(() => faded),
        ...[`${rule.selector}: turned`].filter(() => turned),
      ];
    });
    expect(found).toEqual([]);
  });

  test.each([
    { width: 390, floor: 12 },
    { width: 768, floor: 12 },
    { width: 1440, floor: 13 },
  ])('the chart sets its labels at $floor px or more at $width wide', ({ width, floor }) => {
    const fonts = (['scroll', 'plumb'] as const).flatMap((view) =>
      Array.from(
        { length: DENSEST + 1 },
        (_, density) => layout(entries, { view, width, height: 900, density }).font,
      ),
    );
    expect(Math.min(...fonts)).toBeGreaterThanOrEqual(floor);
  });
});
