/** The Favourite button's mark beyond iOS, as v2's (`src/reader/StarMark.tsx`): a star in the accent, filled while the hymn is a favourite. */

export function StarMark({ on }: { readonly on: boolean }) {
  return (
    <span aria-hidden style={{ fontSize: 24, lineHeight: '28px', color: 'var(--accent)' }}>
      {(on && '★') || '☆'}
    </span>
  );
}
