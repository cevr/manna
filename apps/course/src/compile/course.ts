/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Option, Schema } from 'effect';

import {
  type BookId,
  type Lesson,
  type LessonRef,
  type Stage,
  type Visual,
  VisualKind,
} from '../content/schema.ts';
import { BOOKS, titleOf } from './books.ts';
import { inline, plain } from './markdown.ts';
import {
  type Line,
  linesOf,
  refuse,
  type Row,
  type Section,
  sectionNamed,
  sectionsOf,
  tableOf,
  wholeNumber,
} from './source.ts';

const FILE = 'course.md';

/** The fields of a lesson's block, by the words the plan heads them with. */
const FIELDS = [
  'After it the learner can',
  'Needs first',
  'Scripture',
  'Sources',
  'History',
  'Types',
  'Visuals',
  'Questions from',
  'Handbook study',
] as const;
const CARE = 'Take care';

interface Field {
  readonly at: Line;
  readonly text: string;
}

/** A lesson's block as the plan writes it: each field's words, by its head. */
interface Block {
  readonly n: number;
  readonly title: string;
  readonly part: number;
  readonly at: Line;
  readonly fields: ReadonlyMap<string, Field>;
}

const blockOf = Effect.fn('course.block')(function* (section: Section, part: number) {
  const heading = /^(\d+)\. (.+)$/.exec(section.title);
  if (heading === null) return yield* refuse(section.heading, 'a lesson is headed "#### n. Title"');
  const n = yield* wholeNumber(section.heading, heading[1] ?? '', 'the lesson');
  const named = `lesson ${String(n)}`;
  const fields = new Map<string, Field>();
  for (const at of section.lines) {
    if (at.text.trim() === '') continue;
    const field = /^- \*\*([^*]+):\*\* (.+)$/.exec(at.text);
    const head = field?.[1] ?? '';
    if (![...FIELDS, CARE].some((known) => known === head))
      return yield* refuse(at, `${named} has a line that is none of its fields: "${at.text}"`);
    if (fields.has(head)) return yield* refuse(at, `${named} has two "${head}" lines`);
    fields.set(head, { at, text: (field?.[2] ?? '').trim() });
  }
  for (const head of FIELDS)
    if (!fields.has(head)) return yield* refuse(section.heading, `${named} has no "${head}" line`);
  return { n, title: plain(heading[2] ?? ''), part, at: section.heading, fields } satisfies Block;
});

/** A block's required field, which `blockOf` has shown it holds. */
const fieldOf = (block: Block, head: (typeof FIELDS)[number]): Field =>
  block.fields.get(head) ?? { at: block.at, text: '' };

const partOf = Effect.fn('course.part')(function* (section: Section) {
  const heading = /^Part (\d+)\. (.+) \(lessons (\d+)-(\d+)\)$/.exec(section.title);
  if (heading === null)
    return yield* refuse(section.heading, 'a part is headed "### Part n. Title (lessons a-b)"');
  const n = yield* wholeNumber(section.heading, heading[1] ?? '', 'the part');
  const first = Number(heading[3]);
  const last = Number(heading[4]);
  const { before, sections } = sectionsOf(section.lines, [4]);
  const blocks = yield* Effect.forEach(sections, (lesson) => blockOf(lesson, n));
  if (blocks[0]?.n !== first || blocks.at(-1)?.n !== last)
    return yield* refuse(
      section.heading,
      `part ${String(n)} says lessons ${String(first)}-${String(last)} and holds ${String(blocks[0]?.n)}-${String(blocks.at(-1)?.n)}`,
    );
  const intro = inline(
    before
      .map((line) => line.text.trim())
      .filter((text) => text !== '')
      .join(' '),
  );
  return { n, title: plain(heading[2] ?? ''), intro, first, last, blocks, at: section.heading };
});

