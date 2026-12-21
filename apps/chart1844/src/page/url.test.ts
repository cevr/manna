import { describe, expect, test } from 'bun:test';

import { story } from '../data/index.ts';
import { entries } from './records.ts';
import { chapterOf, STATION_IDS } from './story.ts';
import {
  DEPTHS,
  SHEETS,
  VIEWS,
  chartHref,
  opensStory,
  parseChart,
  START,
  type ChartState,
} from './url.ts';

describe('the chart URL', () => {
  test('a bare address is the opening, its view chosen by the screen', () => {
    expect(parseChart('')).toEqual(START);
    expect(chartHref(START)).toBe('/');
  });

  test('every record at every depth in every view reads back as written', () => {
    const states: ChartState[] = entries.flatMap((entry) =>
      DEPTHS.flatMap((depth) => VIEWS.map((view) => ({ ...START, at: entry.id, depth, view }))),
    );
    expect(states.length).toBe(entries.length * DEPTHS.length * VIEWS.length);
    for (const state of states) {
      const href = chartHref(state);
      expect(parseChart(href.replace(/^\/\??/, ''))).toEqual(state);
    }
  });

  test('the chart view with each layout of its sheets survives the round trip', () => {
    for (const sheet of SHEETS) {
      const state = { ...START, view: 'chart' as const, sheet, at: 'goat' };
      expect(parseChart(chartHref(state).slice(2))).toEqual(state);
    }
  });

  test('a tour step and a drawing mode survive the round trip', () => {
    const state = { ...START, step: 4, draw: 'webgl2' as const, view: 'plumb' as const };
    expect(parseChart(chartHref(state).slice(2))).toEqual(state);
  });

  test('a hand-edited link degrades key by key to the defaults', () => {
    expect(
      parseChart('?view=sideways&depth=deepest&at=2300-snow&step=-3&draw=vulkan&sheet=1849'),
    ).toEqual({
      ...START,
      at: '2300-snow',
    });
  });

  test('a link to a record the chart does not hold opens nothing', () => {
    expect(parseChart('?at=2300-nobody').at).toBe('');
  });

  test('each station of the story reads back as written, and a link to it opens the story', () => {
    for (const id of STATION_IDS) {
      const state = { ...START, chapter: id };
      const href = chartHref(state);
      expect(parseChart(href.replace(/^\/\??/, ''))).toEqual(state);
      expect(opensStory(parseChart(href.replace(/^\/\??/, '')))).toBe(true);
    }
    expect(STATION_IDS).toEqual(['', ...story.map((chapter) => chapter.id), 'to-come']);
  });

  test('a link to a chapter the story does not hold opens its first', () => {
    const state = parseChart('?chapter=the-flood');
    expect(state.chapter).toBe('');
    expect(chapterOf(state.chapter).id).toBe(story[0]?.id ?? '');
    expect(chapterOf('not-a-chapter').id).toBe(story[0]?.id ?? '');
  });

  test('an event to come and a question open by their links', () => {
    expect(parseChart('?at=second-advent&depth=argument').at).toBe('second-advent');
    expect(parseChart('?at=plagues-length').at).toBe('plagues-length');
  });
});
