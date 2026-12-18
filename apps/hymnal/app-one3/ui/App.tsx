/**
 * The app's providers and its one stack, on every platform: the atoms'
 * registry, the shell's colours, and the stack of the home screen (which
 * draws its own title) with each hymn pushed over it under its title. A
 * phone's native header is v2's (`src/stack.ts`): the ground behind it, its
 * title in ink and its back button in the accent, in the scheme showing now,
 * since UIKit draws its bar from colours and not from the page's CSS.
 * The player plays on across every screen: its bar lies over the foot of
 * the screens, which keep its room at rest (`player/Bar.tsx`), and its
 * sheet is the `player` route (`player/screen.ts`). On a phone the find bar
 * stands over the screens and the bar, and the open search's results over
 * the screens (`find/Finding.ios.tsx`).
 */

import { RegistryProvider, useAtomValue } from '@effect/atom-react';
import { Stack, useSystemScheme } from 'one';

import { theme } from '~/theme';

import { Feel } from '../feel/Feel';
import { Finding } from '../find/Finding';
import { LivePlayer } from '../player/live';
import { BarRoom, PlayerBar } from '../player/Bar';
import { playerScreen } from '../player/screen';
import { settings } from '../state/store';
import { hymnOptions } from './hymnOptions';
import { schemeShowing } from './scheme';
import { Shell } from './Shell';
import { aboutScreen, chordScreen, settingsScreen } from '../settings/screens';
import { tunerScreen } from '../tuner/screen';

function Screens() {
  const roles = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())];
  return (
    <Stack screenOptions={{ headerTintColor: roles.accent }}>
      <Stack.Header style={{ backgroundColor: roles.ground, color: roles.ink }}>
        <Stack.Header.Title style={{ color: roles.ink }} />
      </Stack.Header>
      <Stack.Screen name="index" options={{ title: 'Hymns', headerShown: false }} />
      <Stack.Screen name="hymns/[number]" options={hymnOptions} />
      <Stack.Screen name="player" options={playerScreen} />
      <Stack.Screen name="settings" options={settingsScreen} />
      <Stack.Screen name="about" options={aboutScreen} />
      <Stack.Screen name="chord" options={chordScreen} />
      <Stack.Screen name="tuner" options={tunerScreen} />
    </Stack>
  );
}

/** A column that fills its parent: the screens over the bar's room, and the bar over their foot. */
const column = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  position: 'relative',
} as const;

export function App() {
  return (
    <RegistryProvider>
      <Shell>
        <Feel>
          <LivePlayer>
            <div style={column}>
              <Finding
                bar={
                  <>
                    <BarRoom />
                    <PlayerBar />
                  </>
                }
              >
                <div style={column}>
                  <Screens />
                </div>
              </Finding>
            </div>
          </LivePlayer>
        </Feel>
      </Shell>
    </RegistryProvider>
  );
}
