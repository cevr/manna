import { Option } from 'effect';
import { describe, expect, test } from 'bun:test';

import { events } from '../events/index.ts';
import { periods } from '../index.ts';
import { landmarks } from '../landmarks/index.ts';
import { present } from './check.ts';
import { unsaid } from './said.ts';
import { birth, genealogies, israel, reigns, steps, undated } from './index.ts';
import type { Reading, Reference } from './schema.ts';
import type { Quote, Scripture } from '../../schema.ts';

/** What the record's sources say (their words, its verses, its reference notes) and who says it (the quotes' authors). */
type Heard = { readonly said: ReadonlyArray<string>; readonly by: ReadonlyArray<string> };

const heardOf = (
  quotes: ReadonlyArray<Quote>,
  scriptures: ReadonlyArray<Scripture>,
  readings: ReadonlyArray<Reading>,
  references: ReadonlyArray<Reference> = [],
): Heard => {
  const allQuotes = [...quotes, ...readings.flatMap((reading) => reading.quotes)];
  return {
    said: [
      ...references.map((reference) => reference.note),
      ...allQuotes.map((quote) => quote.text),
      ...[...scriptures, ...readings.flatMap((reading) => reading.scriptures)].map(
        (scripture) => scripture.text,
      ),
    ],
    by: allQuotes.map((quote) => quote.by),
  };
};

const periodById = new Map(periods.map((period) => [period.id, period]));
const stepById = new Map(steps.map((step) => [step.id, step]));

const unsaidIn = (id: string, sentence: string, heard: Heard) =>
  unsaid(sentence, heard.said.join(' \n '), heard.by.join(' \n ')).map((word) => `${id}: ${word}`);

describe('every name and number a plain sentence gives is in its quotations, its verses or a reference note', () => {
  test('the events', () => {
    const problems = events.flatMap((event) => {
      const linked = [event.period, event.reckoned].flatMap((link): ReadonlyArray<Heard> => {
        if (!link) return [];
        if ('period' in link) {
          return Option.toArray(present(periodById.get(link.period))).map((period) =>
            heardOf([period.arithmetic.quote, ...period.quotes], [], []),
          );
        }
        if ('step' in link) {
          return Option.toArray(present(stepById.get(link.step))).map((step) =>
            heardOf([step.row], step.scriptures, []),
          );
        }
        return [];
      });
      const heard = [
        heardOf(event.quotes, event.scriptures, event.readings, event.references),
        ...linked,
      ].reduce((all, each) => ({ said: [...all.said, ...each.said], by: [...all.by, ...each.by] }));
      return [...unsaidIn(event.id, event.name, heard), ...unsaidIn(event.id, event.what, heard)];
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
        ...unsaidIn(landmark.id, landmark.name, heard),
        ...unsaidIn(landmark.id, landmark.what, heard),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('the line from Joshua to Christ, on its own words apart from its readings', () => {
    const problems = [
      ...[...reigns, ...israel, { ...birth, references: [] }].flatMap((record) => {
        const heard = heardOf(record.quotes, record.scriptures, [], record.references);
        return [
          ...unsaidIn(record.id, record.name, heard),
          ...unsaidIn(record.id, record.who, heard),
        ];
      }),
      ...undated.flatMap((person) => {
        const heard = heardOf(
          [],
          [...person.scriptures, ...person.under.flatMap((tie) => tie.scriptures)],
          [],
        );
        return [
          ...unsaidIn(person.id, person.name, heard),
          ...unsaidIn(person.id, person.who, heard),
        ];
      }),
      ...genealogies.flatMap((genealogy) =>
        genealogy.verses.flatMap((verse) =>
          verse.names.flatMap((each) =>
            unsaidIn(genealogy.id, each.name, heardOf([], [verse.scripture], [])),
          ),
        ),
      ),
    ];
    expect(problems).toEqual([]);
  });
});
