/** What the reader said of his own answers, kept in his browser and nowhere else. */
import { Schema, SchemaTransformation } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as Atom from 'effect/reactivity/Atom';

/** He had the answer, or not yet. */
const Mark = Schema.Literals(['right', 'again']);
export type Mark = typeof Mark.Type;

/** The marks of one chapter, by question. */
export type Marks = Readonly<Record<string, Mark>>;

/** What a browser may hold under a chapter's key: anything, by question. */
const Kept = Schema.Record(Schema.String, Schema.Json);

const isMark = Schema.is(Mark);

/**
 * A chapter's marks as the browser keeps them. What the chapter does not ask, or a mark that is
 * none, is dropped as it is read: a question may be cut from a chapter after it was marked.
 */
export const marksOf = (ids: ReadonlyArray<string>) =>
  Kept.pipe(
    Schema.decodeTo(
      Schema.Record(Schema.String, Mark),
      SchemaTransformation.transform({
        decode: (kept: typeof Kept.Type): Marks =>
          Object.fromEntries(
            Object.entries(kept).flatMap(([id, mark]) => {
              if (!ids.includes(id) || !isMark(mark)) return [];
              return [[id, mark] as const];
            }),
          ),
        encode: (marks: Marks): typeof Kept.Type => marks,
      }),
    ),
  );

/** How a chapter stands: the answers he had, those to look at again, and those not marked. */
export const tallyOf = (ids: ReadonlyArray<string>, marks: Marks) => {
  const count = (mark: Mark) => ids.filter((id) => marks[id] === mark).length;
  const right = count('right');
  const again = count('again');
  return { right, again, left: ids.length - right - again };
};

/** Where one chapter's marks are kept. */
export const keyOf = (book: string, chapter: number) => `marks-${book}-${String(chapter)}`;

const runtime = Atom.runtime(KeyValueStore.layerStorage(() => window.localStorage));

/** One chapter's marks, read from the browser and written to it with each change. */
export const marksAtom = (key: string, ids: ReadonlyArray<string>) =>
  Atom.kvs({ runtime, key, schema: marksOf(ids), defaultValue: (): Marks => ({}) });
