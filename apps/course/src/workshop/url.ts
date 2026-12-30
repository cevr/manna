/**
 * The workshop's addresses, every one under `/workshop`. Which lesson, book and chapter, the teacher's switch and each filter are in
 * the URL and nowhere else, so every view has a link and Back works with no code that knows of it.
 */
import { Codec, Field, Place } from '@manna/url-state';
import { Option, Schema } from 'effect';

import { BookId, type Home, VisualKind } from '../content/schema.ts';

/** A lesson's, part's or chapter's number in a path. */
const Whole = Codec.Int.pipe((whole) => whole.check(Schema.isGreaterThan(0)));

const Section = Field.struct({ section: Field.key(Codec.Int, { default: 0, history: 'push' }) });

const Sheet = Field.struct({ teacher: Field.key(Codec.Flag, { default: false }) });

export const ANSWERED = ['all', 'open', 'answered'] as const;
/** What of a written lesson is on the page: a form it is taught from, its sources, or the slides that go beside it. */
export const FORMS = ['chapter', 'guide', 'outline', 'sources', 'slides'] as const;
export const KINDS = ['all', ...VisualKind.literals] as const;

const Written = Field.struct({
  form: Field.key(Codec.literals(FORMS), { default: 'chapter', history: 'push' }),
  teacher: Field.key(Codec.Flag, { default: false }),
});

/** Every address there is. `stage` is a rung of the ladder, -1 for the whole of it. */
export const places = {
  home: Place.make({ path: '/workshop' }),
  plan: Place.make({ path: '/workshop/plan', query: Section }),
  lessons: Place.make({
    path: '/workshop/lessons',
    query: Field.struct({ stage: Field.key(Codec.Int, { default: -1 }) }),
  }),
  lesson: Place.make({
    path: '/workshop/lessons/:lesson',
    params: { lesson: Whole },
    query: Written,
  }),
  guides: Place.make({ path: '/workshop/guides' }),
  book: Place.make({ path: '/workshop/guides/:book', params: { book: BookId } }),
  sheet: Place.make({
    path: '/workshop/guides/:book/:chapter',
    params: { book: BookId, chapter: Whole },
    query: Sheet,
  }),
  document: Place.make({
    path: '/workshop/guides/:book/about/:document',
    params: { book: BookId, document: Codec.Segment },
    query: Section,
  }),
  decisions: Place.make({
    path: '/workshop/decisions',
    query: Field.struct({ show: Field.key(Codec.literals(ANSWERED), { default: 'all' }) }),
  }),
  decision: Place.make({ path: '/workshop/decisions/:decision', params: { decision: Whole } }),
  research: Place.make({ path: '/workshop/research' }),
  researchFile: Place.make({
    path: '/workshop/research/:file',
    params: { file: Codec.Segment },
    query: Section,
  }),
  visuals: Place.make({
    path: '/workshop/visuals',
    query: Field.struct({
      kind: Field.key(Codec.literals(KINDS), { default: 'all' }),
      part: Field.key(Codec.Int, { default: 0 }),
    }),
  }),
} as const;

/** The addresses, written: a link is made here and read by `routeOf`, from one declaration. */
export const to = {
  home: () => Place.href(places.home, { path: {}, query: {}, hash: {} }),
  plan: (section = 0) => Place.href(places.plan, { path: {}, query: { section }, hash: {} }),
  lessons: (stage = -1) => Place.href(places.lessons, { path: {}, query: { stage }, hash: {} }),
  lesson: (lesson: number, form: (typeof FORMS)[number] = 'chapter', teacher = false) =>
    Place.href(places.lesson, { path: { lesson }, query: { form, teacher }, hash: {} }),
  guides: () => Place.href(places.guides, { path: {}, query: {}, hash: {} }),
  book: (book: BookId) => Place.href(places.book, { path: { book }, query: {}, hash: {} }),
  sheet: (book: BookId, chapter: number, teacher = false) =>
    Place.href(places.sheet, { path: { book, chapter }, query: { teacher }, hash: {} }),
  document: (book: BookId, document: string, section = 0) =>
    Place.href(places.document, { path: { book, document }, query: { section }, hash: {} }),
  decisions: (show: (typeof ANSWERED)[number] = 'all') =>
    Place.href(places.decisions, { path: {}, query: { show }, hash: {} }),
  decision: (decision: number) =>
    Place.href(places.decision, { path: { decision }, query: {}, hash: {} }),
  research: () => Place.href(places.research, { path: {}, query: {}, hash: {} }),
  researchFile: (file: string, section = 0) =>
    Place.href(places.researchFile, { path: { file }, query: { section }, hash: {} }),
  visuals: (kind: (typeof KINDS)[number] = 'all', part = 0) =>
    Place.href(places.visuals, { path: {}, query: { kind, part }, hash: {} }),
} as const;

