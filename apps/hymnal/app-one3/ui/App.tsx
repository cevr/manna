/**
 * The app's providers and its one stack, on every platform: the atoms'
 * registry, the shell's colours, and the stack of the home screen (which
 * draws its own title) with each hymn pushed over it under its title.
 */

import { RegistryProvider } from '@effect/atom-react';
import { Stack } from 'one';

import { Shell } from './Shell';

export function App() {
  return (
    <RegistryProvider>
      <Shell>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Hymns', headerShown: false }} />
          <Stack.Screen name="hymns/[number]" options={{ title: '' }} />
        </Stack>
      </Shell>
    </RegistryProvider>
  );
}
