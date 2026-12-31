import { describe, expect, test } from 'bun:test';
import { Array as Arr, Option } from 'effect';

import { periods } from '@manna/reckonings';
import { journey, frameAt, nowAt, eraAt, stationAt, readout, TO_COME } from './journey.ts';
import { entries } from './records.ts';
import { tour } from '@manna/reckonings/records';
import { CREATION, END, instant, scale } from '@manna/reckonings/time';

const axis = scale();
const stations = journey.stations;

describe('the journey', () => {
  test('opens on the whole span and ends on the events to come', () => {
    const first = stations[0];
    const last = stations.at(-1);
    expect(first?.kind).toBe('whole');
    expect(first?.frame).toEqual({ from: CREATION, to: END });
    expect(last?.kind).toBe(TO_COME);
    expect(frameAt(0).from).toBe(CREATION);
    expect(frameAt(0).to).toBe(END);
  });

  test('every period announces itself once, as its start passes, in the order of the years', () => {
    const announced = stations
      .filter((station) => station.kind === 'begins')
      .flatMap((station) => station.ids);
    const spanned = entries.filter((entry) => Option.isSome(entry.span)).map((entry) => entry.id);
    expect(announced.toSorted()).toEqual(spanned.toSorted());
    for (const period of periods) {
      const station = stations.find(
        (each) => each.kind === 'begins' && each.ids.includes(period.id),
      );
      expect(Math.floor(station?.t ?? 0)).toBe(Math.floor(instant(period.start)));
    }
    const ts = stations.slice(1, -1).map((station) => station.t);
    expect(ts).toEqual(ts.toSorted((a, b) => a - b));
  });

  test('every step of the reckoning stands once, at a year inside its own frame, Miller before Snow at 457 B.C.', () => {
    const steps = stations.flatMap((station) =>
      Option.match(station.step, { onNone: () => [], onSome: (step) => [step.id] }),
    );
    expect(steps.toSorted()).toEqual(tour.map((step) => step.id).toSorted());
    for (const station of stations)
      for (const step of Option.toArray(station.step)) {
        expect(station.t).toBeGreaterThanOrEqual(step.from);
        expect(station.t).toBeLessThanOrEqual(step.to);
      }
    const order = steps.filter((id) =>
      ['2300', 'autumn-decree', 'no-year-zero', '1844', 'time-no-longer'].includes(id),
    );
    expect(order).toEqual(['2300', 'autumn-decree', 'no-year-zero', '1844', 'time-no-longer']);
  });

  test('the view tightens from the whole toward 1844, and no frame runs past the rule', () => {
    const spans = stations
      .filter((station) => station.kind === 'begins')
      .map((station) => axis.u(station.frame.to) - axis.u(station.frame.from));
    for (let index = 1; index < spans.length; index += 1)
      expect(spans[index] ?? 0).toBeLessThanOrEqual((spans[index - 1] ?? 0) + 1e-9);
    expect(spans.at(-1) ?? 1).toBeLessThan(0.05);
    for (let p = 0; p <= journey.length; p += journey.length / 500) {
      const frame = frameAt(p);
      expect(frame.to).toBeLessThanOrEqual(END + 1e-9);
      expect(frame.from).toBeGreaterThanOrEqual(CREATION - 1e-9);
    }
  });

  test('time only runs forward as the page scrolls, and each station holds its year while it is read', () => {
    let last = -Infinity;
    for (let p = 0; p <= journey.length; p += journey.length / 2000) {
      const now = nowAt(p);
      expect(now).toBeGreaterThanOrEqual(last - 1e-9);
      last = now;
    }
    for (const [index, station] of stations.entries()) {
      expect(stationAt(station.at)).toBe(index);
      expect(stationAt(station.at + station.hold * 0.99)).toBe(index);
      expect(nowAt(station.at + station.hold / 2)).toBeCloseTo(station.t, 6);
    }
  });

  test('slow where periods begin, quick between, and a hush before the rule', () => {
    const begins = stations.filter((station) => station.kind === 'begins');
    for (const station of begins) expect(station.hold).toBeGreaterThan(0.5);
    const final = stations.findIndex((station) =>
      Option.exists(station.step, (s) => s.id === '1844'),
    );
    expect(final).toBeGreaterThan(1);
    const before = Option.getOrThrow(Arr.get(stations, final - 1));
    const at = Option.getOrThrow(Arr.get(stations, final));
    const hush = at.at - (before.at + before.hold);
    const travels = stations
      .slice(1, final)
      .map(
        (station, index) =>
          station.at - ((stations[index]?.at ?? 0) + (stations[index]?.hold ?? 0)),
      );
    expect(hush).toBeGreaterThan(Math.max(...travels.slice(Math.floor(travels.length / 2))));
  });

  test('the readout names each year with its era and never a year zero', () => {
    expect(readout(instant({ year: 1, era: 'BC', date: '12-31' }))).toBe('1 B.C.');
    expect(readout(instant({ year: 1, era: 'AD', date: '01-01' }))).toBe('A.D. 1');
    expect(readout(instant({ year: 457, era: 'BC', season: 'autumn' }))).toBe('457 B.C.');
    expect(readout(END)).toBe('1844');
    for (let p = 0; p <= journey.length; p += journey.length / 3000)
      expect(readout(nowAt(p))).not.toMatch(/(^|\D)0 B\.C\.|A\.D\. 0(\D|$)/);
  });

  test('the era is the narrowest kingdom of the charts that spans the year, if any does', () => {
    expect(Option.getOrUndefined(eraAt(instant({ year: 400, era: 'BC' })))).toMatch(
      /Media and Persia/,
    );
    expect(Option.getOrUndefined(eraAt(instant({ year: 250, era: 'BC' })))).toMatch(/goat/);
    expect(Option.getOrUndefined(eraAt(instant({ year: 1600, era: 'AD' })))).toMatch(/Papal Rome/);
    expect(Option.isNone(eraAt(instant({ year: 3000, era: 'BC' })))).toBe(true);
  });

  test('reduced motion steps from station to station', () => {
    for (const [station, next] of stations
      .slice(0, -1)
      .map((each, index) => [each, Option.getOrThrow(Arr.get(stations, index + 1))] as const)) {
      const gap = next.at - (station.at + station.hold);
      const early = station.at + station.hold + gap * 0.3;
      expect(frameAt(early, true)).toEqual(station.frame);
      expect(frameAt(station.at + station.hold + gap * 0.7, true)).toEqual(next.frame);
    }
  });
});
