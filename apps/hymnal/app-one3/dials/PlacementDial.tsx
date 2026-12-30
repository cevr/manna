/**
 * One hymn's chord placement in the player sheet: a level-2 heading `Chord
 * placement`; on one panel, a stopping dial over the placements (`Beat`,
 * `Simpler`, `Tune`, `placements.ts`) and under it a line of the hymn as
 * the chosen one lays its chords (`PlacementExample`); then the switch `Use
 * global`. The dial's names stand at one size and weight, spread
 * as their text grows (`namesOf`), the chosen one in the chord colour, hidden from assistive technology, its value the
 * placement's long name; it draws no title, since the heading names it and
 * the three names need the width. A turn sets the hymn's own placement and
 * so turns `Use global` off. The switch (named `Use global chord
 * placement`) is on for a hymn with no placement of its own, the default,
 * and the line under it says what all hymns use and, while off, what this
 * one does (`standingOf`): turned on it returns the hymn to the global
 * placement with the `reset` cue, as a double tap on the dial does, and the
 * dial is drawn again at the global stop; turned off it keeps the placement
 * showing as the hymn's own. A hymn with no chords draws nothing.
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useWindowSize } from 'one';
import { memo, useRef, useState } from 'react';

import { plain, useCue } from '~/feel/cue';
import { hasChords } from '~/hymns/chords';

import { pick } from '../player/pick';
import { MOST_SCALE } from '../player/scale';
import { Switch } from '../player/Switch';
import { useCappedTextSize } from '../ui/textSize';
import { DialView } from './Dial';
import { nameOf, standingOf } from './example';
import { placements } from './placements';
import { DialPanel } from './Panel';
import { PlacementExample } from './PlacementExample';
import { reader } from './reader';
import { NAME_SIZE, namesOf, resetCue } from './rules';

const marks = placements.map((choice) => choice.mark);

/** How much narrower than the window the dial's row is: the sheet's margins, and the panel's edge and padding. */
const AROUND = 66;

export const PlacementDial = memo(function PlacementDial({ number }: { readonly number: number }) {
  const global = useAtomValue(reader.placement);
  const [own, setOwn] = useAtom(reader.placementFor(number));
  const effective = useAtomValue(reader.effectivePlacement(number));
  const index = Math.max(
    0,
    placements.findIndex((choice) => choice.value === effective),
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
  const keep = () => {
    setOwn(effective);
    cue(plain('switch-off'));
  };
  const heading = useCappedTextSize(13, MOST_SCALE);
  const names = namesOf(useCappedTextSize(NAME_SIZE, MOST_SCALE), useWindowSize().width - AROUND);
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
          even
          spread={names.spread}
          stops={marks}
          index={index}
          wrap={false}
          said={nameOf(effective)}
          drawStop={(mark, current) => (
            <PlaceMark mark={mark} current={current} size={names.size} />
          )}
          onTurn={(to) => {
            if (epoch !== generation.current) return;
            for (const choice of Option.toArray(
              Option.fromUndefinedOr(placements[Math.min(2, Math.max(0, to))]),
            ))
              setOwn(choice.value);
          }}
          onReset={inherit}
        />
        <PlacementExample open={Option.some(number)} placement={effective} />
      </DialPanel>
      <div className="switch-row" data-testid="placement-global">
        <div style={{ display: 'flex', flexDirection: 'column', flexShrink: 1, gap: 2 }}>
          <span aria-hidden style={{ fontSize: 17, color: 'var(--ink)' }}>
            Use global
          </span>
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>
            {standingOf(following, effective, global)}
          </span>
        </div>
        <Switch
          label="Use global chord placement"
          checked={following}
          onChange={(on) => pick(on, inherit, keep)()}
        />
      </div>
    </div>
  );
});

/** A placement's name on the dial, hidden from assistive technology: every one at one size and weight, the one at the notch in the chord colour. */
function PlaceMark({
  mark,
  current,
  size,
}: {
  readonly mark: string;
  readonly current: boolean;
  readonly size: number;
}) {
  return (
    <span
      aria-hidden
      style={{
        fontSize: size,
        textSizeAdjust: 'none',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        color: pick(current, 'var(--chord)', 'var(--ink)'),
      }}
    >
      {mark}
    </span>
  );
}
