/** The twenty stops of the tour as its list shows them, from the facts of `@manna/reckonings`. */
import { story, toCome } from '@manna/reckonings';
import { STOP_IDS, type StopId } from '@manna/reckonings/stop-ids';
import { planOf } from '@manna/reckonings/stop-plan';
import { stops } from '@manna/reckonings/stops';
import { Array as Arr, Option } from 'effect';

import type { TourFile } from '../content/schema.ts';

/** The story's end, where the events to come are told: its station, by the id a link names it. */
const TO_COME = 'to-come';

const titleOf = (
  told: ReadonlyArray<{ readonly id: string; readonly title: string }>,
  id: string,
): ReadonlyArray<string> => told.filter((each) => each.id === id).map(({ title }) => title);

/** The chapters of the story that are a stop's own: one two stops share is the first one's. */
const chaptersOf = (id: StopId): ReadonlyArray<string> => {
  const before = STOP_IDS.slice(0, STOP_IDS.indexOf(id)).flatMap((each) => planOf(each).chapters);
  return planOf(id)
    .chapters.map(({ chapter }) => chapter)
    .filter((chapter) => !before.some((told) => told.chapter === chapter));
};

/**
 * What a stop not written yet goes by, and the chapter of the story that tells it: the titles of its
 * own chapters and the first of them, or the title of the last event to come it tells and the
 * story's end.
 */
const unwritten = (id: StopId) => {
  const chapters = chaptersOf(id);
  const events = planOf(id).events.slice(-1);
  return Option.match(Arr.head(chapters), {
    onNone: () => ({ title: events.flatMap((each) => titleOf(toCome, each)), chapter: TO_COME }),
    onSome: (chapter) => ({ title: chapters.flatMap((each) => titleOf(story, each)), chapter }),
  });
};

/** Every stop in the tour's order: a written one by its own title, any other by what the story calls it. */
export const tour: TourFile = {
  _tag: 'Tour',
  stops: STOP_IDS.map((id) => {
    const { title, chapter } = unwritten(id);
    const own = Arr.findFirst(stops, (stop) => stop.id === id);
    return {
      id,
      title: Option.match(own, {
        onNone: () => title.join('; '),
        onSome: (stop) => stop.title.text,
      }),
      isWritten: Option.isSome(own),
      chapter,
    };
  }),
};
