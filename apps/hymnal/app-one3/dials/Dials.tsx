/**
 * The key and capo dials, over the bar or in the player sheet, as v2's
 * (`src/player/Dials.tsx`), from the key model the bar's key button shares
 * (`useThumb`, `~/player/thumb`): the chips' row while the move is not the
 * hymn as printed (`Reset`, `↺ <key>, no capo`), the capo dial with chords
 * on, and the key dial, each a row of the panel they stand on (`PanelRow`).
 * The key dial turns through the twelve sounding keys and wraps, the printed
 * key marked with a dot; the capo dial runs from 0 to 11 and stops at each
 * end, each fret over the key played there, the open keys marked. A double
 * tap on either dial resets the move, as the chip does; a touch on either
 * keeps the dials open through a reset's wait.
 */

import * as Chord from '@manna/hymnal/chord';
import { memo, useMemo } from 'react';

import { keyName, soundingKey } from '~/hymns/chords';
import {
  capoSaid,
  type CapoStop,
  capoStops,
  chipsOf,
  keySaid,
  type KeyStop,
  keyStops,
  shownOf,
  ThumbEvent,
} from '~/player/thumb';

import { Chip } from '../player/Chip';
import { MOST_SCALE } from '../player/scale';
import { useCappedTextSize } from '../ui/textSize';
import { DialView } from './Dial';
import { PanelRow } from './Panel';
import type { BoundThumb } from './reader';

export const Dials = memo(function Dials({
  thumb,
  printed,
}: {
  readonly thumb: BoundThumb;
  readonly printed: Chord.Key;
}) {
  const { state, send, keep, resets } = thumb;
  const keys = useMemo(() => keyStops(printed), [printed]);
  const frets = useMemo(() => capoStops(printed, state.move), [printed, state.move]);
  const reset = () => send(ThumbEvent.Reset());
  const shown = shownOf(state);
  const chips = chipsOf(state);
  return (
    <div data-testid="dials" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {shown.map((row, k) => {
        const fromBottom = shown.length - 1 - k;
        if (row === 'chips')
          return (
            <PanelRow key="chips" fromBottom={fromBottom}>
              <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
                {chips.map((chip) => (
                  <Chip
                    key={chip}
                    testID="dials-reset"
                    label="Reset"
                    hint={`Back to ${keyName(printed)}, with no capo`}
                    onPress={reset}
                  >
                    {`↺ ${keyName(printed)}, no capo`}
                  </Chip>
                ))}
              </div>
            </PanelRow>
          );
        if (row === 'capo')
          return (
            <PanelRow key="capo" fromBottom={fromBottom}>
              <DialView
                dial="capo"
                testID="dial-capo"
                label="Capo"
                title="CAPO"
                stops={frets}
                index={state.move.capo}
                wrap={false}
                said={capoSaid(printed, state.move)}
                drawStop={(stop, current) => <Fret stop={stop} current={current} />}
                onTurn={(capo) => send(ThumbEvent.TurnCapo({ capo }))}
                onReset={reset}
                onTouch={keep}
                resets={resets}
              />
            </PanelRow>
          );
        return (
          <PanelRow key="key" fromBottom={fromBottom}>
            <DialView
              dial="key"
              testID="dial-key"
              label="Key"
              title="KEY"
              stops={keys}
              index={Chord.pitchClass(soundingKey(printed, state.move).tonic)}
              wrap
              said={keySaid(printed, state.move)}
              drawStop={(stop, current) => <KeyName stop={stop} current={current} />}
              onTurn={(pitch) => send(ThumbEvent.TurnKey({ pitch }))}
              onReset={reset}
              onTouch={keep}
              resets={resets}
            />
          </PanelRow>
        );
      })}
    </div>
  );
});

const ink = (current: boolean) => (current && 'var(--chord)') || 'var(--muted)';

/** A key on the key dial, the current one in the chord colour: the printed key marked with a dot under it. */
function KeyName({ stop, current }: { readonly stop: KeyStop; readonly current: boolean }) {
  const size = useCappedTextSize((stop.name.length > 1 && 14) || 17, MOST_SCALE);
  return (
    <>
      <span
        style={{
          fontSize: size,
          textSizeAdjust: 'none',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          color: ink(current),
        }}
      >
        {stop.name}
      </span>
      {stop.printed && (
        <div
          data-testid="dial-key-home"
          style={{
            position: 'absolute',
            bottom: 5,
            left: 24,
            width: 4,
            height: 4,
            borderRadius: 2,
            opacity: 0.7,
            backgroundColor: 'var(--chord)',
          }}
        />
      )}
    </>
  );
}

/** A fret on the capo dial: its number over the key played there, the current one and an open key in the chord colour. */
function Fret({ stop, current }: { readonly stop: CapoStop; readonly current: boolean }) {
  const fret = useCappedTextSize(15, MOST_SCALE);
  const played = useCappedTextSize(10, MOST_SCALE);
  return (
    <>
      <span
        style={{
          fontSize: fret,
          lineHeight: `${Math.round((fret * 17) / 15)}px`,
          textSizeAdjust: 'none',
          fontWeight: 700,
          whiteSpace: 'nowrap',
          color: ink(current),
        }}
      >
        {stop.capo}
      </span>
      <span
        style={{
          fontSize: played,
          lineHeight: `${Math.round((played * 12) / 10)}px`,
          textSizeAdjust: 'none',
          fontWeight: (stop.open && 700) || 400,
          whiteSpace: 'nowrap',
          color: (stop.open && 'var(--chord)') || 'var(--muted)',
        }}
      >
        {stop.played}
      </span>
    </>
  );
}
