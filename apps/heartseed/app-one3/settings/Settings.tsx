import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';

import type { Choice } from '~/appearance';
import { REPLAY } from '~/first/words';

import { atoms } from '../live/app';
import { Pill } from '../ui/Pill';
import { Sheet } from '../ui/Sheet';

const NEXT = { system: 'light', light: 'dark', dark: 'system' } as const satisfies Record<
  Choice,
  Choice
>;

/** The Settings sheet, a place for hs-settings: its ways on, and a pill that takes the next appearance, for the checks of the look until its radios stand here. */
export function Settings({
  onDone,
  onAbout,
  onWelcome,
}: {
  readonly onDone: () => void;
  readonly onAbout: () => void;
  readonly onWelcome: () => void;
}) {
  const choice = Option.getOrElse(
    AsyncResult.value(useAtomValue(atoms.appearanceView)),
    (): Choice => 'system',
  );
  const choose = useAtomSet(atoms.chooseAppearance);
  return (
    <Sheet title="Settings" onDone={onDone}>
      <Pill label={`Appearance: ${choice}`} onPress={() => choose(NEXT[choice])} />
      <Pill label={REPLAY.again} reach="text" onPress={onWelcome} />
      <Pill label="About" reach="text" onPress={onAbout} />
    </Sheet>
  );
}
