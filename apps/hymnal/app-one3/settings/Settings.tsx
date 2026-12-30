/**
 * Settings, as v2's (`app/(hymnal)/settings.tsx`): a sheet over home on a
 * phone, a page on the web, drawing its own level 1 heading `Settings`.
 * `Appearance` (System, Light, Dark), which every screen follows at once;
 * `Chords`, its switch felt as the player's (`chordsCue`), and while
 * chords are on `Chord style` and, under its own heading, `Chord
 * placement`, a line of the page under the sheet (or a sample) showing the
 * chosen one (`PlacementExample`); `Sounds and haptics`, felt at once when turned on and
 * silent when turned off; with chords on, where the device has the tuner's
 * ear, `Tuner`, opening the tuner; `Downloads` (`offline/Downloads.tsx`);
 * then `About`. A card opened while the sheet is up takes its place
 * (`useGivesWay`).
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useRouter } from 'one';
import { Scroll } from 'one/ui';

import { chordStyles } from '~/chord-choices';
import { plain, useCue } from '~/feel/cue';
import { chordsCue } from '~/player/thumb';
import type { Appearance } from '~/settings';

import { available } from '~/tuner/native';

import { PlacementExample } from '../dials/PlacementExample';
import { placements } from '../dials/placements';
import { Downloads } from '../offline/Downloads';
import { useGivesWay } from '../player/givesWay';
import { shownPage } from '../player/page';
import { PressArea } from '../ui/Press';
import { settings } from '../state/store';
import { About } from './About';
import { type Choice, Choices, Heading, SwitchRow } from './Choices';

const appearances: ReadonlyArray<Choice<Appearance>> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function Settings() {
  useGivesWay();
  const chords = useAtomValue(settings.chords);
  return (
    <Scroll style={{ flex: 1, minHeight: 0 }}>
      <div className="settings-page" data-testid="settings">
        <h1 className="settings-title">Settings</h1>
        <Heading>Appearance</Heading>
        <Choices label="Appearance" value={settings.appearance} choices={appearances} />
        <Heading top={16}>Chords</Heading>
        <ChordsSwitch />
        {chords && (
          <>
            <Choices label="Chord style" value={settings.chordStyle} choices={chordStyles} />
            <Heading top={16}>Chord placement</Heading>
            <Choices label="Chord placement" value={settings.placement} choices={placements} />
            <GlobalExample />
          </>
        )}
        <FeelSwitch />
        {chords && available && <TunerRow />}
        <Downloads />
        <About />
      </div>
    </Scroll>
  );
}

/** What the global placement does, on a line it changes. */
function GlobalExample() {
  const open = Option.map(useAtomValue(shownPage), (page) => page.number);
  return <PlacementExample open={open} placement={useAtomValue(settings.placement)} />;
}

/** `Tuner`: opens the guitar tuner over Settings; its `›` hidden from VoiceOver. */
function TunerRow() {
  const router = useRouter();
  return (
    <div className="settings-group" style={{ marginTop: 16 }}>
      <button
        type="button"
        aria-label="Tuner"
        className="settings-row"
        onClick={() => router.push('/tuner')}
      >
        <span className="settings-label">Tuner</span>
        <span aria-hidden className="settings-chevron">
          ›
        </span>
        <PressArea />
      </button>
    </div>
  );
}

function ChordsSwitch() {
  const [on, setOn] = useAtom(settings.chords);
  const cue = useCue();
  return (
    <SwitchRow
      label="Chords"
      checked={on}
      onChange={(to) => {
        setOn(to);
        cue(chordsCue(to));
      }}
    />
  );
}

function FeelSwitch() {
  const [on, setOn] = useAtom(settings.feel);
  const cue = useCue();
  return (
    <SwitchRow
      label="Sounds and haptics"
      checked={on}
      style={{ marginTop: 16 }}
      onChange={(to) => {
        setOn(to);
        if (to) cue(plain('switch-on'));
      }}
    />
  );
}
