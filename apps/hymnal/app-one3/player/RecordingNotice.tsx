/**
 * Which recording plays, as v2's (`src/player/RecordingNotice.tsx`): when the
 * key chosen for the held hymn has no recording, the notice that the printed
 * key plays instead, a polite status. It belongs to the held recording, not
 * to a page's dial.
 */

import { useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';

import { usePlayer } from '~/player/context';
import type { HymnPlayer } from '~/player/player';

export function RecordingNotice({ number }: { readonly number: number }) {
  return Option.match(usePlayer(), {
    onNone: () => <></>,
    onSome: (player) => <Notice player={player} number={number} />,
  });
}

function Notice({ player, number }: { readonly player: HymnPlayer; readonly number: number }) {
  const recording = useAtomValue(player.recording);
  if (!Option.exists(recording, (it) => it.number === number && it.requested !== it.effective))
    return <></>;
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="recording-key-fallback"
      style={{
        margin: 0,
        color: 'var(--muted)',
        fontSize: 13,
        textAlign: 'center',
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 4,
        paddingBottom: 4,
      }}
    >
      Recording in printed key. Chosen key unavailable. Play retries it.
    </div>
  );
}
