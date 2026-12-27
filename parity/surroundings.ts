#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { binaryFlag } from './flags.ts';
import { shell } from './installed-world.ts';
import { execute } from './process.ts';
import { generator, step, type Environment, type Suite, suiteNamed, type World } from './suite.ts';
import { root, worldFor } from './world.ts';

/** The command took its surroundings otherwise than the TypeScript CLI does. */
class SurroundingsDiffer extends Schema.TaggedError<SurroundingsDiffer>()('SurroundingsDiffer', {
  broken: Schema.Array(Schema.String),
}) {
  override get message() {
    return [...this.broken, `SURROUNDINGS EXIT: 1 (${this.broken.length} broken)`].join('\n');
  }
}

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

interface Programs {
  readonly ergo: string;
  readonly typescript: string;
}

/** An `osascript` that keeps the whole environment it was given. */
const KEEPER = `#!/usr/bin/perl
open my $f, '>', "$ENV{HOME}/given";
print $f map { "$_=$ENV{$_}\\0\\n" } sort keys %ENV;
`;

const NAMES = [
  'A',
  'B',
  'C',
  'HAS',
  'EMPTY',
  'A.b-c',
  '_x1',
  '9',
  'export',
  'é',
  'A B',
  '',
] as const;
const BEFORE = ['', '', '', 'export ', 'export\t', ' export  ', '  ', '#', '\t'] as const;
const SIGNS = ['=', '=', '=', '= ', ' = ', ': ', ':', ' :\t', '=\n', ' '] as const;
const AFTER = ['', '', '', '   ', ' # a note', '#note', ' more'] as const;
const ENDS = ['\n', '\n', '\n', '\r\n', '\r', '\n\n', ' \n\t\n'] as const;
/** What a value holds, inside quotes or bare. */
const TEXTS = [
  '',
  'x',
  '/a b/c.db',
  ' spaced ',
  'one # two',
  'é≠"\u{1f600}',
  "it's",
  'a\\nb\\rc\\td\\\\e',
  'two\nlines',
  'two\r\nlines\rthree',
  '$HAS',
  '$A',
  '$C/$B$NONE.',
  '${HAS}/${NONE}',
  '${NONE:-other}',
  '${NONE:-${HAS}${B:-$A}}!',
  '${EMPTY:-full}',
  '${HAS:+x}${A',
  '\\$HAS \\${A}',
  '$ $$ 5$',
  '\\"\\\'\\`',
  'B=1',
] as const;
const QUOTES = ['', '', '"', "'", '`'] as const;
/** The files that a mode reads, and one that none does. */
const FILES = [
  '.env',
  '.env.local',
  '.env.development',
  '.env.development.local',
  '.env.production',
  '.env.production.local',
  '.env.test',
  '.env.test.local',
  '.env.other',
] as const;
const MODES: Arr.NonEmptyReadonlyArray<Environment> = [
  {},
  {},
  { NODE_ENV: 'production' },
  { NODE_ENV: 'test' },
  { NODE_ENV: 'other' },
  { BUN_ENV: 'production', NODE_ENV: 'test' },
  { BUN_ENV: '', NODE_ENV: 'production' },
];

interface Case {
  readonly env: Environment;
  readonly files: Environment;
}

const CASES = 30;

const casesOf = (seed: number): ReadonlyArray<Case> => {
  const { next, pick } = generator(seed);
  const line = () => {
    const quote = pick(...QUOTES);
    const value = `${quote}${pick(...TEXTS)}${pick(quote, quote, quote, quote, '')}`;
    return `${pick(...BEFORE)}${pick(...NAMES)}${pick(...SIGNS)}${value}${pick(...AFTER)}${pick(...ENDS)}`;
  };
  const textOf = () =>
    pick('', '', '', '\uFEFF') + Arr.join(Arr.makeBy(3 + (next() % 8), line), '');
  return Arr.makeBy(CASES, () => ({
    env: { HAS: 'here', EMPTY: '', ...pick(...MODES) },
    files: Object.fromEntries(
      FILES.filter((name) => name === '.env' || next() % 3 === 0).map((name) => [name, textOf()]),
    ),
  }));
};

/** What stands in the way of a file, as lines of the shell. */
const ODD = [
  'printf A=1 >.env; chmod 000 .env',
  'mkdir .env; printf A=1 >.env.local',
  'mkfifo .env',
  'printf A=1 >real; ln -s real .env',
  'ln -s nowhere .env; printf A=1 >.env.local',
  ': >.env',
];

