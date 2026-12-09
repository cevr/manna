/**
 * The player sheet's position bar on the web, as v2's (`src/player/Scrubber.tsx`):
 * a range input named `Position`, its value text the place, its thumb a disc
 * in the accent over a track whose played part is the accent and the rest
 * the line role. A key steps it at keydown, as the browser would step it
 * (`stepOf`); a pointer down bounds the press, a change moves it, a pointer
 * up lifts it (sending the seek), and a cancelled pointer or lost capture
 * drops it. While the length is not known it is disabled, in the muted role.
 * It writes whole seconds.
 */

import { Match, Option } from 'effect';

import { type ScrubberProps, useScrub } from '~/player/scrub';

import './position.web.css';

/**
 * Where a key steps a range input of step 1 from `from`, of `max`, as the
 * browser would: an arrow a step, a page key a tenth of the range (a step at
 * least), Home and End its ends, fitted to a whole step inside the range.
 */
export const stepOf = (key: string, from: number, max: number): Option.Option<number> => {
  const page = Math.max(1, max / 10);
  return Match.value(key).pipe(
    Match.when('ArrowRight', () => Option.some(from + 1)),
    Match.when('ArrowUp', () => Option.some(from + 1)),
    Match.when('ArrowLeft', () => Option.some(from - 1)),
    Match.when('ArrowDown', () => Option.some(from - 1)),
    Match.when('PageUp', () => Option.some(from + page)),
    Match.when('PageDown', () => Option.some(from - page)),
    Match.when('Home', () => Option.some(0)),
    Match.when('End', () => Option.some(max)),
    Match.orElse(() => Option.none<number>()),
    Option.map((to) => Math.min(Math.round(Math.min(Math.max(to, 0), max)), Math.floor(max))),
  );
};

export function Position(props: ScrubberProps) {
  const scrub = useScrub(props);
  const share = Option.liftPredicate(scrub.max, (max) => max > 0).pipe(
    Option.map((max) => Math.min(scrub.value / max, 1)),
    Option.getOrElse(() => 0),
  );
  const played = `${share * 100}%`;
  return (
    <>
      <input
        type="range"
        className="position"
        aria-label="Position"
        aria-valuetext={scrub.said}
        min={0}
        max={scrub.max}
        step={1}
        value={Math.floor(scrub.value)}
        disabled={scrub.still}
        onKeyDown={(event) => {
          for (const to of Option.toArray(stepOf(event.key, Math.floor(scrub.value), scrub.max))) {
            event.preventDefault();
            scrub.step(to);
          }
        }}
        onPointerDown={(event) => {
          if (event.button === 0) scrub.press(event.pointerId);
        }}
        onChange={(event) => scrub.move(Number(event.currentTarget.value))}
        onPointerUp={(event) => scrub.lift(event.pointerId)}
        onPointerCancel={(event) => scrub.drop(event.pointerId)}
        onLostPointerCapture={(event) => scrub.drop(event.pointerId)}
        style={{
          width: '100%',
          margin: 0,
          backgroundImage: `linear-gradient(to right, var(--accent) ${played}, var(--line) ${played})`,
        }}
      />
    </>
  );
}
