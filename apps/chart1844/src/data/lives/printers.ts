import { Effect, FileSystem } from 'effect';

import { printedFrom } from './records.ts';

/** A module that prints, by its file from the root of the repository, and its text. */
export type Printer = { readonly name: string; readonly source: string };

const ROOT = new URL('../../../../../', import.meta.url).pathname;
const ENTRIES = ['pages.ts', '../../../scripts/lives-table.ts'].map(
  (name) => new URL(name, import.meta.url).pathname,
);
const CODE = /\.[cm]?[jt]sx?$/;
const scanner = new Bun.Transpiler({ loader: 'ts' });
const FILE_NAME = /[^/]*$/;

/** The files of this repository a module takes a value from: its imports, less those of types alone and of packages from outside. */
export const importsOf = (file: string, source: string): ReadonlyArray<string> =>
  [source]
    .filter(() => CODE.test(file))
    .flatMap((text) => scanner.scanImports(text))
    .map(({ path }) => Bun.resolveSync(path, file.replace(FILE_NAME, '')))
    .filter((path) => path.startsWith(ROOT) && !path.includes('/node_modules/'));

const digested = new Set<unknown>(Object.values(printedFrom));
/** Whether what a module gives is the printed records themselves and no more, so that all a table can take from it is under their digests. */
export const isRecords = (given: ReadonlyArray<unknown>): boolean =>
  given.length > 0 && given.every((value) => digested.has(value));
const givesMore = (file: string) =>
  Effect.map(
    Effect.promise(() => import(file)),
    (module) => !isRecords(Object.values(module)),
  );

/**
 * Every module the tables' text can depend on, by its file from the root of the repository, with its text: what `pages.ts`
 * and `scripts/lives-table.ts` import, and what that imports in turn, less the modules that give only the records, which
 * `recordsOf` puts under digests of their own. None is named here, so a helper a printer comes to import is among them.
 */
export const printers = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const found = new Map<string, string>();
  let next: ReadonlyArray<string> = ENTRIES;
  while (next.length > 0) {
    const read = yield* Effect.forEach(next, (file) =>
      Effect.map(fs.readFileString(file), (source) => [file, source] as const),
    );
    for (const [file, source] of read) found.set(file, source);
    const imported = [...new Set(read.flatMap(([file, source]) => importsOf(file, source)))].filter(
      (file) => !found.has(file),
    );
    next = [
      ...imported.filter((file) => !CODE.test(file)),
      ...(yield* Effect.filter(
        imported.filter((file) => CODE.test(file)),
        givesMore,
      )),
    ];
  }
  return [...found]
    .map(([file, source]) => ({ name: file.slice(ROOT.length), source }))
    .toSorted((a, b) => a.name.localeCompare(b.name));
});
