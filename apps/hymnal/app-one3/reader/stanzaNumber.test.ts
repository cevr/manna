import { expect, test } from 'bun:test';

import { readingStyle, SIZES, type Size } from '~/reader/reading';

import { stanzaNumberLook } from './stanzaNumber';

test("a stanza's number is the system serif's lining figure in both of the reader's fonts, a step over the words at every reading size", () => {
  for (const font of ['system', 'serif'] as const) {
    const looks = SIZES.map((_, step) =>
      stanzaNumberLook(readingStyle({ size: step as Size, font, spacing: 'normal' }, 1).words),
    );
    expect(looks.map((look) => look.fontSize)).toEqual([16, 18, 20, 22, 25, 28, 33, 38]);
    for (const look of looks) {
      expect(look.fontFamily).toStartWith('ui-serif');
      expect(look.fontVariantNumeric).toBe('lining-nums');
    }
  }
});
