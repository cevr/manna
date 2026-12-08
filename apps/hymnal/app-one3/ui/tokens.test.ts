import { describe, expect, test } from 'bun:test';

import { theme } from '~/theme';

import { role, themeVars } from './tokens';

describe('themeVars', () => {
  test('gives every role of the theme as its light and dark pair', () => {
    const vars = themeVars();
    expect(Object.keys(vars)).toHaveLength(Object.keys(theme.light).length);
    expect(vars['--ground']).toBe(`light-dark(${theme.light.ground}, ${theme.dark.ground})`);
    expect(vars['--accent']).toBe(`light-dark(${theme.light.accent}, ${theme.dark.accent})`);
  });

  test('a role reads its own property', () => {
    expect(role('ink')).toBe('var(--ink)');
  });
});
