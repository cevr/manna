import { Effect } from 'effect';

import { failing, failingOn } from '../notes-shelf.ts';
import { ASKED, notesWorld, saying } from '../notes-world.ts';
import { INTEGERS, jsonForms, refusedForms } from '../parser-forms.ts';
import { brokenYears, codedYears, drawnYears, PAGES } from '../sabbath-school-pages.ts';
import { PROCESSES, replaying, REQUESTS } from '../sabbath-school-replay.ts';
import { step, type Session, type Step, type Suite } from '../suite.ts';

const NAME = 'sabbath-school';
const ID = 'x-coredata://6A3F0000/ICNote/p12';

const fetched = (year: number, quarter: number, ...more: ReadonlyArray<string>): Step =>
  step(NAME, 'fetch', '-y', `${year}`, '-q', `${quarter}`, ...more);
const json = (year: number, quarter: number, ...more: ReadonlyArray<string>) =>
  fetched(year, quarter, '--json', ...more);

/** The requests, the files and the processes of a session. */
const kept = { watch: [REQUESTS, PROCESSES], trees: ['cli'] };
const noted = { watch: [ASKED], trees: ['cli', 'work'] };

const lesson = (n: number) => `../cli/outputs/sabbath-school/2026-Q4-W${n}.md`;

const OUTLINES = {
  1: '---\ncreated_at: 2026-10-03\ntopic: "One"\n---\n\n# One\n\n"In the beginning"\n',
  2: `---\napple_note_id: "${ID}"\n---\n# Noted\n`,
  3: '\ufeff# Marked — “be still” 🙏\r\n\r\nText\r\n',
  4: '---\napple_note_id: ""\n---\n# An empty id\n',
  5: '---\napple_note_id: null\n---\n# No id\n',
  6: '---\napple_note_id: 12\n---\n# A number\n',
  13: 'No heading\n',
};

const exported = (week: string, year = '2026'): Step =>
  step(NAME, 'export', '-y', year, '-q', '4', '-w', week);

