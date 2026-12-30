/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Schema } from 'effect';

import { PrintedItem, WrittenItem } from '../content/questions.ts';
import type { BookId, Item, SheetFile } from '../content/schema.ts';
import { type AskedBook, isWritten } from './asked.ts';
import { roman } from './course.ts';
import { html, inline } from './markdown.ts';
import type { Content } from './site.ts';
import { decodeJson, decodeJsonl, linesOf, refuse, type Line, sectionsOf } from './source.ts';

const SMALL = new Set(['a', 'and', 'be', 'for', 'from', 'in', 'is', 'of', 'the', 'to', 'who']);

/** A title the book prints in capitals, in the case the page prints. */
export const titleCase = (title: string) =>
  title
    .replace(/\.$/, '')
    .toLowerCase()
    .replace(/[a-z][a-z’']*/g, (word, at: number, whole: string) => {
      const opens = at === 0 || /[.?—] ?$/.test(whole.slice(0, at));
      if (SMALL.has(word) && !opens) return word;
      return word.slice(0, 1).toUpperCase() + word.slice(1);
    });

interface Placed {
  readonly at: Line;
  readonly chapter: number;
  readonly label: string;
  readonly title: string;
  readonly item: Item;
  readonly exercise: boolean;
}

/** Items gathered into their chapters, each item numbered from 1 with none left out, and each chapter too where the book has them all. */
const sheetsOf = Effect.fn('course.sheets')(function* (
  book: BookId,
  placed: ReadonlyArray<Placed>,
  notes: ReadonlyMap<number, string>,
  isWhole: boolean,
) {
  const chapters = [...Map.groupBy(placed, (each) => each.chapter)];
  return yield* Effect.forEach(chapters, ([n, items], order) =>
    Effect.gen(function* () {
      const [first] = items;
      if (isWhole && first !== undefined && n !== order + 1)
        return yield* refuse(
          first.at,
          `expected chapter ${String(order + 1)}, found ${first.label}`,
        );
      const questions = items.filter((each) => !each.exercise);
      const exercises = items.filter((each) => each.exercise);
      for (const kind of [questions, exercises])
        for (const [at, each] of kind.entries())
          if (each.item.n !== at + 1)
            return yield* refuse(
              each.at,
              `expected item ${String(at + 1)} of chapter ${first?.label ?? ''}, found ${String(each.item.n)}`,
            );
      return {
        _tag: 'Sheet',
        book,
        n,
        label: first?.label ?? '',
        title: first?.title ?? '',
        questions: questions.map((each) => each.item),
        exercises: exercises.map((each) => each.item),
        teacher: notes.get(n) ?? '',
      } satisfies SheetFile;
    }),
  );
});

/** The notes a book's questions have for the teacher, by the chapter each stands under. */
const notesOf = Effect.fn('course.notes')(function* (file: string, text: string) {
  const { sections } = sectionsOf(linesOf(file, text), [2]);
  const entries = yield* Effect.forEach(sections, (section) =>
    Effect.gen(function* () {
      const chapter = /^Chapter (\d+)-/.exec(section.title);
      if (chapter === null)
        return yield* refuse(section.heading, 'a note is headed "## Chapter n-Title"');
      const words = section.lines.map((line) => line.text).join('\n');
      return [Number(chapter[1]), html(words)] as const;
    }),
  );
  return new Map(entries);
});

const Titles = Schema.Record(Schema.String, Schema.NonEmptyString);

/** The records of some files of questions, in order. */
export const recordsIn = <A, I>(
  content: Content,
  files: ReadonlyArray<string>,
  schema: Schema.Codec<A, I>,
) =>
  Effect.map(
    Effect.forEach(files, (file) => decodeJsonl(file, content.get(file) ?? '', schema)),
    (read) => read.flat(),
  );

/** The questions the author printed, whose chapters' titles stand with them or in a list of their own. */
const readPrinted = Effect.fn('course.printed')(function* (content: Content, asked: AskedBook) {
  const list = `${asked.book}-questions/chapters.json`;
  const named = yield* decodeJson(list, content.get(list) ?? '{}', Titles);
  const items = yield* recordsIn(content, asked.files, PrintedItem);
  const placed = yield* Effect.forEach(items, ({ at, record }) =>
    Effect.gen(function* () {
      const title = named[record.chapter] ?? titleCase(record.title ?? '');
      if (title === '')
        return yield* refuse(at, `${list} has no title for chapter ${record.chapter}`);
      return {
        at,
        chapter: roman(record.chapter),
        label: record.chapter,
        title,
        exercise: false,
        item: {
          n: record.n,
          text: inline(record.text),
          ref: [
            record.refcode ?? 'not in our copy of the book',
            ...[record.also ?? []].flat(),
          ].join('; '),
          note: record.note ?? '',
          section: titleCase(record.section ?? ''),
          answers: [],
        },
      } satisfies Placed;
    }),
  );
  return yield* sheetsOf(asked.book, placed, new Map(), true);
});

/** An item's questions as they are read, one after another. */
const textOf = ({ parts, text }: WrittenItem) =>
  text ?? parts.map(({ question }) => question).join(' ');

/** The questions we wrote, each part with the book's words that answer it: of every chapter, or of those that are written. */
const readOurs = Effect.fn('course.ours')(function* (
  content: Content,
  asked: AskedBook,
  titleOf: (chapter: number) => string,
) {
  const items = yield* recordsIn(content, asked.files, WrittenItem);
  const notes = `${asked.book}-questions/${asked.book}-teachers-notes.md`;
  return yield* sheetsOf(
    asked.book,
    items
      .filter(({ record }) => isWritten(asked, record.chapter))
      .map(({ at, record }) => ({
        at,
        chapter: record.chapter,
        label: String(record.chapter),
        title: record.chapter_title ?? titleOf(record.chapter),
        exercise: record.kind === 'table',
        item: {
          n: record.n,
          text: inline(textOf(record)),
          ref: '',
          note: '',
          section: '',
          answers: record.parts.map(({ question, refcode, reply = '', answer }) => ({
            question,
            reply,
            ref: refcode,
            words: answer,
          })),
        },
      })),
    yield* notesOf(notes, content.get(notes) ?? ''),
    asked.scope === undefined,
  );
});

/** A book's items as they are written, each with its chapter's place in the book. */
export const askedLines = Effect.fn('course.askedLines')(function* (
  content: Content,
  asked: AskedBook,
) {
  if (asked.asked === 'printed')
    return (yield* recordsIn(content, asked.files, PrintedItem)).map(({ record }) => ({
      chapter: roman(record.chapter),
      n: record.n,
      text: record.text,
    }));
  return (yield* recordsIn(content, asked.files, WrittenItem)).map(({ record }) => ({
    chapter: record.chapter,
    n: record.n,
    text: textOf(record),
  }));
});

/** A book's questions by chapter, whoever wrote them. */
export const readSheets = (
  content: Content,
  asked: AskedBook,
  titleOf: (chapter: number) => string,
) => {
  if (asked.asked === 'printed') return readPrinted(content, asked);
  return readOurs(content, asked, titleOf);
};
