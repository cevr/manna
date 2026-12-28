import { Effect, Schema } from 'effect';

import { fileName } from '../content/names.ts';
import { type BookId, type Guide, type Home, SiteFile, type SheetFile } from '../content/schema.ts';
import { readCourse } from './course.ts';
import { readDecisions } from './decisions.ts';
import { questionFile, readDocument, readPlan, readQuestion, readResearch } from './documents.ts';
import { withoutMarks } from './links.ts';
import { readProgress } from './progress.ts';
import { readCross, readDaniel, readPatmos } from './questions.ts';
import { refuse } from './source.ts';
import { readWritten } from './written.ts';

/** The text of every content file by its path under `content/`, and for a written lesson's picture the mark of its bytes. */
export type Content = ReadonlyMap<string, string>;

const textOf = (content: Content, file: string) => {
  if (!content.has(file)) return refuse({ file, line: 1 }, 'the file is missing');
  return Effect.succeed(content.get(file) ?? '');
};

/** The documents that go with a book's questions, in the order its page lists them. */
const DOCUMENTS: ReadonlyArray<{
  readonly book: BookId;
  readonly id: string;
  readonly title: string;
  readonly file: string;
}> = [
  {
    book: 'sdp',
    id: 'outline',
    title: "Haskell's Outline Study of the sanctuary, with its diagram",
    file: 'sdp-questions/outline-study.md',
  },
  {
    book: 'sdp',
    id: 'recovery',
    title: 'How the questions were recovered',
    file: 'sdp-questions/README.md',
  },
  {
    book: 'cis',
    id: 'notes',
    title: "The teacher's notes, whole",
    file: 'cis-questions/cis-teachers-notes.md',
  },
  {
    book: 'cis',
    id: 'misprints',
    title: 'Misprints in our copy of the book',
    file: 'cis-questions/cis-misprints.md',
  },
  {
    book: 'cis',
    id: 'check',
    title: 'How the questions were checked',
    file: 'cis-questions/CHECK-2.md',
  },
];

const encode = Schema.encodeSync(Schema.fromJsonString(SiteFile));

