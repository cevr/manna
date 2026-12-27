/**
 * What the page reads: the shape of each file the build compiles from `content/` and serves by
 * its name. The compiler writes these and the page decodes them, so the two cannot drift.
 */
import { Schema } from 'effect';

/** Text already rendered to HTML by the build, from the course's own Markdown. */
const Html = Schema.String;

/** The nine source books' ids, in the order the course takes them. */
export const BookId = Schema.Literals(['sdp', 'ssp', 'cis', 'pp', 'pk', 'da', 'aa', 'gc', 'dar']);
export type BookId = typeof BookId.Type;

/** The kinds of visual: a painting we have, a found print, a found map, a diagram to draw, a painting to make. */
export const VisualKind = Schema.Literals(['have', 'found', 'map', 'draw', 'paint']);
export type VisualKind = typeof VisualKind.Type;

/** Where a piece of the work stands. */
export const WorkState = Schema.Literals([
  'not started',
  'under way',
  'in review',
  'waiting for the owner',
  'done',
]);

/** A lesson named from elsewhere. */
export const LessonRef = Schema.Struct({ n: Schema.Int, title: Schema.String });
export type LessonRef = typeof LessonRef.Type;

const PartSummary = Schema.Struct({
  n: Schema.Int,
  title: Schema.String,
  intro: Html,
  first: Schema.Int,
  last: Schema.Int,
});

/** A stage of the ladder: `first` and `last` are 0 for the stage before any lesson. */
export const Stage = Schema.Struct({
  at: Schema.Int,
  first: Schema.Int,
  last: Schema.Int,
  knows: Html,
  can: Html,
});
export type Stage = typeof Stage.Type;

const Deliverable = Schema.Struct({
  title: Schema.String,
  to: Schema.Literals(['research', 'plan', 'guides', 'lessons', 'visuals', 'decisions']),
  state: WorkState,
  figures: Schema.String,
  note: Schema.String,
});

/** What the first screen shows, and the little the page must know before any file comes. */
export const Home = Schema.Struct({
  updated: Schema.String,
  goal: Schema.Struct({ on: Schema.String, words: Schema.Array(Schema.String) }),
  ladder: Schema.Array(Stage),
  work: Schema.Array(Deliverable),
  parts: Schema.Array(Schema.Struct({ n: Schema.Int, first: Schema.Int, last: Schema.Int })),
  sheets: Schema.Array(
    Schema.Struct({ book: BookId, chapters: Schema.Int, documents: Schema.Array(Schema.String) }),
  ),
  research: Schema.Array(Schema.String),
  /** How many decisions there are. */
  decisions: Schema.Int,
  /** The lessons that are written, by number. */
  written: Schema.Array(Schema.Int),
});
export type Home = typeof Home.Type;

const Visual = Schema.Struct({
  id: Schema.String,
  lessons: Schema.Array(LessonRef),
  what: Html,
  kind: VisualKind,
  source: Html,
  forms: Schema.Array(Schema.String),
});
export type Visual = typeof Visual.Type;

const Lesson = Schema.Struct({
  n: Schema.Int,
  title: Schema.String,
  can: Html,
  needs: Schema.Array(LessonRef),
  unlocks: Schema.Array(LessonRef),
  scripture: Html,
  sources: Schema.Array(
    Schema.Struct({ code: Schema.String, book: Schema.String, ref: Schema.String }),
  ),
  history: Html,
  types: Html,
  visuals: Schema.Array(Visual),
  /** Each entry in pieces, so that every chapter it names leads to its own sheet. */
  questions: Schema.Array(
    Schema.Array(
      Schema.Struct({
        text: Schema.String,
        sheet: Schema.OptionFromOptionalKey(Schema.Struct({ book: BookId, chapter: Schema.Int })),
      }),
    ),
  ),
  handbook: Html,
  care: Schema.OptionFromOptionalKey(Html),
});
export type Lesson = typeof Lesson.Type;

/** Every lesson by its title, under its part. */
const LessonsFile = Schema.TaggedStruct('Lessons', {
  parts: Schema.Array(
    Schema.Struct({
      ...PartSummary.fields,
      lessons: Schema.Array(Schema.Struct({ ...LessonRef.fields, can: Html })),
    }),
  ),
});