/** The variables that name a store, each with a line that reads it. */
const STORES = [
  { name: 'BIBLE_DB_PATH', file: 'bible.db', args: ['verse', 'john', '3:16'] },
  { name: 'EGW_PARAGRAPH_DB', file: 'egw-paragraphs.db', args: ['egw', 'lookup', 'DA 25.2'] },
  { name: 'HYMNAL_DB_PATH', file: 'hymnal.db', args: ['hymns', 'get', '100'] },
  { name: 'WEBSTER_DB_PATH', file: 'webster.db', args: ['webster', 'grace'] },
  { name: 'BIBLE_DATA_DIR', file: '', args: ['ties', 'john', '3:16'] },
];

const HOME = [
  'bible.db',
  'egw-paragraphs.db',
  'hymnal.db',
  'webster.db',
  'find-verses.db',
  'find-pioneer.db',
];

/** Law 1: the `.env` files of the working folder say to both programs the same:
 *  every variable that a program they start is given, and which store is read. */
const dotenv = Effect.fn('dotenv')(function* ({ ergo, typescript }: Programs, seed: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const suite: Suite = { stores: {}, home: HOME, mutants: [], sessions: () => [] };
  const world = yield* worldFor(suite);
  const work = path.join(world.dir, 'work');
  const given = path.join(world.dir, 'home/given');
  yield* fs.writeFileString(path.join(world.dir, 'bin/osascript'), KEEPER, { mode: 0o755 });
  const clear = shell('chmod -R u+rwx "$1" && /bin/rm -r "$1" && mkdir "$1"', [work]);
  const heard = Effect.fn('heard')(function* (program: string, env: Environment) {
    yield* fs.writeFileString(given, '');
    const { out, err, code } = yield* execute([program], { args: ['notes', 'list'], env }, world);
    return encodeJson({ out, err, code, given: yield* fs.readFileString(given) });
  });
  const same = Effect.fn('same')(function* (what: string, env: Environment) {
    const [original, ported] = [yield* heard(typescript, env), yield* heard(ergo, env)];
    if (original === ported) return [];
    return [`dotenv ${what}\n  typescript ${original}\n  ergo       ${ported}`];
  });
  const generated = yield* Effect.forEach(casesOf(seed), ({ env, files }, at) =>
    Effect.gen(function* () {
      yield* clear;
      yield* Effect.forEach(Object.entries(files), ([name, text]) =>
        fs.writeFileString(path.join(work, name), text),
      );
      return yield* same(`${seed}#${at} ${encodeJson({ env, files })}`, env);
    }),
  );
  const odd = yield* Effect.forEach(ODD, (line) =>
    Effect.gen(function* () {
      yield* clear;
      yield* shell(`cd "$1" && { ${line}; }`, [work]);
      return yield* same(line, {});
    }),
  );
  yield* fs.rename(path.join(world.dir, 'home/.bible'), path.join(world.dir, 'else'));
  const stores = yield* Effect.forEach(STORES, ({ name, file, args }) =>
    Effect.gen(function* () {
      yield* clear;
      yield* fs.writeFileString(
        path.join(work, '.env'),
        `export ${name}="${path.join(world.dir, 'else', file)}" # moved\n`,
      );
      const original = yield* execute([typescript], step(...args), world);
      const ported = yield* execute([ergo], step(...args), world);
      if (original.code === 0 && encodeJson(original) === encodeJson(ported)) return [];
      return [`dotenv ${name}\n  ${encodeJson(original)}\n  ${encodeJson(ported)}`.slice(0, 900)];
    }),
  );
  const all = [...generated, ...odd, ...stores];
  const broken = all.flat();
  yield* Console.log(`dotenv ${seed}: ${all.length - broken.length} of ${all.length} equal`);
  return broken;
}, Effect.scoped);

/** Ways that the TypeScript binary is not there to say where documents are kept. */
const GONE = [
  { how: 'absent', line: ':' },
  { how: 'dangling', line: 'ln -s "$1/nowhere/bin/manna" "$2"' },
  { how: 'not executable', line: 'printf x >"$1/cli/bin/plain" && ln -s "$1/cli/bin/plain" "$2"' },
  { how: 'a folder', line: 'mkdir "$2"' },
  { how: 'a link to a folder', line: 'ln -s "$1/cli/bin" "$2"' },
];