/** The whole site compiled: what the first screen shows, and every file the rest fetches, by name. */
export const compileSite = Effect.fn('course.compile')(function* (records: Content) {
  const content: Content = new Map(
    [...records]
      .filter(([file]) => !file.startsWith('garden/'))
      .map(([file, text]) => [file, withoutMarks(text)]),
  );
  const read = (file: string) => textOf(content, file);
  const course = yield* readCourse(yield* read('course.md'));
  const written = yield* readWritten(content, course);
  const decisions = yield* readDecisions(
    yield* read('decisions-questions.md'),
    yield* read('decisions-answers.json'),
    yield* read('owner-decisions.md'),
  );
  const questions = yield* Effect.forEach(decisions, (decision) =>
    Effect.map(
      Effect.flatMap(read(questionFile(decision.n)), (text) =>
        readQuestion(decision.n, decisions.length, text),
      ),
      (document) => ({ _tag: 'Question', decision, document }) as const,
    ),
  );
  const daniel = yield* readDaniel(
    yield* read('sdp-questions/questions.jsonl'),
    yield* read('sdp-questions/chapters.json'),
  );
  const patmos = yield* readPatmos(yield* read('ssp-questions/questions.jsonl'));
  const cross = yield* readCross(
    yield* read('cis-questions/cis-key.jsonl'),
    yield* read('cis-questions/cis-teachers-notes.md'),
  );
  const names = [...content.keys()].filter((file) => file.startsWith('research/')).toSorted();
  const research = yield* Effect.forEach(names, (file) =>
    Effect.flatMap(read(file), (text) => readResearch(file.slice('research/'.length), text)),
  );
  const documents = yield* Effect.forEach(DOCUMENTS, (each) =>
    Effect.map(
      Effect.flatMap(read(each.file), (text) => readDocument(each.file, text)),
      (document) => ({ ...each, document }),
    ),
  );

  const sheets = [...daniel, ...patmos, ...cross];
  for (const lesson of course.lessons)
    for (const { sheet, text } of lesson.questions.flat())
      if (
        sheet._tag === 'Some' &&
        !sheets.some((each) => each.book === sheet.value.book && each.n === sheet.value.chapter)
      )
        return yield* refuse(
          { file: 'course.md', line: 1 },
          `lesson ${String(lesson.n)} takes its questions from "${text}", a chapter there is none of`,
        );

  const itemsOf = (some: ReadonlyArray<SheetFile>, kind: 'questions' | 'exercises') =>
    some.reduce((sum, sheet) => sum + sheet[kind].length, 0);
  const progress = yield* readProgress(yield* read('progress.json'), {
    course,
    research: research.length,
    items: { sdp: itemsOf(daniel, 'questions'), ssp: itemsOf(patmos, 'questions') },
    cross: { questions: itemsOf(cross, 'questions'), exercises: itemsOf(cross, 'exercises') },
    decisions: {
      asked: decisions.length,
      answered: decisions.filter((each) => each.answer._tag === 'Some').length,
    },
    written: written.lessons.length,
    slides: written.slides,
  });

  const guides = course.guides.map((book): Guide => {
    const own = sheets.filter((sheet) => sheet.book === book.id);
    return {
      id: book.id,
      code: book.code,
      title: book.title,
      author: book.author,
      ...progress.guides[book.id],
      chapters: book.chapters,
      planned: book.planned,
      whose: book.whose,
      weights: book.weights,
      items: itemsOf(own, 'questions') + itemsOf(own, 'exercises'),
      sheets: own.map(({ n, label, title, questions, exercises }) => ({
        n,
        label,
        title,
        questions: questions.length,
        exercises: exercises.length,
      })),
      documents: DOCUMENTS.filter((each) => each.book === book.id).map(({ id, title }) => ({
        id,
        title,
      })),
    };
  });
  for (const guide of guides)
    if (guide.sheets.length > 0 && guide.sheets.length !== guide.chapters)
      return yield* refuse(
        { file: 'course.md', line: 1 },
        `${guide.code} has ${String(guide.chapters)} chapters in the plan and ${String(guide.sheets.length)} in its questions`,
      );

  const home: Home = {
    updated: progress.updated,
    goal: progress.goal,
    ladder: course.ladder,
    work: progress.work,
    parts: course.parts.map(({ n, first, last }) => ({ n, first, last })),
    sheets: guides
      .filter((guide) => guide.sheets.length > 0)
      .map(({ id, documents: own }) => ({
        book: id,
        chapters: sheets.filter((sheet) => sheet.book === id).length,
        documents: own.map((each) => each.id),
      })),
    research: research.map((each) => each.id),
    decisions: decisions.length,
    written: written.lessons.map((each) => each.n),
  };
  const inPart = (part: (typeof course.parts)[number]) =>
    course.lessons.filter((lesson) => lesson.n >= part.first && lesson.n <= part.last);
  const files: ReadonlyArray<readonly [string, SiteFile]> = [
    [
      fileName.lessons,
      {
        _tag: 'Lessons',
        parts: course.parts.map((part) => ({
          ...part,
          lessons: inPart(part).map(({ n, title, can }) => ({ n, title, can })),
        })),
      },
    ],
    ...course.parts.map(
      (part) =>
        [
          fileName.part(part.n),
          { _tag: 'Part', n: part.n, title: part.title, lessons: inPart(part) },
        ] as const,
    ),
    [fileName.guides, { _tag: 'Guides', guides }],
    ...sheets.map((sheet) => [fileName.sheet(sheet.book, sheet.n), sheet] as const),
    ...documents.map(
      ({ book, id, title, document }) =>
        [fileName.bookDocument(book, id), { ...document, title }] as const,
    ),
    [fileName.decisions, { _tag: 'Decisions', decisions }],
    ...questions.map((each) => [fileName.decision(each.decision.n), each] as const),
    ...written.lessons.map((each) => [fileName.written(each.n), each] as const),
    [
      fileName.research,
      {
        _tag: 'Research',
        files: research.map(({ id, title, lead, document }) => ({
          id,
          title,
          lead,
          sections: document.sections.length,
        })),
      },
    ],
    ...research.map(({ id, document }) => [fileName.researchFile(id), document] as const),
    [fileName.visuals, { _tag: 'Visuals', visuals: course.visuals }],
    [fileName.plan, yield* readPlan(yield* read('course.md'))],
  ];
  return {
    home,
    files: new Map(files.map(([name, file]) => [name, encode(file)])),
    /** The content file each served picture is, by the name it is served under. */
    pictures: written.pictures,
  };
});

export type Site = Effect.Success<ReturnType<typeof compileSite>>;
