/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/**
 * The Written law: what the guides still being written by chapters are held to, whatever their book.
 *
 * - A chapter that is marked written has as many questions as its class asks for by its words, by the
 *   rate the plan sets, within a quarter either way: the bound of the plan's own rule for making
 *   questions (`research/01-ssp-questions.md`, section 9, rule 2).
 * - Every question has an answer in our words, and the book's own words for it, which stand in each
 *   paragraph it names, a paragraph of that chapter.
 * - The questions follow the chapter's order, and none is asked twice in it.
 *
 * A chapter that is declared and not marked is still to write. What it has already is held to the
 * same law, save its number.
 */
import { Effect, Option, Schema } from 'effect';

import {
  CHAPTER_FILE,
  type Class,
  CLASSES,
  questionsOf,
  WrittenItem,
} from '../content/questions.ts';
import { recordFile } from '../content/record.ts';
import type { BookId } from '../content/schema.ts';
import { type AskedBook, askedBooks, classOf, isWritten } from './asked.ts';
import { type Course, readCourse } from './course.ts';
import { withoutMarks } from './links.ts';
import type { Content } from './site.ts';
import { decodeJsonl, type Line, refuse } from './source.ts';

type Place = Pick<Line, 'file' | 'line'>;

/** One way a guide breaks the law, at its line. */
export interface Fault {
  readonly at: Place;
  readonly says: string;
}

/** Where a declared chapter stands: the questions it has, and those it should have. */
export interface Judged {
  readonly book: BookId;
  readonly n: number;
  readonly class: Class;
  readonly written: boolean;
  readonly asked: number;
  readonly due: number;
}

const PLAN = 'course.md';
const RATES =
  /one question for every (\d+) words in core chapters, (\d+) in supporting, (\d+) in background, and (\d+) in Smith/;

/** The words to a question the plan sets: for each class of a book it weighs, and for every chapter of one it does not. */
const ratesOf = Effect.fn('questions.rates')(function* (plan: string) {
  const [found, core = '', supporting = '', background = '', unweighed = ''] =
    RATES.exec(plan) ?? [];
  if (found === undefined)
    return yield* refuse(
      { file: PLAN, line: 1 },
      'the plan does not say how many questions to write',
    );
  const weighed = {
    core: Number(core),
    supporting: Number(supporting),
    background: Number(background),
  };
  return (name: Class, isWeighed: boolean) => {
    if (isWeighed) return weighed[name];
    return Number(unweighed);
  };
});

/** How far from its number of questions a chapter may be. */
const TOLERANCE = 1 / 4;

const boundsOf = (due: number) => ({
  least: Math.max(1, Math.floor(due * (1 - TOLERANCE))),
  most: Math.ceil(due * (1 + TOLERANCE)),
});

const Said = Schema.Struct({ text: Schema.String });
/** What of a chapter's line the law reads: its reference and its words. */
const Paragraph = Schema.Struct({
  ref: Schema.optionalKey(Schema.String),
  runs: Schema.optionalKey(Schema.Array(Said)),
  rows: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Array(Said)))),
});

/** The words of each paragraph of a chapter that has a reference, in order, and none for a chapter that was not read. */
const paragraphsOf = Effect.fn('questions.paragraphs')(function* (content: Content, file: string) {
  const [, ...lines] = (content.get(file) ?? '').split('\n');
  const blocks = yield* decodeJsonl(file, lines.join('\n'), Paragraph);
  return new Map(
    blocks.flatMap(({ record: { ref = '', rows, runs } }) => {
      if (ref === '') return [];
      const cells = rows?.flat() ?? [runs ?? []];
      return [
        [ref, cells.map((cell) => cell.map(({ text }) => text).join('')).join('\n')] as const,
      ];
    }),
  );
});

const countOf = (words: Iterable<string>) =>
  [...words].reduce((sum, each) => sum + (each.match(/\S+/g)?.length ?? 0), 0);

/** A question in its bare letters, by which two are the same. */
const lettersOf = (question: string) =>
  question
    .toLowerCase()
    .replace(/[^\p{L}\d]+/gu, ' ')
    .trim();

