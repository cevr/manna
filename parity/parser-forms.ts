import { step, type Step } from './suite.ts';

/** The spellings of a command's `--json` that the CLI reads or refuses.
 *  `words` name the command and `operands` is a use of it. */
export const jsonForms = (
  words: ReadonlyArray<string>,
  operands: ReadonlyArray<string>,
): ReadonlyArray<Step> =>
  [
    ['--json', ...operands],
    [...operands, '--json'],
    ['--json', 'yes', ...operands],
    ['--json=on', ...operands],
    ['--json=n', ...operands],
    ['--json', 'false', ...operands],
    ['--no-json', ...operands],
    ['--json=maybe', ...operands],
    ['--json=', ...operands],
    ['--json', '--json', ...operands],
    ['--json', '--no-json', ...operands],
    ['--no-json', 'true', ...operands],
    ['--no-json=x', ...operands],
  ].map((args) => step(...words, ...args));

/** Help, flags no command has, and the root's `--verbose` before the command. */
export const refusedForms = (
  words: ReadonlyArray<string>,
  operands: ReadonlyArray<string>,
): ReadonlyArray<Step> =>
  [
    ['--help'],
    ['-h', ...operands],
    [...operands, '--help'],
    ['--bad', '--help'],
    ['--bad', ...operands],
    ['--jsn', ...operands],
    ['--jsn=1', '-x', ...operands],
    ['-xy', ...operands],
    [...operands, '--limt', '3'],
    ['--b\u0007ad', '--json='],
    ['-1e5'],
    ['--', '--json'],
    ['--json', 'false', '--', ...operands],
  ]
    .map((args) => step(...words, ...args))
    .concat([
      step('--verbose', ...words, ...operands),
      step('--verbose', ...words, '--bad'),
      step('--verbose', ...words, '--help'),
    ]);

/** The texts an integer flag or argument reads or refuses. */
export const INTEGERS = [
  '0',
  '-0',
  '+2',
  '0002',
  '.2e1',
  '2.0',
  '1e1',
  '-1',
  '1.5',
  'x',
  '',
  ' 2',
  '0x2',
  'Infinity',
  '9007199254740991',
  '9007199254740992',
  '1e400',
] as const;

/** A store that is not there, or is no database: the CLI logs the failure with
 *  the time and its own stack, so only the exit status and a message on stderr
 *  are held (declared-differences.md). */
export const brokenStore = (
  variable: string,
  ...args: ReadonlyArray<string>
): ReadonlyArray<Step> =>
  ['../nothing-here.db', '../bin/say'].map((file) => ({
    args,
    env: { [variable]: file },
    usage: true,
  }));
