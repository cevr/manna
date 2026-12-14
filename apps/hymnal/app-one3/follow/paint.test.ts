import { describe, expect, test } from 'bun:test';

import { OFF, WHOLE } from '~/follow/marks';

import { currentOf, sungName } from './current';
import { currentOf as currentOnIos, sungName as sungNameOnIos } from './current.ios';
import { paintOf } from './paint';

describe('a line in the follow', () => {
  test('not sung keeps its own colour', () => {
    expect([0, 1, 2].map(paintOf(OFF, false))).toEqual(['none', 'none', 'none']);
  });

  test('sung with no syllable times keeps its syllables whole', () => {
    expect([0, 1].map(paintOf(WHOLE, false))).toEqual(['none', 'none']);
  });

  test('sung: its sung syllable in the accent, the rest muted', () => {
    expect([0, 1, 2, 3].map(paintOf(2, false))).toEqual(['muted', 'muted', 'accent', 'muted']);
  });

  test('counted in: muted with nothing lit', () => {
    expect([0, 1, 2].map(paintOf(0, true))).toEqual(['muted', 'muted', 'muted']);
  });

  test('is the current one on the web while sung, selected alone on iOS', () => {
    expect(currentOf(true)).toEqual({ 'aria-selected': true, 'aria-current': true });
    expect(currentOf(false)).toEqual({ 'aria-selected': false, 'aria-current': false });
    expect(currentOnIos(true)).toEqual({ 'aria-selected': true });
  });

  test('is named by its words, and told selected by its name on iOS while sung', () => {
    expect(sungName('Praise God', true)).toBe('Praise God');
    expect(sungNameOnIos('Praise God', true)).toBe('Praise God, selected');
    expect(sungNameOnIos('Praise God', false)).toBe('Praise God');
  });
});