/** The lines that need the folder of the documents. */
const NEED = [
  ['sabbath-school', 'fetch', '-y', '2025', '-q', '4', '-w', '2'],
  ['sabbath-school', 'fetch', '-y', '2025', '-q', '4', '-w', '2', '--json'],
  ['sabbath-school', 'export', '-y', '2025', '-q', '4', '-w', '2'],
  ['messages', 'list'],
  ['messages', 'list', '--json'],
  ['messages', 'link'],
  ['studies', 'list'],
  ['readings', 'list'],
];

/** One that does not. */
const FREE = ['messages', 'export', '-f', 'a.md'];

/** Law 2: with no TypeScript binary beside the installed one, a line that needs the
 *  folder of the documents says so with status 1, and nothing is written anywhere. */
const folder = Effect.fn('folder')(function* ({ ergo, typescript }: Programs) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const suite = yield* suiteNamed('sabbath-school');
  const { dir, env } = yield* worldFor(suite);
  const { MANNA_CLI_ROOT: _root, BUN_OPTIONS: _options, ...rest } = env;
  const world: World = { dir, env: rest };
  const place = path.join(dir, 'prefix/bin');
  yield* shell(
    'mkdir -p "$1" "$2/cli/bin" && cp "$3" "$1/manna" && printf "# A\\n\\nb\\n" >"$2/work/a.md"',
    [place, dir, ergo],
  );
  const program = path.join(place, 'manna');
  const beside = path.join(place, 'manna-ts');
  const state = shell('cd "$1" && find . -exec stat -f "%N %HT %z %m" {} + | sort', [dir]);
  const broken: string[] = [];
  let lines = 0;
  const holds = (what: string, held: boolean) => {
    lines += 1;
    if (!held) broken.push(`folder ${what}`);
  };
  for (const { how, line } of GONE) {
    yield* shell(line, [dir, beside]);
    const before = yield* state;
    for (const args of NEED) {
      const { out, err, code } = yield* execute([program], step(...args), world);
      const said = `${how}: ${args.join(' ')}: ${encodeJson({ out, err, code })}`;
      const words =
        /^manna: the TypeScript manna, whose folder keeps the documents, (?:is missing|is a folder|may not be run): .+\n$/;
      holds(said.slice(0, 400), code === 1 && out === '' && words.test(err));
      holds(`${how}: ${args.join(' ')} wrote something`, (yield* state) === before);
    }
    const { code, err } = yield* execute([program], step(...FREE), world);
    holds(`${how}: ${FREE.join(' ')}: exit ${code} ${err}`, code === 0);
    yield* fs.remove(beside, { recursive: true, force: true });
    yield* shell('printf "# A\\n\\nb\\n" >"$1/work/a.md"', [dir]);
  }
  yield* shell('cp -c "$3" "$1/cli/bin/manna" && ln -s "$1/cli/bin/manna" "$2"', [
    dir,
    beside,
    typescript,
  ]);
  const { code, err } = yield* execute([program], step(...(NEED[0] ?? [])), world);
  const kept = yield* fs.exists(path.join(dir, 'cli/outputs/sabbath-school/pdfs'));
  holds(`beside its binary: exit ${code} ${err}`, code === 0 && kept);
  yield* Console.log(`folder: ${lines - broken.length} of ${lines} held`);
  return broken;
}, Effect.scoped);

const LAWS = ['dotenv', 'folder'] as const;

const judge = Effect.fn('judge')(function* (input: {
  readonly law: ReadonlyArray<(typeof LAWS)[number]>;
  readonly binary: string;
  readonly seed: Option.Option<number>;
}) {
  const path = yield* Path.Path;
  const programs = {
    ergo: path.resolve(input.binary),
    typescript: path.join(yield* root, 'packages/cli/bin/manna'),
  };
  const wanted = (law: (typeof LAWS)[number]) => input.law.length === 0 || input.law.includes(law);
  const seeds = Option.match(input.seed, { onNone: () => [42, 7], onSome: Arr.of });
  const broken: string[] = [];
  if (wanted('folder')) broken.push(...(yield* folder(programs)));
  if (wanted('dotenv')) {
    for (const seed of seeds) broken.push(...(yield* dotenv(programs, seed)));
  }
  if (broken.length > 0) return yield* SurroundingsDiffer.make({ broken });
  yield* Console.log('SURROUNDINGS EXIT: 0');
});

const law = Flag.Literals('law', LAWS).pipe(
  Flag.withDescription('Only this law; both without it'),
  Flag.atLeast(0),
);
const seed = Flag.Int('seed').pipe(Flag.withDescription('Only this seed'), Flag.optional);

Command.make('surroundings', { law, binary: binaryFlag, seed }, judge).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
