/**
 * The hymn route's screen: its page in a scroll the height of the window,
 * or `No hymn <n>`. The web draws its own way back to the list over it,
 * the hymn's `Favourite` button at its trailing edge; a phone's stack draws
 * its native header, the button in it (`TitleFavourite`). Under the search's results open
 * on it, it is hidden (`useCovered`), so assistive technology reads none of it.
 * A hymn's scroll is its follow's (`Followed`); on a phone the hymn's page
 * lies in a pager of its neighbours (`Pages`).
 */

import { Option } from 'effect';
import { Stack } from 'one';
import { Scroll } from 'one/ui';

import type { HymnText } from '~/hymns/hymns';

import { useCovered } from '../find/covered';
import { FavouriteButton } from '../lists/FavouriteButton';
import { Visited } from '../lists/Visited';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';
import { NoHymn } from './HymnPage';
import { Pages } from './Pages';
import { TitleFavourite } from './TitleFavourite';

export const hymnTitle = (number: string, hymn: Option.Option<HymnText>) =>
  Option.match(hymn, { onNone: () => `No hymn ${number}`.trim(), onSome: (h) => h.title });

export function HymnScreen({
  number,
  hymn,
}: {
  readonly number: string;
  readonly hymn: Option.Option<HymnText>;
}) {
  const covered = useCovered();
  return (
    <div
      aria-hidden={covered}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        backgroundColor: 'var(--ground)',
        visibility: (covered && 'hidden') || 'visible',
      }}
    >
      <Stack.Screen options={{ title: hymnTitle(number, hymn) }} />
      {onWeb && (
        <BackHeader href="/" title="Hymns">
          {Option.match(hymn, {
            onNone: () => <></>,
            onSome: (h) => <FavouriteButton number={h.number} />,
          })}
        </BackHeader>
      )}
      {Option.match(hymn, {
        onNone: () => <></>,
        onSome: (h) => (
          <>
            <Visited number={h.number} />
            <TitleFavourite number={h.number} />
          </>
        ),
      })}
      {Option.match(hymn, {
        onNone: () => (
          <Scroll style={{ flex: 1, minHeight: 0 }}>
            <NoHymn number={number} />
          </Scroll>
        ),
        onSome: (h) => <Pages hymn={h} />,
      })}
    </div>
  );
}
