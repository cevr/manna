import { expect, test } from 'bun:test';

import type { HymnText } from '~/hymns/hymns';

import { foundOf } from './found';

const hymn = (number: number, title: string): HymnText => ({
  number,
  title,
  firstLine: title,
  topic: '',
  sections: [],
});
const all = [hymn(1, 'Praise to the Lord'), hymn(100, 'Great Is Thy Faithfulness')];

test('an empty query shows every hymn, a query what it finds', () => {
  expect(foundOf('', all, () => []).hymns).toBe(all);
  expect(foundOf('  ', all, () => []).hymns).toBe(all);
  expect(
    foundOf('great', all, (q) => all.filter((h) => h.title.toLowerCase().includes(q))).hymns,
  ).toEqual([all[1]]);
  expect(foundOf('zzz', all, () => []).empty).toBe('No hymn matches “zzz”.');
});
