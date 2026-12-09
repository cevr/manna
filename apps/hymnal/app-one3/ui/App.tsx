/**
 * The app's providers and its one stack, on every platform: the atoms'
 * registry, the shell's colours, and the stack of the home screen (which
 * draws its own title) with each hymn pushed over it under its title. A
 * phone's native header is v2's (`src/stack.ts`): the ground behind it, its
 * title in ink and its back button in the accent, in the scheme showing now,
 * since UIKit draws its bar from colours and not from the page's CSS.
 */

import { RegistryProvider, useAtomValue } from '@effect/atom-react';
import { Stack, useSystemScheme } from 'one';

import { theme } from '~/theme';

import { settings } from '../state/store';
import { schemeShowing } from './scheme';
import { Shell } from './Shell';

function Screens() {
  const roles = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())];
  return (
    <Stack screenOptions={{ headerTintColor: roles.accent }}>
      <Stack.Header style={{ backgroundColor: roles.ground, color: roles.ink }}>
        <Stack.Header.Title style={{ color: roles.ink }} />
      </Stack.Header>
      <Stack.Screen name="index" options={{ title: 'Hymns', headerShown: false }} />
      <Stack.Screen name="hymns/[number]" options={{ title: '' }} />
    </Stack>
  );
}

export function App() {
  return (
    <RegistryProvider>
      <Shell>
        <Screens />
      </Shell>
    </RegistryProvider>
  );
}
