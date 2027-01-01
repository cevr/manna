/**
 * What the page reads: the shape of each file the build compiles from `content/` and serves by
 * its name. The compiler writes these and the page decodes them, so the two cannot drift.
 */
import { STOP_IDS } from '@manna/reckonings/stop-ids';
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
    Schema.Struct({
      book: BookId,
      /** The chapters whose questions are here, in order. */
      chapters: Schema.Array(Schema.Int),
      documents: Schema.Array(Schema.String),
    }),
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
      /** The answer in our own words, empty where the key has the book's alone. */
      reply: Schema.String,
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

/** What a link may lead to: a verse, a note, a lesson, or a chapter of a book. */
export const LinkKind = Schema.Literals(['verse', 'note', 'lesson', 'chapter']);
export type LinkKind = typeof LinkKind.Type;

const Target = Schema.Struct({ kind: LinkKind, id: Schema.String });
export type Target = typeof Target.Type;

const runFields = {
  text: Schema.String,
  stress: Schema.optionalKey(Schema.Literals(['em', 'strong'])),
  link: Schema.optionalKey(Target),
  footnote: Schema.optionalKey(Schema.Literal(true)),
  before: Schema.optionalKey(Schema.String),
  after: Schema.optionalKey(Schema.String),
  page: Schema.optionalKey(Schema.Int),
  answers: Schema.optionalKey(Schema.Array(Schema.String)),
  /** The line ends here as printed: a line of a poem, or of a printed note. */
  turn: Schema.optionalKey(Schema.Literal(true)),
  /** A note stands in the margin on the word before this mark, and carries the same letter. */
  letter: Schema.optionalKey(Schema.String),
} as const;

/** A note the book prints in its margin or at the foot of the page, and the mark it goes by there. */
const Aside = Schema.Struct({
  mark: Schema.String,
  runs: Schema.Array(Schema.Struct(runFields)),
});
export type Aside = typeof Aside.Type;

/**
 * A stretch of text that is of one kind throughout: plain or stressed words, a link, or a mark that
 * has no words: where a printed page begins, where a line ends, the letter of a note in the margin.
 * `before` and `after` are the stops that touch a link, kept on its line. `answers` are the
 * questions whose answer these words are part of.
 */
export const Run = Schema.Struct({ ...runFields, aside: Schema.optionalKey(Aside) });
export type Run = typeof Run.Type;

/** Hard words or years of a paragraph with what each means, which stand beside it by their letters. */
const Gloss = Schema.Array(
  Schema.Struct({ term: Schema.String, means: Schema.String, letter: Schema.String }),
);

/** One label of a drawing: how far down it points, in hundredths of the height, and what it says there. */
const Label = Schema.Struct({
  part: Schema.Literals(['gold', 'silver', 'brass', 'iron', 'feet']),
  at: Schema.Finite,
  text: Schema.String,
  name: Schema.String,
  refs: Schema.Array(Run),
});

/** How much a note holds: `full` has every section a note can have, `short` a few sentences. */
export const NoteForm = Schema.Literals(['full', 'short']);

/** What a picture that a note still wants would be. */
export const SlotKind = Schema.Literals(['map', 'painting', 'photograph']);

/** Something in the Bible that stands for a later one: each with its verses, and who says so. */
const TypeRow = Schema.Struct({
  type: Schema.Array(Run),
  antitype: Schema.Array(Run),
  typeVerses: Schema.Array(Run),
  antitypeVerses: Schema.Array(Run),
  /** The Bible itself, or the writer by name. */
  said: Schema.String,
  sources: Schema.Array(Run),
});

