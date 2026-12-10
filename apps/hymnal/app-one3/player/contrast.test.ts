import { describe, expect, test } from 'bun:test';
import { Array as Arr, Match, Option } from 'effect';

import { type Roles, theme } from '~/theme';

// oxlint-disable-next-line effect/noGlobals, effect/noAsyncFunction -- a test reads the stylesheet it holds to, once, as text
const css = await Bun.file(new URL('./player.css', import.meta.url)).text();

const channel = (c: number) =>
  Match.value(c / 255).pipe(
    Match.when(
      (v) => v <= 0.04045,
      (v) => v / 12.92,
    ),
    Match.orElse((v) => ((v + 0.055) / 1.055) ** 2.4),
  );

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const contrast = (a: string, b: string) => {
  const [la, lb] = [luminance(a), luminance(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

/** Each rule's selector and the role a property of it reads. */
const rules = Arr.fromIterable(css.matchAll(/([^{}]+)\{([^}]*)\}/g)).map(
  ([, selector = '', body = '']) => {
    const read = (property: string) =>
      Option.fromNullishOr(
        new RegExp(`(?:^|;|\\s)${property}:\\s*var\\(--(\\w+)\\)`).exec(body)?.[1],
      );
    return { selector: selector.trim(), fill: read('background-color'), text: read('color') };
  },
);

/**
 * The player's text on its fills meets WCAG AA (4.5:1) in both schemes: each
 * rule of \`player.css\` that sets a fill and the text on it, and the chip's
 * word on the chip's fills. A rule that paints text on a role the palette
 * does not read at AA there fails here.
 */
const pairs: ReadonlyArray<readonly [string, string, string]> = [
  ...rules.flatMap(({ selector, fill, text }) =>
    Option.match(Option.all([text, fill]), {
      onNone: () => [],
      onSome: ([on, under]) => [[selector, on, under] as const],
    }),
  ),
  ['.chip .chip-word', 'onPill', 'pill'],
  ['.chip-chosen .chip-word', 'onChosen', 'chosen'],
];

describe('the player’s text on its fills', () => {
  test('the rules paint text on a fill: the button at rest and pressed', () => {
    expect(pairs.map(([selector]) => selector)).toEqual(
      expect.arrayContaining(['.accent-button', '.accent-button:active']),
    );
  });
  test('each pair reads a role of the palette', () => {
    for (const [, on, under] of pairs)
      expect([on in theme.light, under in theme.light]).toEqual([true, true]);
  });
  for (const scheme of ['light', 'dark'] as const)
    for (const [selector, on, under] of pairs)
      test(`${scheme}: ${selector}, ${on} on ${under}, is at least 4.5:1`, () => {
        const roles: Roles = theme[scheme];
        expect(
          contrast(roles[on as keyof Roles], roles[under as keyof Roles]),
        ).toBeGreaterThanOrEqual(4.5);
      });
});
