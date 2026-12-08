/* oxlint-disable effect/noNodeBuiltinImport -- a source scan: it reads the app's files from disk. */

import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const app = new URL('..', import.meta.url).pathname;
const native = /\.(native|ios|android)\.tsx?$/;

const sources = (dir: string): ReadonlyArray<string> =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return (name === 'test' && []) || sources(path);
    return (
      (/\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) && !native.test(name) && [path]) || []
    );
  });

/** The text of the call whose `(` is at `open`, through its closing `)`; strings, template literals and comments skipped. */
const callAt = (text: string, open: number): string => {
  let depth = 0;
  let quote = '';
  for (let at = open; at < text.length; at++) {
    const c = text[at];
    if (quote) {
      if (c === '\\') at++;
      else if (c === quote) quote = '';
      continue;
    }
    if (c === '/' && text[at + 1] === '/') at = text.indexOf('\n', at);
    else if (c === '/' && text[at + 1] === '*') at = text.indexOf('*/', at) + 1;
    else if (c === "'" || c === '"' || c === '`') quote = c;
    else if (c === '(') depth++;
    else if (c === ')') {
      depth--;
      if (depth === 0) return text.slice(open, at + 1);
    }
  }
  return text.slice(open);
};

/** Each call of a hook in `path` whose last argument is not an array literal, as `file:line hook`. */
const undepended = (path: string): ReadonlyArray<string> => {
  const text = readFileSync(path, 'utf8');
  return [
    ...text.matchAll(
      /\b(useAnimatedStyle|useAnimatedReaction|useDerivedValue|useAnimatedProps)\(/g,
    ),
  ].flatMap((m) => {
    const call = callAt(text, m.index + m[0].length - 1);
    if (/\]\s*,?\s*\)$/.test(call)) return [];
    return [`${relative(app, path)}:${text.slice(0, m.index).split('\n').length} ${m[1]}`];
  });
};

describe('Reanimated hooks on the web', () => {
  it('give each worklet hook a dependency array, its inputs where no Babel plugin runs (One 3)', () => {
    const missing = [...sources(join(app, 'src')), ...sources(join(app, 'app'))].flatMap(
      undepended,
    );
    expect(missing).toEqual([]);
  });
});
