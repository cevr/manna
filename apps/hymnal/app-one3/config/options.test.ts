import { expect, test } from 'bun:test';

import { oneOptions } from './options';

test('the app takes the name and bundle id it is given, as the phone build beside the v2 hymnal does', () => {
  expect(oneOptions({ name: 'Given', bundleId: 'given.id', command: 'build' })).toMatchObject({
    app: { name: 'Given' },
    native: { app: { ios: { bundleId: 'given.id' } } },
  });
});
