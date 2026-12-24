/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it reads the package directories' real paths and which modules they hold from disk. */

/**
 * One 3's native bundler does not resolve a TypeScript import written with a
 * `.js` extension (`./chord.js` for `chord.ts`), as Bun's web build and
 * TypeScript do. The workspace packages the app reads write their imports that
 * way, so the native compiler (`nativeCompiler.plugins`) is given a resolver
 * for them; the web build needs none. It goes by the importer: a package
 * outside `dirs` keeps its own `./model.js`, whatever `dirs` hold.
 */

import { existsSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';

import type { OneProjectOptions } from 'one';

type NativePlugin = NonNullable<
  NonNullable<OneProjectOptions['nativeCompiler']>['plugins']
>[number];

/** Sends `./<name>.js`, imported by a module of one of `dirs`, to the `<name>.ts` beside that module. */
export const jsExtensionSources = (dirs: ReadonlyArray<string>) => {
  const sources = new Set(dirs.map((dir) => realpathSync(dir)));
  return {
    name: 'js-extension-sources',
    resolve(specifier: string, importer: string) {
      const dir = dirname(importer);
      const path = join(dir, specifier.replace(/\.js$/, '.ts'));
      if (/^\.\/[\w-]+\.js$/.test(specifier) && sources.has(dir) && existsSync(path))
        return { kind: 'file' as const, path };
    },
  } satisfies NativePlugin;
};
