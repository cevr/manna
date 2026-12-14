/** A hymn's page in its followed scroll, with its held seek's marker and `Resume follow` over it. */

import { Option } from 'effect';
import { Scroll } from 'one/ui';
import { useEffect, useLayoutEffect } from 'react';

import type { HymnText } from '~/hymns/hymns';
import { RISE } from '~/player/bar';
import { useFindRoom } from '~/player/context';

import { FollowProvider, useFollow } from '../follow/follow';
import { handOf } from '../follow/hand';
import { ResumeFollow } from '../follow/ResumeFollow';
import { HymnPage } from './HymnPage';
import { PreviewProvider, useWordSeek } from './seek';
import { SeekMarker } from './SeekMarker';

/**
 * A hymn's page in its scroll, followed as the player plays it
 * (`follow/follow.tsx`): the scroll stands still while a held seek holds
 * it, which draws its marker over the page (`SeekMarker`); a hand scroll
 * during play shows `Resume follow` over the bar's rise. Only the page
 * `shown` offers a held seek (a pager's neighbours do not), and it tells
 * `onHeld` as its hold takes and ends, so a pager stands still under it.
 */
export function Followed({
  hymn,
  shown,
  onHeld,
}: {
  readonly hymn: HymnText;
  readonly shown: boolean;
  readonly onHeld: (held: boolean) => void;
}) {
  const follow = useFollow(hymn.number);
  const seek = useWordSeek({ number: hymn.number, host: follow.preview, shown });
  const foot = RISE + Math.max(0, useFindRoom());
  const { cover } = follow;
  useLayoutEffect(() => cover(foot), [cover, foot]);
  const holding = Option.isSome(seek.via);
  useEffect(() => onHeld(holding), [onHeld, holding]);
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
