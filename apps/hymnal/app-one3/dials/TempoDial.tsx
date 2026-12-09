/**
 * A hymn's tempo in the player sheet, as v2's (`src/player/TempoDial.tsx`):
 * a stopping dial over the stops, 50 % to 150 % in steps of 5 %
 * (`~/player/tempo`), each drawn as its number, the percent read out. Each
 * turn is kept under the hymn's `tempo.<n>` key, which the player keeps at
 * once. Under the dial a row reads the hymn's beat and its bpm at the
 * dial's tempo (`♩ = 90`, one element for VoiceOver named `quarter note =
 * 90`, the note drawn and hidden), and a `Tap` chip sets the dial from taps
 * at the beat (`tap`). A hymn whose timing does not decode draws neither.
 * While the tempo is not 100 %, `Reset tempo` (`↺ 100%`) stands before
 * `Tap`: a press sets 100 % with the `reset` cue and turns the dial home on
 * the reset's curve.
 */

import { useAtom } from '@effect/atom-react';
import { Clock, Option } from 'effect';
import { memo, useMemo, useRef, useState } from 'react';

import { useCue } from '~/feel/cue';
import { book } from '~/follow/book';
import type { Timeline } from '~/follow/timeline';
import {
  type Beat,
  beatOf,
  bpmAt,
  bpmOf,
  DEFAULT_TEMPO,
  saidOf,
  stopAt,
  stopIndexOf,
  STOPS,
  tap,
  type TapRun,
} from '~/player/tempo';

import { Chip } from '../player/Chip';
import { MOST_SCALE } from '../player/scale';
import { settings } from '../state/store';
import { useCappedTextSize } from '../ui/textSize';
import { DialView } from './Dial';
import { DialPanel } from './Panel';
import { resetCue, tapCue } from './rules';

const clock = Clock.Clock.defaultValue();

export const TempoDial = memo(function TempoDial({ number }: { readonly number: number }) {
  const [tempo, setTempo] = useAtom(settings.tempo(number));
  const first = useMemo(() => Option.map(book.of(number), (timeline) => timeline.tempo), [number]);
  const cue = useCue();
  const [resets, setResets] = useState(0);
  const away = tempo !== DEFAULT_TEMPO;
  const reset = () => {
    cue(resetCue);
    setTempo(DEFAULT_TEMPO);
    setResets((count) => count + 1);
  };
  return (
    <div data-testid="tempo" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <DialPanel>
        <DialView
          dial="tempo"
          testID="dial-tempo"
          label="Tempo"
          title="TEMPO"
          stops={STOPS}
          index={stopIndexOf(tempo)}
          wrap={false}
          said={saidOf(tempo)}
          drawStop={(stop, current) => <TempoMark stop={stop} current={current} />}
          onTurn={(to) => setTempo(stopAt(to))}
          resets={resets}
        />
      </DialPanel>
      {(Option.isSome(first) || away) && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          {Option.match(first, {
            onNone: () => <></>,
            onSome: (hymnTempo) => <BpmReadOut first={hymnTempo} tempo={tempo} />,
          })}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              marginLeft: 'auto',
            }}
          >
            {away && (
              <Chip testID="tempo-reset" label="Reset tempo" hint="Back to 100%" onPress={reset}>
                {`↺ ${saidOf(DEFAULT_TEMPO)}`}
              </Chip>
            )}
            {Option.match(first, {
              onNone: () => <></>,
              onSome: (hymnTempo) => <TapChip hymnBpm={bpmOf(hymnTempo)} onTempo={setTempo} />,
            })}
          </div>
        </div>
      )}
    </div>
  );
});

/** A stop of the dial: its percent, the one at the notch in the chord colour. */
function TempoMark({ stop, current }: { readonly stop: number; readonly current: boolean }) {
  const size = useCappedTextSize(15, MOST_SCALE);
  return (
    <span
      aria-hidden
      style={{
        fontSize: size,
        lineHeight: `${Math.round((size * 17) / 15)}px`,
        textSizeAdjust: 'none',
        fontWeight: 700,
        whiteSpace: 'nowrap',
        color: (current && 'var(--chord)') || 'var(--muted)',
      }}
    >
      {stop}
    </span>
  );
}

