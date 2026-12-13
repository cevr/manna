/**
 * The hymn route's screen: its page in a scroll the height of the window,
 * or `No hymn <n>`. The web draws its own way back to the list over it;
 * a phone's stack draws its native header. Under the search's results open
 * on it, it is hidden (`useCovered`), so assistive technology reads none of it.
 * A hymn's scroll is its follow's (`Followed`).
 */

import { Option } from 'effect';
import { Stack } from 'one';
import { Scroll } from 'one/ui';
import { useLayoutEffect } from 'react';

import type { HymnText } from '~/hymns/hymns';
import { RISE } from '~/player/bar';
import { useFindRoom } from '~/player/context';

import { FollowProvider, useFollow } from '../follow/follow';
import { handOf } from '../follow/hand';
import { ResumeFollow } from '../follow/ResumeFollow';

import { useCovered } from '../find/covered';
import { Visited } from '../lists/Visited';
import { BackHeader } from '../ui/BackHeader';
import { onWeb } from '../ui/platform';
import { HymnPage, NoHymn } from './HymnPage';
import { PreviewProvider, useWordSeek } from './seek';
import { SeekMarker } from './SeekMarker';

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
      {onWeb && <BackHeader href="/" title="Hymns" />}
      {Option.match(hymn, { onNone: () => <></>, onSome: (h) => <Visited number={h.number} /> })}
      {Option.match(hymn, {
        onNone: () => (
          <Scroll style={{ flex: 1, minHeight: 0 }}>
            <NoHymn number={number} />
          </Scroll>
        ),
        onSome: (h) => <Followed hymn={h} />,
      })}
    </div>
  );
}

/**
 * A hymn's page in its scroll, followed as the player plays it
 * (`follow/follow.tsx`): the scroll stands still while a held seek holds
 * it, which draws its marker over the page (`SeekMarker`); a hand scroll
 * during play shows `Resume follow` over the bar's rise.
 */
function Followed({ hymn }: { readonly hymn: HymnText }) {
  const follow = useFollow(hymn.number);
  const seek = useWordSeek({ number: hymn.number, host: follow.preview });
  const foot = RISE + Math.max(0, useFindRoom());
  const { cover } = follow;
  useLayoutEffect(() => cover(foot), [cover, foot]);
  const holding = Option.isSome(seek.via);
  return (
    <div
      {...handOf(follow.hand)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        position: 'relative',
      }}
    >
      <Scroll
        ref={follow.scroll}
        data-testid="hymn-scroll"
        enabled={!holding}
        onScroll={follow.onScroll}
        onViewportLayout={follow.onViewportLayout}
        onContentLayout={follow.onContentLayout}
        style={{ flex: 1, minHeight: 0 }}
      >
        <FollowProvider value={follow.follow}>
          <PreviewProvider value={seek.marks}>
            <HymnPage hymn={hymn} seek={seek} pad={follow.pad} page={follow.page} />
          </PreviewProvider>
        </FollowProvider>
      </Scroll>
      {holding && <SeekMarker seek={seek} foot={foot} />}
      {follow.held && <ResumeFollow foot={foot} onPress={follow.resume} />}
    </div>
  );
}
