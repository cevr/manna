/** The reader's addresses: the front page and where it opens, the tour and its stops, the chart, a lesson, a book, a chapter of it and its study, a note. */
import { Codec, Field, parseHref, Place } from '@manna/url-state';
import { Option, Schema } from 'effect';

import { BookId, type Front, type Target } from '../content/schema.ts';
import { stopAt, stopHref, type StopLink, StopPlace } from '../stops/address.ts';

const Whole = Codec.Int.pipe((whole) => whole.check(Schema.isGreaterThan(0)));

/** The front page's sections, empty for its top. */
const SECTIONS = ['', 'path', 'books', 'index'] as const;
export type Section = (typeof SECTIONS)[number];

export const places = {
  front: Place.make({
    path: '/',
    hash: Field.struct({
      at: Field.key(Codec.literals(SECTIONS), { default: '', history: 'push' }),
    }),
  }),
  /** The list of the tour's stops. */
  tour: Place.make({ path: '/stops' }),
  stop: StopPlace,
  /** The chart, whose view, open record and chapter of the story are the chart's own to read (`Chart`, `src/chart/url.ts`). */
  chart: Place.make({
    path: '/chart',
    query: Field.struct({
      view: Field.key(Codec.Text, { default: '', history: 'push' }),
      at: Field.key(Codec.Text, { default: '', history: 'push' }),
      chapter: Field.key(Codec.Text, { default: '', history: 'push' }),
    }),
  }),
  lesson: Place.make({ path: '/lessons/:lesson', params: { lesson: Whole } }),
  book: Place.make({ path: '/books/:book', params: { book: BookId } }),
  chapter: Place.make({
    path: '/books/:book/:chapter',
    params: { book: BookId, chapter: Whole },
    /** The paragraph it opens at, empty for its top. */
    hash: Field.struct({
      at: Field.key(Codec.Text, { default: '', history: 'push' }),
    }),
  }),
  study: Place.make({
    path: '/books/:book/:chapter/study',
    params: { book: BookId, chapter: Whole },
  }),
  note: Place.make({ path: '/notes/:note', params: { note: Codec.Segment } }),
} as const;

const chartAt = (query: {
  readonly view?: string;
  readonly at?: string;
  readonly chapter?: string;
}) =>
  Place.href(places.chart, {
    path: {},
    query: { view: '', at: '', chapter: '', ...query },
    hash: {},
  });

/** The addresses, written: a link is made here and read by `routeOf`, from one declaration. */
export const to = {
  front: (at: Section = '') => Place.href(places.front, { path: {}, query: {}, hash: { at } }),
  /** The chart with its years across: its own bare address opens the story told on it. */
  chart: () => chartAt({ view: 'scroll' }),
  /** A record open on the chart. */
  record: (at: string) => chartAt({ at }),
  /** A chapter of the story told on the chart. */
  told: (chapter: string) => chartAt({ chapter }),
  tour: () => Place.href(places.tour, { path: {}, query: {}, hash: {} }),
  stop: stopHref,
  lesson: (lesson: number) => Place.href(places.lesson, { path: { lesson }, query: {}, hash: {} }),
  book: (book: BookId) => Place.href(places.book, { path: { book }, query: {}, hash: {} }),
  chapter: (book: BookId, chapter: number, at = '') =>
    Place.href(places.chapter, { path: { book, chapter }, query: {}, hash: { at } }),
  study: (book: BookId, chapter: number) =>
    Place.href(places.study, { path: { book, chapter }, query: {}, hash: {} }),
  note: (note: string) => Place.href(places.note, { path: { note }, query: {}, hash: {} }),
} as const;

/** The keys of the chart's address, all of which it had at `/` before it stood in the site. */
export const CHART_KEYS = ['view', 'at', 'depth', 'step', 'draw', 'sheet', 'chapter'] as const;

/** Where an old address of the chart leads now: `/` with any of its keys is `/chart` with the same query. */
export const movedTo = (href: string): Option.Option<string> => {
  const { pathname, search, hash, searchParams } = parseHref(href);
  return Option.liftPredicate(
    `/chart${search}${hash}`,
    () => pathname === '/' && CHART_KEYS.some((key) => searchParams.has(key)),
  );
};

/** The one way out of the reader's pages to the ones that follow the work. */
export const WORKSHOP = '/workshop';

