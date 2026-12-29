import { Array as Arr, Effect, Option } from 'effect';

import {
  type Class,
  CLASSES,
  type Declaration,
  Declaration as Declared,
  questionsOf,
} from '../content/questions.ts';
import type { BookId } from '../content/schema.ts';
import { BOOKS } from './books.ts';
import type { Content } from './site.ts';
import { decodeJson, refuse } from './source.ts';

/** A book that asks questions: what it declares, and its files of questions in order. */
export interface AskedBook extends Declaration {
  readonly at: { readonly file: string; readonly line: number };
  readonly files: ReadonlyArray<string>;
}

/** The books that ask questions, in the course's order: every folder of `content/` that declares one. */
export const askedBooks = Effect.fn('questions.books')(function* (content: Content) {
  const names = [...content.keys()];
  const folders = names.filter((file) => /^\w+-questions\/book\.json$/.test(file));
  const books = yield* Effect.forEach(folders, (file) =>
    Effect.gen(function* () {
      const at = { file, line: 1 };
      const declared = yield* decodeJson(file, content.get(file) ?? '', Declared);
      if (questionsOf.declaration(declared.book) !== file)
        return yield* refuse(at, `this folder is not that of "${declared.book}"`);
      const files = names
        .filter((name) => name.startsWith(questionsOf.folder(declared.book)))
        .filter((name) => name.endsWith('.jsonl'))
        .toSorted();
      return { ...declared, at, files } satisfies AskedBook;
    }),
  );
  return BOOKS.flatMap(({ id }) => books.filter(({ book }) => book === id));
});

/** One of the books, if it asks questions. */
export const askedBook = (books: ReadonlyArray<AskedBook>, id: BookId) =>
  Arr.findFirst(books, ({ book }) => book === id);

/** The chapters a guide declares, or none for one that has questions on every chapter of its book. */
export const scopeOf = ({ scope }: Declaration) => Option.fromUndefinedOr(scope);

/** Whether a book's guide has its questions on a chapter whole, so that they are asked. */
export const isWritten = (declared: Declaration, chapter: number) =>
  Option.match(scopeOf(declared), {
    onNone: () => true,
    onSome: ({ written }) => written.includes(chapter),
  });

/** The class a chapter is declared under, or none for one out of the guide's scope. */
export const classOf = ({ scope }: Declaration, chapter: number): Option.Option<Class> =>
  Arr.findFirst(CLASSES, (name) => scope?.[name].includes(chapter) === true);
