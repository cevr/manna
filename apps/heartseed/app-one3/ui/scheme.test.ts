import { expect, test } from 'bun:test';

import { cssScheme, windowScheme } from './scheme';

test('System leaves the page and the window to the phone', () => {
  expect(cssScheme('system')).toBe('light dark');
  expect(windowScheme('system')).toEqual({});
});

test('a chosen scheme holds the page and the window alike', () => {
  for (const choice of ['light', 'dark'] as const) {
    expect(cssScheme(choice)).toBe(choice);
    expect(windowScheme(choice)).toEqual({ forceScheme: choice });
  }
});
