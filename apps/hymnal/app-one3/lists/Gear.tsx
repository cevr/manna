/** The settings button's mark beyond iOS, as v2's (`src/home/Gear.tsx`): a gear glyph in the accent, hidden from assistive technology. */

export function Gear() {
  return (
    <span aria-hidden style={{ fontSize: 24, lineHeight: '28px', color: 'var(--accent)' }}>
      ⚙︎
    </span>
  );
}
