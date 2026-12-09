/**
 * The player sheet's `Start` group, as v2's (`src/player/StartSwitches.tsx`):
 * how Play begins a hymn from its start, the same for every hymn. `Intro`
 * (on by default): the recording's introduction, or a count-in with Sound
 * off. `Click` (off by default): a click on each beat of the count-in; it
 * does nothing with Intro off, so it is disabled, and so marked, then, its
 * value kept. Each switch is labelled by its name; the visible words are
 * hidden from assistive technology.
 */

import { useAtom } from '@effect/atom-react';

import { settings } from '../state/store';
import { Switch } from './Switch';
import { pick } from './pick';

export function StartSwitches() {
  const [intro, setIntro] = useAtom(settings.intro);
  const [click, setClick] = useAtom(settings.click);
  return (
    <div
      data-testid="start"
      role="group"
      aria-label="Start"
      style={{ display: 'flex', flexDirection: 'column', paddingTop: 8, gap: 8 }}
    >
      <Row
        label="Intro"
        caption="The recording’s introduction, or a count-in with Sound off."
        off={false}
      >
        <Switch label="Intro" checked={intro} onChange={setIntro} />
      </Row>
      <Row label="Click" caption="A click on each beat of the count-in." off={!intro}>
        <Switch label="Click" checked={click} disabled={!intro} onChange={setClick} />
      </Row>
    </div>
  );
}

function Row({
  label,
  caption,
  off,
  children,
}: {
  readonly label: string;
  readonly caption: string;
  readonly off: boolean;
  readonly children: React.ReactNode;
}) {
  return (
    <div className="switch-row">
      <div aria-hidden style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 2 }}>
        <span style={{ fontSize: 17, color: pick(off, 'var(--muted)', 'var(--ink)') }}>
          {label}
        </span>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>{caption}</span>
      </div>
      {children}
    </div>
  );
}
