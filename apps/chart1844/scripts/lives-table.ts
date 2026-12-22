import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Data, Effect, FileSystem, Option, Path, Stdio } from 'effect';

import { events } from '../src/data/events/index.ts';
import { landmarks } from '../src/data/landmarks/index.ts';
import {
  birth,
  counting,
  genealogies,
  israel,
  lives,
  namesOf,
  reigns,
  rowsApart,
  steps,
  synchronisms,
  undated,
  undatedRuns,
} from '../src/data/lives/index.ts';
import { present } from '../src/data/lives/check.ts';
import type { AxisYear, Life, Reading, Reference } from '../src/data/lives/schema.ts';
import { workedOn } from '../src/data/lives/line/counting.ts';
import type {
  Genealogy,
  PersonLink,
  Reign,
  ReferenceReading,
} from '../src/data/lives/line/schema.ts';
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

const nameOfReign = new Map([...reigns, ...israel].map((reign) => [reign.id, reign.name]));
const called = (id: string) => nameOfReign.get(id) ?? id;
const lasted = (reign: Reign) =>
  reign.length ?? `${reign.years} years`.replace(/^1 years$/, 'one year');
const placing = (reign: Reign) => {
  if (reign.placed.by === 'row') return 'his row of the table';
  if (reign.placed.by === 'verse')
    return `the verse, after ${called(reign.placed.after)}; no row of the table`;
  return `synchronism ${reign.placed.synchronism}`;
};
const byReference = (list: ReadonlyArray<ReferenceReading>) =>
  list
    .map(
      (each) =>
        `${each.figure}: ${each.axis} by Miller, ${each.reads} by ${each.reference}. ${each.note}`,
    )
    .join(' ');
const prophetsOf = (id: string) =>
  undated
    .filter((person) => person.under.some((tie) => tie.reign === id))
    .map((person) => person.name)
    .join(', ');

const reignTable = (list: ReadonlyArray<Reign>) =>
  table(
    [
      'Name',
      'From',
      'To',
      'Length, and whose',
      'Placed by',
      'Who',
      'With no year of their own, under him',
      'Verses',
      'Sources',
      'Where readings differ',
      'Reference history',
    ],
    list.map((reign) => [
      reign.name,
      year(reign.from),
      year(reign.to),
      `${lasted(reign)}, by the ${reign.lengthBy}${shown(present(reign.source), (source) => ` (${source})`)}`,
      placing(reign),
      reign.who,
      prophetsOf(reign.id),
      verses(reign.scriptures),
      sources(reign.quotes),
      readings(reign.readings),
      [references(reign.references ?? []), byReference(reign.byReference ?? [])]
        .filter((part) => part.length > 0)
        .join(' '),
    ]),
  );

const apartTable = (rows: ReadonlyArray<string>) =>
  table(
    ['Row', 'From', 'To', 'Years', 'Why no person', 'Verses', 'Sources', 'Where readings differ'],
    rowsApart.flatMap((apart) =>
      steps
        .filter((step) => step.id === apart.row && rows.includes(step.id))
        .map((step) => [
          apart.printed,
          year(step.from),
          year(step.to),
          String(step.years),
          apart.reason,
          verses(apart.scriptures),
          sources(apart.quotes),
          readings(apart.readings),
        ]),
    ),
  );

const undatedTable = (roles: ReadonlyArray<string>) =>
  table(
    ['Name', 'Under', 'Who', 'Length', 'Verses', 'Note'],
    undated
      .filter((person) => roles.includes(person.role))
      .map((person) => [
        person.name,
        person.under.map((tie) => called(tie.reign)).join(', '),
        person.who,
        shown(present(person.years), (years) => `${years} years`),
        verses(
          Arr.dedupeWith(
            [...person.scriptures, ...person.under.flatMap((tie) => tie.scriptures)],
            (a, b) => a.ref === b.ref && a.text === b.text,
          ),
        ),
        person.note ?? person.untied ?? '',
      ]),
  );

const judgesPage = () =>
  [
    "# From Joshua to Samuel, on the years of Miller's table",
    '',
    reignTable(reigns.filter((reign) => ['leader', 'judge', 'oppression'].includes(reign.kind))),
    '',
    '## The row that is no person',
    '',
    apartTable(['row-elders']),
    '',
    '## The judges with no row and no year',
    '',
    undatedTable(['judge']),
    '',
  ].join('\n');

const sideBySide = () => {
  const judah = reigns.filter((reign) => ['king', 'king-of-judah'].includes(reign.kind));
  const both = [...judah, ...israel];
  const years = [...new Set(both.map((reign) => reign.from.am))].toSorted((a, b) => a - b);
  const starting = (list: ReadonlyArray<Reign>, am: number) =>
    list
      .filter((reign) => reign.from.am === am)
      .map((reign) => `${reign.name}, ${lasted(reign)}, to ${reign.to.am}`)
      .join('; ');
  return table(
    ['Begins', 'Judah', 'Israel'],
    years.flatMap((am) =>
      both
        .filter((reign) => reign.from.am === am)
        .slice(0, 1)
        .map((reign) => [year(reign.from), starting(judah, am), starting(israel, am)]),
    ),
  );
};

