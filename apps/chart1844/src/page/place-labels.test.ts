import { describe, expect, test } from 'bun:test';

import { labelsOf } from './place-labels.ts';

const olives = { name: 'The Mount of Olives', x: 460, y: 124 };
const jerusalem = { name: 'Jerusalem', x: 460, y: 124 };
const states = { name: 'The United States', x: 80, y: 95 };

describe('the names on the small map', () => {
  test('stand on the side of their point with more room', () => {
    const [west, east] = labelsOf([states, olives], 560, 24);
    expect(west).toMatchObject({ name: 'The United States', side: 'start' });
    expect(west?.labelX).toBeGreaterThan(states.x);
    expect(east).toMatchObject({ name: 'The Mount of Olives', side: 'end' });
    expect(east?.labelX).toBeLessThan(olives.x);
  });

  test('stand one under another where their points stand together, each name once', () => {
    const labels = labelsOf([olives, jerusalem, olives], 560, 24);
    expect(labels.map((label) => label.name)).toEqual(['Jerusalem', 'The Mount of Olives']);
    const [first, second] = labels;
    expect((second?.labelY ?? 0) - (first?.labelY ?? 0)).toBeGreaterThanOrEqual(24);
  });
});
