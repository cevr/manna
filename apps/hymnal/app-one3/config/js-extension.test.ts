/* oxlint-disable effect/noNodeBuiltinImport -- the test lays out package directories on disk, which the resolver reads. */

import { expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import type { OneProjectOptions } from 'one';

import oneConfig from '../one.config';
import { jsExtensionSources } from './js-extension';

const config: OneProjectOptions = oneConfig;

const tree = (files: ReadonlyArray<string>) => {
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'js-ext-')));
  for (const file of files) {
    mkdirSync(join(base, file, '..'), { recursive: true });
    writeFileSync(join(base, file), '');
  }
  return base;
};

test("an import of ./model.js reaches the importer's own model, in a listed package and outside one", () => {
  const base = tree(['hymnal/hymn.ts', 'hymnal/model.ts', 'effect/schema.js', 'effect/model.js']);
  const { resolve } = jsExtensionSources([join(base, 'hymnal')]);
  expect(resolve('./model.js', join(base, 'hymnal/hymn.ts'))).toEqual({
    kind: 'file',
    path: join(base, 'hymnal/model.ts'),
  });
  expect(resolve('./model.js', join(base, 'effect/schema.js'))).toBeUndefined();
  expect(resolve('./gone.js', join(base, 'hymnal/hymn.ts'))).toBeUndefined();
});

test('no platform aliases a relative import, which would reach every package in its bundle', () => {
  const relative = Object.entries(config.alias ?? {}).flatMap(([platform, alias]) =>
    Object.keys(alias)
      .filter((key) => /^\.\.?\//.test(key))
      .map((key) => `${platform} ${key}`),
  );
  expect(relative).toEqual([]);
});

test('the .js resolver is given to the native build alone', () => {
  const names = (plugins: ReadonlyArray<{ readonly name: string }> = []) =>
    plugins.map(({ name }) => name);
  expect(names(config.nativeCompiler?.plugins)).toEqual(['js-extension-sources']);
  expect(names(config.bun?.plugins)).toEqual([]);
});
