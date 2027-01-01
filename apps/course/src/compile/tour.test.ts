import { describe, expect, test } from 'bun:test';

import { STOP_IDS } from '@manna/reckonings/stop-ids';
import { Option } from 'effect';

import { STATION_IDS } from '../chart/story.ts';
import { chartHref, parseChart, START } from '../chart/url.ts';
import { routeOf, to } from '../reader/url.ts';
import { stopAt } from '../stops/address.ts';
import { tellsIn } from './copy.ts';
import { tour } from './tour.ts';

const NOWHERE = { last: 0, books: [], notes: [] };
const unwritten = tour.stops.filter((stop) => !stop.isWritten);

describe('the list of the tour', () => {
  test('has the twenty stops in the order they are read, each with a name of its own', () => {
    expect(tour.stops.map(({ id }) => id)).toEqual([...STOP_IDS]);
    expect(tour.stops.length).toBe(20);
    expect(new Set(tour.stops.map(({ title }) => title)).size).toBe(20);
    expect(tour.stops.filter(({ title }) => title === '')).toEqual([]);
  });

  test('names a written stop by its own title, and says which are written', () => {
    expect(tour.stops.filter((stop) => stop.isWritten).map(({ id, title }) => [id, title])).toEqual(
      [
        ['the-seven-times', 'The seven times'],
        ['the-great-jubilee', 'The great jubilee'],
      ],
    );
  });

  test('sends each stop that is not written to a chapter the story holds', () => {
    expect(unwritten.length).toBe(18);
    for (const { chapter } of unwritten) {
      expect(STATION_IDS).toContain(chapter);
      expect(to.told(chapter)).toBe(chartHref({ ...START, chapter }));
      expect(parseChart(to.told(chapter).replace('/chart', '')).chapter).toBe(chapter);
    }
  });

  test('sends no two stops to one chapter, but the last ones, whose events are the story’s end', () => {
    const chapters = unwritten.map(({ chapter }) => chapter);
    const own = chapters.filter((chapter) => chapter !== 'to-come');
    expect(new Set(own).size).toBe(own.length);
    expect(unwritten.filter(({ chapter }) => chapter === 'to-come').map(({ id }) => id)).toEqual([
      'the-sealing',
      'when-mercy-ends',
      'earth-made-new',
    ]);
  });

  test('is at /stops, and each stop is a page of its own under it, written or not', () => {
    expect(routeOf(NOWHERE, to.tour())).toEqual({ _tag: 'Tour' });
    for (const { id } of tour.stops) {
      const href = to.stop({ stop: id, to: '' });
      expect(href).toBe(`/stops/${id}`);
      expect(stopAt(href)).toEqual(Option.some({ stop: id, to: '' }));
      expect(routeOf(NOWHERE, href)).toEqual({ _tag: 'Stop', stop: id, to: '' });
    }
    expect(routeOf(NOWHERE, '/stops/the-flood')).toEqual({ _tag: 'Nowhere' });
  });

  test('carries no mark of machine-written prose in its names', () => {
    const lines = tour.stops.map(({ title }, at) => ({ file: 'tour', line: at + 1, text: title }));
    expect(tellsIn(lines)).toEqual([]);
  });
});
