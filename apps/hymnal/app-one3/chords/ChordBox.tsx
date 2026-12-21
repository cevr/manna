/**
 * A chord box, as v2's (`src/reader/ChordBox.tsx`): a guitar's neck seen
 * from the front, the low E at the left. Six strings down, four frets
 * across, the nut thick at the top when the box starts at the first fret,
 * else the first fret's number at its left (`5fr`). Over each string, `x`
 * where it is muted and `o` where it rings open; on it, a dot in the accent
 * where a finger holds it, its finger's number (1 the index to 4 the little
 * finger) in the dot, and a barre as one bar across the strings it holds.
 *
 * The box is one image to assistive technology, read as its words
 * (`describe` in `src/hymns/shapes.ts`); its parts are hidden, each text
 * on its own, since on iOS a hidden view's texts are still read.
 */

import { Option } from 'effect';
import type { CSSProperties } from 'one/jsx';

import { type Fingering, FRETS_DRAWN, type Play } from '~/hymns/shapes';

import { pick } from '../player/pick';
import { onWeb } from '../ui/platform';

/** The space between two strings, and between two frets, in points. */
const STRING_GAP = 22;
const FRET_GAP = 28;
const DOT = 18;
/**
 * The space over the nut the open and muted marks take, and left of the
 * neck the first fret's number takes. The same space lies right of the neck,
 * so the neck is the box's middle.
 */
const MARKS = 20;
const LABEL = 30;

const WIDTH = LABEL + STRING_GAP * 5 + DOT + LABEL;
const HEIGHT = MARKS + FRET_GAP * FRETS_DRAWN + 4;

/** A string's and a fret's line: two of the platform's hairlines, as v2's. */
const LINE = pick(onWeb, 2, 2 / 3);

/** A string's left edge in the box, the low E at 0. */
const xOf = (string: number) => LABEL + DOT / 2 + string * STRING_GAP;

/** The middle of fret `fret` counted from the box's first fret, from 1. */
const yOf = (fret: number) => MARKS + (fret - 0.5) * FRET_GAP;

const at = (left: number, top: number): CSSProperties => ({ position: 'absolute', left, top });

const held: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: DOT,
  borderRadius: DOT / 2,
  backgroundColor: 'var(--accent)',
};

const finger: CSSProperties = {
  fontSize: 11,
  lineHeight: '14px',
  fontWeight: 700,
  color: 'var(--onAccent)',
};

export function ChordBox({
  fingering,
  label,
  testID,
}: {
  readonly fingering: Fingering;
  /** What assistive technology reads for the box. */
  readonly label: string;
  readonly testID: string;
}) {
  const fromNut = fingering.first === 1;
  const barreFret = Option.match(fingering.barre, { onNone: () => 0, onSome: (b) => b.fret });
  return (
    <div
      role="img"
      aria-label={label}
      data-testid={testID}
      style={{ position: 'relative', width: WIDTH, height: HEIGHT, flexShrink: 0 }}
    >
      <div
        aria-hidden
        style={{ position: 'absolute', left: 0, top: 0, width: WIDTH, height: HEIGHT }}
      >
        {Array.from({ length: 6 }, (_, s) => (
          <div
            key={`s${s}`}
            style={{
              ...at(xOf(s), MARKS),
              width: LINE,
              height: FRET_GAP * FRETS_DRAWN,
              backgroundColor: 'var(--ink)',
            }}
          />
        ))}
        {Array.from({ length: FRETS_DRAWN + 1 }, (_, f) => (
          <div
            key={`f${f}`}
            style={{
              ...at(xOf(0), MARKS + f * FRET_GAP),
              width: STRING_GAP * 5,
              height: pick(f === 0 && fromNut, 4, LINE),
              backgroundColor: 'var(--ink)',
            }}
          />
        ))}
        {!fromNut && (
          <span
            aria-hidden
            data-testid={`${testID}-first`}
            style={{
              ...at(0, MARKS + FRET_GAP / 2 - 9),
              width: LABEL - 4,
              fontSize: 13,
              lineHeight: '18px',
              textAlign: 'right',
              color: 'var(--muted)',
            }}
          >
            {`${fingering.first}fr`}
          </span>
        )}
        {fingering.strings.map((play, s) => (
          <Mark key={`m${s}`} play={play} string={s} />
        ))}
        {Option.toArray(fingering.barre).map((b) => (
          <div
            key="barre"
            data-testid={`${testID}-barre`}
            style={{
              ...at(xOf(b.from) - DOT / 2, yOf(b.fret - fingering.first + 1) - DOT / 2),
              ...held,
              width: (b.to - b.from) * STRING_GAP + DOT,
            }}
          >
            <span aria-hidden style={finger}>
              {b.finger}
            </span>
          </div>
        ))}
        {fingering.strings.flatMap((play, s) => {
          if (play._tag !== 'Fretted' || play.fret === barreFret) return [];
          return [
            <div
              key={`d${s}`}
              data-testid={`${testID}-dot-${s}`}
              style={{
                ...at(xOf(s) - DOT / 2, yOf(play.fret - fingering.first + 1) - DOT / 2),
                ...held,
                width: DOT,
              }}
            >
              <span aria-hidden style={finger}>
                {play.finger}
              </span>
            </div>,
          ];
        })}
      </div>
    </div>
  );
}

/** Over a string: `x` muted, `o` open, nothing where it is held. */
function Mark({ play, string }: { readonly play: Play; readonly string: number }) {
  if (play._tag === 'Fretted') return [];
  return (
    <span
      aria-hidden
      style={{
        ...at(xOf(string) - DOT / 2, 0),
        width: DOT,
        fontSize: 14,
        lineHeight: '18px',
        textAlign: 'center',
        color: 'var(--ink)',
      }}
    >
      {pick(play._tag === 'Muted', 'x', 'o')}
    </span>
  );
}
