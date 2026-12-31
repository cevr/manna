/* oxlint-disable effect/noNodeBuiltinImport -- a check of the page's own source files on disk: it follows their imports with node:fs. */

/**
 * What the opening script may reach. `src/records/drawn.ts` is written by the build as the value it
 * comes to, so the walk over the page's imports stops there; everything else the walk meets is in
 * the script whole, so none of it may be the data or what cuts it.
 */

import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const src = join(import.meta.dir, '..');
const DRAWN = 'records/drawn.ts';

/** The one module of the page that may name a body's type or the files they come in. */
const LOADS_BODIES = 'page/bodies-browser.ts';

const IMPORTS = /(?:from|import)\s*'(\.[^'?]+)'/g;
/** An import run when it is called: a script of its own, which the opening does not carry. */
const LATER = /import\(\s*'([^']+)'/g;
const TYPE_IMPORTS = /import type [^;]*?;|export type \{[^;]*?;/g;

const importsOf = (file: string, text: string) =>
  [...text.matchAll(IMPORTS)]
    .map((match) => join(dirname(file), match[1] ?? ''))
    .filter((path) => /\.tsx?$/.test(path) && existsSync(path));

const reached = new Map<string, string>();
const follow = (file: string) => {
  const name = relative(src, file);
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
      'data/stops/ids.ts',
      'records/body.ts',
      'records/drawn-types.ts',
      'records/drawn.ts',
      'schema.ts',
      'served.ts',
      'sources.ts',
      'time.ts',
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
        /\b(?:Bodies|JourneyWords|Proofs|Body)\b[^;]*from '[^']*records\/body\.ts'|virtual:record-files/.test(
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
