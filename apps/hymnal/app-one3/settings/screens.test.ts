import { describe, expect, test } from 'bun:test';

import { chordScreen } from './screens';

describe('the chord screen', () => {
  test("is titled Chord, as v2's chord sheet, a form sheet with its grabber at half the screen or the whole", () => {
    expect(chordScreen).toEqual({
      title: 'Chord',
      headerShown: false,
      presentation: 'formSheet',
      sheetGrabberVisible: true,
      sheetAllowedDetents: [0.5, 1],
    });
  });
});
