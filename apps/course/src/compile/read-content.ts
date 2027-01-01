/* oxlint-disable effect/noNodeBuiltinImport -- a host boundary: the build and the tests read the committed content from disk before anything else runs. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import type { Content } from './site.ts';

/** Where the course's own files are kept. */
export const CONTENT = join(import.meta.dirname, '../../content');

/**
 * What a picture's address carries: a mark of its bytes, so that a changed picture has a new one, and
 * a drawing's own size, `1a2b3c4d-640x480`, so that its page keeps its room before it has loaded.
 */
const markOf = (bytes: Buffer) => {
  const mark = createHash('sha256').update(bytes).digest('hex').slice(0, 8);
  const sides = [
    ...bytes.toString('utf8', 0, 1024).matchAll(/^<svg [^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"/g),
  ].map(([, ...box]) => box.map((side) => Math.round(Number(side))).join('x'));
  return [mark, ...sides].join('-');
};

/** A chapter of an old book, or the questions written on one. */
const IS_CHAPTER = /^(?:books\/\w+|\w+-questions)\/\d{3}\.jsonl$/;

/**
 * Every text file of `content/` by its path there, and the mark of each picture a written lesson
 * has. The chapters of the old books are many and long, and so are the questions written on them, a
 * file a chapter: `chapters` says which of those files to read, knowing the paths of them all. A law
 * that reads no written lesson leaves them out by `lessons`, and costs the same however many there are.
 */
export const readContent = (
  chapters: (file: string, all: ReadonlySet<string>) => boolean = () => true,
  lessons = true,
): Content => {
  const paths = readdirSync(CONTENT, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
  const all = new Set(paths.map((path) => relative(CONTENT, path)));
  return new Map(
    paths.flatMap((path) => {
      const file = relative(CONTENT, path);
      if (IS_CHAPTER.test(file) && !chapters(file, all)) return [];
      if (!lessons && file.startsWith('lessons/')) return [];
      if (/\.(?:md|jsonl?)$/.test(file)) return [[file, readFileSync(path, 'utf8')] as const];
      if (/^(?:lessons|garden)\/.+\.(?:svg|png|jpg)$/.test(file))
        return [[file, markOf(readFileSync(path))] as const];
      return [];
    }),
  );
};

/** Where the site's own files are kept. */
const APP = join(CONTENT, '..');

/** The source of each file at `places`, a folder's by its scripts, by its path from `content/`, for the law that reads its words. */
export const readPages = (places: ReadonlyArray<string>): ReadonlyMap<string, string> =>
  new Map(
    places
      .flatMap((place) => {
        if (/\.\w+$/.test(place)) return [place];
        return readdirSync(join(APP, place))
          .filter((name) => /\.tsx?$/.test(name) && !/\.(?:test|d)\.ts$/.test(name))
          .map((name) => `${place}/${name}`);
      })
      .map((file) => [`../${file}`, readFileSync(join(APP, file), 'utf8')] as const),
  );
