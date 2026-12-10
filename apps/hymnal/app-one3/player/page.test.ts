import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { isCard, shownAfter as after } from './page';

const titles = new Map([
  ['100', 'Great Is Thy Faithfulness'],
  ['200', 'Two hundred'],
]);
const lookup = (n: string) =>
  Option.map(Option.fromNullishOr(titles.get(n)), (title) => ({ number: Number(n), title }));
const shownAfter = (before: Parameters<typeof after>[0], path: string) =>
  after(before, path, lookup, true);

const number = (shown: Option.Option<{ readonly number: number }>) =>
  Option.getOrUndefined(Option.map(shown, (t) => t.number));

describe('the page the bar acts on', () => {
  test('a hymn pushed over another takes the bar, and a back gives it back (G15)', () => {
    const at100 = shownAfter(Option.none(), '/hymns/100');
    const at200 = shownAfter(at100, '/hymns/200');
    expect(number(at100)).toBe(100);
    expect(number(at200)).toBe(200);
    expect(number(shownAfter(at200, '/hymns/100'))).toBe(100);
  });
  test('a sheet over a page keeps the page; over home, none', () => {
    const at100 = shownAfter(Option.none(), '/hymns/100');
    expect(number(shownAfter(at100, '/player?hymn=100'))).toBe(100);
    expect(number(shownAfter(Option.none(), '/player'))).toBeUndefined();
  });
  test("on the web the sheet takes the page's place: no page under it", () => {
    const at100 = shownAfter(Option.none(), '/hymns/100');
    expect(number(after(at100, '/player?hymn=100', lookup, false))).toBeUndefined();
  });
  test('a hymn, Recent and home are cards; the sheets are not', () => {
    expect(
      ['/hymns/5', '/recent', '/', '/player?hymn=1', '/settings', '/tuner'].map(isCard),
    ).toEqual([true, true, true, false, false, false]);
  });
  test('home and a number with no hymn show no page', () => {
    const at100 = shownAfter(Option.none(), '/hymns/100');
    expect(number(shownAfter(at100, '/'))).toBeUndefined();
    expect(number(shownAfter(at100, '/hymns/9999'))).toBeUndefined();
  });
});