/** What a book declares that the book or the plan does not have. */
const scopeFaults = (
  { at, book, scope }: AskedBook,
  plan: Course['guides'][number] | undefined,
): ReadonlyArray<Fault> => {
  if (scope === undefined || plan === undefined) return [];
  const every = CLASSES.flatMap((name) => scope[name]);
  const planned = (name: Class) => {
    const [first, last] = [name.charAt(0).toUpperCase(), name.slice(1)];
    const list = plan.weights.find((weight) => weight.name === `${first}${last}`)?.chapters ?? '';
    return [...list.matchAll(/(\d+)(?:-(\d+))?/g)].flatMap(([, from = '', to = from]) =>
      Array.from({ length: Number(to) - Number(from) + 1 }, (_, order) => Number(from) + order),
    );
  };
  const [core, supporting] = [planned('core'), planned('supporting')];
  const classIn = (n: number): Class => {
    if (plan.weights.length === 0 || core.includes(n)) return 'core';
    if (supporting.includes(n)) return 'supporting';
    return 'background';
  };
  const wrong = CLASSES.flatMap((name) =>
    scope[name].map((n) => ({ n, name })).filter((each) => classIn(each.n) !== name),
  );
  return [
    ...every
      .filter((n) => n < 1 || n > plan.chapters)
      .map((n) => `${plan.code} has no chapter ${String(n)}`),
    ...every
      .filter((n, order) => every.indexOf(n) !== order)
      .map((n) => `chapter ${String(n)} is declared twice`),
    ...wrong.map(
      ({ n, name }) => `chapter ${String(n)} is ${name} here and ${classIn(n)} in the plan`,
    ),
    ...scope.written
      .filter((n) => !every.includes(n))
      .map((n) => `chapter ${String(n)} is marked written and has no class`),
    ...scope.written
      .filter((n, order) => scope.written.indexOf(n) !== order)
      .map((n) => `chapter ${String(n)} is marked written twice`),
  ].map((says) => ({ at, says: `${book}: ${says}` }));
};

type Items = ReadonlyArray<{ readonly at: Line; readonly record: WrittenItem }>;

/** Where each question of a chapter breaks the law. */
const questionFaults = (items: Items, n: number, paragraphs: ReadonlyMap<string, string>) => {
  const order = [...paragraphs.keys()];
  const seen = new Map<string, string>();
  let last = { place: 0, at: 0, id: '' };
  return items.flatMap(({ at, record }, item) => {
    const own = [
      ...[`this is a question on chapter ${String(record.chapter)}`].filter(
        () => record.chapter !== n,
      ),
      ...[`expected item ${String(item + 1)}, found ${String(record.n)}`].filter(
        () => record.n !== item + 1,
      ),
    ];
    const asked = record.parts.flatMap(
      ({ answer, question, refcode, reply, verses = [] }, part) => {
        const id = `${String(record.n)}${String.fromCharCode(97 + part)}`;
        const refs = refcode.split('; ');
        const outside = refs.filter((ref) => !paragraphs.has(ref));
        const texts = refs.flatMap((ref) => paragraphs.get(ref) ?? []);
        const lost = answer.filter((words) => !texts.some((text) => text.includes(words)));
        const idle = refs.filter((ref) => {
          const text = paragraphs.get(ref);
          return text !== undefined && !answer.some((words) => text.includes(words));
        });
        const letters = lettersOf(question);
        const twin = seen.get(letters);
        seen.set(letters, twin ?? id);
        const place = order.indexOf(refs[0] ?? '');
        const from = [last.at].filter(() => place === last.place)[0] ?? 0;
        const stands = Math.max(
          -1,
          ...answer.slice(0, 1).map((words) => (texts[0] ?? '').indexOf(words, from)),
        );
        const isPlaced = outside.length === 0 && lost.length === 0;
        const isLate = place < last.place || (place === last.place && stands < 0);
        const before = last.id;
        if (isPlaced && !isLate) last = { place, at: Math.max(0, stands), id };
        return [
          ...[`has no answer in our words`].filter(() => reply === undefined),
          ...outside.map((ref) => `${ref} is no paragraph of chapter ${String(n)}`),
          ...lost
            .filter(() => outside.length === 0)
            .map((words) => `its answer does not stand in ${refcode}: "${words}"`),
          ...idle.map((ref) => `none of its answer stands in ${ref}`),
          ...verses
            .filter((verse) => outside.length === 0 && !texts.some((text) => text.includes(verse)))
            .map((verse) => `${refcode} does not cite ${verse}`),
          ...[
            `is out of the chapter's order: its answer stands before that of question ${before}`,
          ].filter(() => isPlaced && isLate),
          ...[`is question ${twin ?? ''} again`].filter(() => twin !== undefined),
        ].map((says) => `question ${id} ${says}`);
      },
    );
    return [...own, ...asked].map((says): Fault => ({ at, says }));
  });
};

