import { expect, test } from 'bun:test';

import type { Cue } from '~/feel/cue';
import type { TabName } from '~/home/tabs';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';

import { Tiles, tiles } from '~/home/finding';
import { pinnedAt, topicStarts } from '~/reader/pin';
import type { Mark } from '~/reader/rail-marks';
import { rowsOf } from '~/reader/rows';

import { rowHeight } from './look';
import {
  chooseTab,
  favouriteOf,
  pinchOf,
  pinMoved,
  railTo,
  tilesZoom,
  titleActions,
  zoomOf,
} from './moves';

const recording = () => {
  const told: Array<Cue> = [];
  return { told, tell: (cue: Cue) => told.push(cue) };
};

test('a tab other than the one in use gives the tab cue and is chosen; the one in use gives nothing', () => {
  const { told, tell } = recording();
  const chosen: Array<TabName> = [];
  chooseTab(tell, 'Sections', 'Sections', (n) => chosen.push(n));
  expect(told).toEqual([]);
  chooseTab(tell, 'Sections', 'Topics', (n) => chosen.push(n));
  expect(told).toEqual([{ _tag: 'tab' }]);
  expect(chosen).toEqual(['Topics']);
});

test('a topic taking the pin gives a section cue with its place, quiet while the rail is held or felt by it', () => {
  const { told, tell } = recording();
  expect(pinMoved(tell, -1, 0, -1, false)).toBe(0);
  pinMoved(tell, 0, 0, 0, false);
  pinMoved(tell, 0, 1, 0, true);
  pinMoved(tell, 1, 2, 2, false);
  pinMoved(tell, 2, -1, 2, false);
  pinMoved(tell, 2, 3, 2, false);
  expect(told).toEqual([
    { _tag: 'section', place: 0 },
    { _tag: 'section', place: 3 },
  ]);
});

const marks: ReadonlyArray<Mark> = [
  { number: 1, section: 0, offset: 0 },
  { number: 2, section: 0, offset: 44 },
  { number: 3, section: 1, offset: 88 },
  { number: 4, section: 3, offset: 132 },
];

test('the rail takes the list to the hymn under the thumb, a rail-tick for each topic passed, none at the touch', () => {
  const { told, tell } = recording();
  const went: Array<number> = [];
  let held = { at: -1, felt: -1 };
  held = railTo(tell, held, 10, 400, marks, (m) => went.push(m.number));
  expect(told).toEqual([]);
  held = railTo(tell, held, 20, 400, marks, (m) => went.push(m.number));
  held = railTo(tell, held, 390, 400, marks, (m) => went.push(m.number));
  expect(went).toEqual([1, 4]);
  expect(told).toEqual([{ _tag: 'rail-tick' }, { _tag: 'rail-tick' }, { _tag: 'rail-tick' }]);
  expect(held).toEqual({ at: 3, felt: 3 });
});

test('the zoom out gives zoom-out and shows the tiles; the zoom in gives zoom-in and hides them', () => {
  const { told, tell } = recording();
  const seen: Array<string> = [];
  const zoom = zoomOf(
    tell,
    () => seen.push('shown'),
    () => seen.push('hidden'),
  );
  zoom.zoomOut();
  zoom.zoomIn();
  expect(told).toEqual([{ _tag: 'zoom-out' }, { _tag: 'zoom-in' }]);
  expect(seen).toEqual(['shown', 'hidden']);
});

test('a pinch in commits the zoom out once at 0.8, a quick short one as it lifts, a stray one never', () => {
  let commits = 0;
  const pinch = pinchOf('zoomOut', () => (commits += 1));
  pinch.begin(0);
  pinch.change(0.9, 100);
  expect(commits).toBe(0);
  pinch.change(0.8, 200);
  pinch.change(0.6, 300);
  expect(commits).toBe(1);
  pinch.begin(1000);
  pinch.change(0.9, 1100);
  pinch.end(0.9, false);
  expect(commits).toBe(2);
  pinch.begin(2000);
  pinch.change(0.97, 3000);
  pinch.end(0.97, false);
  pinch.begin(4000);
  pinch.change(1.3, 4100);
  expect(commits).toBe(2);
  const out = pinchOf('zoomIn', () => (commits += 10));
  out.begin(0);
  out.change(1.3, 100);
  expect(commits).toBe(12);
});

test("the page's Favourite gives favourite-on as it keeps the hymn and favourite-off as it lets it go", () => {
  const { told, tell } = recording();
  const turned: Array<boolean> = [];
  favouriteOf(tell, false, () => turned.push(true));
  favouriteOf(tell, true, () => turned.push(false));
  expect(told).toEqual([{ _tag: 'favourite-on' }, { _tag: 'favourite-off' }]);
  expect(turned).toEqual([true, false]);
});

test("the zoom writes the app-wide tiles state the find bar reads: out with the list's place, in hidden", () => {
  const registry = AtomRegistry.make();
  const { told, tell } = recording();
  const zoom = tilesZoom(
    tell,
    (f) => registry.set(tiles, f(registry.get(tiles))),
    () => ({
      offset: 420,
      cover: 48,
    }),
  );
  zoom.zoomOut();
  expect(registry.get(tiles)).toEqual(Tiles.Shown({ stood: { offset: 420, cover: 48 } }));
  zoom.zoomIn();
  expect(Tiles.$is('Hidden')(registry.get(tiles))).toBe(true);
  expect(told).toEqual([{ _tag: 'zoom-out' }, { _tag: 'zoom-in' }]);
});

test("the list's feel: a scroll down the Sections list past each topic's row tells section once a topic, in order", () => {
  const hymns = Array.from({ length: 40 }, (_, i) => ({
    number: i + 1,
    title: `Hymn ${i + 1}`,
    firstLine: '',
    topic: `Topic ${Math.floor(i / 10) + 1}`,
    sections: [],
  }));
  const { rows } = rowsOf(hymns, [], new Set<number>());
  const height = (kind: Parameters<typeof rowHeight>[0]) => rowHeight(kind, 1);
  const starts = topicStarts(rows, 97, height);
  const { told, tell } = recording();
  let pinned = -1;
  for (let scroll = 0; scroll <= 2000; scroll += 7)
    pinned = pinMoved(tell, pinned, pinnedAt(starts, scroll, height('topic')).index, -1, false);
  expect(told).toEqual([0, 1, 2, 3].map((place) => ({ _tag: 'section', place })));
});

test("the title's VoiceOver action All at once shows the tiles at the list's place with the zoom-out cue, as the pinch does", () => {
  const registry = AtomRegistry.make();
  const { told, tell } = recording();
  const zoom = tilesZoom(
    tell,
    (f) => registry.set(tiles, f(registry.get(tiles))),
    () => ({ offset: 900, cover: 0 }),
  );
  const actions = titleActions(zoom.zoomOut);
  expect(actions.map((action) => action.name)).toEqual(['All at once']);
  actions[0]?.run();
  expect(registry.get(tiles)).toEqual(Tiles.Shown({ stood: { offset: 900, cover: 0 } }));
  expect(told).toEqual([{ _tag: 'zoom-out' }]);
});
