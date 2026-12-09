/**
 * The key and capo dials, over the bar or in the player sheet, and the
 * model they share with the bar's key button (`thumb.ts`), bound to the
 * stores: chords on or off for every hymn, and the page's hymn's move. The
 * key dial turns through the twelve sounding keys and wraps, the printed
 * key marked; the capo dial runs from 0 to 11 and stops at each end, each
 * fret over the key played there, the open keys marked. While the move is
 * not the hymn as printed, a chip resets it: the printed key and no capo. A
 * double tap on either dial does the same. The tuner opens from the key
 * button's wheel (`KeyWheel`), not from the dials.
 *
 * Over the bar a reset turns both rows home where the reader sees them,
 * and the dials close `RESET_WAIT` ms after it. Any touch of the reader's
 * in that wait (a dial, the key button, the page) ends it: a dial touched
 * keeps the dials open, a tap on the key button closes them at once. A page
 * turn and the page's going end it too. In the player sheet the dials stay.
 * No dials stand while chords are off: turned off anywhere, they close.
 *
 * The held hymn's sounding key is observed by the player while chords are
 * on; with chords off it plays as printed (`heardMove`). Capo changes only
 * the reading; it never reaches the recording.
 */

import * as Chord from '@manna/hymnal/chord';
import { Clock } from 'effect';
import { createContext, memo, use, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { color } from '~/color';
import { keyName, soundingKey } from '~/hymns/chords';
import type { ChordReader } from '~/reader/HymnPage';
import { reader } from '~/reader/screen';

import { Chip } from './Chip';
import { PanelRow, ROW_GAP } from './DialPanel';
import { DialView, MOST_SCALE } from './DialView';
import {
  capoSaid,
  type CapoStop,
  capoStops,
  chipsOf,
  keySaid,
  type KeyStop,
  keyStops,
  RESET_WAIT,
  shownOf,
  ThumbEvent,
} from './thumb';
import { type BoundThumb, useThumbOn } from './useThumb';

/** What the dials read and set: the app's own stores, or a test's. */
export const ChordReaderContext = createContext<ChordReader>(reader);

export { RESET_WAIT };

/**
 * The clock a reset's wait for its close runs on: the live clock, or a
 * test's `TestClock`, which moves the wait without real time passing.
 */
export const ResetClock = createContext<Clock.Clock>(Clock.Clock.defaultValue());

/** The key model of hymn `number`'s page, bound to the stores (`useThumbOn`), and its printed key if it has chords. */
export const useThumb = (number: number) =>
  useThumbOn(use(ChordReaderContext), use(ResetClock), number);

export type { BoundThumb };

/**
 * The dials `thumb` shows (`shownOf`), top to bottom, for a hymn printed in
 * `printed`, each a row of the panel they stand on (`DialPanel`). They draw
 * again only when the model does: a draw of the bar around them (a playback
 * tick) hands them the same model, so the 24 stops are not drawn again.
 */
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
    <View testID="dials" style={styles.dials} pointerEvents="box-none">
      {shown.map((row, k) => {
        const fromBottom = shown.length - 1 - k;
        if (row === 'chips')
          return (
            <PanelRow key="chips" fromBottom={fromBottom}>
              <View style={styles.chips}>
                {chips.map((chip) => (
                  <ResetChip key={chip} printed={printed} onPress={reset} />
                ))}
              </View>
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
    </View>
  );
});

/** Reset, while the move is not the hymn as printed: "↺ Db, no capo". */
function ResetChip({
  printed,
  onPress,
}: {
  readonly printed: Chord.Key;
  readonly onPress: () => void;
}) {
  return (
    <Chip
      testID="dials-reset"
      label="Reset"
      hint={`Back to ${keyName(printed)}, with no capo`}
      onPress={onPress}
    >
      {`↺ ${keyName(printed)}, no capo`}
    </Chip>
  );
}

/** A key on the key dial, the current one in the chord colour: the printed key marked with a dot under it. */
function KeyName({ stop, current }: { readonly stop: KeyStop; readonly current: boolean }) {
  return (
    <>
      <Text
        style={[styles.key, stop.name.length > 1 && styles.longKey, current && styles.current]}
        numberOfLines={1}
        maxFontSizeMultiplier={MOST_SCALE}
      >
        {stop.name}
      </Text>
      {stop.printed && <View style={styles.home} />}
    </>
  );
}

/** A fret on the capo dial: its number over the key played there, the current one and an open key in the chord colour. */
function Fret({ stop, current }: { readonly stop: CapoStop; readonly current: boolean }) {
  return (
    <>
      <Text
        style={[styles.fret, current && styles.current]}
        numberOfLines={1}
        maxFontSizeMultiplier={MOST_SCALE}
      >
        {stop.capo}
      </Text>
      <Text
        style={[styles.played, stop.open && styles.open]}
        numberOfLines={1}
        maxFontSizeMultiplier={MOST_SCALE}
      >
        {stop.played}
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  dials: { gap: ROW_GAP, alignItems: 'stretch' },
  chips: { flexDirection: 'row', justifyContent: 'center' },
  key: { fontSize: 17, fontWeight: '600', color: color.muted },
  longKey: { fontSize: 14 },
  current: { color: color.chord },
  home: {
    position: 'absolute',
    bottom: 5,
    width: 4,
    height: 4,
    borderRadius: 2,
    opacity: 0.7,
    backgroundColor: color.chord,
  },
  fret: { fontSize: 15, lineHeight: 17, fontWeight: '700', color: color.muted },
  played: { fontSize: 10, lineHeight: 12, color: color.muted },
  open: { fontWeight: '700', color: color.chord },
});
