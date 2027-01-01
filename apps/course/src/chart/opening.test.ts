/* oxlint-disable effect/noNodeBuiltinImport -- a check of the page's own source files on disk: it follows their imports with node:fs. */

/**
 * What the opening script of the site and the script of the chart may reach. `records/drawn.ts` of @manna/reckonings is written by the build as the value it
 * comes to, so the walk over the page's imports stops there; everything else the walk meets is in
 * the script whole, so none of it may be the data or what cuts it.
 */

import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = join(import.meta.dir, '..');
const FACTS = '@manna/reckonings';
const facts = dirname(fileURLToPath(import.meta.resolve(FACTS)));
const DRAWN = `${FACTS}/records/drawn.ts`;

/** The one module of the page that may name a body's type or the files they come in. */
const LOADS_BODIES = 'chart/bodies-browser.ts';

const IMPORTS = /(?:from|import)\s*'((?:\.|@manna\/reckonings)[^'?]*)'/g;
/** An import run when it is called: a script of its own, which the opening does not carry. */
const LATER = /import\(\s*'([^']+)'/g;
const TYPE_IMPORTS = /import type [^;]*?;|export type \{[^;]*?;/g;

const importsOf = (file: string, text: string) =>
  [...text.matchAll(IMPORTS)]
    .map(([, named = '']) => {
      if (named.startsWith(FACTS)) return fileURLToPath(import.meta.resolve(named));
      return join(dirname(file), named);
    })
    .filter((path) => /\.tsx?$/.test(path) && existsSync(path));

/** A module's name: its path in the page's source, or in that of the facts, under their package's name. */
const nameOf = (file: string) => {
  if (file.startsWith(`${facts}/`)) return `${FACTS}/${relative(facts, file)}`;
  return relative(src, file);
};

/** Every module a script that begins at `first` carries, by its name. */
const reachedFrom = (first: string): ReadonlyMap<string, string> => {
  const reached = new Map<string, string>();
  const follow = (file: string) => {
    const name = nameOf(file);
    if (reached.has(name)) return;
    const text = readFileSync(file, 'utf8');
    reached.set(name, text);
    if (name === DRAWN) return;
    for (const next of importsOf(file, text.replace(TYPE_IMPORTS, ''))) follow(next);
  };
  follow(join(src, first));
  return reached;
};
const reached = reachedFrom('chart/app.tsx');
const site = reachedFrom('reader/index.tsx');

const laterOf = (modules: ReadonlyMap<string, string>) =>
  [...modules].flatMap(([name, text]) =>
    [...text.matchAll(LATER)].map((match) => `${name} ${match[1] ?? ''}`),
  );
const factsIn = (modules: ReadonlyMap<string, string>) =>
  [...modules.keys()].filter((name) => name.startsWith(FACTS)).toSorted();

describe('what the opening script of the site reaches', () => {
  test('is the ids of the stops, and nothing else of the facts', () => {
    expect(factsIn(site)).toEqual(['@manna/reckonings/data/stops/ids.ts']);
  });

  test('leaves every view to a script of its own', () => {
    expect(laterOf(site).toSorted()).toEqual([
      'chart/chart.tsx ./app.tsx',
      'reader/app.tsx ./book.tsx',
      'reader/app.tsx ./chapter.tsx',
      'reader/app.tsx ./front.tsx',
      'reader/app.tsx ./lesson.tsx',
      'reader/app.tsx ./note.tsx',
      'reader/app.tsx ./study.tsx',
      'reader/app.tsx ./tour.tsx',
      'stops/view-browser.ts ./stop-view.tsx',
    ]);
  });
});

describe('what the script of the chart reaches', () => {
  test('is the page, the drawn records and the shapes of the rest: no data, and nothing that cuts it', () => {
    const outside = [...reached.keys()].filter((name) => !name.startsWith('chart/')).toSorted();
    expect(outside).toEqual([
      '@manna/reckonings/records/body.ts',
      '@manna/reckonings/records/drawn-types.ts',
      '@manna/reckonings/records/drawn.ts',
      '@manna/reckonings/schema.ts',
      '@manna/reckonings/served.ts',
      '@manna/reckonings/sources.ts',
      '@manna/reckonings/time.ts',
    ]);
    expect(reached.size).toBeGreaterThan(30);
  });

  test('leaves nothing to another script', () => {
    expect(laterOf(reached)).toEqual([]);
  });

  test('names a body only through the loader', () => {
    const naming = [...reached]
      .filter(([, text]) =>
        /\b(?:Bodies|JourneyWords|Proofs|Body)\b[^;]*from '(?:[^']*records\/body\.ts|@manna\/reckonings\/words)'|virtual:record-files/.test(
          text,
        ),
      )
      .map(([name]) => name);
    expect(naming).toEqual([LOADS_BODIES]);
  });

  test('takes no file but by the loader', () => {
    const fetching = [...reached]
      .filter(([, text]) => /\bfetch\(|\bimport\(|HttpClient\b/.test(text))
      .map(([name]) => name);
    expect(fetching).toEqual(['chart/loader.ts']);
  });
});
