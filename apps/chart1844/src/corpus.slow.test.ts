import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Match, Path, Stream } from 'effect';
import { describe, expect, it } from 'effect-bun-test';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import {
  chartElements,
  periods,
  questions,
  story,
  toCome,
  witnesses,
  works,
} from './data/index.ts';
import type { Quote, Scripture } from './schema.ts';

const voice = new Map(works.map((work) => [work.id, work.voice]));

/** A quotation as a line `manna check` reads: `[SOP <refcode>] "..."` or `[PIONEER <name>, <refcode>] "..."`. */
const witnessLine = (quote: Quote) =>
  Match.value(voice.get(quote.work)).pipe(
    Match.when('SOP', () => `[SOP ${quote.ref}] "${quote.text}" — ${quote.work}`),
    Match.orElse(
      () =>
        `[PIONEER ${quote.by.replaceAll(',', '')}, ${quote.ref}] "${quote.text}" — ${quote.work}`,
    ),
  );

/** A verse as a line `manna check` reads. */
const scriptureLine = (scripture: Scripture) => `- _${scripture.ref}._ "${scripture.text}" — kjv`;

const quotes = [
  ...periods.flatMap((period) => [
    period.arithmetic.quote,
    ...period.quotes,
    ...period.standing.quotes,
  ]),
  ...witnesses.flatMap((witness) => witness.quotes),
  ...chartElements.flatMap((element) => element.quotes),
  ...toCome.flatMap((event) => [
    ...event.quotes,
    ...event.bearings.flatMap((bearing) => bearing.quotes),
    ...(event.standing?.quotes ?? []),
  ]),
  ...questions.flatMap((question) =>
    question.findings.flatMap((finding) => [...finding.for, ...finding.against, ...finding.beside]),
  ),
  ...story.flatMap((chapter) => chapter.lines.flatMap((line) => line.quotes)),
];
const scriptures = [
  ...periods.flatMap((period) => period.scriptures),
  ...witnesses.flatMap((witness) => witness.scriptures),
  ...chartElements.flatMap((element) => element.scriptures),
  ...toCome.flatMap((event) => event.scriptures),
  ...questions.flatMap((question) => question.scriptures),
  ...story.flatMap((chapter) => chapter.lines.flatMap((line) => line.scriptures)),
];

describe('the live corpus', () => {
  it.scopedLive.layer(BunServices.layer)(
    'manna check finds every quotation and verse word for word',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'chart1844-' });
        const file = path.join(dir, 'quotes.md');
        yield* fs.writeFileString(
          file,
          [
            '# chart1844',
            '',
            ...quotes.map(witnessLine),
            ...scriptures.map(scriptureLine),
            '',
          ].join('\n'),
        );
        const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
        const child = yield* spawner.spawn(
          ChildProcess.make('manna', ['check', file], { forceKillAfter: '5 seconds' }),
        );
        const output = yield* child.stdout.pipe(Stream.decodeText, Stream.mkString);
        expect(output).toContain(
          `${quotes.length + scriptures.length} quotations checked, 0 problems`,
        );
        expect(Number(yield* child.exitCode)).toBe(0);
      }),
    60_000,
  );
});
