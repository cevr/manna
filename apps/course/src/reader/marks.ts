/** What the reader said of his own answers: his tally, kept in his browser and nowhere else. */
import { Schema, SchemaTransformation } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as Atom from 'effect/reactivity/Atom';

import type { ReadChapter } from '../content/schema.ts';

/** He had the answer, or not yet. */
const Mark = Schema.Literals(['right', 'again']);
export type Mark = typeof Mark.Type;

/** The marks of one chapter, by question. */
export type Marks = Readonly<Record<string, Mark>>;

const isKept = Schema.is(Schema.Record(Schema.String, Schema.Json));

const isMark = Schema.is(Mark);

/**
 * A chapter's marks as the browser keeps them. What the chapter does not ask, or a mark that is
 * none, is dropped as it is read: a question may be cut from a chapter after it was marked. What is
 * no record of marks at all is read as none.
 */
export const marksOf = (ids: ReadonlyArray<string>) =>
  Schema.Json.pipe(
    Schema.decodeTo(
      Schema.Record(Schema.String, Mark),
      SchemaTransformation.transform({
        decode: (kept: Schema.Json): Marks =>
          Object.fromEntries(
            Object.entries([kept].find(isKept) ?? {}).flatMap(([id, mark]) => {
              if (!ids.includes(id) || !isMark(mark)) return [];
              return [[id, mark] as const];
            }),
          ),
        encode: (marks: Marks): Schema.Json => marks,
      }),
    ),
  );

/** How some questions stand: the answers he found, those not found yet, and those not marked. */
export const tallyOf = (ids: ReadonlyArray<string>, marks: Marks) => {
  const count = (mark: Mark) => ids.filter((id) => marks[id] === mark).length;
  const found = count('right');
  const notYet = count('again');
  return { found, notYet, left: ids.length - found - notYet };
};

/** The first question that is not found yet, or the first of all once every one is. */
export const nextOf = (ids: ReadonlyArray<string>, marks: Marks) =>
  Math.max(
    0,
    ids.findIndex((id) => marks[id] !== 'right'),
  );

/** Every question a chapter asks, by its name. */
export const idsOf = ({ passages }: Pick<ReadChapter, 'passages'>) =>
  passages.flatMap(({ asks }) => asks.map(({ id }) => id));

const runtime = Atom.runtime(KeyValueStore.layerStorage(() => window.localStorage));

/** One chapter's marks, read from the browser and written to it with each change. */
export const keptMarks = (chapter: ReadChapter) =>
  Atom.kvs({
    runtime,
    key: `marks-${chapter.book.id}-${String(chapter.n)}`,
    schema: marksOf(idsOf(chapter)),
    defaultValue: (): Marks => ({}),
  });
