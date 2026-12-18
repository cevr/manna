import { describe, expect, test } from 'bun:test';

import { periods } from '../data/index.ts';
import { BREAK, CREATION, END, instant, scale, ticks, yearLabel } from './time.ts';

describe('the time axis', () => {
  test('there is no year zero: 1 B.C. is followed by A.D. 1', () => {
    const lastBC = instant({ year: 1, era: 'BC', date: '01-01' });
    const firstAD = instant({ year: 1, era: 'AD', date: '01-01' });
    expect(firstAD - lastBC).toBe(1);
    expect(yearLabel(lastBC)).toBe('1 B.C.');
    expect(yearLabel(firstAD)).toBe('A.D. 1');
  });

  test('autumn 457 B.C. and 2300 whole years land on the autumn of 1844, the end of the axis', () => {
    const start = instant({ year: 457, era: 'BC', season: 'autumn' });
    expect(start + 2300).toBeCloseTo(END, 9);
    expect(instant({ year: 1844, era: 'AD', season: 'autumn' })).toBe(END);
  });

  test("every period's whole-year reckoning spans its length on the axis", () => {
    for (const period of periods.filter((each) => each.reckoning === 'full-years')) {
      expect(instant(period.end) - instant(period.start)).toBeCloseTo(period.length.years, 9);
    }
  });

  test('no period starts before creation or ends after the tenth day of the seventh month, 1844', () => {
    for (const period of periods) {
      expect(instant(period.start)).toBeGreaterThanOrEqual(CREATION);
      expect(instant(period.end)).toBeLessThanOrEqual(END);
    }
  });

  test('the early span is squeezed: a year before the break is drawn shorter than one after it', () => {
    const axis = scale();
    expect(axis.u(CREATION)).toBe(0);
    expect(axis.u(END)).toBe(1);
    const early = axis.u(CREATION + 100) - axis.u(CREATION);
    const late = axis.u(BREAK + 100) - axis.u(BREAK);
    expect(early).toBeLessThan(late / 2);
  });

  test('the scale is monotonic and its inverse gives the year back', () => {
    const axis = scale();
    const years = [CREATION, -2000, BREAK, -456.2, 0.5, 31.3, 1798, 1843.5, END];
    const us = years.map((t) => axis.u(t));
    expect(us.toSorted((a, b) => a - b)).toEqual(us);
    for (const t of years) expect(axis.t(axis.u(t))).toBeCloseTo(t, 6);
  });

  test('the scale stops at 1844: nothing maps past the end', () => {
    const axis = scale();
    expect(axis.u(END + 50)).toBe(1);
    expect(axis.t(1.5)).toBe(END);
  });

  test('ticks never name a year zero and never pass the end', () => {
    for (const px of [360, 1200, 9000, 400000]) {
      const marks = ticks(scale(), px, 0, 1);
      expect(marks.length).toBeGreaterThan(2);
      expect(marks.some((mark) => /^0\b|\b0$/.test(mark.label))).toBe(false);
      expect(marks.every((mark) => mark.t <= END)).toBe(true);
    }
  });

  test('close in, the ticks step from 1 B.C. straight to A.D. 1', () => {
    const axis = scale();
    const from = axis.u(instant({ year: 3, era: 'BC', date: '01-01' }));
    const to = axis.u(instant({ year: 3, era: 'AD', date: '01-01' }));
    const marks = ticks(axis, 4000 / (to - from), from, to).map((mark) => mark.label);
    expect(marks).toContain('1 B.C.');
    expect(marks.indexOf('A.D. 1') - marks.indexOf('1 B.C.')).toBe(1);
  });
});
