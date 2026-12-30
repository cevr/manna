/**
 * The find's rules One 3 adds to v2's (`src/player/bar.ts`,
 * `src/home/find-rules.ts`, `src/player/drums.ts`), pure so the tests hold
 * them: where the home list goes for the dialled hymn, how a search
 * opens and whether its box takes the keyboard, and when it closes.
 */

import { Option } from 'effect';

import { foundOffset } from '~/player/drums';
import { marksOf } from '~/reader/rail-marks';
import type { Row } from '~/reader/rows';
import type { Searching } from '~/reader/search-mode';

/**
 * Where the home list goes for hymn `number` dialled on the drums, as v2's
 * (`foundOffset` over `marksOf`): the row to bring up (`index`) and how
 * far under the list's top, past the layer over it, it stands (`under`),
 * so the hymn's row is the first read under its pinned topic, and a
 * topic's first hymn shows its topic's own row at the top. None when the
 * list holds no such row after its first topic: it stays where it is.
 */
export const dialledPlace = <Hymn extends { readonly number: number }>(
  rows: ReadonlyArray<Row<Hymn>>,
  top: number,
  heightOf: (kind: Row<Hymn>['kind']) => number,
  number: number,
): Option.Option<{ readonly index: number; readonly under: number }> =>
  Option.map(foundOffset(marksOf(rows, top, heightOf), number), (offset) => {
    let y = top;
    for (const [index, row] of rows.entries()) {
      if (y >= offset - 0.5) return { index, under: y - offset };
      y += heightOf(row.kind);
    }
    return { index: rows.length - 1, under: 0 };
  });

/**
 * Whether the open search (`open`) closes as the route goes from the path
 * `before` to `now`: whenever its screen is left, by a hymn pushed from its
 * results or dialled over it, the player's bar or a link, so Back lands on
 * the screen as it was before the search (owner, 29 Dec 2026: "if we open
 * something, going back should not bring us back to this cancel, to this
 * search"). v2 keeps it open beneath. A search opened on a screen on its way
 * in (`About this hymn`'s, on the home list) stays.
 */
export const searchLeft = (open: Option.Option<Searching>, before: string, now: string): boolean =>
  before !== now && Option.exists(open, (searching) => searching.path === before);

/**
 * Whether the find bar's box takes the keyboard as search opens: only when
 * the open search (`open`) is the one this bar's Search press asked for
 * (`asked`, a search opened in `field` mode). A search `About this hymn`
 * opens on the home list (`about` mode) shows its results with the
 * keyboard down and the box unfocused, the results being what the reader
 * came for.
 */
export const focusesBox = (
  asked: Option.Option<Searching>,
  open: Option.Option<Searching>,
): boolean =>
  Option.exists(asked, (mine) =>
    Option.exists(open, (shown) => shown === mine && shown.mode === 'field'),
  );
