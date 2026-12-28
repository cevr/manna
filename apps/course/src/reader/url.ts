/** The reader's addresses: the front page and where it opens, a lesson, a chapter of a book, a note. */
import { Codec, Field, Place } from '@manna/url-state';
import { Option, Schema } from 'effect';

import { BookId, type Front, type Target } from '../content/schema.ts';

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
  lesson: Place.make({ path: '/lessons/:lesson', params: { lesson: Whole } }),
  chapter: Place.make({
    path: '/books/:book/:chapter',
    params: { book: BookId, chapter: Whole },
  }),
  note: Place.make({ path: '/notes/:note', params: { note: Codec.Segment } }),
} as const;

/** The addresses, written: a link is made here and read by `routeOf`, from one declaration. */
export const to = {
  front: (at: Section = '') => Place.href(places.front, { path: {}, query: {}, hash: { at } }),
  lesson: (lesson: number) => Place.href(places.lesson, { path: { lesson }, query: {}, hash: {} }),
  chapter: (book: BookId, chapter: number) =>
    Place.href(places.chapter, { path: { book, chapter }, query: {}, hash: {} }),
  note: (note: string) => Place.href(places.note, { path: { note }, query: {}, hash: {} }),
} as const;

/** The one way out of the reader's pages to the ones that follow the work. */
export const WORKSHOP = '/workshop';

/** The page a link's target has; a verse opens beside its line and has none. */
export const hrefOf = (target: Target): Option.Option<string> => {
  if (target.kind === 'note') return Option.some(to.note(target.id));
  if (target.kind === 'lesson') return Option.some(to.lesson(Number(target.id)));
  return Option.none();
};

export type Route =
  | { readonly _tag: 'Front'; readonly at: Section }
  | { readonly _tag: 'Lesson'; readonly lesson: number }
  | { readonly _tag: 'Chapter'; readonly book: BookId; readonly chapter: number }
  | { readonly _tag: 'Note'; readonly note: string }
  | { readonly _tag: 'Nowhere' };

/** Where `href` leads: a lesson, chapter or note that is not here leads nowhere. */
export const routeOf = (front: Pick<Front, 'last' | 'books' | 'notes'>, href: string): Route => {
  const isHere = (book: BookId, chapter: number) =>
    front.books.some((each) => each.id === book && each.here.some(({ n }) => n === chapter));
  const readings: ReadonlyArray<Option.Option<Route>> = [
    Option.map(Place.decode(places.front, href), ({ hash }) => ({ _tag: 'Front', ...hash })),
    Option.map(
      Option.filter(Place.decode(places.lesson, href), ({ path }) => path.lesson <= front.last),
      ({ path }) => ({ _tag: 'Lesson', ...path }),
    ),
    Option.map(
      Option.filter(Place.decode(places.chapter, href), ({ path }) =>
        isHere(path.book, path.chapter),
      ),
      ({ path }) => ({ _tag: 'Chapter', ...path }),
    ),
    Option.map(
      Option.filter(Place.decode(places.note, href), ({ path }) => front.notes.includes(path.note)),
      ({ path }) => ({ _tag: 'Note', ...path }),
    ),
  ];
  return Option.getOrElse(Option.firstSomeOf(readings), (): Route => ({ _tag: 'Nowhere' }));
};
