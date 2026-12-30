import { expect, mock, test } from 'bun:test';
import { Option } from 'effect';

import { searchAt } from '~/reader/place';
import { rowsOf } from '~/reader/rows';

import { rowHeight } from '../lists/look';

for (const name of [
  'virtual:hymnal',
  'virtual:hymnal-chords',
  'virtual:hymnal-timing',
  'virtual:hymnal-indexes',
])
  // oxlint-disable-next-line effect/noModuleMocks -- test:one3 runs with no bundler, so the hymnal's bundled data modules the bar's rules reach through the player's types are given empty, as no rule here reads them
  mock.module(name, () => ({ default: [] }));
// oxlint-disable-next-line effect/noAsyncFunction -- the rules are imported once the bundled modules are in place
const { dialledPlace, focusesBox, searchLeft } = await import('./rules');

test("the box takes the keyboard only for the search its own Search press opened: not for About's, nor one it did not ask for", () => {
  const pressed = searchAt('/', 'field');
  expect(focusesBox(pressed, pressed)).toBe(true);
  const about = searchAt('/', 'about');
  expect(focusesBox(Option.none(), about)).toBe(false);
  expect(focusesBox(about, about)).toBe(false);
  expect(focusesBox(pressed, searchAt('/', 'field'))).toBe(false);
  expect(focusesBox(Option.none(), pressed)).toBe(false);
});

test('an open search closes as its screen is left, by a push or a replace, and not as its own screen comes in', () => {
  const home = searchAt('/', 'field');
  expect(searchLeft(home, '/', '/hymns/2')).toBe(true);
  expect(searchLeft(searchAt('/hymns/2', 'field'), '/hymns/2', '/hymns/300')).toBe(true);
  expect(searchLeft(home, '/', '/')).toBe(false);
  expect(searchLeft(searchAt('/', 'about'), '/about', '/')).toBe(false);
  expect(searchLeft(Option.none(), '/', '/hymns/2')).toBe(false);
});

test("the home list goes to the dialled hymn's row under its pinned topic, its topic's row for a topic's first hymn, and nowhere for a hymn it lacks", () => {
  const heightOf = (kind: 'hymn' | 'topic' | 'shelf') => rowHeight(kind, 1);
  const hymns = [
    { number: 1, topic: 'Worship' },
    { number: 2, topic: 'Worship' },
    { number: 3, topic: 'Advent' },
  ];
  const { rows } = rowsOf(hymns, [], new Set());
  const first = Option.getOrThrow(dialledPlace(rows, 100, heightOf, 1));
  expect(rows[first.index]?.kind).toBe('topic');
  expect(first.under).toBe(0);
  const second = Option.getOrThrow(dialledPlace(rows, 100, heightOf, 2));
  const row = rows[second.index];
  expect(row?.kind === 'hymn' && row.hymn.number).toBe(2);
  expect(second.under).toBe(heightOf('topic'));
  expect(dialledPlace(rows, 100, heightOf, 9999)).toEqual(Option.none());
  const third = Option.getOrThrow(dialledPlace(rows, 100, heightOf, 3));
  expect(rows[third.index]?.kind).toBe('topic');
  expect(third.under).toBe(0);
});
