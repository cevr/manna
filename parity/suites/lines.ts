import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
} from '../suite.ts';

/** Every command that has commands of its own, with them. */
const GROUPS = {
  egw: [
    ...['add', 'books', 'catalog', 'commentary', 'daemon', 'download', 'lookup', 'relink'],
    ...['remove', 'report', 'search', 'study', 'sync', 'vectors'],
  ],
  handbook: ['save'],
  hymns: ['categories', 'category', 'get', 'search'],
  messages: ['delete', 'export', 'link', 'list', 'sync'],
  notes: ['export', 'list', 'organize'],
  readings: ['delete', 'export', 'list', 'sync'],
  'sabbath-school': ['delete', 'export', 'fetch', 'sync'],
  slides: ['build', 'insert', 'interleave', 'list', 'move', 'swap'],
  studies: ['delete', 'export', 'list', 'sync'],
  study: ['strongs', 'verse'],
  topics: ['status', 'update'],
  webster: ['search'],
  wiki: ['lookup', 'matches', 'topic', 'topics'],
} satisfies Readonly<Record<string, ReadonlyArray<string>>>;
const ALONE = ['concordance', 'verse', 'find', 'ties', 'check', 'export', 'init', 'sync'];

/** Every path of words that names a command. */
const PATHS: ReadonlyArray<ReadonlyArray<string>> = [
  [],
  ...ALONE.map((name) => [name]),
  ...Object.entries(GROUPS).flatMap(([name, own]) => [[name], ...own.map((word) => [name, word])]),
];

const SHELLS = ['bash', 'zsh', 'fish', 'sh', 'powershell', 'pwsh'];

/** Lines that the whole command line answers, before any command does. */
const ROOT: ReadonlyArray<ReadonlyArray<string>> = [
  ['--no-help', 'true'],
  ['--help=maybe', 'verse'],
  ['--help', '--help'],
  ['--version', '--help'],
  ['--completions'],
  ['--completions', 'x'],
  ['--completions', 'bash', '--completions', 'zsh'],
  ['--log-level', 'nope', 'verse', 'John 3:16'],
  ['verse', '--limit', 'x', '--log-level', 'nope'],
  ['-hv'],
  ['-v=x'],
  ['--verbose', '--verbose'],
  ['--verbose=x'],
  ['--no-verbose'],
  ['--', 'verse'],
  ['nope', '--foo'],
  ['vers'],
  ['--log-level', 'debug'],
  ['--log-level'],
  ['--no-help=x', '--log-level', '--foo', 'nope'],
  ['--no-wizard', 'true'],
  ['--help', 'yes', 'egw', 'books'],
  ['--verbos'],
  ['--help'],
  ['egw', '--help'],
  ['find', '--help'],
  ['ties', '--help'],
  ['slides', 'insert', '--help'],
  ['wiki', 'lookup', '-h'],
  ['egw', 'vectors', '--help'],
  ['egw', 'report', '--help'],
  ['study', 'verse', '--help'],
  ['study', '--nope'],
  ['hymns'],
  ['notes'],
  ['sabbath-school', 'fetch', '-h'],
  ['topics', 'update', '-h'],
  ['topics', 'nope'],
  ['webster', 'search'],
  ['', 'x'],
  ['-'],
  ['-5'],
  ['--=x'],
];

/** The ways in which an answer's colours are asked for or refused. */
const INKS: ReadonlyArray<Environment> = [
  {},
  { NO_COLOR: '', FORCE_COLOR: '1' },
  { NO_COLOR: '', FORCE_COLOR: 'False' },
  { NO_COLOR: '1', FORCE_COLOR: '1' },
  { NO_COLOR: '', TERM: 'xterm-256color' },
];

const session = (name: string, steps: ReadonlyArray<Step>): Session => ({ name, steps });

/** The lines that no command answers: the help of each, what the root refuses,
 *  the version, the scripts for a shell, and the two lines that stay the
 *  TypeScript CLI's own, as far as they go without the network. */
export const suite: Suite = {
  stores: {},
  files: {},
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  sessions: (seed) => {
    const g = generator(seed);
    const word = () =>
      g.pick(
        ...['--help', '-h', '--version', '-v', '--verbose', '--no-verbose', '--log-level', 'debug'],
        ...['--json', '--jsn', '--limit', '3', 'x', '--', '-', '-xh', '--help=no', '--verbose=1'],
        ...['--log-level=none', '--log-level=x', '--completions', 'zsh', '', 'é', '--=x', 'nope'],
      );
    return [
      session(
        'version',
        [['--version'], ['-v'], ['verse', '--version'], ['--version', 'nope']].map((args) => ({
          args,
        })),
      ),
      session(
        'completions',
        SHELLS.map((shell) => step('--completions', shell)),
      ),
      ...INKS.map((env, i) =>
        session(
          `root-${i}`,
          ROOT.map((args) => ({ args, env })),
        ),
      ),
      ...INKS.slice(0, 2).map((env, i) =>
        session(
          `help-${i}`,
          PATHS.map((path) => ({ args: [...path, '--help'], env })),
        ),
      ),
      session(
        'refused',
        PATHS.flatMap((path) => [step(...path, '--nope'), step(...path, '--no-help=x', '-q=1')]),
      ),
      ...[0, 1, 2, 3].map((i) =>
        session(
          `seed-${seed}-${i}`,
          Array.from({ length: 30 }, () => ({
            args: [
              ...Array.from({ length: g.next() % 2 }, word),
              ...(PATHS[g.next() % PATHS.length] ?? []),
              ...Array.from({ length: g.next() % 4 }, word),
              g.pick('--help', '--nope', '--version', '--log-level=loud', '--completions=fish'),
            ],
            env: INKS[g.next() % INKS.length] ?? {},
          })),
        ),
      ),
    ];
  },
};
