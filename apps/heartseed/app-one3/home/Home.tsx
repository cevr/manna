/**
 * Home, a place for hs-home: a heading, a line for each recital the store
 * holds, a pill that takes the next appearance, and the rows that lead to
 * every other screen, long enough to scroll.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { useState } from 'react';

import type { Choice } from '~/appearance';
import { REPLAY } from '~/first/words';

import { AddSheet } from '../add/AddSheet';
import { Tips } from '../first/Tips';
import { atoms } from '../live/app';
import { Settings } from '../settings/Settings';
import { Singles } from '../singles/Singles';
import { look } from '../ui/look';
import { Page } from '../ui/Page';
import { Pill } from '../ui/Pill';
import { Row } from '../ui/Row';
import { plantLines } from './plants';

const NEXT = { system: 'light', light: 'dark', dark: 'system' } as const satisfies Record<
  Choice,
  Choice
>;

/** What the root gives home: whether the Add sheet and the tips show over it, where it was scrolled to, and each way on. */
export interface HomeProps {
  readonly adding: boolean;
  readonly tips: boolean;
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

export function Home(props: HomeProps) {
  const plants = plantLines(AsyncResult.value(useAtomValue(atoms.gardenView)));
  const taught = AsyncResult.value(useAtomValue(atoms.taughtView));
  const choice = Option.getOrElse(
    AsyncResult.value(useAtomValue(atoms.appearanceView)),
    (): Choice => 'system',
  );
  const choose = useAtomSet(atoms.chooseAppearance);
  const [settings, setSettings] = useState(false);
  return (
    <>
      <Page title="Your field">
        {plants.map((line) => (
          <p key={line} style={look.body}>
            {line}
          </p>
        ))}
        <Pill label={`Appearance: ${choice}`} onPress={() => choose(NEXT[choice])} />
        {props.tips && <Tips onGotIt={props.onGotIt} />}
        <Row label="Today" onPress={props.onToday} />
        <Row label="Add a list" onPress={props.onAdd} />
        <Row label="Settings" onPress={() => setSettings(true)} />
        <Row label={REPLAY.how} onPress={props.onHow} />
        <Singles />
        {Option.getOrElse(taught, () => []).map((collection) => (
          <Row
            key={collection.id}
            label={collection.title}
            onPress={() => props.onOpen(collection.id)}
          />
        ))}
      </Page>
      {props.adding && <AddSheet onDone={props.onAddDone} onAny={props.onAny} />}
      {settings && (
        <Settings
          onDone={() => setSettings(false)}
          onAbout={props.onAbout}
          onWelcome={props.onHow}
        />
      )}
    </>
  );
}
