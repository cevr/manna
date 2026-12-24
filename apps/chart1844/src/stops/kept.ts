/* oxlint-disable effect/noGlobals -- the tab's session storage, which this file alone reads and writes: a page being left can wait for no effect. */

import { Array as Arr, Option, Result, Schema } from 'effect';

/**
 * Where a reader is on a stop: the block of it at the top of the screen, counted down the article, and
 * how far that block's own top is below the screen's. A block and not a scroll position, since what
 * was opened above it is shut again by a reload.
 */
const Kept = Schema.Struct({ block: Schema.Int, top: Schema.Finite });
type Kept = typeof Kept.Type;

/** The tab's session storage: the last places kept, by the key of their history entry, oldest first. */
const STORED = 'chart1844:kept';
const MOST = 100;
const Places = Schema.fromJsonString(Schema.Array(Schema.Tuple([Schema.String, Kept])));

const places = new Map(
  Option.getOrElse(
    Option.flatMap(
      Result.getSuccess(Result.try(() => window.sessionStorage.getItem(STORED))),
      Schema.decodeUnknownOption(Places),
    ),
    () => [],
  ),
);

const BLOCKS = [
  '.stop-head',
  '.stop-facts',
  'h2',
  '.stop-row',
  '.stop-pull',
  '.stop-verse',
  '.stop-quoted li',
  '.stop-see',
  '.stop-ours',
  '.stop-onward',
].join(', ');

const blocksOf = (article: Element) => Arr.fromIterable(article.querySelectorAll(BLOCKS));

/** The place the history entry of this key was left at, if it was left at one. */
export const keptAt = (key: string): Option.Option<Kept> => Option.fromUndefinedOr(places.get(key));

/** Keeps the place the reader is at, for Back and Forward to find. */
export const keep = (key: string, article: Element) => {
  const at = Arr.findLast(
    blocksOf(article).map((el, block) => ({ el, block, top: el.getBoundingClientRect().top })),
    ({ el, block, top }) => block === 0 || (top <= 1 && el.checkVisibility()),
  );
  places.delete(key);
  for (const { block, top } of Option.toArray(at)) places.set(key, { block, top });
};

/** Stores the places kept, for a reload to find; a tab that may store none keeps them until then. */
export const store = () =>
  void Result.try(() =>
    window.sessionStorage.setItem(STORED, Schema.encodeSync(Places)([...places].slice(-MOST))),
  );

/** Has the history entry on screen hold its key, which one the browser made for a fragment lacks. */
export const holdKey = (key: string) => {
  if (Option.isNone(Option.fromNullishOr(window.history.state)))
    window.history.replaceState({ key }, '');
};

/** Puts the reader back at a place kept, opening what he had open there. */
export const restore = ({ block, top }: Kept, article: Element) => {
  for (const el of Option.toArray(Arr.get(blocksOf(article), block))) {
    for (const closed of Option.toArray(Option.fromNullishOr(el.closest('li')?.closest('details'))))
      closed.open = true;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
  }
};
