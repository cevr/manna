import { expect, test } from 'bun:test';

import { schemeOf, schemeShowing } from './scheme';

test('the appearance setting picks the colour scheme', () => {
  expect(schemeOf('system')).toBe('light dark');
  expect(schemeOf('light')).toBe('light');
  expect(schemeOf('dark')).toBe('dark');
});

test('the scheme showing is the system one only when the reader leaves it to the system', () => {
  expect(schemeShowing('system', 'dark')).toBe('dark');
  expect(schemeShowing('system', 'light')).toBe('light');
  expect(schemeShowing('light', 'dark')).toBe('light');
  expect(schemeShowing('dark', 'light')).toBe('dark');
});
