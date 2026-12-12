/**
 * The phone's home list as sizes, at the reader's text size (`scale`, 1 at
 * the usual size): each kind of row has one height, so every row's place in
 * the list's content is known before the list draws (`src/reader/pin.ts`,
 * `src/reader/rail-marks.ts`), as v2's list knows it
 * (`src/reader/HymnList.native.tsx`, `src/home/TabRow.tsx`,
 * `src/home/AllAtOnce.tsx`). Pure, so the tests hold the sizes to v2's.
 */

import { Option } from 'effect';

import type { Tab } from '~/home/tabs';
import type { HymnText } from '~/hymns/hymns';
import { topicStart } from '~/reader/pin';
import { groupRowsOf, type Row } from '~/reader/rows';

/** A hymn row's line of text, and the space above and below it, at the usual text size. */
export const hymnLine = 22;
const hymnPadding = 11;

/** A topic's (and a shelf header's) line of text, and the space above and below it. */
export const topicLine = 20;
const topicPadding = 8;

/** The title's line (a large title, `Hymns`) and the space under it, at the usual text size. */
export const titleLine = 41;
const titleSpace = 8;

/** The title row's height at text size `scale`, as v2's home (`src/home/Home.native.tsx`). */
export const titleHeight = (scale: number): number => Math.ceil(titleLine * scale) + titleSpace;

/** A tab's line, the space inside a tab above and below it, and the row's own margin. */
export const tabLine = 20;
export const tabPadding = 6;
export const tabMargin = 8;

/** A found line's line of text under a result's title, and the space above and below the two. */
export const foundLine = 18;
export const foundPadding = 8;

/** A search result's row with its found line under its title, at text size `scale`. */
export const foundHeight = (scale: number): number =>
  Math.ceil(hymnLine * scale) + Math.ceil(foundLine * scale) + 2 * foundPadding;

/** A row's height, by its kind, at text size `scale`: a shelf's header is a topic's height. */
export const rowHeight = (kind: Row<unknown>['kind'], scale: number): number => {
  if (kind === 'hymn') return Math.ceil(hymnLine * scale) + 2 * hymnPadding;
  return Math.ceil(topicLine * scale) + 2 * topicPadding;
};

/** The tab row's height at text size `scale`: a tab's line, its padding and the row's margin. */
export const tabRowHeight = (scale: number): number =>
  Math.ceil(tabLine * scale) + 2 * tabPadding + 2 * tabMargin;

/** `All at once`: two tiles a row, the space between and around them. */
export const tileColumns = 2;
export const tileGap = 10;

/** A tile's name lines, its count's line, its strip, and the space inside it. */
export const nameLine = 20;
export const countLine = 18;
export const stripHeight = 4;
export const tilePadding = 12;

/** A tile's height at text size `scale`: two lines of name, the count, the strip. */
export const tileHeight = (scale: number): number =>
  2 * Math.ceil(nameLine * scale) +
  Math.ceil(countLine * scale) +
  stripHeight +
  2 * tilePadding +
  8;

/** The offset of the tiles' grid that shows tile `at` in its first row. */
export const tileRowOffset = (at: number, scale: number): number =>
  Math.floor(at / tileColumns) * (tileHeight(scale) + tileGap);

/**
 * The offset that puts the row of `tab`'s group named `topic` at the top of
 * its list under a `head`-tall header, its rows at text size `scale`, or the
 * list's top when the tab has no such group (v2's `groupOffset`, which
 * `openAtTopic` opens the Topics tab at).
 */
export const topicOpening = <Hymn extends { readonly number: number }>(
  tab: Tab,
  hymns: ReadonlyArray<Hymn>,
  topic: string,
  head: number,
  scale: number,
): number =>
  Option.getOrElse(
    topicStart(
      groupRowsOf(tab.name, tab.groups, hymns).rows,
      head,
      (kind) => rowHeight(kind, scale),
      topic,
    ),
    () => 0,
  );

/** A hymn row's name as VoiceOver reads it: its number and title, then `favourite` when it is one, then the line a search found it by. */
export const rowName = (
  hymn: HymnText,
  favourite: boolean,
  found: Option.Option<string> = Option.none(),
): string =>
  [
    `${hymn.number}, ${hymn.title}`,
    ...['favourite'].filter(() => favourite),
    ...Option.toArray(found),
  ].join(', ');

/** What VoiceOver tells of a group row's press (its hint, One's `aria-description`): v2's words. */
export const groupHint = 'Shows every group at once';
