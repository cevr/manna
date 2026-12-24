import { failing, shelfSuite } from '../notes-shelf.ts';
import { saying } from '../notes-world.ts';
import { refusedForms } from '../parser-forms.ts';
import { step, type Environment, type Step } from '../suite.ts';

/** Folders of one message each: the CLI reads a folder in the disk's order, and
 *  the port by name, which one file cannot show. */
const ALONE = {
  known: '# Known — “hope” & <b>\n\nText\n',
  dated: '---\ncreated_at: 2026-12-01\n---\n\n# Known "quoted" \\\\ back\n',
  unknown: '# Nobody has this\n',
  untitled: 'No heading\n',
  noted: '---\napple_note_id: x-coredata://A/ICNote/p1\n---\n# Known\n',
  blank: '---\napple_note_id: ""\n---\n# Known\n',
  absent: '---\napple_note_id:\n---\n# Known\n',
  number: '---\napple_note_id: 0\n---\n# Known\n',
  windows: '# Known\r\n\r\nText\r\n',
} as const;

const at = (root: string, ...args: ReadonlyArray<string>): Step => ({
  ...step('messages', 'link', ...args),
  env: { MANNA_CLI_ROOT: `../alone/${root}` },
});
const says = (each: Step, text: string): Step => ({
  ...each,
  env: { ...each.env, ...saying(text) },
});

const texts: Environment = {
  ...Object.fromEntries(
    Object.entries(ALONE).map(([name, text]) => [`alone/${name}/outputs/messages/m.md`, text]),
  ),
  'alone/broken/outputs/messages/m.md': '---\na: [1\n---\n# Known\n',
  'alone/locked/outputs/messages/m.md': '# Known\n',
  'alone/none/outputs/messages/m.txt': '# Known\n',
};

export const suite = shelfSuite('messages', {
  tied: [],
  texts,
  sessions: [
    {
      name: 'link',
      trees: ['alone'],
      steps: [
        ...Object.keys(ALONE).flatMap((name) => [at(name, '--dry-run'), at(name), at(name)]),
        at('none'),
        at('nowhere'),
        failing(at('broken')),
        says(at('unknown'), '  x-coredata://B/ICNote/p2  '),
        says(at('blank'), 'id'),
        ...refusedForms(['messages', 'link'], []),
        step('messages', 'link', 'extra'),
        { ...at('known'), args: ['messages', 'link', '--dry-run=no'] },
      ],
    },
    {
      name: 'link-refused',
      steps: [{ ...says(at('unknown'), 'Error: Folder not found'), fails: true }],
    },
  ],
});
