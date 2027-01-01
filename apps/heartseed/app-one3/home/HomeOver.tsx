/**
 * Home over the app's atoms, whichever tree's they are: the pending frame
 * until all it draws has answered and its pictures are loaded, then the field. Its first show begins
 * the session, which makes the launch's plan at that instant and never
 * again by a later show.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { type ReactNode, useEffect, useState } from 'react';

import type { appAtoms } from '~/app/atoms';
import type { Scheme } from '~/theme';

import { Pending } from '../ui/Pending';
import { Field } from './Field';
import { readOf, shownOf } from './known';

/** What the root gives home: whether the Add sheet and the tips show over it, where it was scrolled to, and each way on. */
export interface HomeProps {
  readonly adding: boolean;
  readonly tips: boolean;
  /** Whether the pictures home draws are loaded (`HeldIcons`); until then it shows the pending frame. */
  readonly pictured: boolean;
  readonly scrolled: number;
  readonly onScrolled: (offset: number) => void;
  readonly onToday: () => void;
  readonly onAdd: () => void;
  readonly onAddDone: () => void;
  readonly onAny: () => void;
  readonly onAbout: () => void;
  readonly onHow: () => void;
  readonly onGotIt: () => void;
  readonly onOpen: (id: string) => void;
}

/** Home's sheets, each drawn over the field. */
export interface Sheets {
  readonly add: ReactNode;
  readonly settings: (onDone: () => void) => ReactNode;
}

export function HomeOver({
  atoms,
  scheme,
  sheets,
  ...props
}: {
  readonly atoms: ReturnType<typeof appAtoms>;
  readonly scheme: Scheme;
  readonly sheets: Sheets;
} & HomeProps) {
  const garden = AsyncResult.value(useAtomValue(atoms.gardenView));
  const shown = shownOf({
    garden,
    passages: AsyncResult.value(useAtomValue(atoms.passagesView)),
    taught: AsyncResult.value(useAtomValue(atoms.taughtView)),
    session: AsyncResult.value(useAtomValue(atoms.sessionView)),
    greeting: AsyncResult.value(useAtomValue(atoms.greetingNow)),
  });
  const begin = useAtomSet(atoms.beginSession);
  const start = useAtomSet(atoms.startHere, { mode: 'promise' });
  const uproot = useAtomSet(atoms.uprootSingle, { mode: 'promise' });
  const [settings, setSettings] = useState(false);
  const read = Option.isSome(readOf(garden));
  useEffect(() => {
    if (read) begin();
  }, [read, begin]);
  if (Option.isNone(shown) || !props.pictured) return <Pending />;
  return (
    <>
      <Field
        shown={shown.value}
        scheme={scheme}
        tips={props.tips}
        scrolled={props.scrolled}
        onScrolled={props.onScrolled}
        onToday={props.onToday}
        onStart={(verse) => {
          void start(verse).then(props.onToday, props.onToday);
        }}
        onUproot={uproot}
        onAdd={props.onAdd}
        onSettings={() => setSettings(true)}
        onHow={props.onHow}
        onGotIt={props.onGotIt}
        onOpen={props.onOpen}
      />
      {props.adding && sheets.add}
      {settings && sheets.settings(() => setSettings(false))}
    </>
  );
}
