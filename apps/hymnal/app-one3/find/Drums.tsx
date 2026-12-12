/**
 * The find drums on One 3, as v2's (`src/player/FindDrums.tsx`): three dials,
 * hundreds, tens and ones, that dial a hymn's number in the book
 * (`drums.ts`). They stand side by side in one row, each an equal share of
 * the width, and each is a drum (`DialView` with `axis` `column`) that
 * draws its digits and no name, so a finger swipes it up or down like a
 * picker wheel and flings it, and VoiceOver turns it a step at a time. A
 * drum's detent is felt always and heard only while the player's Sound
 * switch is on (`drumTell`). Under them `Open` (`find-open`) opens the
 * dialled hymn, full width; a swipe down on the panel closes it.
 */

import { RegistryContext, useAtomMount } from '@effect/atom-react';
import { Gestures, useGesture } from 'one/gestures';
import { use, useRef, useState } from 'react';

import { CueProvider, useCue } from '~/feel/cue';
import { HASH, HASH_GAP, swipedDown } from '~/player/bar';
import { digitsOf, type Drum, DRUM_ORDER, DRUMS, drumTell, turn } from '~/player/drums';

import { DialView } from '../dials/Dial';
import { DialPanel, PanelRow, ROW_GAP } from '../dials/Panel';
import { MOST_SCALE } from '../player/scale';
import { settings } from '../state/store';
import { useCappedTextSize } from '../ui/textSize';

/** Each drum's name, as VoiceOver says it; a drum draws no name, only its digits. */
const LABELS: Readonly<Record<Drum, string>> = {
  hundreds: 'Hundreds',
  tens: 'Tens',
  ones: 'Ones',
};

/** Each drum's digits, in turn order. */
const STOPS: Readonly<Record<Drum, ReadonlyArray<number>>> = {
  hundreds: Array.from({ length: DRUMS.hundreds.count }, (_, digit) => digit),
  tens: Array.from({ length: DRUMS.tens.count }, (_, digit) => digit),
  ones: Array.from({ length: DRUMS.ones.count }, (_, digit) => digit),
};

/** The drums on `number`: `onDial` hears each number a turn dials, held to the book; `onOpen` the press on `Open`, and `onSwipe` a swipe down. */
export function Drums({
  number,
  onDial,
  onOpen,
  onSwipe,
}: {
  readonly number: number;
  readonly onDial: (number: number) => void;
  readonly onOpen: () => void;
  readonly onSwipe: () => void;
}) {
  const registry = use(RegistryContext);
  const outer = useCue();
  useAtomMount(settings.sound);
  const [tell] = useState(() => drumTell(outer, () => registry.get(settings.sound)));
  const digits = digitsOf(number);
  const live = useRef(onSwipe);
  live.current = onSwipe;
  const swipe = useGesture(
    Gestures.pan({
      activeOffsetY: [-12, 12],
      failOffsetX: [-24, 24],
      onEnd: ({ translation, velocity }, success) => {
        if (success && swipedDown(translation.y, velocity.y)) live.current();
      },
    }),
  );
  const size = useCappedTextSize(17, MOST_SCALE);
  return (
    <div ref={swipe} data-testid="find-swipe">
      <DialPanel testID="find-drums">
        <CueProvider value={tell}>
          <PanelRow fromBottom={0}>
            <div style={{ display: 'flex', flexDirection: 'row', gap: ROW_GAP }}>
              {DRUM_ORDER.map((drum) => (
                <div key={drum} style={{ flex: 1, minWidth: 0 }}>
                  <DialView
                    dial={drum}
                    axis="column"
                    title=""
                    testID={`drum-${drum}`}
                    label={LABELS[drum]}
                    stops={STOPS[drum]}
                    index={digits[drum]}
                    wrap={DRUMS[drum].wrap}
                    said={`${digits[drum]}, number ${number}`}
                    drawStop={(digit, current) => <Digit digit={digit} current={current} />}
                    onTurn={(n) => onDial(turn(number, drum, n))}
                  />
                </div>
              ))}
            </div>
          </PanelRow>
        </CueProvider>
        <div style={{ display: 'flex', flexDirection: 'row', gap: HASH_GAP }}>
          <button
            type="button"
            data-testid="find-open"
            aria-label="Open"
            className="find-press"
            onClick={onOpen}
            style={{
              flex: 1,
              minHeight: HASH,
              borderRadius: HASH / 2,
              borderWidth: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--pill)',
            }}
          >
            <span
              style={{
                fontSize: size,
                textSizeAdjust: 'none',
                fontWeight: 600,
                color: 'var(--onPill)',
              }}
            >
              Open
            </span>
          </button>
        </div>
      </DialPanel>
    </div>
  );
}

/** A digit in its detent, the current one in the chord colour. */
function Digit({ digit, current }: { readonly digit: number; readonly current: boolean }) {
  const size = useCappedTextSize(17, MOST_SCALE);
  return (
    <span
      aria-hidden
      style={{
        fontSize: size,
        textSizeAdjust: 'none',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        color: (current && 'var(--chord)') || 'var(--muted)',
      }}
    >
      {digit}
    </span>
  );
}
