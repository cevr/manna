/* oxlint-disable effect/noNodeBuiltinImport -- test support, a host boundary: the values each written lesson is held to are read from disk before a test runs. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { Schema } from 'effect';

import { CONTENT } from './read-content.ts';

/** What the tests hold a written lesson to, typed by whoever wrote it. */
const Expected = Schema.Struct({
  /** Words that only this form of the lesson holds, and the titles of the outline study and the slides. */
  chapter: Schema.String,
  key: Schema.String,
  outline: Schema.String,
  source: Schema.String,
  slides: Schema.String,
  /** How many pictures its forms show, a drawing and its tall form counted as one. */
  pictures: Schema.Int,
  /** How many drawings of its chapter are wider than a phone. */
  wide: Schema.Int,
  /** How many words the margin explains under each heading that has any. */
  marks: Schema.mutable(Schema.Array(Schema.Int)),
  /** How many questions it asks under "Look back". */
  lookBack: Schema.Int,
  /** The notes its chapter links to, by their names. */
  notes: Schema.Array(Schema.String),
  /**
   * The chapters "Go deeper" lists, and the paragraph each quote leads to. A source of a book the
   * site's library does not hold has its printed reference for a chapter, and no `at`.
   */
  deeper: Schema.Array(
    Schema.Struct({ chapter: Schema.String, at: Schema.optionalKey(Schema.String) }),
  ),
});

const LESSONS = join(CONTENT, 'lessons');
const decode = Schema.decodeUnknownSync(Expected);

/**
 * Every written lesson in its order, with the values of `lessons/NNN/expected.toml`. The file lies in
 * the lesson's own folder, so a new lesson adds itself to the tests with no line of theirs changed. A
 * folder without the file throws as the tests are read.
 */
export const WRITTEN = readdirSync(LESSONS)
  .filter((name) => /^\d{3}$/.test(name))
  .toSorted()
  .map((folder) => ({
    n: Number(folder),
    ...decode(Bun.TOML.parse(readFileSync(join(LESSONS, folder, 'expected.toml'), 'utf8'))),
  }));
