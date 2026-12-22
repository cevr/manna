import type { Quote, Scripture } from '../../schema.ts';
import { events } from '../events/index.ts';
import { works } from '../index.ts';
import { landmarks } from '../landmarks/index.ts';
import { anchors } from './anchors.ts';
import { lineQuotes, lineScriptures, namesakeScriptures } from './line/cited.ts';
import { lives } from './lives.ts';
import { speakers } from './quoted.ts';
import printed from './printed.json' with { type: 'json' };
import type { Reading } from './schema.ts';
import { steps } from './table.ts';

const rests = printed.notes.flatMap((note) => note.parts.flatMap((part) => part.rests));
/** The quotations the printed notes rest on, of each work whose code no other work shares. A record's own quotation gives the rest. */
const noteQuotes: ReadonlyArray<Quote> = rests
  .filter((rest) => rest.on === 'quote')
  .flatMap(({ ref, words }) => {
    const from = works.filter((each) => ref.startsWith(`${each.code} `));
    return from
      .filter(() => from.length === 1)
      .map((each) => ({ work: each.id, ref, by: each.author, text: words }));
  });
/** The verses the printed notes rest on. */
const noteScriptures: ReadonlyArray<Scripture> = rests
  .filter((rest) => rest.on === 'verse')
  .map(({ ref, words }) => ({ ref, text: words }));
const readingQuotes = (readings: ReadonlyArray<Reading>) =>
  readings.flatMap((reading) => reading.quotes);
const readingVerses = (readings: ReadonlyArray<Reading>) =>
  readings.flatMap((reading) => reading.scriptures);

/** Every quotation the lives, Miller's table, the anchors, the events, the landmarks, the line from Joshua to Christ and the printed notes cite. */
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
  ...speakers.map(({ work, at, by, words }) => ({ work, ref: at, by, text: words })),
  ...noteQuotes,
];

/** Every verse the lives, Miller's table, the events, the landmarks, the line from Joshua to Christ, its table of same-named kings and the printed notes cite. */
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
  ...noteScriptures,
];
