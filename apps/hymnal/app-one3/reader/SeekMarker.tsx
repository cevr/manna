/**
 * What a held seek draws over the page while it holds, as v2's
 * (`src/reader/HymnPage.tsx`): an accent marker at the viewport's middle,
 * where the chosen line stands, with `Line timing only` beside it while the
 * choice is a line the timing gives no word times; and the choice as a
 * screen reader hears it, a status one point square and clear that says the
 * line and word by number (`spoken`), its value the numbers alone. The web's
 * status is a polite live region; iOS has none, so each choice stepped by
 * the actions is announced (`announce`). Nothing takes a touch.
 */

import { Option } from 'effect';
import { useEffect } from 'react';

import { describe, numbersOf, spoken } from '~/reader/seek-rules';

import { announce } from './announce';
import type { WordSeek } from './seek';

export function SeekMarker({ seek, foot }: { readonly seek: WordSeek; readonly foot: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: foot,
        pointerEvents: 'none',
      }}
    >
      <div
        data-testid="reader-seek-marker"
        style={{
          position: 'absolute',
          left: 4,
          width: 3,
          height: 28,
          top: '50%',
          marginTop: -14,
          borderRadius: 2,
          backgroundColor: 'var(--accent)',
        }}
      />
      {Option.exists(seek.target, (target) => target._tag === 'Line') && (
        <span
          data-testid="reader-seek-line-only"
          style={{
            position: 'absolute',
            right: 20,
            top: '50%',
            marginTop: 18,
            fontSize: 13,
            color: 'var(--muted)',
          }}
        >
          Line timing only
        </span>
      )}
      <SeekStatus seek={seek} />
    </div>
  );
}

function SeekStatus({ seek }: { readonly seek: WordSeek }) {
  const said = Option.flatMap(Option.all([seek.targets, seek.target]), ([targets, target]) =>
    describe(targets, target),
  );
  const words = Option.getOrElse(Option.map(said, spoken), () => '');
  const stepped = Option.contains(seek.via, 'steps');
  useEffect(() => {
    if (stepped && words !== '') announce(words);
  }, [stepped, words]);
  return (
    <span
      data-testid="reader-seek-status"
      aria-live="polite"
      aria-label={words}
      aria-valuetext={Option.getOrElse(
        Option.map(Option.all([said, seek.target]), ([one, target]) => numbersOf(one, target.ms)),
        () => '',
      )}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1,
        height: 1,
        overflow: 'hidden',
        color: 'transparent',
      }}
    >
      {words}
    </span>
  );
}
