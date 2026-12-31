import { Array as Arr, Option, Schema } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import addresses from 'virtual:record-files';

import {
  Bodies,
  JourneyWords,
  PlacesFile,
  Printed1850,
  Proofs,
  type Body,
} from '@manna/reckonings/words';
import { announced, arrivalOf, onDemand, sentenceOf, type Arrival } from './loader.ts';
import { entryById, wordsFileOf, type Entry } from './records.ts';

export type {
  Block,
  Body,
  Calc,
  OnChart,
  Places,
  Proof,
  Reckoning,
  Said,
  Words,
} from '@manna/reckonings/words';

const served = new Map(addresses);

/** The bodies in a file of words (`wordsFileOf`), fetched when a record in it is first opened. */
export const bodiesOf = onDemand('record', served, Schema.decodeUnknownOption(Bodies));

const journeyFile = onDemand('words', served, Schema.decodeUnknownOption(JourneyWords));
const storyFile = onDemand('proofs', served, Schema.decodeUnknownOption(Proofs));

/** The words of the journey, fetched when the journey is first shown. */
export const journeyWords = journeyFile('journey');

/** The proofs of the story, fetched when one is first opened. */
export const storyProofs = storyFile('story');

/** The small map of the events to come, fetched when it is first on the screen. */
export const placesMap = onDemand('map', served, Schema.decodeUnknownOption(PlacesFile))('places');

/** What the 1850 chart prints, item by item, fetched when its sheet is first laid out. */
export const printed1850 = onDemand(
  'chart',
  served,
  Schema.decodeUnknownOption(Printed1850),
)('1850');

/** What a reader sees of the record `id` only on opening it, as the page has it; reading it fetches it. */
export const bodyOf = Atom.family((id: string) =>
  Atom.make((get): Arrival<Body> =>
    Option.match(entryById(id), {
      onNone: () => ({ _tag: 'failed' }),
      onSome: (entry: Entry) =>
        arrivalOf(get(bodiesOf(wordsFileOf(entry))), (bodies) =>
          Arr.findFirst(bodies, (body) => body.id === id),
        ),
    }),
  ),
);

/** The words of the reader's live region while the body of the record `id` is fetched. */
export const bodyAnnouncement = Atom.family((id: string) =>
  announced(sentenceOf('the record', bodyOf(id))),
);

/** The words of the live region in the margin of the journey's last stop while its words are fetched. */
export const journeyAnnouncement = announced(
  sentenceOf(
    'the words after 1844',
    Atom.make((get) => arrivalOf(get(journeyWords), Option.some)),
  ),
);

/** The words of the chart view's live region while the 1850 sheet's are fetched. */
export const printedAnnouncement = announced(
  sentenceOf(
    'the 1850 chart',
    Atom.make((get) => arrivalOf(get(printed1850), Option.some)),
  ),
);

/** The words of the story's live region once a proof is asked for. */
export const proofsAnnouncement = announced(
  sentenceOf(
    'the proofs',
    Atom.make((get) => arrivalOf(get(storyProofs), Option.some)),
  ),
);
