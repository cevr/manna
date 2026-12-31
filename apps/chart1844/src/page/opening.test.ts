/* oxlint-disable effect/noNodeBuiltinImport -- a check of the page's own source files on disk: it follows their imports with node:fs. */

/**
 * What the opening script may reach. `records/drawn.ts` of @manna/reckonings is written by the build as the value it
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
const LOADS_BODIES = 'page/bodies-browser.ts';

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

const reached = new Map<string, string>();
const follow = (file: string) => {
  const name = nameOf(file);
  if (reached.has(name)) return;
  const text = readFileSync(file, 'utf8');
  reached.set(name, text);
  if (name === DRAWN) return;
  for (const next of importsOf(file, text.replace(TYPE_IMPORTS, ''))) follow(next);
};
follow(join(src, 'page/index.tsx'));

describe('what the opening script reaches', () => {
  test('is the page, the drawn records and the shapes of the rest: no data, and nothing that cuts it', () => {
    const outside = [...reached.keys()].filter((name) => !name.startsWith('page/')).toSorted();
    expect(outside).toEqual([
      '@manna/reckonings/data/stops/ids.ts',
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

  test('leaves the view of a stop to a script of its own, and nothing else', () => {
    const later = [...reached].flatMap(([name, text]) =>
      [...text.matchAll(LATER)].map((match) => `${name} ${match[1] ?? ''}`),
    );
    expect(later).toEqual(['page/loader.ts ../stops/stop-view.tsx']);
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
    expect(fetching).toEqual(['page/loader.ts']);
  });
});
