/* oxlint-disable effect/noNodeBuiltinImport -- the test lays out package directories on disk, which the resolver reads. */

import { Effect } from 'effect';
import { expect, it, test } from 'effect-bun-test';
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { jsExtensionBrowserSources, jsExtensionSources } from './js-extension';
import { oneOptions } from './options';

/** The options for the process One starts for `one <line>`: Bun's name, the binary's path, then the line. */
const optionsOf = (line: string) =>
  oneOptions({
    name: 'Hymnal',
    bundleId: 'im.cvr.hymnal.one3',
    argv: ['bun', '/$bunfs/root/one-darwin-arm64', ...line.split(' ').filter(Boolean)],
  });

const config = optionsOf('build');

const tree = (files: Readonly<Record<string, string>>) => {
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'js-ext-')));
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(join(base, file, '..'), { recursive: true });
    writeFileSync(join(base, file), text);
  }
  return base;
};

test("an import of ./model.js reaches the importer's own model, in a listed package and outside one", () => {
  const base = tree({
    'hymnal/hymn.ts': '',
    'hymnal/model.ts': '',
    'effect/schema.js': '',
    'effect/model.js': '',
  });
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

const names = (plugins: ReadonlyArray<{ readonly name: string }> = []) =>
  plugins.map(({ name }) => name);

test.each([
  'build',
  'build --outdir .one/web',
  'build --target ios-simulator',
  'build --outdir dev',
  'export',
  'check',
  'verify',
  'generate',
  'test',
  'unheard-of',
  '',
])('`one %s` gives the .js resolver to the native compiler alone', (line) => {
  const { nativeCompiler, bun } = optionsOf(line);
  expect(names(nativeCompiler?.plugins)).toEqual(['js-extension-sources']);
  expect(names(bun?.plugins)).toEqual([]);
});

test.each(['dev', 'dev --port 0', 'dev --root build'])(
  "`one %s` gives the .js resolver to the browser's bundle too, and not to the server's",
  (line) => {
    const { nativeCompiler, bun } = optionsOf(line);
    expect(names(nativeCompiler?.plugins)).toEqual(['js-extension-sources']);
    expect(bun?.plugins?.map(({ name, target }) => `${name} ${target}`)).toEqual([
      'js-extension-sources browser',
    ]);
  },
);

it.live("in a browser bundle too, an import of ./model.js reaches the importer's own model", () =>
  Effect.gen(function* () {
    const base = tree({
      'entry.ts': "import './hymnal/hymn.ts'; import './effect/schema.js';",
      'hymnal/hymn.ts': "import './model.js';",
      'hymnal/model.ts': "console.log('ours');",
      'hymnal/model.js': "console.log('wrong');",
      'effect/schema.js': "import './model.js';",
      'effect/model.js': "console.log('theirs');",
      'effect/model.ts': "console.log('wrong');",
    });
    const { outputs } = yield* Effect.promise(() =>
      Bun.build({
        entrypoints: [join(base, 'entry.ts')],
        target: 'browser',
        plugins: [jsExtensionBrowserSources([join(base, 'hymnal')])],
      }),
    );
    const code = yield* Effect.promise(() => new Response(outputs[0]).text());
    expect([...code.matchAll(/console\.log\("(\w+)"\)/g)].map(([, said]) => said)).toEqual([
      'ours',
      'theirs',
    ]);
  }),
);
