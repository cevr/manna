/* oxlint-disable effect/noNodeBuiltinImport -- the test reads the Reanimated v2 runs on and v2's own screen from disk. */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { expect, test } from 'bun:test';

import { GROW, HEARD, IN_OUT, POP, REST, SPRING_BACK } from './motion';

const root = join(import.meta.dir, '../..');
const v2 = readFileSync(join(root, 'src/tuner/Tuner.tsx'), 'utf8');
const springs = readFileSync(
  join(root, 'node_modules/react-native-reanimated/src/animation/spring/springConfigs.ts'),
  'utf8',
);

/** A point of the cubic Bézier `IN_OUT` at its parameter `s`. */
const along = (s: number) => {
  const [x1, y1, x2, y2] = IN_OUT;
  const at = (a: number, b: number) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3;
  return { t: at(x1, x2), done: at(y1, y2) };
};
/** Reanimated's `Easing.inOut(Easing.quad)`. */
const quad = (t: number) => 0.5 + Math.sign(t - 0.5) * (0.5 - 2 * Math.min(t, 1 - t) ** 2);

test("the needle's and the circle's times are v2's", () => {
  expect(v2).toContain(`withTiming(needleOf(heard), { duration: ${HEARD.duration} })`);
  expect(v2).toContain(`withTiming(0, { duration: ${REST.duration} })`);
  expect(v2).toContain(`withTiming(${POP}, { duration: ${GROW.duration} })`);
  const { damping, stiffness } = SPRING_BACK;
  expect(v2).toContain(`withSpring(1, { damping: ${damping}, stiffness: ${stiffness} })`);
});

test("the circle's spring has the mass Reanimated gives a spring that names none", () => {
  const gentle = /GentleSpringConfig = \{[^}]*mass: (\d+)/.exec(springs)?.[1];
  expect(`${SPRING_BACK.mass}`).toBe(`${gentle}`);
});

test('a timing eases as Reanimated does by default, in and out by the square', () => {
  for (let s = 0; s <= 1; s += 0.05) {
    const { t, done } = along(s);
    expect(Math.abs(done - quad(t))).toBeLessThan(0.02);
  }
});
