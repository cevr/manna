/**
 * A box's chord changes over its syllables, as v2's (`src/reader/Chords.tsx`):
 * spelled in the played key, in the chord colour, at the reader's chord
 * size. Where there are chords they are a button named by them (hint
 * `Shows how to play it`) that opens the chord sheet (`chords/href.ts`);
 * on a phone its target grows to 44 points tall and 6 to each side by a
 * padding its margin takes back, so the row it sits in does not move. Its
 * press tells the page's held seek (`chordTouch.ts`), so a finger held on a
 * chord takes no hold. On a phone a press of any length opens the sheet on
 * its lift, as v2's Pressable does: One 3's button clicks only for a press
 * under about half a second, so a tap recognizer with no time limit opens
 * it too, and tells the seek the press began (One 3's button gives no
 * `pointerdown` on iOS). A box with no chord keeps a chord row's height.
 */

import * as Chord from '@manna/hymnal/chord';
import { useRouter } from 'one';
import { Gestures, useGesture } from 'one/gestures';
import { useMemo, useRef } from 'react';

import type { ReadingStyle } from '~/reader/reading';

import { chordHref } from '../chords/href';
import { pick } from '../player/pick';
import { onWeb } from '../ui/platform';
import { useChordTouch } from './chordTouch';
import '../chords/chords.css';

/** How long one opening of a chord's sheet holds off another, so the button's own click and the held press's end open it once. */
const OPEN_ONCE_MS = 700;

/** The longest press that still opens the sheet: a finger held on a chord as long as it likes. */
const HELD_PRESS_MS = 600_000;

/** The web's chord takes no tap recognizer: its click opens the sheet at any press length. */
const unheld = (): (() => void) => () => {};

/** The least height of a tap target, in points. */
export const TAP_TARGET = 44;

/** How far a chord's target reaches past its text: up and down until it is `TAP_TARGET` tall over a row `lineHeight` tall, and 6 to each side. */
export const chordSlop = (lineHeight: number) => {
  const reach = Math.max(0, Math.ceil((TAP_TARGET - lineHeight) / 2));
  return { top: reach, bottom: reach, left: 6, right: 6 };
};

/** The web's chord target: its text alone, as react-native-web's, which has no hit slop. */
const NO_SLOP = { top: 0, bottom: 0, left: 0, right: 0 };

export function ChordName({
  chords,
  chordKey,
  text,
}: {
  readonly chords: ReadonlyArray<Chord.Chord>;
  readonly chordKey: Chord.Key;
  readonly text: ReadingStyle;
}) {
  const router = useRouter();
  const touch = useChordTouch();
  const opened = useRef(Number.NEGATIVE_INFINITY);
  const open = () => {
    // oxlint-disable-next-line effect/noGlobals -- the sheet's opening, timed by the host's clock so the button's click and the held press's end open it once.
    const at = performance.now();
    if (at - opened.current < OPEN_ONCE_MS) return;
    opened.current = at;
    void router.push(chordHref(chords, chordKey));
  };
  const live = useRef(open);
  live.current = open;
  const press = useGesture(
    useMemo(
      () =>
        Gestures.tap({
          maxDurationMs: HELD_PRESS_MS,
          onPointersBeforeStart: (batch) => {
            if (batch.phase === 'down') touch.pressed();
          },
          onEnd: (_, success) => {
            if (success) live.current();
          },
        }),
      [touch],
    ),
  );
  const look = {
    minHeight: text.chords.lineHeight,
    fontSize: text.chords.fontSize,
    lineHeight: `${text.chords.lineHeight}px`,
    fontWeight: 600,
    fontStyle: 'normal',
    color: 'var(--chord)',
  } as const;
  if (chords.length === 0) return <span style={{ ...look, paddingRight: 6 }} />;
  const names = chords.map((chord) => Chord.format(chord, chordKey)).join(' ');
  const slop = pick(onWeb, NO_SLOP, chordSlop(text.chords.lineHeight));
  return (
    <button
      type="button"
      ref={pick(onWeb, unheld, press)}
      className="chord-tap"
      aria-label={names}
      aria-description="Shows how to play it"
      onPointerDown={touch.pressed}
      onClick={open}
      style={{
        ...look,
        marginTop: -slop.top,
        marginBottom: -slop.bottom,
        marginLeft: -slop.left,
        marginRight: -slop.right,
        paddingTop: slop.top,
        paddingBottom: slop.bottom,
        paddingLeft: slop.left,
        paddingRight: 6 + slop.right,
      }}
    >
      <span>{names}</span>
    </button>
  );
}
