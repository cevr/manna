/**
 * The panel the dials stand on, as v2's (`src/player/DialPanel.tsx`): one
 * opaque, raised surface in the `panel` role with an edge in the `edge`
 * role and a soft shadow in the `shadow` role of the scheme showing, so no
 * page word shows through it or between its rows. Over the bar it is a
 * popover of the key button (`DialPopover`): it springs open out of the key
 * button, its rows fading in from the bottom one up, and closes back into
 * it, drawn as it was last open until its close has run (`motion.ts`).
 * While open it takes every touch on it, its padding's too; it takes none
 * once its close has started. In the player sheet the dials stand on a
 * plain panel (`DialPanel`).
 */

import {
  createContext,
  type ReactNode,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useDeriveFields, useValue, Values } from 'one/values';

import { DETENT } from '~/player/dial';

import { useReducedMotion } from '../player/motion';
import { pick } from '../player/pick';
import { CLOSE, OPEN, panelPose, REDUCED_FADE, rowFrames } from './motion';

/** The panel's padding round its rows, and the space between them, in points. */
export const PANEL_PAD = 8;
export const ROW_GAP = 10;

/** The panel as a surface, its shadow the `shadow` role at 14 %. */
export const panelLook = {
  display: 'flex',
  flexDirection: 'column',
  padding: PANEL_PAD,
  gap: ROW_GAP,
  borderRadius: DETENT / 2 + PANEL_PAD,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: 'var(--edge)',
  backgroundColor: 'var(--panel)',
  boxShadow: '0 6px 10px rgb(from var(--shadow) r g b / 14%)',
} as const;

/**
 * The popover's edge as a fill one point wide round the panel rather than
 * a border: on One 3 iOS a border stays drawn whole while an ancestor's
 * motion fades the box, and the panel fades out over its close.
 */
const ringLook = {
  padding: 1,
  borderRadius: panelLook.borderRadius,
  backgroundColor: panelLook.borderColor,
  boxShadow: panelLook.boxShadow,
} as const;

/** The panel inside its ring: `panelLook` with no border or shadow of its own. */
const ringedLook = {
  display: panelLook.display,
  flexDirection: panelLook.flexDirection,
  padding: panelLook.padding,
  gap: panelLook.gap,
  borderRadius: panelLook.borderRadius - 1,
  backgroundColor: panelLook.backgroundColor,
} as const;

/** The panel as a surface: its rows stand on it with no fill of their own. */
export function DialPanel({
  testID,
  children,
}: {
  readonly testID?: string;
  readonly children: ReactNode;
}) {
  return (
    <div data-testid={testID} style={panelLook}>
      {children}
    </div>
  );
}

/** Whether the rows in the panel fade in one after another as it opens: over the bar, with motion allowed. */
const Staggered = createContext(false);

/**
 * The panel over the bar, open while `open`: it springs out of the key
 * button, whose centre is `keyAt` points from the panel's left edge and
 * `below` points under the panel's bottom edge. Its height, for that
 * origin, is its laid-out one (`clientHeight`), not the drawn one the
 * spring scales.
 */
export function DialPopover({
  open,
  keyAt,
  below,
  children,
}: {
  readonly open: boolean;
  readonly keyAt: number;
  readonly below: number;
  readonly children: ReactNode;
}) {
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  const last = useRef(children);
  useEffect(() => {
    if (open) last.current = children;
  });
  const reduced = useReducedMotion();
  const progress = useValue(0);
  const ways = useValue({ open, reduced });
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const panel = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(2 * DETENT + ROW_GAP + 2 * PANEL_PAD + 2);
  useLayoutEffect(() => {
    const now = panel.current?.clientHeight ?? height;
    if (now !== height && now > 0) setHeight(now);
  });
  useEffect(() => {
    ways.set({ open, reduced });
    const to = Number(open);
    const source = pick(
      reduced,
      Values.timing(to, { duration: REDUCED_FADE, easing: [0, 0, 1, 1] }),
      Values.spring(to, pick<typeof OPEN | typeof CLOSE>(open, OPEN, CLOSE)),
    );
    void progress.setSource(source).then((finished) => {
      if (finished && !open) setShown(false);
    });
  }, [open, reduced]);
  const pose = useDeriveFields(() => {
    const now = ways.get();
    return panelPose(progress.get(), now.open, now.reduced);
  }, [progress, ways]);
  if (!shown) return <></>;
  return (
    <div
      ref={panel}
      data-testid="dials-panel"
      motion={{ opacity: pose.opacity, translateY: pose.translateY, scale: pose.scale }}
      style={{
        transformOrigin: `${keyAt}px ${height + below}px`,
        pointerEvents: pick(open, 'auto', 'none'),
      }}
    >
      <div style={ringLook}>
        <div style={ringedLook}>
          <Staggered value={!reduced}>{pick(open, children, last.current)}</Staggered>
        </div>
      </div>
    </div>
  );
}

/**
 * One row of the panel, `fromBottom` rows over its bottom one: in the
 * popover it fades in `ROW_STAGGER` ms after the row under it as it
 * mounts; elsewhere it stands as it is.
 */
export function PanelRow({
  fromBottom,
  children,
}: {
  readonly fromBottom: number;
  readonly children: ReactNode;
}) {
  const staggered = use(Staggered);
  const shown = useValue(Number(!staggered));
  useEffect(() => {
    if (staggered) void shown.setSource(Values.timeline(rowFrames(fromBottom)));
  }, []);
  return (
    <div data-testid={`dials-row-${fromBottom}`} motion={{ opacity: shown }}>
      {children}
    </div>
  );
}
