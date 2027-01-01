/**
 * The app's frame: the one registry, the palette as custom properties, the
 * reader's appearance over the page and the window, and the face, around the
 * one route. Until the store answers, the appearance is the phone's own.
 */

import { RegistryContext, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { getSystemScheme, SchemeProvider, Slot } from 'one';
import { type ReactNode, useState } from 'react';

import type { Choice } from '~/appearance';

import { atoms } from '../live/app';
import { registryKeeping } from '../state/registry';
import { family } from './look';
import { cssScheme, windowScheme } from './scheme';
import { role, themeVars } from './tokens';

const vars = themeVars();

/** The atoms over the store that stay for the app's life, from before the first screen is drawn. */
const kept = [
  atoms.appearanceView,
  atoms.gardenView,
  atoms.passagesView,
  atoms.sessionView,
  atoms.voiceView,
  atoms.sayItView,
];

/** The phone's own scheme as the app opened, read before the frame holds the window to a choice: while it does, One tells the held one. The theme probe reads it. */
export const openedIn = getSystemScheme();

function Frame({ children }: { readonly children: ReactNode }) {
  const choice = Option.getOrElse(
    AsyncResult.value(useAtomValue(atoms.appearanceView)),
    (): Choice => 'system',
  );
  return (
    <SchemeProvider {...windowScheme(choice)}>
      <div
        style={{
          ...vars,
          colorScheme: cssScheme(choice),
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          height: '100%',
          backgroundColor: role('ground'),
          color: role('ink'),
          fontFamily: family,
        }}
      >
        {children}
      </div>
    </SchemeProvider>
  );
}

export function App() {
  const [registry] = useState(() => registryKeeping(kept));
  return (
    <RegistryContext.Provider value={registry}>
      <Frame>
        <Slot />
      </Frame>
    </RegistryContext.Provider>
  );
}
