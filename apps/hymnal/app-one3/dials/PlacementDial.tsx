/**
 * One hymn's chord placement in the player sheet, as v2's
 * (`src/player/PlacementDial.tsx`): a level-2 heading `Chord placement`, a
 * stopping dial titled `PLACE` over the placements (`Beat`, `Simpler`,
 * `File`, `~/chord-choices`), its stops hidden from assistive technology
 * and its value the placement's long name; a turn sets the hymn's own
 * placement. `Use global` (named `Use global chord placement`, showing the
 * global placement, ticked while the hymn follows it) returns the hymn to
 * the global placement with the `reset` cue, as a double tap on the dial
 * does, and the dial is drawn again at the global stop. A hymn with no
 * chords draws nothing.
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { memo, useRef, useState } from 'react';

import { placements } from '~/chord-choices';
import { useCue } from '~/feel/cue';
import { hasChords } from '~/hymns/chords';
import { DETENT } from '~/player/dial';

import { MOST_SCALE } from '../player/scale';
import { useCappedTextSize } from '../ui/textSize';
import { DialView } from './Dial';
import { DialPanel } from './Panel';
import { reader } from './reader';
import { resetCue } from './rules';
import { GlobalButton } from './GlobalButton';

const marks = placements.map((choice) => choice.mark);

export const PlacementDial = memo(function PlacementDial({ number }: { readonly number: number }) {
  const global = useAtomValue(reader.placement);
  const [own, setOwn] = useAtom(reader.placementFor(number));
  const effective = useAtomValue(reader.effectivePlacement(number));
  const index = Math.max(
    0,
    placements.findIndex((choice) => choice.value === effective),
  );
  const said = Option.getOrElse(
    Option.map(Option.fromUndefinedOr(placements[index]), (choice) => choice.label),
    () => '',
  );
  const globalLabel = Option.getOrElse(
    Option.map(
      Option.fromUndefinedOr(placements.find((choice) => choice.value === global)),
      (choice) => choice.label,
    ),
    () => '',
  );
  const cue = useCue();
  const generation = useRef(0);
  const [resets, reset] = useState(0);
  const epoch = generation.current;
  const inherit = () => {
    generation.current += 1;
    reset(generation.current);
    setOwn('inherit');
    cue(resetCue);
  };
  const heading = useCappedTextSize(13, MOST_SCALE);
  if (!Option.exists(reader.book.of(number), hasChords)) return <></>;
  const following = own === 'inherit';
  return (
    <div data-testid="placement" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <h2
        style={{
          margin: 0,
          fontSize: heading,
          textSizeAdjust: 'none',
          fontWeight: 400,
          color: 'var(--muted)',
        }}
      >
        Chord placement
      </h2>
      <DialPanel>
        <DialView
          key={`${number}:${resets}`}
          dial="placement"
          testID="dial-placement"
          label="Chord placement"
          title="PLACE"
          stops={marks}
          index={index}
          wrap={false}
          said={said}
          drawStop={(mark, current) => <PlaceMark mark={mark} current={current} />}
          onTurn={(to) => {
            if (epoch !== generation.current) return;
            for (const choice of Option.toArray(
              Option.fromUndefinedOr(placements[Math.min(2, Math.max(0, to))]),
            ))
              setOwn(choice.value);
          }}
          onReset={inherit}
        />
      </DialPanel>
      <GlobalButton following={following} global={globalLabel} onPress={inherit} />
    </div>
  );
});

/** The most a mark's size may be and stay on one line inside its detent, as v2's `adjustsFontSizeToFit` shrinks it: a letter about 0.6 of the size wide. */
const fitOf = (mark: string) => (DETENT - 6) / (0.6 * mark.length);

/** A placement's mark on the dial, hidden from assistive technology, the one at the notch in the chord colour. */
function PlaceMark({ mark, current }: { readonly mark: string; readonly current: boolean }) {
  const size = Math.min(useCappedTextSize(12, MOST_SCALE), fitOf(mark));
  return (
    <span
      aria-hidden
      style={{
        fontSize: size,
        textSizeAdjust: 'none',
        whiteSpace: 'nowrap',
        color: (current && 'var(--chord)') || 'var(--muted)',
      }}
    >
      {mark}
    </span>
  );
}
