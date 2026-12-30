/** Where the reader stood on each page he left, so that Back and Forward bring him to it again. */
import type * as UrlAtom from '@manna/url-state/atom';
import { Data, Effect, Option, Schema } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import type * as Atom from 'effect/reactivity/Atom';

import { Seats } from './margin.ts';

/**
 * How far down a page he stood, and which of the parts it folds away were open, in the order he
 * opened them. A part goes by its place among the page's own, and one inside an opened box by the
 * box's place and then its own there: `3/0`. A passage of the study goes by its place, how it stands and at which
 * question: `q2/c0` covered, `q2/u0` uncovered. So no part's name changes when another opens. `seats` is how what stood beside the text was set.
 */
export const Stand = Schema.Struct({
  top: Schema.Finite,
  open: Schema.Array(Schema.String),
  seats: Seats,
});
export type Stand = typeof Stand.Type;

const stands = KeyValueStore.KeyValueStore.pipe(
  Effect.map((store) => KeyValueStore.toSchemaStore(store, Stand)),
);
const kept = KeyValueStore.layerStorage(() => window.sessionStorage);

const nameOf = (entry: string) => `stand-${entry}`;

/**
 * Keeps where the reader stands on a history entry, for as long as the tab lives, a reload included.
 * It is written before it answers, for the page may be going away; a browser that keeps nothing
 * brings him to the top.
 */
export const keepStand = (entry: string, stand: Stand) =>
  stands.pipe(
    Effect.flatMap((store) => store.set(nameOf(entry), stand)),
    Effect.provide(kept),
    Effect.ignoreCause,
    Effect.runSync,
  );

/** Where he stood on a history entry, if he has been there. */
export const standOn = (entry: string): Option.Option<Stand> =>
  stands.pipe(
    Effect.flatMap((store) => store.get(nameOf(entry))),
    Effect.provide(kept),
    Effect.catchCause(() => Effect.succeedNone),
    Effect.runSync,
  );

/** What an entry asks of its page once that page is on the screen. */
export type Goal = Data.TaggedEnum<{
  readonly Stay: {};
  readonly Top: {};
  /** A section of the front page, or a paragraph of a chapter, by its id. */
  readonly At: { readonly section: string };
  readonly Again: { readonly stand: Stand };
}>;
export const Goal = Data.taggedEnum<Goal>();

/** An entry come to: the page it is for, and what is still to be done there. */
export interface Landing {
  readonly page: string;
  readonly goal: Goal;
}

/** A part a page folds away, by its place, and whether it is open. */
export interface Fold {
  readonly at: string;
  readonly isOpen: boolean;
}

/**
 * What is on the screen. For a while after the address moves that is still the page before, or no
 * page at all. The folds that are open come in the order they were opened.
 */
export interface Screen {
  readonly page: Option.Option<string>;
  readonly top: number;
  readonly seats: Seats;
  readonly folds: ReadonlyArray<Fold>;
}

/**
 * What an entry asks, however the reader came to it. One that is come back to, or loaded again,
 * stands where it was left; a page new to the screen stands at its section or its top; the same
 * page stays.
 */
export const landingOf = (arrival: {
  readonly navigation: Atom.Type<typeof UrlAtom.entry>['navigation'];
  readonly page: string;
  /** The page of the entry before, if there was one. */
  readonly before: Option.Option<string>;
  readonly section: Option.Option<string>;
  readonly left: Option.Option<Stand>;
}): Landing => {
  const { navigation, page, before, section, left } = arrival;
  const goal = () => {
    const isReturn = navigation === 'traverse' || navigation === 'load';
    if (isReturn && Option.isSome(left)) return Goal.Again({ stand: left.value });
    if (Option.contains(before, page)) return Goal.Stay();
    if (Option.isSome(section)) return Goal.At({ section: section.value });
    if (navigation === 'load') return Goal.Stay();
    return Goal.Top();
  };
  return { page, goal: goal() };
};

/** What to do on the screen now: the folds to press, in order, then how to move. */
export interface Step {
  readonly press: ReadonlyArray<string>;
  readonly move: Goal;
  /** What is still asked after this. */
  readonly next: Landing;
}

const isInside = (at: string, other: string) => at.startsWith(`${other}/`);

/**
 * The next step of a landing, given what is on the screen. Nothing is done to a page the landing is
 * not for. A return opens what was open and closes what was not, and what was opened in another
 * order, so that everything takes its turn again. A part inside a box comes on the screen only once
 * the box is open, so what was opened after it waits too, and a return is asked again until there is
 * nothing to press: at most once for each part that was open, and once more.
 */
export const stepOf = (landing: Landing, screen: Screen): Step => {
  const { page, goal } = landing;
  const stay = { press: [], move: Goal.Stay() };
  if (!Option.contains(screen.page, page)) return { ...stay, next: landing };
  if (goal._tag !== 'Again') return { ...stay, move: goal, next: { page, goal: Goal.Stay() } };
  const { open } = goal.stand;
  const isHere = (at: string) => screen.folds.some((fold) => fold.at === at);
  const here = open.filter(isHere);
  const now = screen.folds.filter(({ isOpen }) => isOpen).map(({ at }) => at);
  const known = now.filter((at) => open.includes(at));
  const stays = known.filter((_, n) => known.slice(0, n + 1).every((at, k) => at === here[k]));
  const extra = now.filter((at) => !stays.includes(at));
  const toClose = extra.filter((at) => !extra.some((other) => isInside(at, other)));
  const toOpen = open.filter((at) => !stays.includes(at));
  const comes = here.filter((at) => toOpen.includes(at));
  const due = toOpen.filter((at) => isHere(at) || comes.some((other) => isInside(at, other)));
  const waits = due.findIndex((at) => due.some((other) => isInside(at, other)));
  const first = due.slice(0, [waits, due.length][Number(waits < 0)]);
  return { press: [...toClose, ...first], move: goal, next: landing };
};

/**
 * What to keep of a page the reader leaves: how it stands; or, if it is still being put back, how it
 * was to stand; or nothing, if it never came on the screen, so that what was kept before holds.
 */
export const leftOf = (landing: Landing, screen: Screen): Option.Option<Stand> => {
  if (!Option.contains(screen.page, landing.page)) return Option.none();
  const open = screen.folds.filter(({ isOpen }) => isOpen).map(({ at }) => at);
  const now = { top: screen.top, open, seats: screen.seats };
  return Option.some(
    Goal.$match(landing.goal, {
      Stay: () => now,
      Top: () => now,
      At: () => now,
      Again: ({ stand }) => [stand].find((was) => was.open.some((at) => !open.includes(at))) ?? now,
    }),
  );
};
