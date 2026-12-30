import * as BunServices from '@effect/platform-bun/BunServices';
import { Glob } from 'bun';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Path, Schema } from 'effect';
import { firstGroup, group, matches } from './fixtures/doc-anchors.ts';

/** The owner's goal for the project, his words of 30 December 2026 as he wrote them. */
const GOAL =
  '"i\'ll say that the goal for mana is that we want to create a sort of repository or ministry related work. we want to build the whole local corpus so that we can kind of create tools, websites, and anything necessary for ministry. obviously, the foundation is pioneer-based historicist, 7th day adventism, basically"';

/** The project's public sites: the only hosts the page may name. */
const SITES = ['egw.cvr.im', 'firsttheblade.com', 'films.cvr.im'];

const PRIVATE: ReadonlyArray<readonly [string, RegExp]> = [
  ['a machine path', /\/(?:Users|home|private|workspaces|tmp|var)\/[^\s`]*/g],
  ['an IP address', /\b\d{1,3}(?:\.\d{1,3}){3}\b/g],
  ['an email or login', /[\w.+-]+@[\w-]+(?:\.[\w-]+)*/g],
  ['a token', /\b(?:sk|gh[a-z]|github_pat|xox[a-z]|AKIA|AIza)[-_]?[\w-]{16,}|\b[\da-f]{32,}\b/g],
];
const HOST =
  /\blocalhost\b|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|net|org|im|io|dev|app|local|internal|lan)\b/gi;

/** What the page's commands are read against. */
interface Repo {
  /** Each package's scripts by its directory, the root's under `''`. */
  readonly scripts: ReadonlyMap<string, ReadonlySet<string>>;
  readonly subcommands: ReadonlySet<string>;
  /** The corpus files the code opens under `~/.bible`. */
  readonly stores: ReadonlySet<string>;
  readonly has: (path: string) => boolean;
  /** Whether this test's cached task hashes the path, so that its removal runs the test again. */
  readonly hashed: (path: string) => boolean;
}

const SPAN = /`([^`\n]+)`/g;
const COMMAND = /^(?:bun|manna|curl|grep|git|sqlite3) /;
const PATHS = /(?<![\w/.~-])(?:\.\/)?((?:apps|packages|docs|skills|scripts|ergo)\/[^\s'"`;|)]+)/g;

const problemIf = (wrong: boolean, problem: string): ReadonlyArray<string> => {
  if (wrong) return [problem];
  return [];
};

/** The numbered commands at the page's foot: `# C1 …`, then its lines. */
const numbered = (text: string): ReadonlyMap<string, string> =>
  new Map(
    matches(text, /^# (C\d+) .*\n((?:(?!#|```).*\n)+)/gm).map((m) => [group(m, 1), group(m, 2)]),
  );

const commandProblems = (command: string, repo: Repo): ReadonlyArray<string> => {
  const scripts = matches(command, /\bbun run (?:--cwd (\S+) )?([\w:.-]+)/g).map((m) => ({
    name: `script ${group(m, 2)} of ${group(m, 1) || 'the root'}`,
    known: repo.scripts.get(group(m, 1))?.has(group(m, 2)) === true,
  }));
  const files = matches(command, /\bbun (?!run |-e )(\S+)/g).map((m) => ({
    name: `file ${firstGroup(m)}`,
    known: repo.has(firstGroup(m)),
  }));
  const subcommands = matches(command, /(?<![\w/.-])manna (\S+)/g).map((m) => ({
    name: `manna ${firstGroup(m)}`,
    known: repo.subcommands.has(firstGroup(m)),
  }));
  const stores = matches(command, /~\/\.bible\/([\w.-]+)/g).map((m) => ({
    name: `store ${firstGroup(m)}`,
    known: repo.stores.has(firstGroup(m)),
  }));
  const paths = matches(command, PATHS).map((m) => ({
    name: `path ${firstGroup(m)}`,
    known: repo.has(firstGroup(m)),
  }));
  const sites = matches(command, HOST).map(([host]) => ({
    name: `site ${host}`,
    known: SITES.includes(host),
  }));
  const named = [scripts, files, subcommands, stores, paths, sites].flat();
  if (named.length === 0) return [`command names nothing to run or read: ${command.trim()}`];
  return named.filter((each) => !each.known).map((each) => `no ${each.name}`);
};

/** Each row of the tables whose first column is headed Outcome, as its cells. */
const outcomeRows = (text: string): ReadonlyArray<ReadonlyArray<string>> =>
  matches(text, /^\| Outcome .*\n\|[ :|-]+\|\n((?:\|.*\n)+)/gm).flatMap((table) =>
    firstGroup(table)
      .trimEnd()
      .split('\n')
      .map((row) => row.split('|').slice(1, -1)),
  );

const rowProblems = (cells: ReadonlyArray<string>, commands: ReadonlyMap<string, string>) => {
  const [outcome = '', measure = ''] = cells;
  const byNumber = matches(measure, /\[(C\d+)\]/g).some((m) => commands.has(firstGroup(m)));
  const spelled = matches(measure, SPAN).some((m) => COMMAND.test(firstGroup(m)));
  if (byNumber || spelled) return [];
  return [`outcome names no command: ${outcome.trim()}`];
};

const goalsProblems = (text: string, repo: Repo): ReadonlyArray<string> => {
  const commands = numbered(text);
  const rows = outcomeRows(text);
  const opening = text.split('\n').find((line) => line.startsWith('> ')) ?? '';
  const spelled = matches(text, SPAN)
    .map(firstGroup)
    .filter((span) => COMMAND.test(span));
  const problems = [
    ...problemIf(opening !== `> ${GOAL}`, 'the goal line is not his words'),
    ...problemIf(rows.length === 0, 'no outcome'),
    ...rows.flatMap((row) => rowProblems(row, commands)),
    ...[...commands.values(), ...spelled].flatMap((command) => commandProblems(command, repo)),
    ...matches(text, /\[(C\d+)\]/g)
      .map(firstGroup)
      .filter((id) => !commands.has(id))
      .map((id) => `no command ${id}`),
    ...[...commands.keys()]
      .filter((id) => !text.includes(`[${id}]`))
      .map((id) => `nothing cites ${id}`),
    ...matches(text, PATHS)
      .map(firstGroup)
      .flatMap((path) => [
        ...problemIf(!repo.has(path), `no path ${path}`),
        ...problemIf(!repo.hashed(path), `turbo.json's test:engine does not hash ${path}`),
      ]),
    ...PRIVATE.flatMap(([what, pattern]) =>
      matches(text, pattern).map(([found]) => `${what}: ${found}`),
    ),
    ...matches(text, HOST)
      .filter(([host]) => !SITES.includes(host))
      .map(([host]) => `a host: ${host}`),
  ];
  return [...new Set(problems)];
};

const Scripts = Schema.fromJsonString(
  Schema.Struct({
    scripts: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  }),
);
const Turbo = Schema.fromJsonString(
  Schema.Struct({
    tasks: Schema.Struct({
      'test:engine': Schema.Struct({ inputs: Schema.Array(Schema.String) }),
    }),
  }),
);

const readRepo = Effect.fn('goals.readRepo')(function* (root: string) {
  const fs = yield* FileSystem.FileSystem;
  const read = (file: string) => fs.readFileString(`${root}/${file}`);
  const listed = (pattern: string) =>
    Array.from(new Glob(pattern).scanSync({ cwd: root, onlyFiles: false }));
  const manifests = ['package.json', ...listed('{apps,packages}/*/package.json')];
  const scripts = yield* Effect.forEach(manifests, (file) =>
    read(file).pipe(
      Effect.flatMap(Schema.decodeEffect(Scripts)),
      Effect.map(
        (manifest) =>
          [
            file.replace(/\/?package\.json$/, ''),
            new Set(Object.keys(manifest.scripts ?? {})),
          ] as const,
      ),
    ),
  );
  const help = yield* read('packages/cli/src/commands/root.ts');
  const listing = help.slice(help.indexOf('\nCommands:\n'), help.indexOf("\nRun 'manna "));
  const openers = yield* Effect.forEach(
    ['packages/core/src/find/build-bun.ts', 'packages/cli/src/commands/egw/search-layer.ts'],
    read,
  );
  const { tasks } = yield* read('packages/film/turbo.json').pipe(
    Effect.flatMap(Schema.decodeEffect(Turbo)),
  );
  const inputs = tasks['test:engine'].inputs
    .filter((input) => input.startsWith('$TURBO_ROOT$/'))
    .map((input) => input.slice('$TURBO_ROOT$/'.length));
  const repo: Repo = {
    scripts: new Map(scripts),
    subcommands: new Set(matches(listing, /^ {2}([a-z-]+) {2,}\S/gm).map(firstGroup)),
    stores: new Set(matches(openers.join('\n'), /['/]([\w-]+\.(?:db|bvi))['`]/g).map(firstGroup)),
    has: (path) => listed(path.replace(/\/$/, '')).length > 0,
    hashed: (path) => {
      const bare = path.replace(/\/$/, '');
      return inputs.some(
        (input) =>
          input === bare ||
          input.startsWith(`${bare}/`) ||
          new Glob(input).match(bare) ||
          new Glob(input).match(`${bare}/package.json`),
      );
    },
  };
  return repo;
});

const root = Effect.map(Path.Path, (path) => path.join(import.meta.dir, '..', '..', '..'));

describe('GOALS.md', () => {
  it.effect.layer(BunServices.layer)(
    'opens with the owner’s words, gives every outcome a command that exists, and names nothing private',
    () =>
      Effect.gen(function* () {
        const at = yield* root;
        const text = yield* (yield* FileSystem.FileSystem).readFileString(`${at}/GOALS.md`);
        expect(goalsProblems(text, yield* readRepo(at))).toEqual([]);
      }),
  );

  it.effect.layer(BunServices.layer)('is refused for each way it can go wrong', () =>
    Effect.gen(function* () {
      const repo = yield* readRepo(yield* root);
      const table = (measure: string) =>
        `> ${GOAL}\n\n| Outcome | Measure |\n| --- | --- |\n| It holds | ${measure} |\n`;
      const sound = table('`bun run gate`');
      expect(goalsProblems(sound, repo)).toEqual([]);
      expect(goalsProblems(sound.replace('mana', 'manna'), repo)).toEqual([
        'the goal line is not his words',
      ]);
      expect(goalsProblems(table('a reader looks'), repo)).toEqual([
        'outcome names no command: It holds',
      ]);
      expect(goalsProblems(table('[C9]'), repo)).toEqual([
        'outcome names no command: It holds',
        'no command C9',
      ]);
      const refused = (command: string) => goalsProblems(table(`\`${command}\``), repo);
      expect(refused('bun run gait')).toEqual(['no script gait of the root']);
      expect(refused('bun run --cwd apps/course gate')).toEqual(['no script gate of apps/course']);
      expect(refused('manna chek')).toEqual(['no manna chek']);
      expect(refused('sqlite3 ~/.bible/none.db')).toEqual(['no store none.db']);
      expect(refused('grep -c x')).toEqual(['command names nothing to run or read: grep -c x']);
      expect(refused('bun docs/none.ts')).toEqual([
        'no file docs/none.ts',
        'no path docs/none.ts',
        "turbo.json's test:engine does not hash docs/none.ts",
      ]);
      const leak = (words: string) => goalsProblems(`${sound}\n${words}\n`, repo);
      expect(leak('/Users/someone/x')).toEqual(['a machine path: /Users/someone/x']);
      expect(leak('10.0.0.1')).toEqual(['an IP address: 10.0.0.1']);
      expect(leak('mac.local')).toEqual(['a host: mac.local']);
      expect(leak('me@box')).toEqual(['an email or login: me@box']);
      expect(leak(`ghp_${'a1'.repeat(10)}`)).toEqual([`a token: ghp_${'a1'.repeat(10)}`]);
    }),
  );
});
