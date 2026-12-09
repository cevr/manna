/* oxlint-disable effect/noNodeBuiltinImport -- the test lays out package directories on disk for the aliases to read. */

import { expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { jsExtensionAliases } from './js-extension';

const tree = (files: Record<string, Record<string, string>>) => {
  const base = mkdtempSync(join(tmpdir(), 'js-ext-'));
  for (const [dir, names] of Object.entries(files)) {
    mkdirSync(join(base, dir), { recursive: true });
    for (const [name, text] of Object.entries(names)) writeFileSync(join(base, dir, name), text);
  }
  return base;
};

test("aliases each module's .js name a module beside it imports to its .ts file, from the root", () => {
  const base = tree({
    'packages/lib': {
      'chord.ts': "import { a } from './hymn.js';",
      'hymn.ts': "import { b } from './chord.js';",
      'index.ts': '',
      'chord.test.ts': "import { c } from './index.js';",
      'types.d.ts': '',
    },
    'packages/core': { 'canon.ts': '', 'parse.ts': "import { d } from './canon.js';" },
  });
  expect(
    jsExtensionAliases(join(base, 'app'), [
      join(base, 'packages/lib'),
      join(base, 'packages/core'),
    ]),
  ).toEqual({
    './chord.js': './../packages/lib/chord.ts',
    './hymn.js': './../packages/lib/hymn.ts',
    './canon.js': './../packages/core/canon.ts',
  });
});

test('two directories with a module of one name throw', () => {
  const uses = { 'model.ts': '', 'use.ts': "import { m } from './model.js';" };
  const base = tree({ a: uses, b: uses });
  expect(() => jsExtensionAliases(base, [join(base, 'a'), join(base, 'b')])).toThrow(
    './model.js names both',
  );
});
