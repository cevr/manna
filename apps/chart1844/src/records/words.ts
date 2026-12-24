import { Option, Schema } from 'effect';

import { chartElements, periods, questions, story, toCome, witnesses } from '../data/index.ts';
import { stops } from '../data/stops/index.ts';

/** The shortest run of letters taken for a record's own words and not a name or a label. */
const WORDS_FROM = 40;

const Text = Schema.fromJsonString(Schema.String);
const Held = Schema.fromJsonString(Schema.Unknown);

/** A string of the encoded data, with the field before it where that field names a record, which the page draws. */
const STRINGS = /("(?:title|question)":)?("(?:[^"\\]|\\.)*")/g;

const stringsIn = (encoded: string): ReadonlyArray<string> =>
  [...encoded.matchAll(STRINGS)]
    .filter(([, naming = '']) => naming === '')
    .map(([, , text = '""']) => Schema.decodeSync(Text)(text));

/**
 * Every string of 40 letters or more that a record of any kind holds beside its name, and every
 * one the story's proofs and the stops' openings hold, read from the data and not from its cuts: what a reader sees only
 * on opening something, which the opening script may not hold.
 */
export const bodyWords: ReadonlyArray<string> = [
  ...new Set(
    [
      ...stringsIn(Schema.encodeSync(Held)([periods, witnesses, chartElements, toCome, questions])),
      ...stringsIn(
        Schema.encodeSync(Held)(
          story.flatMap((chapter) => chapter.lines.map((line) => [line.quotes, line.scriptures])),
        ),
      ),
      ...stops.flatMap((stop) =>
        Option.toArray(stop.opening).flatMap(({ headline, standfirst, line }) =>
          [headline, ...standfirst, line].map(({ text }) => text),
        ),
      ),
    ].filter((words) => words.length >= WORDS_FROM),
  ),
];
