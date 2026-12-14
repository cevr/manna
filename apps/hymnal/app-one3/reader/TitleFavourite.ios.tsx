/**
 * The hymn's `Favourite` button in a phone's title bar, at its trailing
 * edge past the title, which UIKit ends with an ellipsis before it (owner,
 * 14 Dec 2026: "can we put this here in the title"). A bar button of
 * UIKit's own, so its press area, its place on the bar and its glass are
 * the bar's: the SF Symbol `star` in the accent, filled while the hymn is a
 * favourite, as the page's star was (`lists/StarMark`). A press keeps the
 * hymn among the Favourites or lets it go, with its cue (`favouriteOf`);
 * VoiceOver hears the state in its name (`favouriteName`).
 *
 * One 3.2's stack draws a screen's header items from the options set
 * before its latest `setOptions`, one change behind, so the item's
 * identifier follows the state a render later (`shown`): that second
 * setting of the options brings the bar up to the state the press made.
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Stack, useSystemScheme } from 'one';
import { useEffect, useState } from 'react';

import { useCue } from '~/feel/cue';
import { toggleFavourite } from '~/reader/lists';
import { theme } from '~/theme';

import { favouriteName } from '../lists/favouriteName';
import { favouriteOf } from '../lists/moves';
import { settings } from '../state/store';
import { schemeShowing } from '../ui/scheme';

export function TitleFavourite({ number }: { readonly number: number }) {
  const [list, setList] = useAtom(settings.lists.favourites);
  const accent = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())].accent;
  const tell = useCue();
  const on = list.includes(number);
  const [shown, setShown] = useState(on);
  useEffect(() => setShown(on), [on]);
  return (
    <Stack.Screen
      options={{
        unstable_headerRightItems: () => [
          {
            type: 'button',
            label: 'Favourite',
            'aria-label': favouriteName(on),
            icon: { type: 'sfSymbol', name: (on && 'star.fill') || 'star' },
            tintColor: accent,
            identifier: (shown && 'hymn-favourite-on') || 'hymn-favourite-off',
            onClick: () =>
              favouriteOf(tell, on, () => setList((now) => toggleFavourite(now, number))),
          },
        ],
      }}
    />
  );
}
