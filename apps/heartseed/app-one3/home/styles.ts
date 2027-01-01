/** Home's styles, as v2's (`src/field/screen.tsx`, `card.tsx`, `plot.tsx`), in the palette's roles. */

import type { CSSProperties } from 'one/jsx';

import { MARGIN } from '../ui/look';
import { role } from '../ui/tokens';
import { HEIGHTS } from '../ui/touch';

const column = { display: 'flex', flexDirection: 'column' } as const;
const row = { display: 'flex', flexDirection: 'row' } as const;

export const styles = {
  screen: { ...column, flex: 1, minHeight: 0 },
  top: {
    ...column,
    gap: 12,
    paddingTop: 'calc(env(safe-area-inset-top) + 16px)',
    paddingLeft: MARGIN,
    paddingRight: MARGIN,
    paddingBottom: 8,
  },
  greeting: { ...row, alignItems: 'center', gap: 8 },
  greetingText: { margin: 0, fontSize: 15, fontWeight: 600, color: role('sun') },
  scroll: { flex: 1, minHeight: 0, overflowY: 'auto' },
  scrolled: {
    ...column,
    gap: 16,
    paddingTop: 8,
    paddingLeft: MARGIN,
    paddingRight: MARGIN,
    paddingBottom: 'calc(env(safe-area-inset-bottom) + 24px)',
  },
  head: { ...column, gap: 6 },
  summary: { margin: 0, fontSize: 17, fontWeight: 600, color: role('ink') },
  label: { margin: 0, fontSize: 13, fontWeight: 600, color: role('ink') },
  rows: { ...column, gap: 16 },
  lists: { ...column, gap: 8 },
  limit: { margin: 0, fontSize: 15, lineHeight: '21px', color: role('ink') },
  ends: { ...column, gap: 8, marginTop: 8 },
  endRow: {
    ...row,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: HEIGHTS.tall,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 16,
    backgroundColor: role('card'),
  },
  endText: { fontSize: 17, fontWeight: 600, color: role('ink') },
  foot: {
    ...column,
    paddingTop: 12,
    paddingLeft: MARGIN,
    paddingRight: MARGIN,
    paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)',
  },
  card: { ...column, gap: 8, padding: 16, borderRadius: 20, backgroundColor: role('card') },
  headline: { margin: 0, fontSize: 17, fontWeight: 600, color: role('ink') },
  parts: { margin: 0, fontSize: 15, color: role('ink') },
  control: {
    ...row,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: HEIGHTS.control,
    paddingLeft: 18,
    paddingRight: 18,
    borderRadius: 22,
    border: `1.5px solid ${role('ink')}`,
  },
  strong: { alignSelf: 'stretch', minHeight: HEIGHTS.tall, backgroundColor: role('ink') },
  controlText: { fontSize: 15, fontWeight: 600, color: role('ink'), whiteSpace: 'nowrap' },
  strongText: { color: role('onInk') },
  furrow: { ...column, gap: 8 },
  open: { ...row, alignItems: 'center', gap: 8, minHeight: HEIGHTS.control, borderRadius: 12 },
  names: { ...column, flex: 1, minWidth: 0, gap: 2 },
  name: { fontSize: 17, fontWeight: 600, color: role('ink') },
  caption: { fontSize: 13, color: role('quiet') },
  chevron: { fontSize: 22, fontWeight: 600, color: role('quiet') },
  plots: { ...row, flexWrap: 'wrap', gap: 4 },
  plot: {
    alignItems: 'center',
    gap: 2,
    width: 48,
    minHeight: HEIGHTS.control,
    paddingTop: 4,
    paddingBottom: 4,
    borderRadius: 12,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  ready: { backgroundColor: role('sun') },
  dash: { width: 24, height: 3, marginTop: 14, marginBottom: 14, borderRadius: 1.5 },
  sown: { backgroundColor: role('ink') },
  bare: { backgroundColor: role('soil') },
  soil: { height: 2, borderRadius: 1, backgroundColor: role('furrow') },
} as const satisfies Readonly<Record<string, CSSProperties>>;
