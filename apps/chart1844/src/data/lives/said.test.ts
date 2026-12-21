import { Option } from 'effect';
import { describe, expect, test } from 'bun:test';

import { events } from '../events/index.ts';
import { periods } from '../index.ts';
import { landmarks } from '../landmarks/index.ts';
import { present } from './check.ts';
import { steps } from './index.ts';
import type { Reading, Reference } from './schema.ts';
import type { Quote, Scripture } from '../../schema.ts';

const NUMBER_WORDS =
  /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|half)$/i;

/** Words a plain sentence may use capitalised that are the sentence's own grammar, not a claim of the sources. */
const PLAIN = new Set([
  'A',
  'An',
  'The',
  'In',
  'By',
  'After',
  'At',
  'From',
  'On',
  'Three',
  'Fifty',
]);

/** The proper names and numbers of a sentence: capitalised words not opening it, figures and number words. */
const claimsOf = (sentence: string): ReadonlyArray<string> =>
  sentence
    .split(/[^A-Za-z0-9'’-]+/)
    .flatMap((word) => word.split('-'))
    .filter(
      (word, index) =>
        word.length > 0 &&
        (/\d/.test(word) || NUMBER_WORDS.test(word) || (/^[A-Z]/.test(word) && index > 0)),
    )
    .filter((word) => !PLAIN.has(word));

/** Another form of a name a pioneer uses for the same people or person. */
const ALIASES = new Map([
  ['Roman', 'Rome'],
  ['Romans', 'Rome'],
  ['Jesus', 'Christ'],
  ['Turks', 'Turk'],
  ['Turkish', 'Turk'],
]);

const said = (word: string, heard: string) =>
  [
    word.replace(/['’]s$/, '').replace(/s$/, ''),
    ...Option.toArray(present(ALIASES.get(word))),
  ].some((form) => new RegExp(`(^|[^A-Za-z0-9])${form}`, 'i').test(heard));

const heardOf = (
  quotes: ReadonlyArray<Quote>,
  scriptures: ReadonlyArray<Scripture>,
  readings: ReadonlyArray<Reading>,
  references: ReadonlyArray<Reference> = [],
) =>
  [
    ...references.map((reference) => reference.note),
    ...quotes.flatMap((quote) => [quote.text, quote.by]),
    ...scriptures.map((scripture) => scripture.text),
    ...readings.flatMap((reading) => [
      ...reading.quotes.flatMap((quote) => [quote.text, quote.by]),
      ...reading.scriptures.map((scripture) => scripture.text),
    ]),
  ].join(' \n ');

const periodById = new Map(periods.map((period) => [period.id, period]));
const stepById = new Map(steps.map((step) => [step.id, step]));

const unsaid = (id: string, sentence: string, heard: string) =>
  claimsOf(sentence)
    .filter((word) => !said(word, heard))
    .map((word) => `${id}: ${word}`);

describe('every name and number a plain sentence gives is in its quotations, its verses or a reference note', () => {
  test('the events', () => {
    const problems = events.flatMap((event) => {
      const linked = [event.period, event.reckoned].flatMap((link) => {
        if (!link) return [];
        if ('period' in link) {
          return Option.toArray(present(periodById.get(link.period))).flatMap((period) => [
            period.arithmetic.quote.text,
            period.arithmetic.quote.by,
            ...period.quotes.flatMap((quote) => [quote.text, quote.by]),
          ]);
        }
        if ('step' in link) {
          return Option.toArray(present(stepById.get(link.step))).flatMap((step) => [
            step.row.text,
            ...step.scriptures.map((scripture) => scripture.text),
          ]);
        }
        return [];
      });
      const heard = [
        heardOf(event.quotes, event.scriptures, event.readings, event.references),
        ...linked,
      ].join(' \n ');
      return [...unsaid(event.id, event.name, heard), ...unsaid(event.id, event.what, heard)];
    });
    expect(problems).toEqual([]);
  });

  test('the landmarks', () => {
    const problems = landmarks.flatMap((landmark) => {
      const heard = heardOf(
        landmark.quotes,
        landmark.scriptures,
        landmark.readings ?? [],
        landmark.references,
      );
      return [
        ...unsaid(landmark.id, landmark.name, heard),
        ...unsaid(landmark.id, landmark.what, heard),
      ];
    });
    expect(problems).toEqual([]);
  });
});
