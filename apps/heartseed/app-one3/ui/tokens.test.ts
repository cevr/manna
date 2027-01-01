import { expect, test } from 'bun:test';

import { type Roles, theme } from '../../src/theme';
import { role, themeVars } from './tokens';

test('every role of the palette is a custom property holding its light and its dark', () => {
  const vars: Readonly<Record<string, string>> = themeVars();
  const names = Object.keys(theme.light) as ReadonlyArray<keyof Roles>;
  expect(Object.keys(vars).toSorted()).toEqual(names.map((name) => `--${name}`).toSorted());
  for (const name of names) {
    expect(vars[`--${name}`]).toBe(`light-dark(${theme.light[name]}, ${theme.dark[name]})`);
    expect(role(name)).toBe(`var(--${name})`);
  }
});
