/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it reads the package directories' real paths and which modules they hold from disk. */

/**
 * Two of One 3's bundlers do not resolve a TypeScript import written with a
 * `.js` extension (`./chord.js` for `chord.ts`), as TypeScript and Bun's
 * bundler do: the native compiler, and the dev server's browser bundler, which
 * is the same engine. The workspace packages the app reads write their imports
 * that way, so each of the two is given a resolver for them: the native
 * compiler in `nativeCompiler.plugins`, the dev server in `bun.plugins`.
 * `one build` bundles the web with Bun and is given none. The resolver goes by
 * the importer: a package outside `dirs` keeps its own `./model.js`, whatever
 * `dirs` hold.
 */

import { existsSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';

import type { BunPlugin } from 'bun';
import type { OneProjectOptions } from 'one';

type NativePlugin = NonNullable<
  NonNullable<OneProjectOptions['nativeCompiler']>['plugins']
>[number];

const jsBeside = /^\.\/[\w-]+\.js$/;

/** Sends `./<name>.js`, imported by a module of one of `dirs`, to the `<name>.ts` beside that module. */
export const jsExtensionSources = (dirs: ReadonlyArray<string>) => {
  const sources = new Set(dirs.map((dir) => realpathSync(dir)));
  return {
    name: 'js-extension-sources',
    resolve(specifier: string, importer: string) {
      const dir = dirname(importer);
      const path = join(dir, specifier.replace(/\.js$/, '.ts'));
      if (jsBeside.test(specifier) && sources.has(dir) && existsSync(path))
        return { kind: 'file' as const, path };
    },
  } satisfies NativePlugin;
};

/** The same resolver as a Bun plugin, for browser bundles alone: the server's bundle is Bun's own. */
export const jsExtensionBrowserSources = (dirs: ReadonlyArray<string>) => {
  const { name, resolve } = jsExtensionSources(dirs);
  return {
    name,
    target: 'browser',
    setup(build) {
      build.onResolve({ filter: jsBeside }, ({ path, importer }) => resolve(path, importer));
    },
  } satisfies BunPlugin;
};
