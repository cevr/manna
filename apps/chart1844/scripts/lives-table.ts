import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Path, Stdio } from 'effect';

import { events } from '../src/data/events/index.ts';
import { landmarks } from '../src/data/landmarks/index.ts';
import { lives, steps } from '../src/data/lives/index.ts';
import { present } from '../src/data/lives/check.ts';
import type { AxisYear, Life, Reading, Reference } from '../src/data/lives/schema.ts';
import type { Quote, Scripture } from '../src/schema.ts';

/** Why the tables could not be written. */
class TableError extends Data.TaggedError('TableError')<{ readonly message: string }> {}

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
const shown = <A>(value: Option.Option<A>, show: (present: A) => string) =>
  Option.match(value, { onNone: () => '', onSome: show });
const year = (at: AxisYear) =>
  `A.M. ${at.am}${Option.match(Option.all([present(at.year), present(at.era)]), {
    onNone: () => " (Christ's birth)",
    onSome: ([of, era]) => `, ${of} ${era}`,
  })}`;
const edgeName = { from: 'start', to: 'end' } as const;
const fatherOf = (life: Life) =>
  [
    ...Option.toArray(present(life.father)),
    ...Option.toArray(present(life.fatherAge)).map(String),
    ...Option.toArray(present(life.placedBy)).map(
      (by) => `placed ${by.age} years before the ${edgeName[by.edge]} of ${by.step}`,
    ),
  ].join(', ');
const verses = (scriptures: ReadonlyArray<Scripture>) =>
  scriptures.map((scripture) => `${scripture.ref}: "${scripture.text}"`).join('; ');
const sources = (quotes: ReadonlyArray<Quote>) =>
  quotes.map((quote) => `${quote.by}, ${quote.ref}: "${quote.text}"`).join('; ');
const readings = (list: ReadonlyArray<Reading>) =>
  list
    .map(
      (reading) =>
        `${reading.figure}: ${reading.axis} on the axis, ${reading.reads} by ${reading.by}. ${reading.note}`,
    )
    .join(' ');
const references = (list: ReadonlyArray<Reference>) =>
  list
    .map(
      (reference) =>
        `${reference.title} (${reference.source}, read ${reference.read}): ${reference.note}`,
    )
    .join('; ');
const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>) =>
  [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
  ].join('\n');

const livesPage = () =>
  [
    "# The lives from Adam, on the axis of Miller's table",
    '',
    table(
      [
        'Life',
        'Born',
        'Died',
        'Years',
        'Father, age at the birth',
        'Verses',
        'Sources',
        'Where readings differ',
      ],
      lives.map((life) => [
        life.name,
        Option.match(present(life.born), {
          onNone: () => `no year: ${shown(present(life.unplaced), String)}`,
          onSome: year,
        }),
        shown(present(life.died), year),
        String(life.years),
        fatherOf(life),
        verses(life.scriptures),
        sources(life.quotes),
        readings(life.readings),
      ]),
    ),
    '',
    "# Miller's table of the age of the world (MWV1 36-39), row by row",
    '',
    table(
      ['Row', 'Years', 'From', 'To', 'As printed', 'Verses', 'Where readings differ'],
      steps.map((step) => [
        step.name,
        String(step.years),
        year(step.from),
        year(step.to),
        `${step.row.ref}: "${step.row.text}"`,
        verses(step.scriptures),
        readings(step.readings),
      ]),
    ),
    '',
  ].join('\n');

const eventsPage = () =>
  [
    "# The Bible's events on the axis",
    '',
    table(
      [
        'Event',
        'Year',
        'By',
        'What happened',
        'Verse',
        'Source of the year',
        'Where readings differ',
        'Reference history',
      ],
      events.map((event) => [
        event.name,
        year(event.at),
        event.by,
        event.what,
        verses(event.scriptures),
        [
          shown(present(event.period), (period) => `the ${period.role} of ${period.period}`),
          shown(present(event.reckoned), (reckoned) => `reckoned: ${reckoned.why}`),
          sources(event.quotes),
        ]
          .filter((part) => part.length > 0)
          .join('; '),
        readings(event.readings),
        references(event.references ?? []),
      ]),
    ),
    '',
  ].join('\n');

const landmarksPage = () =>
  [
    '# The landmarks of history',
    '',
    table(
      [
        'Landmark',
        'Date',
        'Kind',
        'Pillar of',
        'Fulfils',
        'What happened',
        'Source',
        'Verse',
        'Where readings differ',
        'Reference history',
      ],
      landmarks.map((landmark) => [
        landmark.name,
        `${landmark.at.year} ${landmark.at.era}${shown(present(landmark.at.date), (date) => ` (${date})`)}${shown(present(landmark.datedBy), () => ', dated by reference')}`,
        landmark.kind,
        landmark.pillars.map((pillar) => `${pillar.period} ${pillar.role}`).join(', '),
        landmark.fulfils.join(', '),
        landmark.what,
        sources(landmark.quotes),
        verses(landmark.scriptures),
        readings(landmark.readings ?? []),
        references(landmark.references ?? []),
      ]),
    ),
    '',
  ].join('\n');

/** Writes lives.md, events.md and landmarks.md to a folder: every life, row, event and landmark with its year, verse and source. Run: `bun scripts/lives-table.ts <folder>`. */
const write = Effect.gen(function* () {
  const [folder] = yield* (yield* Stdio.Stdio).args;
  if (!folder)
    return yield* new TableError({ message: 'usage: bun scripts/lives-table.ts <folder>' });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* fs.writeFileString(path.join(folder, 'lives.md'), livesPage());
  yield* fs.writeFileString(path.join(folder, 'events.md'), eventsPage());
  yield* fs.writeFileString(path.join(folder, 'landmarks.md'), landmarksPage());
  yield* Console.log(
    `wrote ${lives.length} lives, ${steps.length} rows, ${events.length} events and ${landmarks.length} landmarks to ${folder}`,
  );
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
