/**
 * The reader's settings in the player sheet, as v2's
 * (`src/reader/ReadingSheet.tsx`), a group named `Reading`: the words'
 * size on a stopping dial labelled `Text size`, titled `SIZE`, each step
 * an `A` of its size (held to 26 points, hidden from VoiceOver, grown with
 * the system's text size only to v2's cap of 1.3), its value the share of
 * the first size; `Font` (System, Serif, each named in its own face) and
 * `Line spacing` (Compact, Normal, Roomy), each a level 2 heading over its
 * radio group; and `Keep screen on`. Each choice is kept under its
 * `reading.*` key and the page behind the sheet follows it at once.
 */

import { useAtom } from '@effect/atom-react';

import { plain, useCue } from '~/feel/cue';
import type { Font } from '~/reader/reading';
import { SIZES } from '~/reader/reading';
import { fontChoices, shareOf, spacingChoices } from '~/reader/reading-choices';

import { DialView } from '../dials/Dial';
import { DialPanel } from '../dials/Panel';
import { MOST_SCALE } from '../player/scale';
import { type Choice, Choices, Heading, SwitchRow } from '../settings/Choices';
import { settings } from '../state/store';
import { serifFamily } from '../ui/platform';
import { useCappedTextSize } from '../ui/textSize';

const faces: Record<Font, string> = { system: 'inherit', serif: serifFamily };

const fonts: ReadonlyArray<Choice<Font>> = fontChoices.map((choice) => ({
  ...choice,
  style: { fontFamily: faces[choice.value] },
}));

export function Reading() {
  return (
    <div
      role="group"
      aria-label="Reading"
      style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 24 }}
    >
      <TextSize />
      <Heading top={8}>Font</Heading>
      <Choices label="Font" value={settings.reading.font} choices={fonts} />
      <Heading top={8}>Line spacing</Heading>
      <Choices label="Line spacing" value={settings.reading.spacing} choices={spacingChoices} />
      <Awake />
    </div>
  );
}

function TextSize() {
  const [step, setStep] = useAtom(settings.reading.size);
  return (
    <DialPanel>
      <DialView
        dial="size"
        testID="dial-size"
        label="Text size"
        title="SIZE"
        stops={SIZES}
        index={step}
        wrap={false}
        said={shareOf(step)}
        drawStop={(points, current) => <SizeMark points={points} current={current} />}
        onTurn={(to) => setStep(Math.min(Math.max(to, 0), SIZES.length - 1))}
      />
    </DialPanel>
  );
}

function SizeMark({ points, current }: { readonly points: number; readonly current: boolean }) {
  const fontSize = useCappedTextSize(Math.min(points, 26), MOST_SCALE);
  return (
    <span
      aria-hidden
      style={{
        fontSize,
        textSizeAdjust: 'none',
        fontWeight: 600,
        color: (current && 'var(--chord)') || 'var(--ink)',
      }}
    >
      A
    </span>
  );
}

function Awake() {
  const [on, setOn] = useAtom(settings.reading.awake);
  const cue = useCue();
  return (
    <SwitchRow
      label="Keep screen on"
      checked={on}
      style={{ marginTop: 16, paddingTop: 6, paddingBottom: 6 }}
      onChange={(to) => {
        cue(plain((to && 'switch-on') || 'switch-off'));
        setOn(to);
      }}
    />
  );
}