/** A piece of a page a reader reads. `id` is the piece's own, and empty where nothing names it. */
export const Block = Schema.Union([
  Schema.TaggedStruct('Heading', { id: Schema.String, text: Schema.String }),
  Schema.TaggedStruct('Words', {
    id: Schema.String,
    ref: Schema.String,
    runs: Schema.Array(Run),
    gloss: Gloss,
    /** Set as lines of verse. */
    poem: Schema.optionalKey(Schema.Literal(true)),
    /** The chapter `ref` cites, where it stands in one that is here. */
    cites: Schema.optionalKey(Target),
  }),
  Schema.TaggedStruct('Quote', { runs: Schema.Array(Run), ref: Schema.String, gloss: Gloss }),
  Schema.TaggedStruct('Table', {
    id: Schema.String,
    ref: Schema.String,
    /** Empty for a table the book prints without a head. */
    head: Schema.Array(Schema.String),
    rows: Schema.Array(Schema.Array(Schema.Array(Run))),
  }),
  Schema.TaggedStruct('Numbered', { items: Schema.Array(Schema.Array(Run)) }),
  /** A lesson's own questions, each with its answer and the place that gives it. */
  Schema.TaggedStruct('LookBack', {
    items: Schema.Array(Schema.Struct({ asks: Schema.Array(Run), answer: Schema.Array(Run) })),
  }),
  Schema.TaggedStruct('Named', {
    rows: Schema.Array(Schema.Struct({ name: Schema.String, runs: Schema.Array(Run) })),
  }),
  Schema.TaggedStruct('SayBack', { runs: Schema.Array(Run) }),
  Schema.TaggedStruct('Picture', {
    address: Schema.String,
    /** The same drawing made tall, for a screen too narrow to read the wide one on. */
    narrow: Schema.optionalKey(Schema.String),
    caption: Schema.String,
  }),
  Schema.TaggedStruct('GreatImage', { caption: Schema.String, labels: Schema.Array(Label) }),
  Schema.TaggedStruct('Types', {
    head: Schema.Struct({ type: Schema.String, antitype: Schema.String }),
    rows: Schema.Array(TypeRow),
  }),
  /** Where a note wants a picture it has not got: `brief` is for whoever finds it, and no page draws it. */
  Schema.TaggedStruct('Slot', { kind: SlotKind, brief: Schema.String }),
]);
export type Block = typeof Block.Type;

export const Verse = Schema.Struct({
  ref: Schema.String,
  verses: Schema.Array(
    Schema.Struct({
      n: Schema.Int,
      text: Schema.String,
      /** The chapter, on the first verse from one after the first named. */
      chapter: Schema.optionalKey(Schema.Int),
    }),
  ),
});
export type Verse = typeof Verse.Type;

/** What the links of one page open beside their line, by the id each link names. */
const Opens = Schema.Struct({
  verses: Schema.Record(Schema.String, Verse),
  notes: Schema.Record(Schema.String, Schema.Struct({ title: Schema.String, text: Schema.String })),
});
export type Opens = typeof Opens.Type;

/** A record named from another one, with the words that tie the two; without `to` it cannot be opened. */
const Tie = Schema.Struct({
  to: Schema.optionalKey(Target),
  title: Schema.String,
  why: Schema.String,
});
export type Tie = typeof Tie.Type;

const Painting = Schema.Struct({
  address: Schema.String,
  width: Schema.Int,
  height: Schema.Int,
  alt: Schema.String,
  caption: Schema.String,
});

/** A source a written lesson is taken from, each once: a chapter that is here, or a book that is not. */
const Deeper = Schema.Struct({
  title: Schema.String,
  where: Schema.String,
  to: Schema.optionalKey(Target),
  /** Words of the chapter to read at once, and the place in it they are from. */
  excerpt: Schema.optionalKey(
    Schema.Struct({ text: Schema.String, ref: Schema.String, at: Schema.String }),
  ),
});
export type Deeper = typeof Deeper.Type;

/** A lesson as it is read: its written text, or its plan alone where none is written. */
const ReadLessonFile = Schema.TaggedStruct('ReadLesson', {
  n: Schema.Int,
  title: Schema.String,
  /** The title as the page's head sets it, with the links written in it. */
  heading: Schema.Array(Run),
  part: Schema.Struct({ n: Schema.Int, title: Schema.String }),
  lead: Schema.String,
  painting: Schema.OptionFromOptionalKey(Painting),
  /** Empty for a lesson that is only planned. */
  text: Schema.Array(Block),
  plan: Block,
  deeper: Schema.Array(Deeper),
  needs: Schema.Array(Tie),
  linkedFrom: Schema.Array(Tie),
  before: Schema.OptionFromOptionalKey(LessonRef),
  after: Schema.OptionFromOptionalKey(LessonRef),
  opens: Opens,
});
export type ReadLesson = typeof ReadLessonFile.Type;

/** One question of a chapter. `words` are the book's own that answer it, none where no key names them. */
const Ask = Schema.Struct({
  id: Schema.String,
  /** The question this one follows from, empty for the first of its number. */
  lead: Schema.String,
  question: Schema.String,
  /** The answer in our own words, empty where the key has the book's alone. */
  reply: Schema.String,
  /** The places of the Bible the passage gives for it. */
  verses: Schema.Array(Schema.String),
  words: Schema.Array(Schema.String),
});
export type Ask = typeof Ask.Type;

/** A piece of a chapter to be covered at once: blocks that follow one another, by their ids, and the questions they answer. */
const Passage = Schema.Struct({ blocks: Schema.Array(Schema.String), asks: Schema.Array(Ask) });
export type Passage = typeof Passage.Type;

