import { expect, test } from 'bun:test';

import { schemeOf } from './scheme';

test('the appearance setting picks the colour scheme', () => {
  expect(schemeOf('system')).toBe('light dark');
  expect(schemeOf('light')).toBe('light');
  expect(schemeOf('dark')).toBe('dark');
});
