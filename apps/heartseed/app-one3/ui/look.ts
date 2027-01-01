/**
 * The styles every screen shares, as v2's (`src/sayit/draw.tsx`,
 * `src/field/plot.tsx`), in the palette's roles. No text size is capped and
 * no height is fixed: text grows with the phone's text size and its control
 * with it.
 */

import type { CSSProperties } from 'one/jsx';

import { face } from '~/theme';

import { HEIGHTS } from './touch';
import { role } from './tokens';

/** The space kept between a page's edge and its text, in points. */
export const MARGIN = 24;

/** The face of every text: SF Rounded on the phone. */
export const family = `${face}, system-ui, -apple-system, sans-serif`;

export const look = {
  title: { margin: 0, fontSize: 34, fontWeight: 700, color: role('ink') },
  reference: { margin: 0, fontSize: 17, fontWeight: 600, color: role('quiet') },
  body: { margin: 0, fontSize: 17, color: role('ink') },
  alert: { margin: 0, fontSize: 15, lineHeight: '21px', color: role('miss') },
  pill: {
    minHeight: HEIGHTS.control,
    paddingLeft: 20,
    paddingRight: 20,
    borderRadius: 22,
    alignSelf: 'flex-start',
    backgroundColor: role('card'),
  },
  pillText: { fontSize: 15, fontWeight: 600, color: role('ink') },
  row: {
    minHeight: HEIGHTS.tall,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  rowText: { fontSize: 17, color: role('ink') },
  header: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    minHeight: HEIGHTS.control,
  },
  footer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    paddingTop: 12,
    paddingLeft: MARGIN,
    paddingRight: MARGIN,
    paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)',
  },
} as const satisfies Readonly<Record<string, CSSProperties>>;
