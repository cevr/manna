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

/** Each kind of private name, by the forms it can be told by; `~/.bible/<store>` is the one home path let through, and only a store the code opens is known. */
const PRIVATE: ReadonlyArray<readonly [string, RegExp]> = [
  [
    'a machine path',
    /\/(?:Users|home|private|workspaces|tmp|var|opt|Volumes)\/[^\s`'"]*|(?<![\w.~:/<>})*-])\/(?!dev\/null\b)[A-Za-z][^\s`'"]*/g,
  ],
  ['a home path', /(?:~[\w-]*|\$HOME|\$\{HOME\})\/(?!\.bible\/[\w-]+\.\w)[^\s`'"]*/g],
  ['an IP address', /\b\d{1,3}(?:\.\d{1,3}){3}\b/g],
  [
    'an IP address',
    /(?<![\w:])(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?=[\da-f:]*::)(?=:*[\da-f])[\da-f:]+)(?![\w:])/gi,
  ],
  ['an email or login', /[\w.+-]+@[\w-]+(?:\.[\w-]+)*/g],
  ['a token', /\b(?:sk|gh[a-z]|github_pat|xox[a-z]|AKIA|AIza)[-_]?[\w-]{16,}|\b[\da-f]{32,}\b/g],
  ['a machine name', /\b(?:[a-z\d]+-)+(?:workbox|devbox|macbook|imac|mbp)\b[\w-]*/gi],
  ['a machine name', /\b(?:ssh|mosh|scp|rsync) +\S+|\bhttps?:\/\/[a-z][\w-]*(?![\w.-])/gi],
];
const HOST =
  /\blocalhost\b|\b[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|net|org|im|io|dev|app|local|internal|lan)\b/gi;

/** What the page's commands are read against. */
interface Repo {
  /** Each package's scripts by its directory, the root's under `''`. */
  readonly scripts: ReadonlyMap<string, ReadonlySet<string>>;
  /** Each package a manifest declares, so one `bunx` can run. */
  readonly dependencies: ReadonlySet<string>;
  readonly subcommands: ReadonlySet<string>;
  /** The corpus files the code opens under `~/.bible`. */
  readonly stores: ReadonlySet<string>;
  readonly has: (path: string) => boolean;
  /** Whether this test's cached task hashes the path, so that its removal runs the test again. */
  readonly hashed: (path: string) => boolean;
}

const SPAN = /`([^`\n]+)`/g;
/** The programs a command may start or pipe into. */
const TOOLS = new Set(
  'bun bunx manna cd curl echo git grep jq ls od perl sqlite3 xargs'.split(' '),
);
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

/** The first word of each program a command line runs, its quoted arguments apart. */
const programs = (command: string): ReadonlyArray<string> =>
  command
    .replace(/'[^']*'|"[^"]*"/g, "''")
    .split(/&&|[|;&()\n]/)
    .map((part) =>
      part
        .trim()
        .replace(/^do\s+/, '')
        .replace(/^xargs(?:\s+-\S+)*\s+/, ''),
    )
    .filter((part) => part !== '' && !/^(?:for\s|done$)/.test(part))
    .map((part) => part.replace(/\s[^]*$/, ''));

const commandProblems = (command: string, repo: Repo): ReadonlyArray<string> => {
  const scripts = matches(command, /\bbun run (?:--cwd (\S+) )?([\w:.-]+)/g).map((m) => ({
    name: `script ${group(m, 2)} of ${group(m, 1) || 'the root'}`,
    known: repo.scripts.get(group(m, 1))?.has(group(m, 2)) === true,
  }));
  const files = matches(command, /(?<![\w-])bun (?!run |-e |x )(\S+)/g).map((m) => ({
    name: `file ${firstGroup(m)}`,
    known: repo.has(firstGroup(m)),
  }));
  const packages = matches(command, /\b(?:bunx|bun x)(?:\s+-\S+)*\s+((?:@[\w.-]+\/)?[\w.-]+)/g).map(
    (m) => ({
      name: `dependency ${firstGroup(m)}`,
      known: repo.dependencies.has(firstGroup(m)),
    }),
  );
  const subcommands = matches(command, /(?<![\w/.-])manna (\S+)/g).map((m) => ({
    name: `manna ${firstGroup(m)}`,
    known: repo.subcommands.has(firstGroup(m)),
  }));
  const stores = matches(command, /(?:~|\$HOME)\/\.bible\/([\w.-]+)/g).map((m) => ({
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
  const named = [scripts, files, packages, subcommands, stores, paths, sites].flat();
  return [
    ...programs(command)
      .filter((program) => !TOOLS.has(program))
      .map((program) => `no tool ${program}`),
    ...problemIf(named.length === 0, `command names nothing to run or read: ${command.trim()}`),
    ...named.filter((each) => !each.known).map((each) => `no ${each.name}`),
  ];
};

/** A code span of more than one word is a command, whichever cell or sentence it stands in. */
const isCommand = (span: string) => /\s/.test(span.trim());

/** What a span of one word names: a path, a program, a script, a commit or a numbered command. */
const wordProblems = (word: string, repo: Repo): ReadonlyArray<string> => {
  if (repo.has(word)) {
    return problemIf(!repo.hashed(word), `turbo.json's test:engine does not hash ${word}`);
  }
  const known =
    TOOLS.has(word) ||
    [...repo.scripts.values()].some((names) => names.has(word)) ||
    /^(?:[\da-f]{7,12}|\[C\d+\])$/.test(word);
  return problemIf(!known, `names nothing here: ${word}`);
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
  const spelled = matches(measure, SPAN).some((m) => isCommand(firstGroup(m)));
  if (byNumber || spelled) return [];
  return [`outcome names no command: ${outcome.trim()}`];
};

const goalsProblems = (text: string, repo: Repo): ReadonlyArray<string> => {
  const commands = numbered(text);
  const rows = outcomeRows(text);
  const opening = text.split('\n').find((line) => line.startsWith('> ')) ?? '';
  const spans = matches(text, SPAN).map(firstGroup);
  const spelled = spans.filter(isCommand);
  const problems = [
    ...problemIf(opening !== `> ${GOAL}`, 'the goal line is not his words'),
    ...problemIf(rows.length === 0, 'no outcome'),
    ...rows.flatMap((row) => rowProblems(row, commands)),
    ...[...commands.values(), ...spelled].flatMap((command) => commandProblems(command, repo)),
    ...spans.filter((span) => !isCommand(span)).flatMap((word) => wordProblems(word, repo)),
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

const Manifest = Schema.fromJsonString(
  Schema.Struct({
    scripts: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    dependencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    devDependencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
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
  const packages = yield* Effect.forEach(manifests, (file) =>
    read(file).pipe(
      Effect.flatMap(Schema.decodeEffect(Manifest)),
      Effect.map((manifest) => ({
        at: file.replace(/\/?package\.json$/, ''),
        scripts: new Set(Object.keys(manifest.scripts ?? {})),
        dependencies: Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }),
      })),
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
    scripts: new Map(packages.map((each) => [each.at, each.scripts] as const)),
    dependencies: new Set(packages.flatMap((each) => each.dependencies)),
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

/** A page's parts, each sound unless a case plants its own. */
interface Parts {
  readonly goal?: string;
  readonly measure?: string;
  readonly guard?: string;
  readonly foot?: string;
  readonly prose?: string;
}

const page = ({
  goal = GOAL,
  measure = '[C1]',
  guard = '`bun run --cwd packages/film typecheck`',
  foot = "sqlite3 ~/.bible/find-pioneer.db 'select 1' | grep -c 1",
  prose = 'Its 1843/1844 chart, Daniel 8:14, https://egw.cvr.im, `bunx oxlint GOALS.md`.',
}: Parts) =>
  `> ${goal}\n\n${prose}\n\n| Outcome | Measure | Guard |\n| --- | --- | --- |\n| It holds | ${measure} | ${guard} |\n\n# C1 what it reads\n${foot}\n`;

/** Each thing the page is held to, broken once: what is planted, then every problem it must be refused with. */
const PLANTED: ReadonlyArray<readonly [Parts, ...ReadonlyArray<string>]> = [
  [{ goal: GOAL.replace('mana', 'manna') }, 'the goal line is not his words'],
  [{ goal: GOAL.replace("i'll", "I'll") }, 'the goal line is not his words'],
  [{ goal: GOAL.replace("'", '’') }, 'the goal line is not his words'],
  [{ measure: 'a reader looks' }, 'outcome names no command: It holds', 'nothing cites C1'],
  [{ measure: '`GOALS.md`' }, 'outcome names no command: It holds', 'nothing cites C1'],
  [{ measure: '[C9]' }, 'outcome names no command: It holds', 'no command C9', 'nothing cites C1'],
  [{ guard: '[C9]' }, 'no command C9'],
  [{ guard: '`bun run gait`' }, 'no script gait of the root'],
  [{ guard: '`bun run --cwd apps/course gate`' }, 'no script gate of apps/course'],
  [
    { guard: '`bun docs/none.ts`' },
    'no file docs/none.ts',
    'no path docs/none.ts',
    "turbo.json's test:engine does not hash docs/none.ts",
  ],
  [{ guard: '`bunx nope-tool`' }, 'no dependency nope-tool'],
  [{ guard: '`bunx --bun @nope/tool x`' }, 'no dependency @nope/tool'],
  [{ guard: '`bun x nope-tool`' }, 'no dependency nope-tool'],
  [
    { guard: '`npx oxlint GOALS.md`' },
    'no tool npx',
    'command names nothing to run or read: npx oxlint GOALS.md',
  ],
  [{ guard: '`manna chek`' }, 'no manna chek'],
  [{ guard: '`grep -c x`' }, 'command names nothing to run or read: grep -c x'],
  [{ guard: '`curl https://example.com`' }, 'no site example.com', 'a host: example.com'],
  [{ guard: '`nope-tool`' }, 'names nothing here: nope-tool'],
  [{ measure: '[C1] `bunx nope-tool`' }, 'no dependency nope-tool'],
  [{ prose: 'Run `bunx nope-tool`.' }, 'no dependency nope-tool'],
  [{ foot: 'bunx nope-tool' }, 'no dependency nope-tool'],
  [{ foot: 'nope-tool ~/.bible/find-pioneer.db' }, 'no tool nope-tool'],
  [{ foot: 'grep -c x packages/film | nope-tool' }, 'no tool nope-tool'],
  [{ foot: 'grep -c x packages/film | xargs -0 nope-tool' }, 'no tool nope-tool'],
  [{ foot: 'for p in a b; do nope-tool packages/film; done' }, 'no tool nope-tool'],
  [{ foot: 'ls packages/film | xargs -0 manna chek' }, 'no manna chek'],
  [{ foot: 'sqlite3 ~/.bible/none.db' }, 'no store none.db'],
  [{ foot: 'ls apps/none' }, 'no path apps/none'],
  [
    { prose: 'See `docs/none.md`.' },
    'names nothing here: docs/none.md',
    'no path docs/none.md',
    "turbo.json's test:engine does not hash docs/none.md",
  ],
  [{ prose: 'See `lefthook.yml`.' }, "turbo.json's test:engine does not hash lefthook.yml"],
  [{ prose: '/Users/someone/x' }, 'a machine path: /Users/someone/x'],
  [{ prose: 'file:///home/someone/x' }, 'a machine path: /home/someone/x'],
  [{ prose: '/opt/homebrew/bin/x' }, 'a machine path: /opt/homebrew/bin/x'],
  [{ prose: '/Volumes/x/y' }, 'a machine path: /Volumes/x/y'],
  [{ prose: '/etc' }, 'a machine path: /etc'],
  [{ prose: '~/Developer/x' }, 'a home path: ~/Developer/x'],
  [{ prose: '$HOME/x' }, 'a home path: $HOME/x'],
  [{ prose: '~/.bible/' }, 'a home path: ~/.bible/'],
  [{ foot: 'ls packages/film ~/Developer/x' }, 'a home path: ~/Developer/x'],
  [{ prose: '10.0.0.1:80' }, 'an IP address: 10.0.0.1'],
  [{ prose: 'fd7a:115c:a1e0::1' }, 'an IP address: fd7a:115c:a1e0::1'],
  [{ prose: '::1' }, 'an IP address: ::1'],
  [{ prose: '2001:db8:0:0:0:0:0:1' }, 'an IP address: 2001:db8:0:0:0:0:0:1'],
  [{ prose: 'mac.local' }, 'a host: mac.local'],
  [{ prose: 'localhost' }, 'a host: localhost'],
  [{ prose: 'some-workbox' }, 'a machine name: some-workbox'],
  [{ prose: 'Someones-MacBook-Pro' }, 'a machine name: Someones-MacBook-Pro'],
  [{ prose: 'ssh box' }, 'a machine name: ssh box'],
  [{ prose: 'http://box:80/x' }, 'a machine name: http://box'],
  [{ prose: 'me@box' }, 'an email or login: me@box'],
  [{ prose: 'me@example.org' }, 'an email or login: me@example.org', 'a host: example.org'],
  [{ prose: `ghp_${'a1'.repeat(10)}` }, `a token: ghp_${'a1'.repeat(10)}`],
];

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

  it.effect.layer(BunServices.layer)('is refused, by name, for each thing it can get wrong', () =>
    Effect.gen(function* () {
      const repo = yield* readRepo(yield* root);
      expect(goalsProblems(page({}), repo)).toEqual([]);
      const found = PLANTED.map(([parts]) => [parts, goalsProblems(page(parts), repo)]);
      expect(found).toEqual(PLANTED.map(([parts, ...problems]) => [parts, problems]));
    }),
  );
});
