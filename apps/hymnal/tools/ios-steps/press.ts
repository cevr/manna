/**
 * A press as a finger gives it, for the One 3 checks: down, a drift of
 * `DRIFT` points down over `DRIFT_MS`, and up. A synthetic press lands
 * still, and a still press opened rows that a real finger's press, which
 * always moves a little, did not (One's tap for an `onClick` fails past the
 * scroll's touch slop); a check that presses a row in a scroll view presses
 * it so, on its title's text. A step that needs a still press keeps
 * agent-device's own `press`.
 */

type Rect = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

/** How far the finger drifts, in points. */
export const DRIFT = 4;

/** How long the press lasts, in milliseconds: a finger's tap, and long enough that One's own tap for an `onClick` fails 2 points into its drift, as on the phone (at 80 ms it does not). */
export const DRIFT_MS = 250;

/** How far in from a row's left a point on its title's text stands: past a hymn row's number (16 points of padding, 36 of number, 12 of gap), or at most half the row. */
export const TITLE_INSET = 72;

/** A point on a row's title text: `inset` points in from its left (`TITLE_INSET` for a hymn's row), at its middle's height. */
export const onTitle = (rect: Rect, inset = TITLE_INSET): readonly [number, number] => [
  Math.round(rect.x + Math.min(inset, rect.width / 2)),
  Math.round(rect.y + rect.height / 2),
];

/** The agent-device arguments of a press at `x`, `y` that drifts `by` points down (up, if less than 0) over `ms`. */
export const driftArgs = (x: number, y: number, by = DRIFT, ms = DRIFT_MS) => [
  'gesture',
  'pan',
  String(Math.round(x)),
  String(Math.round(y)),
  '0',
  String(by),
  String(ms),
];

/** Presses at `x`, `y` as a finger does (`driftArgs`), through `drive`. */
export const drifted = (
  drive: (args: Array<string>) => Promise<string>,
  x: number,
  y: number,
  by = DRIFT,
  ms = DRIFT_MS,
) => drive(driftArgs(x, y, by, ms));