/** The book asked for, and the chapter of it, which is then held as if it were marked written. */
interface Named {
  readonly book?: Option.Option<BookId>;
  readonly chapter?: Option.Option<number>;
}

/** Every way the guides written by chapters break the law, and where each chapter stands: of every book, or of what is asked for. */
export const readQuestions = Effect.fn('questions.law')(function* (
  content: Content,
  { book: only = Option.none(), chapter = Option.none() }: Named = {},
) {
  const plan = withoutMarks(content.get(PLAN) ?? '');
  const rateOf = yield* ratesOf(plan);
  const { guides } = yield* readCourse(plan);
  const books = (yield* askedBooks(content)).filter(
    ({ book, scope }) => scope !== undefined && Option.getOrElse(only, () => book) === book,
  );
  const read = yield* Effect.forEach(books, (declared) =>
    Effect.gen(function* () {
      const { at, book, files } = declared;
      const guide = guides.find(({ id }) => id === book);
      const own = [...Array(guide?.chapters ?? 0).keys()].flatMap((order) =>
        Option.toArray(
          Option.map(classOf(declared, order + 1), (name) => ({ n: order + 1, class: name })),
        ),
      );
      const strays = files
        .filter((file) => !own.some(({ n }) => questionsOf.chapter(book, n) === file))
        .map((file) => ({ at: { file, line: 1 }, says: 'this is no chapter the guide declares' }));
      const chapters = yield* Effect.forEach(
        own.filter(({ n }) => Option.getOrElse(chapter, () => n) === n),
        ({ class: name, n }) =>
          Effect.gen(function* () {
            const file = questionsOf.chapter(book, n);
            const paragraphs = yield* paragraphsOf(content, recordFile.chapter(book, n));
            const items = yield* decodeJsonl(file, content.get(file) ?? '', WrittenItem);
            const asked = items.reduce((sum, { record }) => sum + record.parts.length, 0);
            const words = countOf(paragraphs.values());
            const rate = rateOf(name, (guide?.weights.length ?? 0) > 0);
            const due = Math.max(1, Math.round(words / rate));
            const { least, most } = boundsOf(due);
            const written = isWritten(declared, n);
            const isHeld = written || Option.isSome(chapter);
            const judged = { book, n, class: name, written, asked, due } satisfies Judged;
            const missing = [
              { at, says: `chapter ${String(n)} has no questions: ${file} is not here` },
            ].filter(() => isHeld && asked === 0);
            const thin = [
              {
                at: { file, line: 1 },
                says: `chapter ${String(n)} has ${String(asked)} questions: ${String(words)} words at one for every ${String(rate)} ask for ${String(due)}, from ${String(least)} to ${String(most)}`,
              },
            ].filter(() => isHeld && asked > 0 && (asked < least || asked > most));
            return {
              judged,
              faults: [...missing, ...thin, ...questionFaults(items, n, paragraphs)],
            };
          }),
      );
      return {
        judged: chapters.map((chapter) => chapter.judged),
        faults: [
          ...scopeFaults(declared, guide),
          ...strays,
          ...chapters.flatMap((chapter) => chapter.faults),
        ],
      };
    }),
  );
  return {
    faults: read.flatMap(({ faults }) => faults),
    chapters: read.flatMap(({ judged }) => judged),
  };
});

/** Refuses the first question or chapter that breaks the law, at its line. */
export const heldQuestions = Effect.fn('questions.held')(function* (content: Content) {
  const { chapters, faults } = yield* readQuestions(content);
  yield* Effect.forEach(faults, ({ at, says }) => refuse(at, says), { discard: true });
  return chapters;
});

/** Whether a record is of a chapter that has questions of ours, or is that chapter's questions: what the law needs read. */
export const isQuestioned = (content: ReadonlySet<string>, file: string) => {
  const [, book = '', name = ''] = /^books\/(\w+)\/(\d{3}\.jsonl)$/.exec(file) ?? [];
  return CHAPTER_FILE.test(file) || content.has(`${book}-questions/${name}`);
};
