/**
 * Where `Resume follow` takes the page while no line is sung (the
 * introduction, a rest between stanzas, after the last line), pure so a test
 * holds it. v2's `Follower.resume` scrolls to the line sung now and moves
 * nothing when there is none, which leaves a reader who pressed the pill
 * during the introduction where he was; the page goes to the line the follow
 * comes to next instead.
 */

import { Option } from 'effect';

import { placeAt, type Timeline } from '~/follow/timeline';

/** The line the follow stands on at `at` ms: the one sung then, else the next to be sung, else the last. */
export const lineToResume = (timeline: Timeline, at: number): Option.Option<number> => {
  const now = placeAt(timeline, at);
  if (now.line >= 0) return Option.some(now.line);
  const next = placeAt(timeline, now.nextAt);
  if (next.line >= 0) return Option.some(next.line);
  return Option.liftPredicate(timeline.lines.length - 1, (last) => last >= 0);
};
