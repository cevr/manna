/* oxlint-disable typescript/triple-slash-reference -- what this module takes from the build is ambient, so there is nothing to import. */
/// <reference types="vite/client" />
/// <reference path="./records/files.d.ts" />

/** The address the scan of the 1843 chart is served at. */
export { default as scanUrl } from '../sources/charts/1843.jpg?url';

/** Where each source file is served, by its work: these addresses and no file's text. */
export const sourceAddresses: ReadonlyMap<string, string> = new Map(
  Object.entries(
    import.meta.glob<string>('../sources/corpus/*.txt', {
      query: '?url&no-inline',
      import: 'default',
      eager: true,
    }),
  ).map(([path, address]) => [path.replace(/^.*\/|\.txt$/g, ''), address] as const),
);
