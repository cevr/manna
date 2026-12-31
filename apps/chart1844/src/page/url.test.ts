import { describe, expect, test } from 'bun:test';
import { Effect, Option, Schema } from 'effect';
import * as Arbitrary from 'effect/Arbitrary';
import { it } from 'effect-bun-test';

import { story } from '../data/index.ts';
import { STOP_IDS } from '../data/stops/ids.ts';
import { stops } from '../data/stops/index.ts';
import { targetsOf } from '../data/stops/links.ts';
import { chartHref, stopHref } from '../stops/address.ts';
import { entries } from './records.ts';
import { chapterOf, STATION_IDS } from './story.ts';
import {
  DEPTHS,
  SHEETS,
  VIEWS,
  opensStory,
  parseChart,
  START,
  stopAt,
  type ChartState,
} from './url.ts';

describe('the chart URL', () => {
  test('a bare address is the opening, its view chosen by the screen', () => {
    expect(parseChart('')).toEqual(START);
    expect(chartHref(START)).toBe('/chart');
  });

  test('every record at every depth in every view reads back as written', () => {
    const states: ChartState[] = entries.flatMap((entry) =>
      DEPTHS.flatMap((depth) => VIEWS.map((view) => ({ ...START, at: entry.id, depth, view }))),
    );
    expect(states.length).toBe(entries.length * DEPTHS.length * VIEWS.length);
    for (const state of states) {
      const href = chartHref(state);
      expect(parseChart(href.replace(/^\/chart\??/, ''))).toEqual(state);
    }
  });

  test('the chart view with each layout of its sheets survives the round trip', () => {
    for (const sheet of SHEETS) {
      const state = { ...START, view: 'chart' as const, sheet, at: 'goat' };
      expect(parseChart(chartHref(state).replace('/chart', ''))).toEqual(state);
    }
  });

  test('a tour step and a drawing mode survive the round trip', () => {
    const state = { ...START, step: 4, draw: 'webgl2' as const, view: 'plumb' as const };
    expect(parseChart(chartHref(state).replace('/chart', ''))).toEqual(state);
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
      expect(parseChart(href.replace(/^\/chart\??/, ''))).toEqual(state);
      expect(opensStory(parseChart(href.replace(/^\/chart\??/, '')))).toBe(true);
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

const THE_SEVEN_TIMES = '/stops/the-seven-times';

describe('the address of a stop', () => {
  test('every stop, section and quotation reads back as written', () => {
    const links = [
      ...STOP_IDS.map((stop) => ({ stop, to: '' })),
      ...stops.flatMap((stop) => targetsOf(stop).map((to) => ({ stop: stop.id, to }))),
    ];
    expect(links.length).toBeGreaterThan(STOP_IDS.length + 30);
    for (const link of links) expect(stopAt(stopHref(link))).toEqual(Option.some(link));
    expect(new Set(links.map(stopHref)).size).toBe(links.length);
  });

  test('is a path of its own, its section the fragment', () => {
    expect(stopHref({ stop: 'the-seven-times', to: '' })).toBe(THE_SEVEN_TIMES);
    expect(stopHref({ stop: 'the-seven-times', to: 'edson' })).toBe(`${THE_SEVEN_TIMES}#edson`);
    expect(stopAt(`${THE_SEVEN_TIMES}/#edson`)).toEqual(stopAt(`${THE_SEVEN_TIMES}#edson`));
    expect(stopAt(`${THE_SEVEN_TIMES}?from=a-letter`)).toEqual(stopAt(THE_SEVEN_TIMES));
  });

  test('is no state of the chart, and the chart’s addresses are no stop', () => {
    expect(stopAt(chartHref(START))).toEqual(Option.none());
    expect(stopAt(chartHref({ ...START, at: '2520-miller' }))).toEqual(Option.none());
    expect(stopAt('/stops')).toEqual(Option.none());
    expect(stopAt('/stops/the-flood')).toEqual(Option.none());
  });

  it.effect('any other words after the path or the # are read without a fault', () =>
    Effect.gen(function* () {
      const known: ReadonlyArray<string> = STOP_IDS;
      const result = yield* Arbitrary.checkEffect(
        Arbitrary.schema(Schema.String),
        (text) => {
          const stop = stopAt(`/stops/${text}`);
          const section = stopAt(`${THE_SEVEN_TIMES}#${text}`);
          return (
            Option.match(stop, { onNone: () => true, onSome: (at) => known.includes(at.stop) }) &&
            Option.exists(section, (at) => at.stop === 'the-seven-times')
          );
        },
        { runs: 500 },
      );
      expect(Arbitrary.formatCheckFailure(result)).toBeUndefined();
      expect(stopAt(`${THE_SEVEN_TIMES}#%E0%A4%A`)).toEqual(
        Option.some({ stop: 'the-seven-times', to: '%E0%A4%A' }),
      );
    }),
  );
});
