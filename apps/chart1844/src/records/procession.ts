import { Option } from 'effect';

import { questions, toCome } from '../data/index.ts';
import { relationsOf } from '../data/to-come/order.ts';
import type { Bearing } from '../schema.ts';

const titleOf = (id: string) => toCome.find((event) => event.id === id)?.title ?? id;

/** How a bearing's relation is told: both, where its words can be read two ways. */
export const relationSaid = (bearing: Bearing): string => relationsOf(bearing).join(', or ');

/** What the pioneers place differently against an event, whichever of the two records it, with the other event's title. */
export const differencesOf = (
  id: string,
): ReadonlyArray<{ readonly title: string; readonly note: string }> =>
  toCome.flatMap((event) =>
    (event.differs ?? [])
      .filter((difference) => event.id === id || difference.event === id)
      .map((difference) => ({
        title: titleOf([difference.event, event.id].find((other) => other !== id) ?? event.id),
        note: difference.note,
      })),
  );

/** Where each question the owner put is asked: from the plagues, and from the advent. */
const ASKED = new Map<string, ReadonlyArray<string>>([
  ['seven-last-plagues', ['plagues-length']],
  ['second-advent', ['tabernacles-antitype', 'day-reckoned']],
]);

/** The questions asked from an event's station, each a record of the data. */
export const questionsAt = (event: string): ReadonlyArray<string> =>
  Option.getOrElse(Option.fromUndefinedOr(ASKED.get(event)), () => []).filter((id) =>
    questions.some((question) => question.id === id),
  );
