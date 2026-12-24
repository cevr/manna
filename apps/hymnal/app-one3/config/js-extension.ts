/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it reads the package directories' real paths and which modules they hold from disk. */

/**
 * One 3's native bundler does not resolve a TypeScript import written with a
 * `.js` extension (`./chord.js` for `chord.ts`), as Bun's web build and
 * TypeScript do. The workspace packages the app reads write their imports that
 * way, so the build is given a resolver for them. It goes by the importer: a
 * package outside `dirs` keeps its own `./model.js`, whatever `dirs` hold.
 */

import { existsSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';

import type { BunPlugin } from 'bun';

/** Sends `./<name>.js`, imported by a module of one of `dirs`, to the `<name>.ts` beside that module. */
export const jsExtensionSources = (dirs: ReadonlyArray<string>): BunPlugin => {
  const sources = new Set(dirs.map((dir) => realpathSync(dir)));
  return {
    name: 'js-extension-sources',
    setup(build) {
      build.onResolve({ filter: /^\.\/[\w-]+\.js$/ }, ({ path, importer }) => {
        const dir = dirname(importer);
        const source = join(dir, path.replace(/\.js$/, '.ts'));
        if (sources.has(dir) && existsSync(source)) return { path: source };
      });
    },
  };
};
