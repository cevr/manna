/**
 * `Chord settings` for the player sheet's hymn, as v2's
 * (`src/player/FullPlayer.tsx`'s `ChordSection`): the `Chords` switch (its
 * visible word hidden from assistive technology), which is the bar's hold
 * (`Hold`: turned off, it closes the dials), on every hymn the sheet holds;
 * then, while chords are on, the key and capo dials with reset on their
 * panel (over the hymn's own page, if it has chords: the same model as over
 * the bar) and the placement dial (none for a hymn with no chords).
 */

import { Option } from 'effect';
import { useAtomValue } from '@effect/atom-react';

import type { Track } from '~/player/player';
import { ThumbEvent } from '~/player/thumb';

import { shownPage } from '../player/page';
import { Switch } from '../player/Switch';
import { Dials } from './Dials';
import { DialPanel } from './Panel';
import { PlacementDial } from './PlacementDial';
import { useThumb } from './reader';

export function ChordSection({ track }: { readonly track: Track }) {
  const thumb = useThumb(track.number);
  const ownPage = Option.exists(useAtomValue(shownPage), (shown) => shown.number === track.number);
  const dials = Option.filter(thumb.printed, () => thumb.state.chords && ownPage);
  return (
    <div
      role="group"
      aria-label="Chord settings"
      style={{ display: 'flex', flexDirection: 'column', paddingTop: 8, gap: 16 }}
    >
      <div className="switch-row">
        <span aria-hidden style={{ fontSize: 17, color: 'var(--ink)' }}>
          Chords
        </span>
        <Switch
          label="Chords"
          checked={thumb.state.chords}
          onChange={() => thumb.send(ThumbEvent.Hold())}
        />
      </div>
      {Option.match(dials, {
        onNone: () => <></>,
        onSome: (printed) => (
          <DialPanel>
            <Dials thumb={thumb} printed={printed} />
          </DialPanel>
        ),
      })}
      {thumb.state.chords && <PlacementDial number={track.number} />}
    </div>
  );
}
