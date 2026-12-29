/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Schema } from 'effect';

import type { BookId, Item, SheetFile } from '../content/schema.ts';
import { roman } from './course.ts';
import { html, inline } from './markdown.ts';
import { decodeJson, decodeJsonl, linesOf, refuse, type Line, sectionsOf } from './source.ts';

export const DANIEL = 'sdp-questions/questions.jsonl';
const TITLES = 'sdp-questions/chapters.json';
export const CROSS = 'cis-questions/cis-key.jsonl';
const NOTES = 'cis-questions/cis-teachers-notes.md';
export const PATMOS = 'ssp-questions/questions.jsonl';

const Text = Schema.NonEmptyString;

export const DanielItem = Schema.Struct({
  chapter: Text,
  n: Schema.Int,
  text: Text,
  refcode: Schema.NullOr(Text),
  page: Schema.Int,
  doubtful: Schema.Boolean,
  also: Schema.optionalKey(Schema.Union([Text, Schema.Array(Text)])),
  note: Schema.optionalKey(Text),
});

export const PatmosItem = Schema.Struct({
  chapter: Text,
  title: Text,
  section: Schema.optionalKey(Text),
  n: Schema.Int,
  text: Text,
  refcode: Text,
  page: Schema.Int,
});

export const CrossItem = Schema.Struct({
  chapter: Schema.Int,
  chapter_title: Text,
  n: Schema.Int,
  kind: Schema.Literals(['question', 'table']),
  text: Text,
  parts: Schema.NonEmptyArray(
    Schema.Struct({ question: Text, refcode: Text, answer: Schema.NonEmptyArray(Text) }),
  ),
});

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

/** Items gathered into their chapters, each chapter and each item numbered from 1 with none left out. */
const sheetsOf = Effect.fn('course.sheets')(function* (
  book: BookId,
  placed: ReadonlyArray<Placed>,
  notes: ReadonlyMap<number, string>,
) {
  const chapters = [...Map.groupBy(placed, (each) => each.chapter)];
  return yield* Effect.forEach(chapters, ([n, items], order) =>
    Effect.gen(function* () {
      const [first] = items;
      if (first !== undefined && n !== order + 1)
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

/** The teacher's notes of the Cross, by the chapter each stands under. */
const notesOf = Effect.fn('course.notes')(function* (text: string) {
  const { sections } = sectionsOf(linesOf(NOTES, text), [2]);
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

const noNotes: ReadonlyMap<number, string> = new Map();

/** Haskell's own questions on Daniel, from the 1908 printing. */
export const readDaniel = Effect.fn('course.daniel')(function* (text: string, titles: string) {
  const named = yield* decodeJson(TITLES, titles, Schema.Record(Schema.String, Text));
  const items = yield* decodeJsonl(DANIEL, text, DanielItem);
  const placed = yield* Effect.forEach(items, ({ at, record }) =>
    Effect.gen(function* () {
      const title = named[record.chapter];
      if (title === undefined)
        return yield* refuse(at, `${TITLES} has no title for chapter ${record.chapter}`);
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
          section: '',
          answers: [],
        },
      } satisfies Placed;
    }),
  );
  return yield* sheetsOf('sdp', placed, noNotes);
});

/** Haskell's own questions on Revelation, from the back of the Seer of Patmos. */
export const readPatmos = Effect.fn('course.patmos')(function* (text: string) {
  const items = yield* decodeJsonl(PATMOS, text, PatmosItem);
  return yield* sheetsOf(
    'ssp',
    items.map(({ at, record }) => ({
      at,
      chapter: roman(record.chapter),
      label: record.chapter,
      title: titleCase(record.title),
      exercise: false,
      item: {
        n: record.n,
        text: inline(record.text),
        ref: record.refcode,
        note: '',
        section: titleCase(record.section ?? ''),
        answers: [],
      },
    })),
    noNotes,
  );
});

/** The questions written for the Cross, each part with the book's words that answer it. */
export const readCross = Effect.fn('course.cross')(function* (text: string, notes: string) {
  const items = yield* decodeJsonl(CROSS, text, CrossItem);
  return yield* sheetsOf(
    'cis',
    items.map(({ at, record }) => ({
      at,
      chapter: record.chapter,
      label: String(record.chapter),
      title: record.chapter_title,
      exercise: record.kind === 'table',
      item: {
        n: record.n,
        text: inline(record.text),
        ref: '',
        note: '',
        section: '',
        answers: record.parts.map(({ question, refcode, answer }) => ({
          question,
          ref: refcode,
          words: answer,
        })),
      },
    })),
    yield* notesOf(notes),
  );
});
