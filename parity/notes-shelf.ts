import { ASKED, generated, generatedNames, notesWorld, saying } from './notes-world.ts';
import { jsonForms, refusedForms } from './parser-forms.ts';
import { step, type Environment, type Session, type Step, type Suite } from './suite.ts';

const ID = 'x-coredata://6A3F0000/ICNote/p12';
const DRAWN = 16;

/** Files of a shelf's folder: ones without a note, with one, and odd ones. */
const DOCUMENTS = {
  'chapter-2-the-word.md':
    '---\ncreated_at: 2026-12-01\ntopic: "The Word"\n---\n\n# The Word\n\n"In the beginning"\n',
  'chapter-10-light.md': '# Light\r\n\r\nText\r\n',
  'chapter-1-noted.md': `---\n# kept?\ntopic: Noted\napple_note_id: "${ID}"\ntags: [a, 'b c']\n---\n# Noted\n\nBody\n`,
  '2026-12-01-peace.md': '# Peace — “be still” 🙏\n',
  '2026-12-01-Peace-again.md': '\ufeff# Marked\n',
  '2025-01-31-élan.md': '# Élan\n',
  'zeta.md': 'No heading\n',
  'chapter-007.md': `---json\n{"apple_note_id": "${ID}", "n": 1.50}\n---\n# Seven\n`,
  'chapter-99999999999999999999.md': '# Far\n',
  'x-chapter-4-chapter-5.md': '---\napple_note_id: 12\n---\n# Number\n',
  'not-markdown.txt': 'no\n',
  'UPPER.MD': 'no\n',
};

/** Files in the working directory. */
const FILES = {
  'empty.md': '',
  'broken.md': '---\na: [1\n---\n# Broken\n',
  'empty-id.md': '---\napple_note_id: ""\n---\n# Empty\n',
  'number.md': '---\napple_note_id: 12\n---\n# Number\n',
  'long.md': `# ${'A very long title '.repeat(200)}\n`,
  'slash.md': '# a/b: \\\\ "c" & <d>\n\nText\n',
  '-dash.md': '# --dash\n',
  'with space é.md': '---\ntopic: x\n---\n\n\n# Spaced\n\n\n',
  'locked.md': '# Locked\n',
  'private.md': '# Private\n',
  'program.md': '# Program\n',
};

/** A failure that the CLI logs with the time and its own stack. */
export const failing = (at: Step): Step => ({ ...at, fails: true });

/** A step that fails for what Notes answers. */
export const failingOn = (at: Step, says: string): Step => ({
  ...failing(at),
  env: saying(says),
});

const flagged = (files: ReadonlyArray<string>) => files.flatMap((file) => ['-f', file]);

/** The suite of a command that keeps one kind of document in Notes, with the
 *  sessions and files that it has besides the ones they all have. */
