import { failing, failingOn } from '../notes-shelf.ts';
import { ASKED, generated, generatedNames, notesWorld, saying } from '../notes-world.ts';
import { jsonForms, refusedForms } from '../parser-forms.ts';
import { step, type Session, type Suite } from '../suite.ts';

const ID = 'x-coredata://6A3F0000/ICNote/p12';
const DRAWN = 24;

const LISTS = [
  '',
  `${ID}|A note|Friday, 1 January 2027 at 9:00:00 am|Friday, 1 January 2027 at 9:05:00 am`,
  [
    `${ID}|${'A long name '.repeat(6)}|c|${'m'.repeat(30)}`,
    `x-coredata://${'9'.repeat(60)}/ICNote/p1|naïve “quote” 🙏 — é|c|m`,
    `${'i'.repeat(64)}|${'n'.repeat(40)}|c|${'m'.repeat(20)}`,
    `${'i'.repeat(65)}|${'n'.repeat(36)}🙏🙏🙏|c|${'m'.repeat(19)}🙏`,
    '',
    'no bars at all',
    'a|b|with a | bar|c|d',
    '|||',
    '   ',
    '{"id":1}|"q"|\\\\|\t',
  ].join('\n'),
  'Error: Notes is not running (-600)',
  'only|three|parts\nand|another|one',
  'a|b|c|d\r\ne|f|g|h\r',
] as const;

const FILES = {
  'plain.md': '# A plain note\n\nText with "quotes", a \\\\ backslash and \'ticks\'.\n',
  'titled.md': `---\napple_note_id: ${ID}\ntopic: Peace\n---\n\n# Peace\n\n- one\n- two\n`,
  'json.md': `---json\n{"apple_note_id": "${ID}"}\n---\n# J\n`,
  'number.md': '---\napple_note_id: 12\n---\n# Number\n',
  'empty-id.md': '---\napple_note_id: ""\n---\n# Empty\n',
  'null-id.md': '---\napple_note_id:\n---\n# Null\n',
  'broken.md': '---\na: [1\n---\n# Broken\n',
  'empty.md': '',
  'untitled.md': 'No heading here.\n\n## A second level\n',
  'windows.md': '# Windows\r\n\r\nTwo\r\nlines\r\n',
  'marked.md': '\ufeff# Marked\n\nText\n',
  'unicode.md': '# Ελπίς — “hope” 🙏 e\u0301\n\nναί\n',
  'long.md': `# ${'A very long title '.repeat(200)}\n\nText\n`,
  'slash.md': '# a/b: \\\\ "c" & <d>\n\nText\n',
  '-dash.md': '# --dash\n\nText\n',
  'with space é.md': '# Spaced\n',
  'sub/deep.md': '# Deep\n\n| a | b |\n|---|---|\n| 1 | 2 |\n',
  ...generated('notes', DRAWN),
};

const file = (name: string, ...more: ReadonlyArray<string>) =>
  step('notes', 'export', '--file', name, ...more);
const organize = (...args: ReadonlyArray<string>) =>
  step('notes', 'organize', '--folder', 'Teachings', ...args);

const asked = { watch: [ASKED], trees: ['work'] };

const fixed: ReadonlyArray<Session> = [
  {
    name: 'group',
    steps: [
      step('notes'),
      step('notes', 'lst'),
      step('notes', 'organise'),
      step('notes', ''),
      ...refusedForms(['notes'], []),
    ],
    ...asked,
  },
  {
    name: 'list',
    steps: [
      ...LISTS.flatMap((says) =>
        [[], ['--json']].map((args) => ({ ...step('notes', 'list', ...args), env: saying(says) })),
      ),
      step('notes', 'list', 'extra'),
      ...refusedForms(['notes', 'list'], []),
    ],
    ...asked,
  },
  { name: 'list-json', steps: jsonForms(['notes', 'list'], []), ...asked },
  {
    name: 'export',
    steps: [
      ...Object.keys(FILES)
        .filter((name) => !name.startsWith('drawn/') && !name.startsWith('-'))
        .map((name) => file(name)),
      step('notes', 'export', '--file=-dash.md'),
      step('notes', 'export', '-f', './-dash.md'),
      step('notes', 'export', '-f=plain.md'),
      file('../work/./sub/../plain.md'),
      file('bytes.md'),
      failing(file('unread.md')),
      file('read-only/kept.md'),
    ],
    ...asked,
  },
  {
    name: 'export-to',
    steps: [
      file('plain.md', '--folder', 'Studies'),
      file('plain.md', '--folder', 'a "b" \\ c/d'),
      file('plain.md', '--folder', ''),
      file('titled.md', '--note-id', ID),
      file('plain.md', '-n', ID),
      file('plain.md', '-n', ''),
      file('unicode.md', '--n', `${ID}"x`, '--folder', 'ignored'),
      failingOn(file('plain.md', '-n', ID), 'Error: Can’t get note id (-1728)'),
      { ...file('plain.md'), env: saying('Error: no') },
      { ...file('plain.md'), env: saying('  spaced id  ') },
      { ...file('plain.md'), env: saying('') },
      { ...file('plain.md'), env: saying('{"a":1}') },
    ],
    ...asked,
  },
  {
    name: 'export-refused',
    steps: [
      failing(file('missing.md')),
      file('sub'),
      file(''),
      step('notes', 'export'),
      file('plain.md', '--file', 'titled.md'),
      step('notes', 'export', 'plain.md'),
      step('notes', 'export', '-fplain.md'),
      step('notes', 'export', '-f', 'plain.md', '--note-id', 'a', '--note-id', 'b'),
      step('notes', 'export', '-f', 'plain.md', '--note', 'a'),
      ...refusedForms(['notes', 'export'], ['--file', 'plain.md']),
    ],
    ...asked,
  },
  {
    name: 'organize',
    steps: [
      organize('-f', 'titled.md'),
      organize('-f', 'titled.md', '--files', 'plain.md', '-f', 'json.md'),
      organize('-f', 'empty-id.md', '-f', 'null-id.md', '-f', 'empty.md'),
      organize(),
      step('notes', 'organize', '--folder', '', '-f', 'titled.md'),
      step('notes', 'organize', '--folder', 'a "b" \\ 🙏', '-f', 'titled.md'),
      failingOn(organize('-f', 'titled.md'), 'Error: no such note'),
      { ...organize('-f', 'titled.md'), env: saying('something else') },
      failing(organize('-f', 'titled.md', '-f', 'missing.md')),
      failing(organize('-f', 'number.md')),
      failing(organize('-f', 'broken.md')),
      organize('-f', 'sub'),
      step('notes', 'organize', '-f', 'titled.md'),
      step('notes', 'organize', '--folder', 'a', '--folder', 'b'),
      ...refusedForms(['notes', 'organize'], ['--folder', 'F']),
    ],
    ...asked,
  },
];

const drawn = (seed: number): ReadonlyArray<Session> => [
  {
    name: 'drawn',
    steps: generatedNames('notes', seed, DRAWN).map((name) => failing(file(name))),
    ...asked,
  },
];

export const suite: Suite = {
  stores: {},
  files: FILES,
  setup: notesWorld({
    bytes: {
      'work/bytes.md': new Uint8Array([35, 32, 255, 254, 10, 195, 40, 10]),
      'work/unread.md': new Uint8Array([35, 32, 97]),
      'work/read-only/kept.md': new Uint8Array([35, 32, 97]),
    },
    modes: { 'work/unread.md': 0o200, 'work/read-only': 0o555 },
  }),
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: (seed) => [...fixed, ...drawn(seed)],
};
