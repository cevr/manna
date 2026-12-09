/**
 * The key button's wheel as the bar draws it, pure: open, or closing after
 * a release or a cancel (`drawnAfter`), and the pose each item stands in
 * on the wheel's one clock (`poseOn`), entering until the release and then
 * leaving from where it stood (`wheelmotion.ts`). No view, so the v2 app
 * (`KeyWheel.tsx`) and the One 3 app share it.
 */

import { Option } from 'effect';

import type { Item, Point } from './wheel';
import { enterPose, exitPose, type Pose, travelAt } from './wheelmotion';

/** The wheel open: its origin, its items and the one under the finger. */
export interface Shown {
  readonly origin: Point;
  readonly items: ReadonlyArray<Item>;
  readonly over: Option.Option<Item>;
}

/** The wheel as the bar draws it: open, or closing after a release or a cancel, with the item picked if one was. */
export interface WheelDrawn {
  readonly shown: Shown;
  readonly closing: boolean;
  readonly picked: Option.Option<Item>;
}

/**
 * The wheel drawn after the key button tells `shown` (none once it shut)
 * and `picked`: open while shown; on shutting, the wheel that was open,
 * closing; nothing when none was drawn.
 */
export const drawnAfter = (
  was: Option.Option<WheelDrawn>,
  shown: Option.Option<Shown>,
  picked: Option.Option<Item>,
): Option.Option<WheelDrawn> =>
  Option.match(shown, {
    onSome: (open) => Option.some({ shown: open, closing: false, picked: Option.none() }),
    onNone: () => Option.map(was, (drawn) => ({ ...drawn, closing: true, picked })),
  });

/** The pose `item` stands in on the clock: entering until the release (`released` below 0), then leaving from where it stood. */
export const poseOn = (
  item: Item,
  items: ReadonlyArray<Item>,
  ms: number,
  released: number,
  reduced: boolean,
  // oxlint-disable-next-line effect/noNullish -- a worklet reads the picked item as a plain value: an Option does not cross to the UI thread.
  picked: Item | null,
): Pose => {
  'worklet';
  if (released < 0) return enterPose(item, items, ms, reduced);
  const was = enterPose(item, items, released, reduced);
  const pose = exitPose(
    item,
    items,
    travelAt(item, items, released),
    ms - released,
    reduced,
    picked,
  );
  return { ...pose, opacity: Math.min(pose.opacity, was.opacity) };
};
