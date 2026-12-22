import { describe, expect, test } from 'bun:test';

import {
  computeEclipse,
  computeMoons,
  computeYears,
  wantedEclipses,
} from '../../../scripts/sky-compute.ts';
import { eclipses, moons, years } from './index.ts';
import type { Lunation, Phase } from './schema.ts';

const itself = (_phase: 'new' | 'full', moment: number) => moment;

const computedOf = ({ computed }: Phase) => computed;
const moonOnly = (moon: Lunation) => ({
  ...moon,
  newMoon: computedOf(moon.newMoon),
  fullMoon: computedOf(moon.fullMoon),
});

describe('the sky computed again by the library', () => {
  test('every committed eclipse is what the generator computes', () => {
    expect(
      eclipses.map(({ catalogue: _catalogue, apart: _apart, ...computed }) => computed),
    ).toEqual(wantedEclipses.map((wanted) => computeEclipse(wanted).row));
  });

  test('every committed year of moons and single moon is what the generator computes', () => {
    const plainYears = (rows: typeof years) =>
      rows.map((row) => ({
        ...row,
        spring: row.spring.map(moonOnly),
        autumn: row.autumn.map(moonOnly),
      }));
    const plainMoons = (rows: typeof moons) =>
      rows.map((row) => ({ ...row, moon: computedOf(row.moon) }));
    expect(plainYears(years)).toEqual(plainYears(computeYears(itself)));
    expect(plainMoons(moons)).toEqual(plainMoons(computeMoons(itself)));
  });
});