/** A chapter named from elsewhere, by its place in the book and its number as printed. */
const ChapterRef = Schema.Struct({ n: Schema.Int, printed: Schema.Int, title: Schema.String });
export type ChapterRef = typeof ChapterRef.Type;

const BookRef = Schema.Struct({ id: BookId, title: Schema.String, author: Schema.String });

/** A chapter of an old book, whole, with the passages its questions ask about and everything that links to it. */
const ReadChapterFile = Schema.TaggedStruct('ReadChapter', {
  ...ChapterRef.fields,
  book: BookRef,
  /** The part of the book it stands in, empty where the book has none. */
  section: Schema.String,
  /** Whether the corpus lost the chapter's own heading, its title taken from the book's list of questions. */
  supplied: Schema.Boolean,
  /** The title as the page's head sets it, with the links written in it. */
  heading: Schema.Array(Run),
  linkedFrom: Schema.Array(Tie),
  before: Schema.OptionFromOptionalKey(ChapterRef),
  after: Schema.OptionFromOptionalKey(ChapterRef),
  text: Schema.Array(Block),
  /** In the order of the text, and none for a chapter that cannot be studied. */
  passages: Schema.Array(Passage),
  opens: Opens,
});
export type ReadChapter = typeof ReadChapterFile.Type;

/** A book's contents: its chapters in order, under its sections where it has them. */
const BookFile = Schema.TaggedStruct('Book', {
  ...BookRef.fields,
  edition: Schema.String,
  sections: Schema.Array(
    Schema.Struct({ title: Schema.String, chapters: Schema.Array(ChapterRef) }),
  ),
});
export type BookFile = typeof BookFile.Type;

/** A note on a person, a kingdom or a thing, and everything that links to it. */
const NoteFile = Schema.TaggedStruct('Note', {
  id: Schema.String,
  title: Schema.String,
  kind: Schema.String,
  text: Schema.Array(Block),
  verses: Schema.Array(Verse),
  neighbours: Schema.Array(Block),
  linkedFrom: Schema.Array(Tie),
  opens: Opens,
});
export type Note = typeof NoteFile.Type;

/** The periods the course dates, on one scale: `span` years long, each place on it in years from its start. */
const Years = Schema.Struct({
  span: Schema.Int,
  ticks: Schema.Array(Schema.Struct({ year: Schema.String, at: Schema.Int })),
  groups: Schema.Array(
    Schema.Struct({
      title: Schema.String,
      periods: Schema.Array(
        Schema.Struct({
          name: Schema.String,
          dates: Schema.String,
          start: Schema.Int,
          length: Schema.Int,
          /** The lesson that teaches it. */
          lesson: Schema.Int,
        }),
      ),
    }),
  ),
});
export type Years = typeof Years.Type;

/** The front page: the path of lessons, the books, the years and the index, and what may be opened at all. */
export const Front = Schema.Struct({
  feature: Schema.Struct({
    lesson: LessonRef,
    painting: Painting,
    opening: Schema.String,
  }),
  stages: Schema.Array(
    Schema.Struct({
      at: Schema.Int,
      can: Schema.String,
      parts: Schema.Array(
        Schema.Struct({ title: Schema.String, lessons: Schema.Array(LessonRef) }),
      ),
    }),
  ),
  written: Schema.Array(Schema.Int),
  books: Schema.Array(
    Schema.Struct({
      id: BookId,
      title: Schema.String,
      author: Schema.String,
      chapters: Schema.Int,
      /** How many of its chapters have questions to answer from memory. */
      studied: Schema.Int,
    }),
  ),
  years: Years,
  index: Schema.Array(
    Schema.Struct({
      title: Schema.String,
      entries: Schema.Array(
        Schema.Struct({ name: Schema.Array(Run), more: Schema.String, at: Schema.Array(Run) }),
      ),
    }),
  ),
  notes: Schema.Array(Schema.String),
  /** The course's last lesson. */
  last: Schema.Int,
});
export type Front = typeof Front.Type;

/** The stops of the tour in order. One not written yet is told by a `chapter` of the story on the chart. */
const TourFile = Schema.TaggedStruct('Tour', {
  stops: Schema.Array(
    Schema.Struct({
      id: Schema.Literals(STOP_IDS),
      title: Schema.String,
      isWritten: Schema.Boolean,
      chapter: Schema.String,
    }),
  ),
});
export type TourFile = typeof TourFile.Type;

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
  ReadLessonFile,
  ReadChapterFile,
  BookFile,
  NoteFile,
  TourFile,
]);
export type SiteFile = typeof SiteFile.Type;