const kingsPage = () =>
  [
    '# The kings of Judah and Israel, side by side',
    '',
    "Judah's years are Miller's rows; each king of Israel begins in the year his verse gives on them.",
    '',
    counting.rule,
    '',
    sideBySide(),
    '',
    '## The kings of all Israel and of Judah',
    '',
    reignTable(reigns.filter((reign) => ['king', 'king-of-judah'].includes(reign.kind))),
    '',
    '## The rows that are no king and no person',
    '',
    apartTable(['row-interregnum', 'row-to-christ', 'row-to-1840', 'row-to-1843']),
    '',
    '## The kings of Israel',
    '',
    reignTable(israel),
    '',
    '## The verses that begin one king in a year of the other kingdom',
    '',
    counting.rule,
    '',
    ...synchronisms
      .filter((each) => each.id === counting.shownOn)
      .flatMap((each) => [
        ...[...reigns, ...israel]
          .filter((reign) => reign.id === each.of)
          .map(
            (reign) => `So ${each.scripture.ref}: ${reign.name} ${workedOn(each, reign.from.am)}.`,
          ),
        '',
      ]),
    table(
      ['Verse', 'Gives', 'The reign begins on the axis', 'Where they differ'],
      synchronisms.map((each) => [
        verses([each.scripture]),
        `year ${each.nth} of ${called(each.of)}: ${year(each.gives)}`,
        [...reigns, ...israel]
          .filter((reign) => reign.id === each.begins)
          .map((reign) => `${reign.name}, ${year(reign.from)}`)
          .join(''),
        each.differs ?? 'they agree',
      ]),
    ),
    '',
    '## The captivity and the kings of Persia',
    '',
    reignTable(
      reigns.filter((reign) => ['captivity', 'king-of-persia-by-history'].includes(reign.kind)),
    ),
    '',
    '## The prophets, under the kings their verses name, and the rival kings',
    '',
    undatedTable(['prophet', 'rival']),
    '',
  ].join('\n');

const placedAs = (person: PersonLink) =>
  [
    ...lives
      .filter((life) => person.to === 'life' && life.id === person.id)
      .map((life) => `${life.name}, born ${shown(present(life.born), year)}`),
    ...reigns
      .filter((reign) => person.to === 'reign' && reign.id === person.id)
      .map((reign) => `${reign.name}, reigns from ${year(reign.from)}`),
    ...[birth]
      .filter((each) => person.to === 'birth' && each.id === person.id)
      .map((each) => `${each.name}, born ${year(each.at)}`),
  ].join('');

const genealogyTable = (genealogy: Genealogy) =>
  table(
    ['', 'Name', 'Verse', 'Year, where the person has one'],
    namesOf(genealogy).map((each, index) => [
      String(index + 1),
      each.name,
      each.ref,
      Option.match(present(each.person), { onNone: () => 'no year', onSome: placedAs }),
    ]),
  );

const genealogyPage = () =>
  [
    '# The genealogies of Christ',
    '',
    ...genealogies.flatMap((genealogy) => [
      `## ${genealogy.name}`,
      '',
      genealogyTable(genealogy),
      '',
      'Names with no year, in order between two dated persons:',
      '',
      ...undatedRuns(genealogy).map(
        (run) =>
          `- ${run.after.name} (${run.after.ref}): ${run.names.map((each) => each.name).join(', ')}; then ${run.before.name} (${run.before.ref})`,
      ),
      '',
      ...Option.toArray(present(genealogy.divisions)).flatMap((divisions) => [
        `${verses([divisions.scripture])} ${divisions.parts.map((part) => `${part.from.name} to ${part.to.name}`).join('; ')}: ${divisions.generations} each. ${divisions.note}`,
        '',
      ]),
      'Where other verses differ:',
      '',
      ...genealogy.differs.map(
        (differ) =>
          `- ${differ.at.name} (${differ.at.ref}): ${differ.note} ${verses(differ.scriptures)}`,
      ),
      '',
    ]),
    '## The birth of Christ',
    '',
    table(
      ['Year', 'Who', 'Verses', 'Sources', 'Where readings differ'],
      [
        [
          year(birth.at),
          birth.who,
          verses(birth.scriptures),
          sources(birth.quotes),
          readings(birth.readings),
        ],
      ],
    ),
    '',
    '## The lives with a length and no year',
    '',
    table(
      ['Life', 'Years', 'Verses', 'Why no year'],
      lives
        .filter((life) => !life.born)
        .map((life) => [
          life.name,
          String(life.years),
          verses(life.scriptures),
          life.unplaced ?? '',
        ]),
    ),
    '',
  ].join('\n');

/** Writes lives.md, events.md, landmarks.md, judges.md, kings.md and genealogy.md to a folder: every life, row, event, landmark, reign and name with its year where it has one, its verse and its source. Run: `bun scripts/lives-table.ts <folder>`. */
const write = Effect.gen(function* () {
  const [folder] = yield* (yield* Stdio.Stdio).args;
  if (!folder)
    return yield* new TableError({ message: 'usage: bun scripts/lives-table.ts <folder>' });
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  yield* fs.writeFileString(path.join(folder, 'lives.md'), livesPage());
  yield* fs.writeFileString(path.join(folder, 'events.md'), eventsPage());
  yield* fs.writeFileString(path.join(folder, 'landmarks.md'), landmarksPage());
  yield* fs.writeFileString(path.join(folder, 'judges.md'), judgesPage());
  yield* fs.writeFileString(path.join(folder, 'kings.md'), kingsPage());
  yield* fs.writeFileString(path.join(folder, 'genealogy.md'), genealogyPage());
  yield* Console.log(
    `wrote ${lives.length} lives, ${steps.length} rows, ${events.length} events, ${landmarks.length} landmarks, ${reigns.length + israel.length} reigns, ${undated.length} persons with no year and ${genealogies.length} genealogies to ${folder}`,
  );
});

write.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
