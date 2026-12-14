/**
 * The settings' parts, as v2's (`app/(hymnal)/settings.tsx`,
 * `src/reader/ReadingSheet.tsx`): a group's heading, level 2 in the muted
 * footnote caps, standing apart from the group above it as told; a radio
 * group named by its label, one row per choice, each a radio named by its
 * label and checked when chosen, its ✓ hidden from assistive technology, a
 * press choosing it with the `choose` cue; and a switch row, its visible
 * words hidden from assistive technology since the switch carries the name.
 */

import { useAtom } from '@effect/atom-react';
import type * as Atom from 'effect/reactivity/Atom';
import type { CSSProperties } from 'react';

import { plain, useCue } from '~/feel/cue';

import { pick } from '../player/pick';
import { PressArea } from '../ui/Press';
import { Switch } from '../player/Switch';
import { radioGroupRole } from './groupRole';
import './settings.css';

export interface Choice<A extends string> {
  readonly value: A;
  readonly label: string;
  readonly style?: CSSProperties;
}

/** A group's heading, `top` points under the group above it. */
export function Heading({
  children,
  top = 0,
}: {
  readonly children: string;
  readonly top?: number;
}) {
  return (
    <h2 className="settings-heading" style={{ marginTop: top }}>
      {children}
    </h2>
  );
}

export function Choices<A extends string>({
  label,
  value,
  choices,
}: {
  readonly label: string;
  readonly value: Atom.Writable<A>;
  readonly choices: ReadonlyArray<Choice<A>>;
}) {
  const [chosen, choose] = useAtom(value);
  const cue = useCue();
  return (
    <div role={radioGroupRole} aria-label={label} className="settings-group">
      {choices.map((choice, k) => (
        <button
          key={choice.value}
          type="button"
          role="radio"
          aria-label={choice.label}
          aria-checked={chosen === choice.value}
          onClick={() => {
            cue(plain('choose'));
            choose(choice.value);
          }}
          className={pick(k > 0, 'settings-row settings-divided', 'settings-row')}
        >
          <span className="settings-label" style={{ ...choice.style }}>
            {choice.label}
          </span>
          <span aria-hidden className="settings-check">
            {pick(chosen === choice.value, '✓', '')}
          </span>
          <PressArea />
        </button>
      ))}
    </div>
  );
}

/** A switch in a group of its own, labelled `label`; its visible words are hidden from assistive technology. */
export function SwitchRow({
  label,
  checked,
  onChange,
  style,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
  readonly style?: CSSProperties;
}) {
  return (
    <div className="settings-group settings-line" style={{ ...style }}>
      <span aria-hidden className="settings-label">
        {label}
      </span>
      <Switch label={label} checked={checked} onChange={onChange} />
    </div>
  );
}
