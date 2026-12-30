/** The find bar's marks beyond iOS: its search mark, its box's clear mark and its Cancel's cross. */

import type { Roles } from '~/theme';

/** The find bar's search mark beyond iOS, as v2's (`src/home/Magnifier.tsx`): a ring and its handle in the role `tint`, hidden from assistive technology. */
export function Magnifier({ tint }: { readonly tint: keyof Roles }) {
  const ink = `var(--${tint})`;
  return (
    <div aria-hidden style={{ position: 'relative', width: 22, height: 22, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: 2,
          width: 14,
          height: 14,
          boxSizing: 'border-box',
          borderRadius: 7,
          border: `2px solid ${ink}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 15,
          left: 13,
          width: 8,
          height: 2.5,
          borderRadius: 1.25,
          backgroundColor: ink,
          transform: 'rotate(45deg)',
        }}
      />
    </div>
  );
}

/** The box's clear mark beyond iOS: a cross in a disk in the role `tint`, hidden from assistive technology. */
export function ClearMark({ tint }: { readonly tint: keyof Roles }) {
  return (
    <span aria-hidden style={{ fontSize: 15, lineHeight: '18px', color: `var(--${tint})` }}>
      ⊗
    </span>
  );
}

/** Cancel's cross beyond iOS, in the role `tint`, hidden from assistive technology. */
export function CancelMark({ tint }: { readonly tint: keyof Roles }) {
  return (
    <span aria-hidden style={{ fontSize: 17, lineHeight: '20px', color: `var(--${tint})` }}>
      ✕
    </span>
  );
}
