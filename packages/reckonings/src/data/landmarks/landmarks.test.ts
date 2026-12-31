import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path, Schema } from 'effect';
import { describe, expect, test } from 'bun:test';

import { loadSources, sourcesDir } from '../../corpus.ts';
import { chartElements, periods } from '../index.ts';
import {
  edgeOf,
  lineOf,
  printsYear,
  quoteProblems,
  referenceProblems,
  scriptureProblems,
  unless,
} from '../lives/check.ts';
import { events } from '../events/index.ts';
import { lives, steps } from '../lives/index.ts';
import { Landmark } from '../lives/schema.ts';
import { landmarks } from './index.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const sources = await Effect.runPromise(loadSources.pipe(Effect.provide(BunServices.layer)));
// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const unfound = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    return yield* fs.readFileString(path.join(sourcesDir(path), 'UNFOUND.md'));
  }).pipe(Effect.provide(BunServices.layer)),
);

const periodById = new Map(periods.map((period) => [period.id, period]));
const elementIds = new Set(chartElements.map((element) => element.id));

describe('the landmarks of history', () => {
  test('every landmark is what its schema says, with no key it does not declare', () => {
    expect(
      landmarks
        .filter(
          (landmark) =>
            Schema.decodeExit(Landmark, { onExcessProperty: 'error' })(landmark)._tag === 'Failure',
        )
        .map((landmark) => landmark.id),
    ).toEqual([]);
  });

  test('ids are unique beside the lives, the rows and the events', () => {
    const ids = [...landmarks, ...events, ...lives, ...steps].map((record) => record.id);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  test('every period has a landmark at its start and at its end, or UNFOUND names it', () => {
    const held = new Set(
      landmarks.flatMap((landmark) =>
        landmark.pillars.map((pillar) => `${pillar.period}:${pillar.role}`),
      ),
    );
    const missing = periods.flatMap((period) =>
      (['start', 'end'] as const)
        .filter((role) => !held.has(`${period.id}:${role}`))
        .filter((role) => !unfound.includes(`\`${period.id}\` ${role}`))
        .map((role) => `${period.id}:${role}`),
    );
    expect(missing).toEqual([]);
  });

  test("a pillar's date is the start or end it claims, a waymark lies inside its period, and a pillar landmark has one", () => {
    const problems = landmarks.flatMap((landmark) => {
      const out: string[] = [];
      if (landmark.kind === 'pillar' && landmark.pillars.length === 0)
        out.push(`${landmark.id}: a pillar of nothing`);
      for (const pillar of landmark.pillars) {
        const period = periodById.get(pillar.period);
        if (!period) {
          out.push(`${landmark.id}: no period ${pillar.period}`);
          continue;
        }
        const at = lineOf(landmark.at);
        if (pillar.role === 'waymark') {
          if (at < lineOf(edgeOf(period, 'start')) || at > lineOf(edgeOf(period, 'end')))
            out.push(`${landmark.id}: outside ${period.id}`);
          continue;
        }
        const edge = edgeOf(period, pillar.role);
        if (edge.year !== landmark.at.year || edge.era !== landmark.at.era)
          out.push(
            `${landmark.id}: ${landmark.at.year} ${landmark.at.era} is not the ${pillar.role} of ${period.id}, ${edge.year} ${edge.era}`,
          );
      }
      return out;
    });
    expect(problems).toEqual([]);
  });

  test('every symbol a landmark fulfils is a chart element', () => {
    expect(
      landmarks.flatMap((landmark) =>
        landmark.fulfils.filter((id) => !elementIds.has(id)).map((id) => `${landmark.id} -> ${id}`),
      ),
    ).toEqual([]);
  });

  test('no landmark is after 1844, and they run oldest first', () => {
    expect(
      landmarks.filter((landmark) => lineOf(landmark.at) > 1844).map((landmark) => landmark.id),
    ).toEqual([]);
    const order = landmarks.map((landmark) => lineOf(landmark.at));
    expect(order).toEqual(order.toSorted((a, b) => a - b));
  });

  test('a quotation of every landmark prints its year, or a landmark dated by reference names the year in a reference note and stands at no period', () => {
    const problems = landmarks.flatMap((landmark) => {
      if (landmark.datedBy !== 'reference')
        return unless(
          printsYear(landmark.quotes, { year: landmark.at.year }),
          `${landmark.id}: no quotation prints ${landmark.at.year}`,
        );
      const notes = (landmark.references ?? []).map((reference) => ({ text: reference.note }));
      return [
        ...unless(
          printsYear(notes, { year: landmark.at.year }),
          `${landmark.id}: no reference note gives ${landmark.at.year}`,
        ),
        ...unless(
          landmark.kind === 'world' && landmark.pillars.length === 0,
          `${landmark.id}: a pillar dated by reference`,
        ),
      ];
    });
    expect(problems).toEqual([]);
  });

  test("every quotation, a reading's too, and every verse is found word for word, and every reading records a different figure", () => {
    const readings = landmarks.flatMap((landmark) => landmark.readings ?? []);
    expect([
      ...landmarks.flatMap((landmark) =>
        landmark.quotes.flatMap((quote) => quoteProblems(sources, quote)),
      ),
      ...readings.flatMap((reading) =>
        reading.quotes.flatMap((quote) => quoteProblems(sources, quote)),
      ),
      ...landmarks.flatMap((landmark) =>
        landmark.scriptures.flatMap((verse) => scriptureProblems(sources, verse)),
      ),
      ...readings
        .filter((reading) => reading.axis === reading.reads || reading.quotes.length === 0)
        .map((reading) => reading.figure),
    ]).toEqual([]);
  });

  test('every reference names its source and says what it backs', () => {
    expect(
      landmarks.flatMap((landmark) =>
        (landmark.references ?? []).flatMap((reference) =>
          referenceProblems(landmark.id, reference),
        ),
      ),
    ).toEqual([]);
  });
});