/** A comma-separated list of lesson numbers, each a lesson there is. */
const lessonsNamed = Effect.fn('course.lessonsNamed')(function* (
  at: Line,
  text: string,
  titles: ReadonlyMap<number, string>,
) {
  return yield* Effect.forEach(text.split(','), (each) =>
    Effect.gen(function* () {
      const n = yield* wholeNumber(at, each.trim(), 'a lesson named here');
      const title = titles.get(n);
      if (title === undefined) return yield* refuse(at, `there is no lesson ${String(n)}`);
      return { n, title } satisfies LessonRef;
    }),
  );
});

const isKind = Schema.is(VisualKind);
const FORMS = new Map([
  ['T', 'Textbook'],
  ['S', 'Slide'],
  ['G', 'Study guide'],
  ['W', 'Wall'],
]);

const visualOf = Effect.fn('course.visual')(function* (
  row: Row,
  order: number,
  titles: ReadonlyMap<number, string>,
) {
  const [id = '', lessons = '', what = '', kind = '', source = '', forms = ''] = row.cells;
  if (id !== `V${String(order + 1)}`)
    return yield* refuse(row.at, `expected visual V${String(order + 1)}, found "${id}"`);
  if (!isKind(kind)) return yield* refuse(row.at, `${id} has no known kind: "${kind}"`);
  const letters = forms.split(' ');
  for (const letter of letters)
    if (!FORMS.has(letter))
      return yield* refuse(row.at, `${id} names a form there is none of: "${letter}"`);
  return {
    id,
    lessons: yield* lessonsNamed(row.at, lessons, titles),
    what: inline(what),
    kind,
    source: inline(source),
    forms: letters.flatMap((letter) => FORMS.get(letter) ?? []),
  } satisfies Visual;
});

const stageOf = Effect.fn('course.stage')(function* (row: Row) {
  const [stage = '', lessons = '', knows = '', can = ''] = row.cells;
  const at = Number(plain(stage));
  const range = /^(\d+)-(\d+)$/.exec(lessons);
  if (!Number.isInteger(at)) return yield* refuse(row.at, `"${stage}" is no stage`);
  if (range === null && lessons !== 'none')
    return yield* refuse(row.at, `stage ${String(at)} names no lessons: "${lessons}"`);
  return {
    at,
    first: Number(range?.[1] ?? 0),
    last: Number(range?.[2] ?? 0),
    knows: inline(knows),
    can: inline(can),
  } satisfies Stage;
});

const ROMAN = new Map([
  ['I', 1],
  ['V', 5],
  ['X', 10],
  ['L', 50],
]);

/** A Roman numeral's number, 0 for none. */
export const roman = (numeral: string) => {
  const values = [...numeral].map((letter) => ROMAN.get(letter) ?? 0);
  return values.reduce((sum, value, at) => {
    if (value < (values[at + 1] ?? 0)) return sum - value;
    return sum + value;
  }, 0);
};

/** Whether a chapter's questions are here to lead to. */
type IsAsked = (book: BookId, chapter: number) => boolean;

/**
 * A "Questions from" entry in pieces: each chapter it names of a book whose questions are here with
 * its sheet, and what stands between them.
 */
const piecesOf = (text: string, isAsked: IsAsked) => {
  const [, code = '', chapters = ''] = /^([A-Z]+) ([IVXL\d, -]+)$/.exec(text) ?? [];
  const book = BOOKS.find((each) => each.code === code)?.id;
  const named = [...chapters.matchAll(/[IVXL]+|\d+/g)].map(([n]) => Number(n) || roman(n));
  if (book === undefined || !named.some((n) => isAsked(book, n)))
    return [{ text: plain(text), sheet: Option.none() }];
  return chapters.split(/([IVXL]+|\d+)/).flatMap((piece, at) => {
    if (piece === '') return [];
    if (at % 2 === 0) return [{ text: piece, sheet: Option.none() }];
    const chapter = Number(piece) || roman(piece);
    return [
      {
        text: [code, piece].slice(Number(at > 1)).join(' '),
        sheet: Option.filter(Option.some({ book, chapter }), (each) =>
          isAsked(each.book, each.chapter),
        ),
      },
    ];
  });
};

const listed = (text: string) =>
  text
    .split(';')
    .map((each) => each.trim())
    .filter((each) => each !== '');

