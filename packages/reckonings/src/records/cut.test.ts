import { describe, expect, test } from 'bun:test';
import { Array as Arr, Option, Schema } from 'effect';

import { bodyOf, filesOf, proofs } from './bodies.ts';
import { Bodies, JourneyWords, Proofs, quotesFrom } from './body.ts';
import { wordsFileOf } from './drawn-types.ts';
import { drawn } from './drawn.ts';
import { answer, epilogue, tour } from './tour.ts';
import { entries, type Entry } from './whole.ts';
import { bodyWords } from './words.ts';

const Json = Schema.fromJsonString(Schema.Unknown);

const files = filesOf(
  '- c50-one | One (reprint)\n- c43-two | Two\nRead at https://a.host/scan.jpg\n',
);

const fileOf = (name: string) => Option.getOrThrow(Option.fromUndefinedOr(files.get(name)));

/** Every body as the page reads it from its file. */
const bodies = new Map(
  [...new Set(entries.map(wordsFileOf))].flatMap((name) =>
    Schema.decodeSync(Bodies)(fileOf(name)).map((body) => [body.id, body] as const),
  ),
);
const drawnById = new Map(drawn.records.map((record) => [record.id, record]));

const bodyFor = (entry: Entry) => Option.getOrThrow(Option.fromUndefinedOr(bodies.get(entry.id)));

describe('the records cut in two', () => {
  test('every record is drawn once and has one body, in the order of the data', () => {
    expect(drawn.records.map((record) => record.id)).toEqual(entries.map((entry) => entry.id));
    expect([...bodies.keys()].toSorted()).toEqual(entries.map((entry) => entry.id).toSorted());
  });

  test('an event to come is alone in its file, so opening it fetches no other', () => {
    const events = entries.filter((entry) => entry.kind === 'event');
    expect(events.length).toBeGreaterThan(20);
    for (const event of events)
      expect(Schema.decodeSync(Bodies)(fileOf(`event-${event.id}`)).map(({ id }) => id)).toEqual([
        event.id,
      ]);
    expect(files.has('event')).toBe(false);
  });

  test('what is drawn is the record, field by field', () => {
    for (const entry of entries) {
      const { whose, scripture, span, element, ...rest } = Option.getOrThrow(
        Option.fromUndefinedOr(drawnById.get(entry.id)),
      );
      const { id, kind, title, hand, family, familyLabel, mark, from, to } = entry;
      expect(rest).toEqual({ id, kind, title, hand, family, familyLabel, mark, from, to });
      if (kind === 'period') expect(mark.replace(/ \d{4}$/, '')).toBe(whose);
      else expect(whose).toBe(mark);
      expect(Option.fromUndefinedOr(scripture)).toEqual(
        Option.map(Arr.head(entry.scriptures), ({ ref }) => ref),
      );
      expect(Option.fromUndefinedOr(span)).toEqual(entry.span);
      expect(Option.fromUndefinedOr(element)).toEqual(
        Option.map(entry.element, ({ group, charts, periods, placements }) => ({
          group,
          charts,
          periods,
          placements,
        })),
      );
    }
  });

  test('a bearing read two ways reaches the reader with both relations, and every other with its one', () => {
    const bearings = entries.flatMap((entry) =>
      entry.bearings.map(({ alsoRead }, at) => {
        const shown = Option.fromUndefinedOr(bodyFor(entry).bearings[at]);
        return { ...Option.getOrThrow(shown), alsoRead };
      }),
    );
    const twice = bearings.filter((bearing) => bearing.alsoRead);
    expect(twice.map(({ said }) => said)).toEqual(['at the same time, or before']);
    expect(
      bearings.filter((bearing) => !bearing.alsoRead && bearing.said !== bearing.relation),
    ).toEqual([]);
  });

  test('a body read from its file is the record, no word of it changed', () => {
    for (const entry of entries) {
      const body = bodyFor(entry);
      expect(body).toEqual(bodyOf(entry));
      const { who, line, paragraph, argument, scriptures, printed, notes } = entry;
      expect(body).toMatchObject({ who, line, paragraph, argument, scriptures, printed, notes });
      expect(body.quotes).toMatchObject(entry.quotes.map((quote) => ({ ...quote })));
      expect(body.bearings).toMatchObject(
        entry.bearings.map((bearing) => ({
          relation: bearing.relation,
          event: bearing.event,
          note: bearing.note,
          writer: expect.stringMatching(new RegExp(`^${bearing.by}(?:, |$)`)),
          quotes: bearing.quotes,
        })),
      );
      expect(body.findings).toMatchObject(entry.findings.map((finding) => ({ ...finding })));
      expect(body.cited).toMatchObject(entry.cited.map((cited) => ({ ...cited })));
      expect(Option.isSome(body.standing)).toBe(Option.isSome(entry.standing));
      for (const standing of Option.toArray(entry.standing))
        expect(Option.getOrThrow(body.standing)).toMatchObject({ ...standing });
      for (const arithmetic of Option.toArray(entry.arithmetic))
        expect(Option.getOrThrow(body.arithmetic)).toMatchObject({ ...arithmetic });
    }
  });

  test('every paragraph a body cites is named, and has the words quoted from it or is where it was printed', () => {
    for (const body of bodies.values())
      for (const cited of body.cited) {
        expect(cited.name).not.toBe(cited.work);
        const printing = Option.exists(body.printed, (printed) => printed.ref === cited.ref);
        expect(printing || quotesFrom(body, cited).length > 0).toBe(true);
      }
  });

  test('every event a bearing names is drawn, so its title stands without its body', () => {
    const named = [...bodies.values()].flatMap((body) => body.bearings.map((each) => each.event));
    expect(named.filter((id) => !drawnById.has(id))).toEqual([]);
  });

  test("the journey's file holds each step's words, the answer and the words after 1844", () => {
    const words = Schema.decodeSync(JourneyWords)(fileOf('journey'));
    expect(words.answer).toEqual(answer);
    expect(words.epilogue).toMatchObject(epilogue.map((quote) => ({ ...quote })));
    expect(Object.keys(words.steps).toSorted()).toEqual(
      drawn.steps.map((step) => step.id).toSorted(),
    );
    for (const step of tour)
      expect(words.steps[step.id]?.map((block) => block.kind)).toEqual(
        step.blocks.map((block) => block.kind),
      );
    for (const entry of entries.filter((each) => Option.isSome(each.span)))
      expect(Option.fromUndefinedOr(words.verses[entry.id])).toEqual(Arr.head(entry.scriptures));
  });

  test("the 1850 chart's file holds its own printed items, and nothing else of the transcription", () => {
    expect(fileOf('1850')).toBe('[["c50-one","One (reprint)"]]');
  });

  test("the story's file holds the proofs of every sentence drawn as proved", () => {
    const held = Schema.decodeSync(Proofs)(fileOf('story'));
    expect(held).toEqual(proofs);
    for (const chapter of drawn.story)
      expect(chapter.lines.map((line) => line.proved)).toEqual(
        (held[chapter.id] ?? []).map((line) => line.length > 0),
      );
  });

  test('what is drawn holds no word of a body, but the verse written past the rule', () => {
    const script = Schema.encodeSync(Json)({ ...drawn, pastTheRule: {} });
    const held = bodyWords.filter((words) =>
      script.includes(Schema.encodeSync(Json)(words).slice(1, -1)),
    );
    expect(bodyWords.length).toBeGreaterThan(1000);
    expect(held).toEqual([]);
  });
});
