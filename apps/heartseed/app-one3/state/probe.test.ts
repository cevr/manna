import { expect, test } from 'bun:test';

import { probing } from './probe';

test('a probe runs in a development build alone', () => {
  expect(probing(true, 'the probe', 'nothing')).toBe('the probe');
  expect(probing(false, 'the probe', 'nothing')).toBe('nothing');
});