export const shelfSuite = (
  command: string,
  more: {
    readonly sessions: ReadonlyArray<Session>;
    readonly texts: Environment;
    /** Documents that this command lists in the disk's order, which differs
     *  between two disks: not kept in its folder. */
    readonly tied: ReadonlyArray<string>;
  },
): Suite => {
  const folder = `../cli/outputs/${command}`;
  const kept = (name: string) => `${folder}/${name}`;
  const at = (verb: string, ...files: ReadonlyArray<string>) =>
    step(command, verb, ...flagged(files));
  const documents = Object.entries(DOCUMENTS).filter(([name]) => !more.tied.includes(name));
  const all = documents
    .map(([name]) => name)
    .filter((name) => name.endsWith('.md'))
    .map(kept);
  const asked = { watch: [ASKED], trees: ['cli', 'work'] };
  const elsewhere = (root: string, ...args: ReadonlyArray<string>): Step => ({
    ...step(command, ...args),
    env: { MANNA_CLI_ROOT: root },
  });
  const fixed: ReadonlyArray<Session> = [
    {
      name: 'group',
      steps: [
        step(command),
        step(command, 'lsit'),
        step(command, ''),
        ...refusedForms([command], []),
      ],
    },
    {
      name: 'list',
      steps: [
        step(command, 'list'),
        ...jsonForms([command, 'list'], []),
        ...refusedForms([command, 'list'], []),
        step(command, 'list', 'extra'),
        elsewhere('/nothing/here', 'list'),
        elsewhere('/nothing/here', 'list', '--json'),
      ],
      ...asked,
    },
    {
      name: 'life',
      steps: [
        at('export', ...all),
        at('export', ...all),
        at('sync', ...all),
        at('delete', ...all),
        at('delete', ...all),
        at('sync', ...all),
        step(command, 'list'),
      ],
      ...asked,
    },
    {
      name: 'export',
      steps: [
        at('export'),
        at('export', 'empty.md', 'empty-id.md', 'number.md', 'long.md', 'slash.md'),
        step(command, 'export', '--files=-dash.md', '--folder', 'a "b" \\ c/d 🙏'),
        step(command, 'export', '--files', 'with space é.md', '--folder', ''),
        step(command, 'export', ...flagged(['private.md', 'program.md', 'program.md'])),
        { ...at('export', 'read-only/one.md'), env: saying('  spaced id: "x"  ') },
        { ...at('export', 'read-only/two.md'), env: saying('Error: no') },
        at('export', 'link.md'),
      ],
      ...asked,
    },
    {
      name: 'sync',
      steps: [
        at('sync'),
        at('sync', 'empty.md', 'number.md', 'slash.md', 'slash.md'),
        at('sync', 'empty-id.md'),
        at('sync', 'read-only/one.md', 'read-only/one.md'),
        { ...at('sync', 'read-only/two.md'), env: saying('') },
      ],
      ...asked,
    },
    {
      name: 'delete',
      steps: [
        at('delete'),
        at('delete', 'empty.md', 'number.md', 'empty-id.md'),
        { ...at('delete', kept('chapter-007.md')), env: saying('Successful') },
        failingOn(
          at('delete', kept('chapter-1-noted.md')),
          'Error: Note not found or deletion failed.',
        ),
      ],
      ...asked,
    },
    {
      name: 'refused',
      steps: [
        failing(at('export', 'program.md', 'missing.md', 'private.md')),
        failing(at('export', 'locked.md')),
        failing(at('sync', 'locked.md')),
        failing(at('export', 'broken.md')),
        at('sync', 'read-only'),
        failing(at('delete', 'missing.md')),
        failingOn(at('sync', kept('chapter-1-noted.md')), 'Error: gone'),
        ...['export', 'sync', 'delete'].flatMap((verb) =>
          refusedForms([command, verb], ['--files', 'empty-id.md']),
        ),
        step(command, 'sync', '--folder', 'x'),
        step(command, 'export', '--folder', 'a', '--folder', 'b'),
        step(command, 'export', '--files'),
        step(command, 'export', 'empty.md'),
      ],
      ...asked,
    },
    ...more.sessions.map((session) => ({ ...asked, ...session })),
  ];
  return {
    stores: {},
    files: { ...FILES, ...generated(command, DRAWN) },
    setup: notesWorld({
      texts: {
        ...Object.fromEntries(
          documents.map(([name, text]) => [`cli/outputs/${command}/${name}`, text]),
        ),
        ...more.texts,
        'work/read-only/one.md': '# One\n',
        'work/read-only/two.md': '---\ntopic: Two\n---\n# Two\n',
        'work/bytes.md': '# x',
      },
      links: { 'work/link.md': `../cli/outputs/${command}/zeta.md` },
      modes: {
        'work/locked.md': 0o444,
        'work/private.md': 0o600,
        'work/program.md': 0o755,
        'work/read-only': 0o555,
      },
    }),
    mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
    sessions: (seed) => [
      ...fixed,
      {
        name: 'drawn',
        steps: generatedNames(command, seed, DRAWN).flatMap((name) =>
          ['export', 'sync', 'export', 'delete'].map((verb) => failing(at(verb, name))),
        ),
        ...asked,
      },
    ],
  };
};
