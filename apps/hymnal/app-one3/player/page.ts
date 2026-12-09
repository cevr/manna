/**
 * The hymn page the bar acts on, read from the route: a hymn's page while
 * it is the screen shown, and on a phone the page under a sheet (the
 * player, Settings, a chord, About) while the sheet is up; no page on any
 * other screen. Each
 * move of the route tells it (`shownAfter`), so a page pushed over another
 * takes the bar, and a back to the first gives the bar back to it, as v2's
 * pages tell the bar the one on top (`src/player/page.ts`).
 */

import { Option } from 'effect';
import * as Atom from 'effect/reactivity/Atom';

import type { Track } from '~/player/player';

/** The routes drawn over the stack as sheets: the page under one keeps the bar. */
const sheets = new Set(['/player', '/settings', '/chord', '/about', '/tuner']);

/** Whether the screen at `path` is a card: opened while a sheet is up, it takes the sheet's place (v2's `cardsOutOfSheets`). */
export const isCard = (path: string): boolean => !sheets.has(path.split(/[?#]/)[0] ?? path);

/** A hymn by its number as a route writes it, if the book holds one. */
export type Lookup = (number: string) => Option.Option<Track>;

/** The hymn the route at `path` shows its page of, if it does. */
export const hymnOf = (path: string, lookup: Lookup): Option.Option<Track> =>
  Option.fromNullishOr(/^\/hymns\/([^/?#]+)/.exec(path)?.[1]).pipe(
    Option.flatMap(lookup),
    Option.map(({ number, title }) => ({ number, title })),
  );

/**
 * The page shown once the route moves to `path` from where `before` was
 * shown. A phone draws a sheet over the page, which stays under it
 * (`over`); the web draws the sheet in the page's place, as v2's web does.
 */
export const shownAfter = (
  before: Option.Option<Track>,
  path: string,
  lookup: Lookup,
  over: boolean,
): Option.Option<Track> => {
  const bare = path.split(/[?#]/)[0] ?? path;
  if (sheets.has(bare)) return Option.filter(before, () => over);
  return hymnOf(bare, lookup);
};

/** The page shown, app-wide: none at first. */
export const shownPage = Atom.make<Option.Option<Track>>(Option.none()).pipe(Atom.keepAlive);
