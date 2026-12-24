import { step, type Step } from './suite.ts';

/** The flags of a command that takes words, `--json` and `--limit` (`verse`,
 *  `concordance`), in every spelling the CLI reads or refuses, compared byte for
 *  byte. `exact` is a query with one answer, `many` one with several. */
export const flagSteps = (command: string, exact: string, many: string): ReadonlyArray<Step> =>
  [
    ['--help'],
    ['-h', exact],
    ['--bad', '--help'],
    ['-xh'],
    ['--json', ...exact.split(' ')],
    ['--json', 'yes', exact],
    ['--json=on', exact],
    ['--json=1', exact],
    ['--json=n', exact],
    ['--json', 'false', exact],
    ['--no-json', exact],
    ['--json', 'maybe'],
    ['--json='],
    ['--json=x', '--limit', 'x'],
    ['--json', '--json', exact],
    ['--json', '--no-json', exact],
    ['--no-json', 'true', exact],
    ['--no-json=x', exact],
    ['--limit=2', many],
    ['--limit', '-1', many],
    ['--limit', '-2', many, '--json'],
    ['--limit', '+2', many],
    ['--limit', '0002', many],
    ['--limit', '.2e1', many],
    ['--limit', '2.0', many],
    ['--limit', '-0', many],
    ['--limit', '9007199254740991', many],
    ['--limit', '9007199254740992', many],
    ['--limit', '1e400', many],
    ['--limit', '1.5', many],
    ['--limit', '5.', many],
    ['--limit', '0x2', many],
    ['--limit', ' 2 ', many],
    ['--limit', 'Infinity', many],
    ['--limit', 'x', many],
    ['--limit', '', many],
    ['--limit=', many],
    ['--limit=1=2', many],
    ['--limit', '-', many],
    ['--limit', '-x', many],
    ['--limit', 'a\u0007\nb', many],
    [many, '--limit'],
    ['--limit', '--json', many],
    ['--limit', '1', '--limit', '2', many],
    ['--bad'],
    ['--limit', 'x', '--bad'],
    ['--limit', '--bad', '--no-json=x', '-xy=3'],
    ['--limt', '1'],
    ['--jsn'],
    ['--no-jso'],
    ['--jso😀'],
    ['--é', '-é'],
    ['--b\u0007\u007fad'],
    ['-1:3'],
    ['-1e5'],
    ['-'],
    ['--=x'],
    ['--'],
    ['--', '--json'],
    ['--limit', '2', '--', many],
    [exact, '--verbose'],
  ]
    .map((args) => step(command, ...args))
    .concat([
      step('--verbose', command, exact),
      step('--verbose', '--verbose', command, '--bad'),
      step('--verbose', command, '--limit', 'x'),
      step('--verbose', command, '--help'),
    ]);

/** A store that is not there, or is no database. The CLI logs the failure with
 *  the time and its own stack, so only the exit status and a message on stderr
 *  are held (declared-differences.md). */
export const missingStore = (command: string, exact: string): ReadonlyArray<Step> =>
  ['../nothing-here.db', '../bin/say'].map((file) => ({
    args: [command, exact],
    env: { BIBLE_DB_PATH: file },
    usage: true,
  }));
