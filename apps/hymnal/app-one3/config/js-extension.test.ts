/* oxlint-disable effect/noNodeBuiltinImport, effect/noAsyncFunction, effect/noDynamicImports -- the test lays out package directories on disk, waits for Bun's bundler and imports the bundle it wrote. */

import { expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { jsExtensionSources } from './js-extension';

const tree = (files: Record<string, string>) => {
  const base = mkdtempSync(join(tmpdir(), 'js-ext-'));
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(join(base, file, '..'), { recursive: true });
    writeFileSync(join(base, file), text);
  }
  return base;
};

test("an import of ./model.js reaches the importer's own model, in a listed package and outside one", async () => {
  const base = tree({
    'entry.ts': "export { hymn } from './hymnal/hymn'; export { effect } from './effect/schema';",
    'hymnal/hymn.ts': "import { model } from './model.js'; export const hymn = model;",
    'hymnal/model.ts': "export const model = 'the hymnal model';",
    'effect/schema.js': "import { model } from './model.js'; export const effect = model;",
    'effect/model.js': "export const model = 'the effect model';",
  });
  const built = await Bun.build({
    entrypoints: [join(base, 'entry.ts')],
    outdir: join(base, 'out'),
    plugins: [jsExtensionSources([join(base, 'hymnal')])],
  });
  expect(built.success).toBe(true);
  expect(await import(join(base, 'out/entry.js'))).toMatchObject({
    hymn: 'the hymnal model',
    effect: 'the effect model',
  });
});

test('the app aliases no relative import, which would reach every package in the bundle', () => {
  const config = readFileSync(join(import.meta.dir, '../one.config.ts'), 'utf8');
  expect(config).toContain('native: replaced,');
  expect(config).toContain('plugins: [jsExtensionSources(jsExtensionDirs)]');
});