const sourceNamed = (text: string) => {
  const cited = /^([A-Z][A-Z0-9]+)\s+(.+)$/.exec(text);
  if (cited === null) return { code: '', book: '', ref: plain(text) };
  const code = cited[1] ?? '';
  return { code, book: titleOf(code), ref: plain(cited[2] ?? '') };
};

const lessonOf = Effect.fn('course.lesson')(function* (
  block: Block,
  shared: {
    readonly titles: ReadonlyMap<number, string>;
    readonly visuals: ReadonlyMap<string, Visual>;
    readonly studies: ReadonlyMap<string, string>;
    readonly needs: ReadonlyMap<number, ReadonlyArray<LessonRef>>;
    readonly isAsked: IsAsked;
  },
) {
  const text = (head: (typeof FIELDS)[number]) => fieldOf(block, head).text;
  const drawn = fieldOf(block, 'Visuals');
  const visuals = yield* Effect.forEach(drawn.text.split(/; (?=V\d)/), (each) =>
    Effect.gen(function* () {
      const id = /^V\d+\b/.exec(each)?.[0] ?? each;
      const visual = shared.visuals.get(id);
      if (visual === undefined)
        return yield* refuse(
          drawn.at,
          `lesson ${String(block.n)} names no visual there is: "${id}"`,
        );
      return visual;
    }),
  );
  const care = block.fields.get(CARE);
  return {
    n: block.n,
    title: block.title,
    can: inline(text('After it the learner can')),
    needs: shared.needs.get(block.n) ?? [],
    unlocks: [...shared.needs]
      .filter(([, needs]) => needs.some((need) => need.n === block.n))
      .map(([n]) => ({ n, title: shared.titles.get(n) ?? '' })),
    scripture: inline(text('Scripture')),
    sources: listed(text('Sources')).map(sourceNamed),
    history: inline(text('History')),
    types: inline(text('Types')),
    visuals,
    questions: listed(text('Questions from')).map((each) => piecesOf(each, shared.isAsked)),
    handbook: inline(
      text('Handbook study').replace(/new study (\d+)/gi, (words, n: string) =>
        [words, shared.studies.get(n)].filter((each) => each !== undefined).join(': '),
      ),
    ),
    care: Option.map(Option.fromUndefinedOr(care), (field) => inline(field.text)),
  } satisfies Lesson;
});

/** The plan's size and weights of one book's guide. */
const planOf = Effect.fn('course.plan')(function* (guides: Section) {
  const parts = sectionsOf(guides.lines, [3]).sections;
  const size = yield* sectionNamed(FILE, parts, /^Size$/);
  const core = yield* sectionNamed(FILE, parts, /core first/);
  const sizes = yield* tableOf(size, ['Guide', 'Chapters', 'Questions', 'Whose']);
  const chapters = yield* tableOf(core, ['Book', 'Core (make first)', 'Supporting', 'Background']);
  const counts = yield* tableOf(core, [
    'Book',
    'Core',
    'Supporting',
    'Background',
    'Questions: core / supporting / background',
  ]);
  return yield* Effect.forEach(BOOKS, (book) =>
    Effect.gen(function* () {
      const row = sizes.find((each) => each.cells[0] === book.named);
      if (row === undefined)
        return yield* refuse(size.heading, `the size table has no row "${book.named}"`);
      const [, count = '', questions = '', whose = ''] = row.cells;
      const lists = chapters.find((each) => each.cells[0] === book.code);
      const numbers = counts.find((each) => each.cells[0] === book.code);
      const each = (numbers?.cells[4] ?? '').split(' / ');
      const weights = (['Core', 'Supporting', 'Background'] as const).flatMap((name, at) => {
        if (lists === undefined || numbers === undefined) return [];
        return [
          {
            name,
            chapters: plain(lists.cells[at + 1] ?? ''),
            count: Number(numbers.cells[at + 1]),
            questions: each[at] ?? '',
          },
        ];
      });
      const total = yield* wholeNumber(row.at, count, `${book.code}'s chapters`);
      const weighed = weights.reduce((sum, weight) => sum + weight.count, 0);
      if (weights.length > 0 && weighed !== total)
        return yield* refuse(
          numbers?.at ?? row.at,
          `${book.code} has ${String(total)} chapters and weights for ${String(weighed)}`,
        );
      return { ...book, chapters: total, planned: plain(questions), whose: plain(whose), weights };
    }),
  );
});

