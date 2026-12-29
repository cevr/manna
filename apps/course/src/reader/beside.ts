/** The margin on the page: what stands in it is measured here, and set where `margin.ts` says. */
import { Option } from 'effect';

import {
  arranged,
  BARE,
  type Beside,
  folded,
  type Margin,
  NO_SEATS,
  type Seats,
  seatedAgain,
} from './margin.ts';

const WIDE = '(min-width: 64rem)';

/** Whether the layout sets the box of this id beside the text, by itself or in another, and not under its line. */
export const isBeside = (id: string) =>
  Option.exists(Option.fromNullishOr(document.getElementById(id)), (box) =>
    [...document.querySelectorAll('.margin, .opened')].some(
      (thing) => thing.contains(box) && getComputedStyle(thing).position === 'absolute',
    ),
  );

export const topOf = (element: Element) => element.getClientRects()[0]?.top ?? 0;

/** Where a thing was set, and the level of its line then, each from the top of the article. */
interface Stood {
  readonly top: number;
  readonly level: number;
}

/** The margin of each article on the screen, and where its things were set. */
const margins = new WeakMap<
  HTMLElement,
  { readonly margin: Margin; readonly stood: ReadonlyMap<HTMLElement, Stood> }
>();

/** The turns of what is open in a thing, itself or a part of it. */
const turnsOf = (thing: HTMLElement) =>
  [thing, ...thing.querySelectorAll<HTMLElement>('[data-turn]')]
    .map(({ dataset }) => Number(dataset['turn'] ?? 0))
    .filter((turn) => turn > 0);

/**
 * What stands beside the text, in the order of its lines: what a row keeps there, and what its links
 * open. A thing goes by its row's place or its link's, so its name is the same whatever is open.
 */
const thingsOf = (article: HTMLElement, from: number) => {
  const rows = [...article.querySelectorAll<HTMLElement>('.margin')];
  const links = [...article.querySelectorAll('[aria-expanded]:not(.opened *)')];
  return [...article.querySelectorAll<HTMLElement>('.margin, .opened')]
    .filter(
      (thing) =>
        thing.offsetHeight > 0 && !thing.parentElement?.closest('.margin, .opened, .under-row'),
    )
    .map((thing) => {
      const link = links.findIndex((each) => each.getAttribute('aria-controls') === thing.id);
      const isRow = thing.classList.contains('margin');
      const line = [links[link]].find(() => !isRow) ?? thing.parentElement ?? thing;
      const beside: Beside = {
        name: [`m${String(rows.indexOf(thing))}`].find(() => isRow) ?? String(link),
        level: topOf(line) - from,
        height: thing.offsetHeight,
        turns: turnsOf(thing),
      };
      return { thing, beside };
    })
    .toSorted((a, b) => a.beside.level - b.beside.level);
};

/**
 * On a wide screen, sets each thing in its place beside the text. Where something opened
 * moves the one the reader is in, though its line has not moved, the page goes with it, so it stays
 * where it was in the window. The page is held still at a close, and when only the heights change,
 * as they do when the letters come late.
 */
export const placeMargin = (article: HTMLElement) => {
  const from = topOf(article);
  const all = thingsOf(article, from);
  const besides = all.map(({ beside }) => beside);
  const { margin: was, stood } = margins.get(article) ?? { margin: BARE, stood: new Map() };
  if (!window.matchMedia(WIDE).matches) {
    for (const thing of article.querySelectorAll<HTMLElement>('.margin, .opened'))
      thing.style.top = '';
    article.style.minHeight = '';
    margins.set(article, { margin: folded(was, besides), stood: new Map() });
    return;
  }
  const view = { width: article.clientWidth, top: -from, bottom: window.innerHeight - from };
  const { margin, tops } = arranged(was, besides, view);
  const stands = new Map<HTMLElement, Stood>();
  let end = 0;
  let moved = 0;
  all.forEach(({ thing, beside: { level, height } }, each) => {
    const top = tops[each] ?? level;
    const within = topOf(thing.offsetParent ?? article) - from;
    thing.style.top = `${String(top - within)}px`;
    end = Math.max(end, top + height);
    const before = stood.get(thing) ?? { top, level };
    const isSameLine = Math.abs(before.level - level) < 1;
    if (isSameLine && thing.contains(document.activeElement)) moved = top - before.top;
    stands.set(thing, { top, level });
  });
  article.style.minHeight = `${String(end)}px`;
  margins.set(article, { margin, stood: stands });
  const isOpened = margin.turns.some((turn) => !was.turns.includes(turn));
  if (isOpened && Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: 'instant' });
};

const articleOf = (page: HTMLElement) =>
  Option.fromNullishOr(page.querySelector<HTMLElement>('article.text'));

/** The seats of what stands in the margin of `page`, to keep with it. */
export const seatsOf = (page: HTMLElement): Seats =>
  articleOf(page).pipe(
    Option.map((article) => {
      placeMargin(article);
      return margins.get(article)?.margin.seats ?? NO_SEATS;
    }),
    Option.getOrElse(() => NO_SEATS),
  );

/** Seats what is open in the margin of `page` as it was kept. */
export const seatAgain = (page: HTMLElement, seats: Seats) =>
  Option.map(articleOf(page), (article) => {
    const besides = thingsOf(article, topOf(article)).map(({ beside }) => beside);
    margins.set(article, { margin: seatedAgain(besides, seats), stood: new Map() });
    placeMargin(article);
  });