/** The hymn's beat and its bpm at the dial's `tempo`: the beat's note drawn, then `= <bpm>`, one element named with the note's name. */
function BpmReadOut({
  first,
  tempo,
}: {
  readonly first: Timeline['tempo'];
  readonly tempo: number;
}) {
  const beat = beatOf(first);
  const bpm = bpmAt(bpmOf(first), tempo);
  const size = useCappedTextSize(15, MOST_SCALE);
  return (
    <div
      data-testid="tempo-bpm"
      role="text"
      aria-label={`${beat.name} = ${bpm}`}
      style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
    >
      <NoteMark beat={beat} />
      <span
        aria-hidden
        style={{
          fontSize: size,
          textSizeAdjust: 'none',
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'pre',
          color: 'var(--ink)',
        }}
      >
        {` = ${bpm}`}
      </span>
    </div>
  );
}

/** Flags on a note's stem, by the denominator that writes it: an eighth has one, a sixteenth two. */
const FLAGS: ReadonlyMap<number, number> = new Map([
  [8, 1],
  [16, 2],
]);

/** The note mark's strokes: thin, as the read-out's semibold figures. */
const STROKE = 1.5;

/**
 * A beat's note, in a box 14 points wide and 18 tall, in the ink: an oval
 * head, open for a whole or half note, filled for shorter ones; a stem for
 * all but the whole note; a flag on it for each eighth's halving; a dot after
 * the head for a dotted note. Hidden from VoiceOver: the read-out names it.
 */
function NoteMark({ beat }: { readonly beat: Beat }) {
  const flags = Option.getOrElse(Option.fromUndefinedOr(FLAGS.get(beat.note)), () => 0);
  const tint = 'var(--ink)';
  return (
    <div
      aria-hidden
      data-testid="mark-note"
      style={{ position: 'relative', width: 14, height: 18, flexShrink: 0 }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 12,
          width: 8,
          height: 6,
          boxSizing: 'border-box',
          borderRadius: 4,
          transform: 'rotate(-20deg)',
          borderStyle: 'solid',
          borderColor: tint,
          borderWidth: (beat.note <= 2 && STROKE) || 0,
          backgroundColor: (beat.note <= 2 && 'transparent') || tint,
        }}
      />
      {beat.note >= 2 && (
        <div
          style={{
            position: 'absolute',
            left: 8 - STROKE,
            top: 1,
            width: STROKE,
            height: 14,
            backgroundColor: tint,
          }}
        />
      )}
      {Array.from({ length: flags }, (_, k) => (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: 8 - STROKE,
            top: 1 + 4 * k,
            width: 4,
            height: 6,
            boxSizing: 'border-box',
            borderTopWidth: STROKE,
            borderRightWidth: STROKE,
            borderTopStyle: 'solid',
            borderRightStyle: 'solid',
            borderColor: tint,
            borderTopRightRadius: 4,
          }}
        />
      ))}
      {beat.dotted && (
        <div
          style={{
            position: 'absolute',
            left: 10,
            top: 14,
            width: 3,
            height: 3,
            borderRadius: 1.5,
            backgroundColor: tint,
          }}
        />
      )}
    </div>
  );
}

/** `Tap`: each press reads its time first, tells `press`, and adds the tap to the run; from the fourth tap of a run on, the dial is set to the stop the run asks of a hymn of `hymnBpm`. */
function TapChip({
  hymnBpm,
  onTempo,
}: {
  readonly hymnBpm: number;
  readonly onTempo: (tempo: number) => void;
}) {
  const cue = useCue();
  const run = useRef<TapRun>([]);
  const press = () => {
    const at = clock.currentTimeMillisUnsafe();
    cue(tapCue);
    const tapped = tap(run.current, at, hymnBpm);
    run.current = tapped.run;
    for (const tempo of Option.toArray(tapped.tempo)) onTempo(tempo);
  };
  return (
    <Chip
      testID="tempo-tap"
      label="Tap"
      hint="Tap four times at the beat to set the tempo"
      onPress={press}
    >
      Tap
    </Chip>
  );
}