const noLessons: ReadonlyArray<LessonRef> = [];

/** The plan read whole: its ladder, parts, lessons, visuals and the size of each guide. A lesson leads to the questions of the chapters that are asked. */
export const readCourse = Effect.fn('course.read')(function* (
  text: string,
  isAsked: IsAsked = () => false,
) {
  const lines = linesOf(FILE, text);
  const { sections } = sectionsOf(lines, [2]);
  const named = (matches: RegExp) => sectionNamed(FILE, sections, matches);
  const lessonsAt = yield* named(/^7\. The lessons$/);
  const parts = yield* Effect.forEach(sectionsOf(lessonsAt.lines, [3]).sections, partOf);
  const blocks = parts.flatMap((part) => part.blocks);
  for (const [at, block] of blocks.entries())
    if (block.n !== at + 1)
      return yield* refuse(
        block.at,
        `expected lesson ${String(at + 1)}, found lesson ${String(block.n)}`,
      );
  const titles = new Map(blocks.map((block) => [block.n, block.title]));

  const visualsAt = yield* named(/^10\. The visuals$/);
  const rows = yield* tableOf(visualsAt, [
    'Id',
    'Lessons',
    'What',
    'Kind',
    'Source, or what to draw or paint',
    'Forms',
  ]);
  const visuals = yield* Effect.forEach(rows, (row, order) => visualOf(row, order, titles));

  const formsAt = yield* named(/^8\. The forms$/);
  const outlines = yield* sectionNamed(
    FILE,
    sectionsOf(formsAt.lines, [3]).sections,
    /new outline studies$/,
  );
  const studies = new Map(
    (yield* tableOf(outlines, ['No.', 'Study', 'Lessons'])).map((row) => [
      row.cells[0] ?? '',
      row.cells[1] ?? '',
    ]),
  );

  const needs = new Map(
    yield* Effect.forEach(blocks, (block) =>
      Effect.gen(function* () {
        const field = fieldOf(block, 'Needs first');
        if (field.text === 'nothing') return [block.n, noLessons] as const;
        const named: ReadonlyArray<LessonRef> = yield* lessonsNamed(field.at, field.text, titles);
        for (const need of named)
          if (need.n >= block.n)
            return yield* refuse(
              field.at,
              `lesson ${String(block.n)} needs lesson ${String(need.n)}, which is not before it`,
            );
        return [block.n, named] as const;
      }),
    ),
  );
  const shared = {
    titles,
    studies,
    needs,
    isAsked,
    visuals: new Map(visuals.map((visual) => [visual.id, visual])),
  };
  const lessons = yield* Effect.forEach(blocks, (block) => lessonOf(block, shared));

  const ladderAt = yield* named(/^4\. From 0 to 100$/);
  const stages = yield* tableOf(ladderAt, ['Stage', 'Lessons', 'What he knows', 'What he can do']);
  const ladder = yield* Effect.forEach(stages, stageOf);
  const climbed = ladder.filter((stage) => stage.last > 0);
  for (const [at, stage] of climbed.entries())
    if (stage.first !== (climbed[at - 1]?.last ?? 0) + 1)
      return yield* refuse(
        ladderAt.heading,
        `stage ${String(stage.at)} opens at lesson ${String(stage.first)}, not after the stage before it`,
      );
  if (climbed.at(-1)?.last !== lessons.length)
    return yield* refuse(ladderAt.heading, 'the ladder does not end at the last lesson');

  const guides = yield* planOf(yield* named(/^3\. The nine study guides/));
  return {
    ladder,
    parts: parts.map(({ n, title, intro, first, last }) => ({ n, title, intro, first, last })),
    lessons,
    visuals,
    guides,
  };
});

export type Course = Effect.Success<ReturnType<typeof readCourse>>;
