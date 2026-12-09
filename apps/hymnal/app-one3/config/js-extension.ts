/* oxlint-disable effect/noNodeBuiltinImport, effect/noThrowStatement, effect/noNewError -- config One runs as it loads one.config.ts: it lists the package directories from disk, and a name two of them share stops the build at once. */

/**
 * One 3.2.0's native bundler does not resolve a TypeScript import written
 * with a `.js` extension (`./chord.js` for `chord.ts`), as Bun's web build
 * and TypeScript do (reproduction: the unit's `repro-js-ext`). The workspace
 * packages the app reads write their imports that way, so the native build
 * is given an alias from each such specifier to its `.ts` file. An alias
 * names a specifier, not an importer, so a package's directory may lend its
 * names only where no other directory in the graph uses the same ones.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const isModule = (file: string) =>
  file.endsWith('.ts') && !file.endsWith('.d.ts') && !file.includes('.test.');

/** Each `./<name>.js` a module of `dir` imports that names a module of `dir`, with its `.ts` path from `root`. */
const modulesOf = (root: string, dir: string) => {
  const files = readdirSync(dir).filter(isModule);
  const imported = new Set(
    files.flatMap((file) =>
      Array.from(
        readFileSync(join(dir, file), 'utf8').matchAll(/from '(\.\/[\w-]+)\.js'/g),
        (m) => m[1],
      ),
    ),
  );
  return files
    .map((file) => file.replace(/\.ts$/, ''))
    .filter((name) => imported.has(`./${name}`))
    .map((name) => [`./${name}.js`, `./${relative(root, join(dir, `${name}.ts`))}`] as const);
};

/**
 * `./<name>.js` to `<dir>/<name>.ts` for each module of each of `dirs` that
 * a module beside it imports so, as paths from `root`. Two directories with a module of one name throw, since
 * one alias cannot send each importer to its own.
 */
export const jsExtensionAliases = (root: string, dirs: ReadonlyArray<string>) => {
  const aliases = new Map<string, string>();
  for (const dir of dirs)
    for (const [specifier, path] of modulesOf(root, dir)) {
      if (aliases.has(specifier) && aliases.get(specifier) !== path)
        throw new Error(`${specifier} names both ${aliases.get(specifier)} and ${path}`);
      aliases.set(specifier, path);
    }
  return Object.fromEntries(aliases);
};
