/**
 * The player's buttons for a hymn as text (the full player's), as v2's
 * (`src/player/Toggle.tsx`): the buttons `buttonsOf` gives, each titled by its
 * kind and named by its label, sending its command, and a spinner named by
 * its label while it loads. While it buffers they sit in a row (Retry beside
 * Pause once a wait online runs long).
 */

import { Option } from 'effect';
import { Fragment } from 'react';

import { playerFor } from '~/player/bar';
import { type Button, buttonsOf, type Kind } from '~/player/button';
import { type Command, Player, type Track } from '~/player/player';

import { Spinner } from './Spinner';
import { AccentButton } from './AccentButton';

const titles: Record<Kind, string> = {
  play: 'Play',
  pause: 'Pause',
  again: 'Play again',
  retry: 'Retry',
  loading: '',
};

export function Toggle({
  track,
  state,
  send,
}: {
  readonly track: Track;
  readonly state: Player;
  readonly send: (command: Command) => void;
}) {
  const drawn = (button: Button) =>
    Option.match(button.command, {
      onNone: () => <Spinner aria-label={button.label} />,
      onSome: (command) => (
        <AccentButton
          title={titles[button.kind]}
          label={button.label}
          onPress={() => send(command)}
        />
      ),
    });
  const buttons = buttonsOf(state, track).map((button) => (
    <Fragment key={button.kind}>{drawn(button)}</Fragment>
  ));
  if (Player.$is('Buffering')(playerFor(state, track)))
    return (
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {buttons}
      </div>
    );
  return buttons;
}
