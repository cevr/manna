/**
 * The app's providers and its one stack, on every platform: the atoms'
 * registry, the shell's colours, and the stack of the home screen (which
 * draws its own title) with each hymn pushed over it under its title. A
 * phone's native header is v2's (`src/stack.ts`): the ground behind it, its
 * title in ink and its back button in the accent, in the scheme showing now,
 * since UIKit draws its bar from colours and not from the page's CSS.
 * The player plays on across every screen: its bar lies over the foot of
 * the screens, which keep its room at rest (`player/Bar.tsx`), and its
 * sheet is the `player` route (`player/screen.ts`).
 */

import { RegistryProvider, useAtomValue } from '@effect/atom-react';
import { Stack, useSystemScheme } from 'one';

import { hymnAt } from '~/hymns/hymns';
import { theme } from '~/theme';

import { LivePlayer } from '../player/live';
import { BarRoom, PlayerBar } from '../player/Bar';
import { pick } from '../player/pick';
import { playerScreen } from '../player/screen';
import { hymnTitle } from '../reader/HymnScreen';
import { onWeb } from './platform';
import { settings } from '../state/store';
import { schemeShowing } from './scheme';
import { Shell } from './Shell';

/** A hymn's screen options from its route's number on a phone: its title is in the options the push carries, so UIKit's header has it from the push's first frame. The web draws its own header (`BackHeader`) and keeps the page's own title. */
const hymnScreen = ({
  route,
}: {
  readonly route: { readonly params: Record<string, string | string[]> };
}) => {
  const number = String(route.params['number'] ?? '');
  return { title: hymnTitle(number, hymnAt(number)) };
};

const hymnOptions = pick<{ readonly title: string } | typeof hymnScreen>(
  onWeb,
  { title: '' },
  hymnScreen,
);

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
        <LivePlayer>
          <div style={column}>
            <div style={column}>
              <Screens />
            </div>
            <BarRoom />
            <PlayerBar />
          </div>
        </LivePlayer>
      </Shell>
    </RegistryProvider>
  );
}
