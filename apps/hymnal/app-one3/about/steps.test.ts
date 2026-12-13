import { describe, expect, test } from 'bun:test';

import { homeSteps, hymnGoes } from './steps';

const stack = (...names: ReadonlyArray<string>) => ({
  index: names.length - 1,
  routes: names.map((name) => ({ name })),
});

describe('the About sheet going home', () => {
  test('over home and a hymn, it closes to home and keeps it', () => {
    expect(homeSteps(stack('index', 'hymns/[number]', 'about'))).toEqual({
      dismiss: true,
      replace: false,
    });
  });

  test('over a hymn a link opened, it closes and home replaces the hymn', () => {
    expect(homeSteps(stack('hymns/[number]', 'about'))).toEqual({ dismiss: true, replace: true });
  });

  test('opened alone by a link, home replaces it', () => {
    expect(homeSteps(stack('about'))).toEqual({ dismiss: false, replace: true });
  });
});

describe('a hymn row of the About sheet', () => {
  test('with a screen under the sheet, the hymn is pushed where the sheet was', () => {
    expect(hymnGoes(stack('index', 'hymns/[number]', 'about'))).toBe('push');
  });

  test('with nothing under the sheet, the hymn takes its place', () => {
    expect(hymnGoes(stack('about'))).toBe('replace');
  });
});
