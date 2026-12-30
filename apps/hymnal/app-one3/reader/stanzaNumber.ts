/**
 * A stanza's number over its first line, as a look, pure so a test holds it.
 *
 * Its face is the system's serif (New York on iOS) with both of the reader's
 * fonts: its lining `1` stands on a foot serif, where the sans `1` is a bare
 * stem with a flag, which read as an `i` on the phone (owner, 14 and 29 Dec
 * 2026). The reader's own serif, Georgia, would not do: its old-style `1` is
 * no taller than an `x`. It is set a step over the words at every reading
 * size (20 points over words of 17), so it stands between the words and the
 * hymn's title, semibold and muted, so the words still lead.
 */

import type { ReadingStyle } from '~/reader/reading';

/** The number's size over the words'. */
const STEP = 20 / 17;

export const stanzaNumberLook = (words: ReadingStyle['words']) =>
  ({
    margin: 0,
    fontFamily: 'ui-serif, "New York", serif',
    fontSize: Math.round(words.fontSize * STEP),
    fontWeight: 600,
    fontVariantNumeric: 'lining-nums',
    color: 'var(--muted)',
  }) as const;
