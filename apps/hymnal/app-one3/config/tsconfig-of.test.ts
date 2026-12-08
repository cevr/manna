import { expect, test } from 'bun:test';

import { tsconfigOf } from './tsconfig-of';

test("rebases the preset's paths to the app and adds the app's own", () => {
  const config = tsconfigOf({
    compilerOptions: {
      paths: {
        one: ['../packages/one/src/app/app.d.ts'],
        'react/*': ['../react/*'],
      },
    },
  });
  expect(config).toEqual({
    extends: './.one/types/tsconfig/app.json',
    include: ['./**/*', '../src/virtual.d.ts'],
    compilerOptions: {
      types: ['bun'],
      paths: {
        one: ['./.one/types/packages/one/src/app/app.d.ts'],
        'react/*': ['./.one/types/react/*'],
        '~/key-value': ['./state/key-value.ts'],
        '~/*': ['../src/*'],
      },
    },
  });
});
