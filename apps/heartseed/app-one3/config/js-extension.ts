/* oxlint-disable effect/noNodeBuiltinImport -- config One runs as it loads one.config.ts: it reads the package directories' real paths and which modules they hold from disk. */

/**
 * The dev server's browser bundler does not resolve a TypeScript import
 * written with a `.js` extension (`./chord.js` for `chord.ts`), as
 * TypeScript, Bun's bundler and One's native compiler do. The workspace
 * packages the app reads write their imports that way, so the dev server is
 * given a resolver for them in `bun.plugins`; `one build` is given none. The
 * resolver goes by the importer: a package outside `dirs` keeps its own
 * `./model.js`, whatever `dirs` hold.
 */

import { existsSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';

import type { BunPlugin } from 'bun';

const jsBeside = /^\.\/[\w-]+\.js$/;

/** Sends `./<name>.js`, imported by a module of one of `dirs`, to the `<name>.ts` beside that module, in browser bundles alone: the server's bundle is Bun's own. */
export const jsExtensionBrowserSources = (dirs: ReadonlyArray<string>) => {
  const sources = new Set(dirs.map((dir) => realpathSync(dir)));
  return {
    name: 'js-extension-sources',
    target: 'browser',
    setup(build) {
      build.onResolve({ filter: jsBeside }, ({ path: specifier, importer }) => {
        const dir = dirname(importer);
        const path = join(dir, specifier.replace(/\.js$/, '.ts'));
        if (sources.has(dir) && existsSync(path)) return { path };
      });
    },
  } satisfies BunPlugin;
};
