/**
 * The key button's mark, as v2's (`src/reader/GuitarHead.tsx`): an acoustic
 * guitar's head, a headstock with three tuning pegs on each side over the
 * top of the neck, filled in the pill's ink while chords are on and
 * outlined in the accent while they are off. Hidden from assistive technology.
 */

import type { CSSProperties } from 'one/jsx';
import { pick } from './pick';

const pegs = [4, 9, 14] as const;

export function GuitarHead({ on }: { readonly on: boolean }) {
  const tint = pick(on, 'var(--onPill)', 'var(--accent)');
  const peg = (left: number, top: number): CSSProperties => ({
    position: 'absolute',
    left,
    top,
    width: 5,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: tint,
  });
  return (
    <div
      aria-hidden
      data-testid="guitar-head"
      style={{ position: 'relative', width: 28, height: 28 }}
    >
      {pegs.flatMap((top) => [
        <div key={`l${top}`} style={peg(4, top)} />,
        <div key={`r${top}`} style={peg(19, top)} />,
      ])}
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: 9,
          width: 10,
          height: 16,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderWidth: 2,
          borderColor: tint,
          borderTopLeftRadius: 5,
          borderTopRightRadius: 5,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
          backgroundColor: pick(on, tint, 'var(--ground)'),
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 18,
          left: 12,
          width: 4,
          height: 9,
          backgroundColor: tint,
        }}
      />
    </div>
  );
}