/** The page a link's target has, opened at the paragraph `at` of a chapter; a verse opens beside its line and has none. */
export const hrefOf = (target: Target, at = ''): Option.Option<string> => {
  if (target.kind === 'chapter') {
    const [book, n] = target.id.split('-');
    return Option.map(Schema.decodeUnknownOption(BookId)(book), (own) =>
      to.chapter(own, Number(n), at),
    );
  }
  if (target.kind === 'note') return Option.some(to.note(target.id));
  if (target.kind === 'lesson') return Option.some(to.lesson(Number(target.id)));
  return Option.none();
};

export type Route =
  | { readonly _tag: 'Front'; readonly at: Section }
  | { readonly _tag: 'Chart' }
  | { readonly _tag: 'Tour' }
  | ({ readonly _tag: 'Stop' } & StopLink)
  | { readonly _tag: 'Lesson'; readonly lesson: number }
  | { readonly _tag: 'Book'; readonly book: BookId }
  | {
      readonly _tag: 'Chapter';
      readonly book: BookId;
      readonly chapter: number;
      readonly at: string;
    }
  | { readonly _tag: 'Study'; readonly book: BookId; readonly chapter: number }
  | { readonly _tag: 'Note'; readonly note: string }
  | { readonly _tag: 'Nowhere' };

/** Where `href` leads: a lesson, chapter or note that is not here leads nowhere. */
export const routeOf = (front: Pick<Front, 'last' | 'books' | 'notes'>, href: string): Route => {
  const isHere = (book: BookId, chapter: number) =>
    front.books.some((each) => each.id === book && chapter <= each.chapters);
  const readings: ReadonlyArray<Option.Option<Route>> = [
    Option.map(Place.decode(places.front, href), ({ hash }) => ({ _tag: 'Front', ...hash })),
    Option.map(Place.decode(places.chart, href), () => ({ _tag: 'Chart' })),
    Option.map(Place.decode(places.tour, href), () => ({ _tag: 'Tour' })),
    Option.map(stopAt(href), (link) => ({ _tag: 'Stop', ...link })),
    Option.map(
      Option.filter(Place.decode(places.lesson, href), ({ path }) => path.lesson <= front.last),
      ({ path }) => ({ _tag: 'Lesson', ...path }),
    ),
    Option.map(Place.decode(places.book, href), ({ path }) => ({ _tag: 'Book', ...path })),
    Option.map(
      Option.filter(Place.decode(places.chapter, href), ({ path }) =>
        isHere(path.book, path.chapter),
      ),
      ({ path, hash }) => ({ _tag: 'Chapter', ...path, ...hash }),
    ),
    Option.map(
      Option.filter(Place.decode(places.study, href), ({ path }) =>
        isHere(path.book, path.chapter),
      ),
      ({ path }) => ({ _tag: 'Study', ...path }),
    ),
    Option.map(
      Option.filter(Place.decode(places.note, href), ({ path }) => front.notes.includes(path.note)),
      ({ path }) => ({ _tag: 'Note', ...path }),
    ),
  ];
  return Option.getOrElse(Option.firstSomeOf(readings), (): Route => ({ _tag: 'Nowhere' }));
};

/** The part of its page a route opens at: a section of the front page, or a paragraph of a chapter. */
export const partOf = (route: Route): Option.Option<string> => {
  if (route._tag !== 'Front' && route._tag !== 'Chapter') return Option.none();
  return Option.liftPredicate(route.at, (at) => at !== '');
};

/** The chart's page, whatever is open on it. */
export const CHART = '/chart';

/** The one address of the page a route shows, however the reader's address wrote it. */
export const pageOf = (route: Route): string => {
  if (route._tag === 'Front') return to.front();
  if (route._tag === 'Chart') return CHART;
  if (route._tag === 'Tour') return to.tour();
  if (route._tag === 'Stop') return to.stop({ stop: route.stop, to: '' });
  if (route._tag === 'Lesson') return to.lesson(route.lesson);
  if (route._tag === 'Book') return to.book(route.book);
  if (route._tag === 'Chapter') return to.chapter(route.book, route.chapter);
  if (route._tag === 'Study') return to.study(route.book, route.chapter);
  if (route._tag === 'Note') return to.note(route.note);
  return '';
};
