import type { Quote, Scripture } from '../../schema.ts';
import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { anchors } from './anchors.ts';
import { lineQuotes, lineScriptures, namesakeScriptures } from './line/cited.ts';
import { lives } from './lives.ts';
import type { Reading } from './schema.ts';
import { steps } from './table.ts';

const readingQuotes = (readings: ReadonlyArray<Reading>) =>
  readings.flatMap((reading) => reading.quotes);
const readingVerses = (readings: ReadonlyArray<Reading>) =>
  readings.flatMap((reading) => reading.scriptures);

/** Every quotation the lives, Miller's table, the anchors, the events, the landmarks and the line from Joshua to Christ cite. */
export const livesQuotes: ReadonlyArray<Quote> = [
  ...lives.flatMap((life) => [...life.quotes, ...readingQuotes(life.readings)]),
  ...steps.flatMap((step) => [step.row, ...readingQuotes(step.readings)]),
  ...anchors.flatMap((anchor) => anchor.differs?.quotes ?? []),
  ...events.flatMap((event) => [...event.quotes, ...readingQuotes(event.readings)]),
  ...landmarks.flatMap((landmark) => [
    ...landmark.quotes,
    ...readingQuotes(landmark.readings ?? []),
  ]),
  ...lineQuotes,
];

/** Every verse the lives, Miller's table, the events, the landmarks, the line from Joshua to Christ and its table of same-named kings cite. */
export const livesScriptures: ReadonlyArray<Scripture> = [
  ...lives.flatMap((life) => [...life.scriptures, ...readingVerses(life.readings)]),
  ...steps.flatMap((step) => [...step.scriptures, ...readingVerses(step.readings)]),
  ...events.flatMap((event) => [...event.scriptures, ...readingVerses(event.readings)]),
  ...landmarks.flatMap((landmark) => [
    ...landmark.scriptures,
    ...readingVerses(landmark.readings ?? []),
  ]),
  ...lineScriptures,
  ...namesakeScriptures,
];
