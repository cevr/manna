import { describe, expect, test } from 'bun:test';

import { theme } from '~/theme';

import { role, themeVars } from './tokens';

const roles = Object.keys(theme.light) as ReadonlyArray<keyof typeof theme.light>;

describe('themeVars', () => {
  test('gives every role as its light value then its dark value', () => {
    const vars = themeVars();
    expect(Object.keys(vars)).toHaveLength(roles.length);
    for (const name of roles)
      expect([name, vars[`--${name}`]]).toEqual([
        name,
        `light-dark(${theme.light[name]}, ${theme.dark[name]})`,
      ]);
  });

  test("the chords are the gold by day and the night's gold by night", () => {
    expect(theme.light.chord).not.toBe(theme.dark.chord);
    expect(themeVars()['--chord']).toBe(`light-dark(${theme.light.chord}, ${theme.dark.chord})`);
  });

  test('a role reads its own property', () => {
    expect(role('ink')).toBe('var(--ink)');
  });
});