/** Where an address leads, with what the page there needs to know. */
export type Route =
  | { readonly _tag: 'Home' }
  | { readonly _tag: 'Plan'; readonly section: number }
  | { readonly _tag: 'Lessons'; readonly stage: number }
  | {
      readonly _tag: 'Lesson';
      readonly lesson: number;
      readonly part: number;
      readonly form: (typeof FORMS)[number];
      readonly teacher: boolean;
    }
  | { readonly _tag: 'Guides' }
  | { readonly _tag: 'Book'; readonly book: BookId }
  | {
      readonly _tag: 'Sheet';
      readonly book: BookId;
      readonly chapter: number;
      readonly teacher: boolean;
    }
  | {
      readonly _tag: 'Document';
      readonly book: BookId;
      readonly document: string;
      readonly section: number;
    }
  | { readonly _tag: 'Decisions'; readonly show: (typeof ANSWERED)[number] }
  | { readonly _tag: 'Question'; readonly decision: number }
  | { readonly _tag: 'Research' }
  | { readonly _tag: 'ResearchFile'; readonly file: string; readonly section: number }
  | {
      readonly _tag: 'Visuals';
      readonly kind: (typeof KINDS)[number];
      readonly part: number;
    }
  | { readonly _tag: 'Nowhere' };

/** Where `href` leads: a lesson, chapter or file the course does not hold leads nowhere. */
export const routeOf = (
  home: Pick<Home, 'parts' | 'sheets' | 'research' | 'decisions'>,
  href: string,
): Route => {
  const partOf = (lesson: number) =>
    Option.fromUndefinedOr(home.parts.find((part) => part.first <= lesson && lesson <= part.last));
  const sheets = (book: BookId) => home.sheets.find((each) => each.book === book);
  const readings: ReadonlyArray<() => Option.Option<Route>> = [
    () => Option.map(Place.decode(places.home, href), () => ({ _tag: 'Home' })),
    () => Option.map(Place.decode(places.plan, href), ({ query }) => ({ _tag: 'Plan', ...query })),
    () =>
      Option.map(Place.decode(places.lessons, href), ({ query }) => ({
        _tag: 'Lessons',
        ...query,
      })),
    () =>
      Option.flatMap(Place.decode(places.lesson, href), ({ path, query }) =>
        Option.map(partOf(path.lesson), (part) => ({
          _tag: 'Lesson',
          ...path,
          ...query,
          part: part.n,
        })),
      ),
    () => Option.map(Place.decode(places.guides, href), () => ({ _tag: 'Guides' })),
    () => Option.map(Place.decode(places.book, href), ({ path }) => ({ _tag: 'Book', ...path })),
    () =>
      Option.map(
        Option.filter(
          Place.decode(places.sheet, href),
          ({ path }) => sheets(path.book)?.chapters.includes(path.chapter) ?? false,
        ),
        ({ path, query }) => ({ _tag: 'Sheet', ...path, ...query }),
      ),
    () =>
      Option.map(
        Option.filter(
          Place.decode(places.document, href),
          ({ path }) => sheets(path.book)?.documents.includes(path.document) ?? false,
        ),
        ({ path, query }) => ({ _tag: 'Document', ...path, ...query }),
      ),
    () =>
      Option.map(Place.decode(places.decisions, href), ({ query }) => ({
        _tag: 'Decisions',
        ...query,
      })),
    () =>
      Option.map(
        Option.filter(
          Place.decode(places.decision, href),
          ({ path }) => path.decision <= home.decisions,
        ),
        ({ path }) => ({ _tag: 'Question', ...path }),
      ),
    () => Option.map(Place.decode(places.research, href), () => ({ _tag: 'Research' })),
    () =>
      Option.map(
        Option.filter(Place.decode(places.researchFile, href), ({ path }) =>
          home.research.includes(path.file),
        ),
        ({ path, query }) => ({ _tag: 'ResearchFile', ...path, ...query }),
      ),
    () =>
      Option.map(Place.decode(places.visuals, href), ({ query }) => ({
        _tag: 'Visuals',
        ...query,
      })),
  ];
  return Option.getOrElse(Option.firstSomeOf(readings.map((read) => read())), (): Route => ({
    _tag: 'Nowhere',
  }));
};