const sessions = (seed: number): ReadonlyArray<Session> => [
  {
    name: 'group',
    steps: [step(NAME), step(NAME, 'fecth'), step(NAME, ''), ...refusedForms([NAME], [])],
  },
  {
    name: 'fetch',
    steps: [
      ...jsonForms([NAME, 'fetch'], ['-y', '2025', '-q', '4', '-w', '2']),
      ...refusedForms([NAME, 'fetch'], ['-y', '2025', '-q', '4', '-w', '2']),
      step(NAME, 'fetch', 'extra'),
      step(NAME, 'fetch', '--year=2025', '--quarter', '4', '--week=3'),
      step(NAME, 'fetch', '-y=2025', '-q=4', '-w=3'),
      fetched(2025, 4, '-w', '1', '-w', '2'),
      step(NAME, 'fetch', '-y', '2025', '-q'),
      step(NAME, 'fetch', '-w', '14', '-q', '5'),
      step(NAME, 'fetch', '-w', '14', '-q', 'x'),
      /** The bound is the year of the run. */
      { ...step(NAME, 'fetch', '-y', '9999'), usage: true },
    ],
    ...kept,
  },
  {
    name: 'numbers',
    /** Not the years that the running year bounds. */
    steps: INTEGERS.flatMap((text) => [
      step(NAME, 'fetch', `--quarter=${text}`, '-y', '2025', '-w', '99'),
      step(NAME, 'fetch', '-y', '2025', '-q', '4', `--week=${text}`, '--json'),
      failing(step(NAME, 'export', `--week=${text}`, '-y', '2025', '-q', '4')),
      step(NAME, 'fetch', '-q', '9', `--year=${text}`, '-w', 'x'),
    ]).filter(({ args }) => !args.some((arg) => /^--year=(9007|1e400|Inf)/.test(arg))),
    ...kept,
  },
  {
    name: 'the site',
    steps: [
      /** The original tells of weeks that are all there in no sure order, so the
       *  run that asks for nothing is one of a page with one week. */
      fetched(2026, 4),
      json(2026, 4, '-w', '1'),
      fetched(2026, 4, '-w', '13'),
      json(2021, 3),
      json(2021, 3),
    ],
    ...kept,
  },
  {
    name: 'weeks',
    steps: [
      fetched(2025, 1, '-w', '1'),
      json(2025, 1, '-w', '13'),
      json(2025, 1),
      fetched(2025, 2),
      fetched(2025, 2, '-w', '13'),
      json(2025, 2, '-w', '13'),
      json(2025, 3),
      json(2025, 4),
    ],
    ...kept,
  },
  {
    name: 'the book',
    steps: [
      ...[1, 2, 3, 4].flatMap((quarter) => [
        failing(fetched(2024, quarter)),
        failing(json(2024, quarter, '-w', '1')),
      ]),
      failing(fetched(1887, 4)),
      failing(fetched(0, 1)),
      failing(fetched(-5, 1)),
      json(2023, 1),
      json(2023, 2),
      failing(json(2023, 3)),
      json(2023, 4),
      json(2022, 1),
      json(2022, 2),
      json(2022, 3),
      failing(json(2022, 4)),
      failing(json(2021, 1)),
      failing(json(2021, 2)),
      json(2021, 3),
      json(2021, 4),
    ],
    ...kept,
  },
  {
    name: 'the files',
    steps: [
      failing(fetched(2020, 1)),
      failing(fetched(2020, 1)),
      failing(fetched(2020, 2)),
      json(2020, 3),
      json(2020, 4),
      json(2020, 4),
      ...[2019, 2018].flatMap((year) =>
        [1, 2, 3, 4].map((quarter) => failing(json(year, quarter))),
      ),
      failing(fetched(2017, 1)),
    ],
    ...kept,
  },
  {
    name: 'in the way',
    steps: [failing(fetched(1950, 1)), json(1950, 2), failing(json(1950, 3))],
    ...kept,
  },
  { name: 'bad pages', steps: brokenYears.map((year) => failing(json(year, 1))), ...kept },
  {
    name: 'codings',
    steps: [199, ...codedYears].map((year) => failing(json(year, 1))),
    ...kept,
  },
  { name: 'drawn', steps: drawnYears(seed).map((year) => failing(json(year, 1))), ...kept },
  {
    name: 'export',
    steps: [
      exported('1'),
      exported('1'),
      step(NAME, 'export', '--year', '2026', '--quarter', '4'),
      step(NAME, 'export', '--year', '2026', '--quarter', '4'),
      exported('12'),
      exported('1', '1887'),
      ...refusedForms([NAME, 'export'], ['-y', '2026', '-q', '4', '-w', '12']),
      step(NAME, 'export', '--json'),
      step(NAME, 'export', '-q', '5'),
      step(NAME, 'export', '-w', '0'),
    ],
    ...noted,
  },
  {
    name: 'export refused',
    steps: [
      failingOn(exported('1'), 'Error: no'),
      { ...exported('1'), env: saying('  spaced id: "x"  ') },
      failing(step(NAME, 'export', '-y', '2025', '-q', '4')),
    ],
    ...noted,
  },
  {
    name: 'sync and delete',
    steps: [
      step(NAME, 'sync', '-f', lesson(1), '--files', lesson(2), '-f', 'loose.md'),
      step(NAME, 'sync', '-f', lesson(1)),
      step(NAME, 'delete', '-f', lesson(1), '-f', 'loose.md', '-f', 'loose.md'),
      step(NAME, 'sync'),
      step(NAME, 'delete'),
      failing(step(NAME, 'sync', '-f', 'missing.md')),
      failingOn(step(NAME, 'delete', '-f', lesson(2)), 'Error: Note not found or deletion failed.'),
      ...['sync', 'delete'].flatMap((verb) => refusedForms([NAME, verb], ['-f', 'loose.md'])),
      step(NAME, 'list'),
    ],
    ...noted,
  },
];

const outputs = 'cli/outputs/sabbath-school';

const notes = notesWorld({
  texts: {
    ...Object.fromEntries(
      Object.entries(OUTLINES).map(([n, text]) => [`${outputs}/2026-Q4-W${n}.md`, text]),
    ),
    [`${outputs}/2025-Q4-W2.md`]: '---\na: [1\n---\n# Broken\n',
    [`${outputs}/2025-Q4-W3.md`]: '# After the broken one\n',
    /** A folder where a file goes, and a file that a stopped run left empty. */
    [`${outputs}/pdfs/1950-Q1-W1-lesson.pdf/x`]: '',
    [`${outputs}/pdfs/1950-Q2-W1-lesson.pdf`]: '',
    'work/loose.md': '# Loose\n',
  },
});
const replayed = replaying(PAGES);

export const suite: Suite = {
  stores: {},
  setup: Effect.fn('setup')(function* (world, session) {
    return { ...(yield* notes(world, session)), ...(yield* replayed(world, session)) };
  }),
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  sessions,
};
