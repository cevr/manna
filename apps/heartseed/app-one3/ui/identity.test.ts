import { expect, test } from 'bun:test';

import { oneOptions } from '../config/options';
import { app as v2 } from '../../vite/app';

test('no One 3 build takes v2’s name or bundle id, whatever arguments One hands its config', () => {
  for (const line of [
    '',
    'dev',
    'build',
    'build --target ios',
    'build --target ios-simulator',
    'release ios',
  ]) {
    expect(oneOptions(['bun', 'one', ...line.split(' ').filter(Boolean)])).toMatchObject({
      app: { name: 'Heartseed 3' },
      native: { app: { ios: { bundleId: 'app.heartseed.one3' } } },
    });
  }
  expect(v2.ios.bundleId).toBe('app.heartseed');
});