/** The lessons of one part, each whole. */
const PartFile = Schema.TaggedStruct('Part', {
  n: Schema.Int,
  title: Schema.String,
  lessons: Schema.Array(Lesson),
});

const Form = Schema.Struct({ title: Schema.String, html: Html });

/** A written lesson: the forms it is taught from, the key and sources, and its slides apart. */
const WrittenFile = Schema.TaggedStruct('Written', {
  n: Schema.Int,
  chapter: Form,
  guide: Form,
  key: Form,
  outline: Form,
  sources: Form,
  slides: Form,
});
export type WrittenFile = typeof WrittenFile.Type;

const Weight = Schema.Struct({
  name: Schema.Literals(['Core', 'Supporting', 'Background']),
  chapters: Schema.String,
  count: Schema.Int,
  questions: Schema.String,
});

const Guide = Schema.Struct({
  id: BookId,
  code: Schema.String,
  title: Schema.String,
  author: Schema.String,
  state: WorkState,
  note: Schema.String,
  chapters: Schema.Int,
  planned: Schema.String,
  whose: Schema.String,
  weights: Schema.Array(Weight),
  items: Schema.Int,
  sheets: Schema.Array(
    Schema.Struct({
      n: Schema.Int,
      label: Schema.String,
      title: Schema.String,
      questions: Schema.Int,
      exercises: Schema.Int,
    }),
  ),
  documents: Schema.Array(Schema.Struct({ id: Schema.String, title: Schema.String })),
});
export type Guide = typeof Guide.Type;

/** The nine study guides. */
const GuidesFile = Schema.TaggedStruct('Guides', { guides: Schema.Array(Guide) });

const Item = Schema.Struct({
  n: Schema.Int,
  text: Html,
  ref: Schema.String,
  note: Schema.String,
  section: Schema.String,
  answers: Schema.Array(
    Schema.Struct({
      question: Schema.String,
      ref: Schema.String,
      words: Schema.Array(Schema.String),
    }),
  ),
});
export type Item = typeof Item.Type;

/** One chapter of a book's questions, with what the teacher needs beside them. */
const SheetFile = Schema.TaggedStruct('Sheet', {
  book: BookId,
  n: Schema.Int,
  label: Schema.String,
  title: Schema.String,
  questions: Schema.Array(Item),
  exercises: Schema.Array(Item),
  teacher: Html,
});
export type SheetFile = typeof SheetFile.Type;

const Option_ = Schema.Struct({ letter: Schema.String, text: Html, recommended: Schema.Boolean });

const Decision = Schema.Struct({
  n: Schema.Int,
  title: Html,
  options: Schema.Array(Option_),
  recommendation: Html,
  evidence: Html,
  answer: Schema.OptionFromOptionalKey(
    Schema.Struct({
      choice: Schema.String,
      words: Schema.String,
      on: Schema.String,
      changed: Html,
    }),
  ),
});
export type Decision = typeof Decision.Type;

/** What only the owner can decide. */
const DecisionsFile = Schema.TaggedStruct('Decisions', {
  decisions: Schema.Array(Decision),
});

/** A long document cut at its headings, its findings named first. */
const DocumentFile = Schema.TaggedStruct('Document', {
  title: Schema.String,
  intro: Html,
  sections: Schema.Array(
    Schema.Struct({ n: Schema.Int, title: Schema.String, finding: Schema.Boolean, html: Html }),
  ),
});
export type DocumentFile = typeof DocumentFile.Type;

/** One decision with the question as it was put to him, in full. */
const QuestionFile = Schema.TaggedStruct('Question', {
  decision: Decision,
  document: DocumentFile,
});

/** The research files by title. */
const ResearchFile = Schema.TaggedStruct('Research', {
  files: Schema.Array(
    Schema.Struct({ id: Schema.String, title: Schema.String, lead: Html, sections: Schema.Int }),
  ),
});

/** Every visual the lessons call for. */
const VisualsFile = Schema.TaggedStruct('Visuals', { visuals: Schema.Array(Visual) });

/** Any file the page fetches. */
export const SiteFile = Schema.Union([
  LessonsFile,
  PartFile,
  WrittenFile,
  GuidesFile,
  SheetFile,
  DecisionsFile,
  QuestionFile,
  DocumentFile,
  ResearchFile,
  VisualsFile,
]);
export type SiteFile = typeof SiteFile.Type;
