import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Option, Path, Predicate, Schema, Stream } from 'effect';
import type { PlatformError } from 'effect/PlatformError';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';
import { JSONC, TOML } from 'bun';
import { type CallExpression, type Node, type Program, Visitor, parseSync } from 'oxc-parser';
import { LabHttpApi, pageAt } from './core/api.ts';
import { declares as declaresRoute, routesOf } from './core/testing.ts';
import { fieldsOf } from './tools/lab-fields.ts';
import { allCommands } from './tools/lab-commands.ts';
import {
  ANOTHER_REPO,
  ARCHITECTURE,
  type Anchor,
  DESIGN_LANGUAGE,
  type Doc,
  type DocPlace,
  FILM_SRC,
  type Line,
  type Markdown,
  anchorsIn,
  docPlaces,
  firstGroup,
  group,
  isRecord,
  markdownOf,
  matches,
  readDoc,
} from './fixtures/doc-anchors.ts';

/** What the docs are read against. */
interface Code {
  readonly routes: ReadonlySet<string>;
  readonly registered: ReadonlySet<string>;
  readonly enabled: ReadonlySet<string>;
  /** The film package's entries and its src's (`lint`, `lab`): `film/lab` names a directory, never a rule. */
  readonly entries: ReadonlySet<string>;
  /** The binaries installed for the root and each workspace (`vite`, `tsc`): `bun run` runs one that no script names. */
  readonly bins: ReadonlySet<string>;
  /** The scripts of the root, the app and this package: where the docs run scripts from. */
  readonly scripts: ReadonlySet<string>;
  /** Each workspace package's scripts, by its directory (`apps/animations`), for a run in it (`--cwd`). */
  readonly scriptsAt: ReadonlyMap<string, ReadonlySet<string>>;
  /** The scripts that run a film command (`bun cli.ts <command>`). */
  readonly filmCommands: ReadonlySet<string>;
  /** The film commands those scripts run, by the CLI's own name (`film check`). */
  readonly commands: ReadonlySet<string>;
  readonly flags: ReadonlySet<string>;
  readonly tags: ReadonlySet<string>;
  /**
   * Every capitalised name src's code has (`SoundCheck`, `PageShell`,
   * `Schema.TaggedError`): one it declares (a type, a class, a schema, a
   * component), imports (named, a namespace or a default), or reads off a
   * module.
   */
  readonly names: ReadonlySet<string>;
  /**
   * Every name the repo's code writes, as the parser reads it (`wordsOf`):
   * the identifiers, module paths and one-name strings of the `.ts` and
   * `.tsx` files of the root and each workspace's tree, and the keys of
   * their top's config (`.json`, `.toml`; installed packages and ignored
   * output left out). A library's call the code makes (`drawImage`) and a
   * config's key (`jsPlugins`) are written; a comment, a sentence in a
   * string and a test's title are not, so a name only they keep goes stale
   * when a rename leaves them. This file is left out: its probes name what
   * the code lacks.
   */
  readonly written: ReadonlySet<string>;
}

/** `/api/films/<film>/board/stale?beat=` as declared: `/api/films/:film/board/stale`; a `<ref>` is the rest of the path. */
const declaredPath = (written: string) =>
  written
    .replace(/\[?\?.*$/, '')
    .replaceAll('<ref>', '*')
    .replace(/<(\w+)>/g, ':$1');

/** The path a span writes, read against the path before it: `…/stale` below it, `/board` beside it. */
const pathAfter = (before: string, written: string) => {
  if (written.startsWith('…/')) return `${before}${written.slice(1)}`;
  if (/^\/[^/]+$/.test(written) && before !== '')
    return `${before.slice(0, before.lastIndexOf('/'))}${written}`;
  return written;
};

/** A route row's first cell read into `METHOD path`s, each span against the one before. */
const routesInCell = (cell: string): ReadonlyArray<string> => {
  const out: Array<string> = [];
  let method = '';
  let path = '';
  for (const span of matches(cell, /`([^`]+)`/g).map(firstGroup))
    for (const parts of Option.toArray(
      Option.fromNullOr(/^(?:(GET|POST|PUT|DELETE) )?(\S+)$/.exec(span.trim())),
    )) {
      method = group(parts, 1) || method;
      path = pathAfter(path, group(parts, 2));
      out.push(`${method} ${declaredPath(path)}`);
    }
  return out;
};

/** Every route the doc's tables document: rows whose first cell starts with a method. */
const documentedRoutes = (markdown: Markdown): ReadonlyArray<string> =>
  matches(proseOf(markdown), /^\| *(`(?:GET|POST|PUT|DELETE) [^|]*)\|/gm).flatMap((m) =>
    routesInCell(firstGroup(m)),
  );

const routeDrift = (markdown: Markdown, code: Code) =>
  documentedRoutes(markdown)
    .filter((route) => !code.routes.has(route))
    .map((route) => `route ${route} is declared by no API`);

/** A path the lab's API has or once had: under `/api/`, or the old `/review/…` and `/lab/<film>/…`. */
const API_PATH = /^\/(?:api|review)\/|^\/lab\/(?:<film>|:film)\//;

/**
 * Each route written in running text: a span `GET /api/…` is a declared
 * route, and a bare API path (`/api/review/frame`) is the path of one.
 */
const spanDrift = (markdown: Markdown, code: Code) => {
  const paths = new Set(Array.from(code.routes).map((route) => route.replace(/^\S+ /, '')));
  return matches(proseOf(markdown), SPAN).flatMap((m) =>
    Option.toArray(
      Option.fromNullOr(/^(?:(GET|POST|PUT|DELETE) )?(\/\S+)$/.exec(group(m, 2).trim())),
    ).flatMap((parts) => {
      const method = group(parts, 1);
      const path = declaredPath(group(parts, 2));
      if (!API_PATH.test(path)) return [];
      if (method === '') {
        const prefix = path.replace(/\*$/, '');
        if (
          paths.has(path) ||
          (prefix.endsWith('/') && [...paths].some((p) => p.startsWith(prefix)))
        )
          return [];
        return [`path ${path} is no route of the API`];
      }
      if (code.routes.has(`${method} ${path}`)) return [];
      return [`route ${method} ${path} is declared by no API`];
    }),
  );
};

/** A path under one of the lab's page roots: a page, or a file route served beside the pages. */
const PAGE_PATH = /^\/(?:films|sets|series|folders|productions|asks|studio)\/\S*$/;
/** The lab's file routes beside its pages, a placeholder or a concrete name in each word: a film's narration and its Board's files. */
const SERVED_BESIDE = /^\/films\/[^/]+\/(?:narration\/[^/]+|board\.json|board\/[^/]+)$/;

/**
 * Each lab page a text writes in a span (`/asks/<ask>`, `/films/<film>/export?build=<kept>`),
 * its words (`<film>`, `:film`) any: a page `pageAt` serves, or a file route beside them.
 * A framework doc's only: the prior arts record each page as it landed.
 */
const pageDrift = (markdown: Markdown) =>
  matches(proseOf(markdown), SPAN).flatMap((m) => {
    const span = group(m, 2).trim();
    if (!PAGE_PATH.test(span)) return [];
    const path = span.replace(/[?#].*$/, '').replace(/<[^>]+>|:[a-z]+/g, 'x');
    if (Option.isSome(pageAt(path)) || SERVED_BESIDE.test(path)) return [];
    return [`page ${span} is no page of the lab`];
  });

/**
 * Each rule a text names, in the form the plugin registers: a code span of
 * `film/` and lowercase words joined by hyphens (`film/no-read-once`), by its
 * name (`no-read-once`). `ruleDrift` checks these, and a whole doc's path check
 * leaves them to it (`findAnchors`), so the two read the same names.
 */
const rulesIn = (text: string): ReadonlyArray<string> =>
  matches(text, /`film\/([a-z]+(?:-[a-z]+)*)`/g).map(firstGroup);

/**
 * Each rule a text names (`rulesIn`) that the plugin does not register: a
 * `film/<entry>` of the film package or its src (`film/lint`, `film/lab`)
 * names a directory, not a rule.
 */
const ruleDrift = (text: string, code: Code) =>
  rulesIn(text)
    .filter((rule) => !code.registered.has(rule) && !code.entries.has(rule))
    .map((rule) => `rule film/${rule} is not registered`);

/** A doc's every line, its prose and its code blocks' alike: what a whole doc's anchors are read from. */
const linesOf = (markdown: Markdown) => markdown.lines.map((line) => line.text).join('\n');

/** `bun run`'s options that take a value (`--cwd apps/animations`); any other is a switch. */
const VALUED = '--cwd|--filter|-F|--env-file|--config|-c|--preload|-r';

/**
 * Each `bun run` a text writes, its options before what it runs (runtime
 * flags, `--bun`, `--watch`, among them): the package it runs in (`--cwd`),
 * what it runs (a script, a binary, or a file, `./cli.ts`), and the rest of
 * its command up to a `#` comment, the span's end or the line's (the next
 * line, the next fence's, the next heading's, holds a run of its own).
 */
const BUN_RUN = new RegExp(
  `\\bbun run((?:\\s+(?:(?:${VALUED})[= ]\\S+|--?[a-z][\\w-]*))*)\\s+((?:\\.{1,2}/)?[a-z][\\w.:/-]*)([^#\`\\n]*)`,
  'g',
);

interface Run {
  /** Where it runs (`--cwd`, the root's `.` as `''`); none, from any of the places the docs run scripts from. */
  readonly cwd: Option.Option<string>;
  /** What it runs: a script's name, a binary's, or a file's (`cli.ts`). */
  readonly script: string;
  readonly rest: string;
}

/** Each `bun run` a text writes. */
const runsIn = (text: string): ReadonlyArray<Run> =>
  matches(text, BUN_RUN).map((m) => ({
    cwd: Option.map(Option.fromNullOr(/--cwd[= ](\S+)/.exec(group(m, 1))), (cwd) =>
      group(cwd, 1)
        .replace(/^\.(?:\/|$)/, '')
        .replace(/\/$/, ''),
    ),
    script: group(m, 2).replace(/[.:]+$/, ''),
    rest: group(m, 3),
  }));

/** The scripts a run can name: its package's (`--cwd`), else those of the places the docs run from. */
const scriptsFor = (run: Run, code: Code): ReadonlySet<string> =>
  Option.match(run.cwd, {
    onNone: () => code.scripts,
    onSome: (cwd) => code.scriptsAt.get(cwd) ?? new Set<string>(),
  });

/**
 * Each `bun run` a doc writes, in its prose or its code, that names a script
 * no package has: not an installed binary (`bun run --bun vite build`), nor a
 * file (`cli.ts`, `src/x.ts`; a name with a dot or a slash that no script has).
 */
const scriptDrift = (markdown: Markdown, code: Code) =>
  runsIn(linesOf(markdown))
    .filter(
      (run) =>
        !scriptsFor(run, code).has(run.script) &&
        !code.bins.has(run.script) &&
        !/[./]/.test(run.script),
    )
    .map((run) => `bun run ${run.script}: no such script`);

/** A doc's prose: the lines of its paragraphs, headings, list items and table rows, each code span in backticks. */
const proseOf = (markdown: Markdown) =>
  markdown.lines
    .filter((line) => !line.code)
    .map((line) => line.text)
    .join('\n');

/** A code span in a line of prose (`spanOf`): its text. */
const SPAN = /(`+) ?(.*?) ?\1/g;

/** An anchor as the tree has it: the file it names under the doc's bases, and that file's text. */
interface Found {
  readonly anchor: Anchor;
  /** Under none of the doc's bases (its first directory is none of theirs): another tree's path. */
  readonly ours: boolean;
  readonly file: Option.Option<string>;
  readonly text: Option.Option<string>;
  /** The shallowest ignored folder from the root (`tmp`, `apps/heartseed/ios`) it lies under when no `.gitignore` and no script names it: output no checkout can judge. */
  readonly stray: Option.Option<string>;
}

/** A file's code without its comments, which may still name what the code dropped. */
const uncommented = (text: string) => text.replace(/\/\*[\s\S]*?\*\/|(?<![:'"`\w])\/\/.*$/gm, '');

/** A name code declares, and where it starts. */
interface Declared {
  readonly name: string;
  readonly at: number;
  /** A declaration's (a binding's) span, where its members are; none for a member or a key, which binds nothing. */
  readonly spans: Option.Option<{ readonly start: number; readonly end: number }>;
}

/** The name an identifier or a string writes (`read`, `'read'`); none for a computed key or a private one. */
const nameOf = (node: Node): ReadonlyArray<string> => {
  if (node.type === 'Identifier') return [node.name];
  if (node.type === 'Literal' && Predicate.isString(node.value)) return [node.value];
  return [];
};

/** The names a binding pattern binds: `a`, `{ a, b: c }`'s `a` and `c`, `[d, , ...e]`'s `d` and `e`. */
const boundBy = (pattern: Node): ReadonlyArray<string> => {
  if (pattern.type === 'ObjectPattern') return pattern.properties.flatMap(boundBy);
  if (pattern.type === 'Property') return boundBy(pattern.value);
  if (pattern.type === 'ArrayPattern')
    return pattern.elements.flatMap((element) =>
      Option.toArray(Option.fromNullOr(element)).flatMap(boundBy),
    );
  if (pattern.type === 'AssignmentPattern') return boundBy(pattern.left);
  if (pattern.type === 'RestElement') return boundBy(pattern.argument);
  return nameOf(pattern);
};

/**
 * Each name a program declares, read by the parser: a binding (`const`,
 * `let`, a destructure, a function, a class, an interface, a type, an enum
 * and its members, a namespace, an export's name), each with its span; a
 * member of a class or of a type, and an object literal's key, which bind
 * nothing. A call names nothing, and a comment is no code.
 */
const declaredIn = (program: Program): ReadonlyArray<Declared> => {
  const out: Array<Declared> = [];
  const add = (names: ReadonlyArray<string>, at: number, spans: Declared['spans']) =>
    names.forEach((name) => out.push({ name, at, spans }));
  /** A declaration's own name, when it has one (`class {}` has none), over the declaration's span. */
  const id = (name: Option.Option<Node>, node: { readonly start: number; readonly end: number }) =>
    add(Option.toArray(name).flatMap(nameOf), node.start, Option.some(node));
  /** A member's name, written as an identifier or a string (`[key]` names none). */
  const member = (key: Node, computed: boolean, at: number) => {
    if (!computed) add(nameOf(key), at, Option.none());
  };
  new Visitor({
    VariableDeclarator: (node) => add(boundBy(node.id), node.start, Option.some(node)),
    FunctionDeclaration: (node) => id(Option.fromNullOr(node.id), node),
    ClassDeclaration: (node) => id(Option.fromNullOr(node.id), node),
    ClassExpression: (node) => id(Option.fromNullOr(node.id), node),
    TSInterfaceDeclaration: (node) => id(Option.some(node.id), node),
    TSTypeAliasDeclaration: (node) => id(Option.some(node.id), node),
    TSEnumDeclaration: (node) => id(Option.some(node.id), node),
    TSEnumMember: (node) => id(Option.some(node.id), node),
    TSModuleDeclaration: (node) => id(Option.some(node.id), node),
    MethodDefinition: (node) => member(node.key, node.computed, node.start),
    PropertyDefinition: (node) => member(node.key, node.computed, node.start),
    AccessorProperty: (node) => member(node.key, node.computed, node.start),
    TSAbstractMethodDefinition: (node) => member(node.key, node.computed, node.start),
    TSAbstractPropertyDefinition: (node) => member(node.key, node.computed, node.start),
    TSAbstractAccessorProperty: (node) => member(node.key, node.computed, node.start),
    TSPropertySignature: (node) => member(node.key, node.computed, node.start),
    TSMethodSignature: (node) => member(node.key, node.computed, node.start),
    ExportSpecifier: (node) => id(Option.some(node.exported), node),
    ExportAllDeclaration: (node) => id(Option.fromNullOr(node.exported), node),
    ObjectExpression: (node) =>
      node.properties.forEach((p) => {
        if (p.type === 'Property' && !p.computed) add(nameOf(p.key), p.start, Option.none());
      }),
  }).visit(program);
  return out;
};

/** A file's code as `declares` reads it: its text, and its declarations as the parser reads them, once. */
interface Source {
  readonly text: string;
  /** None when the parser cannot read it. */
  readonly declared: Option.Option<ReadonlyArray<Declared>>;
}

const sourceOf = (text: string, file: string): Source => {
  const { program, errors } = parseSync(file, text);
  return {
    text,
    declared: Option.liftPredicate(declaredIn(program), () => errors.length === 0),
  };
};

/**
 * Whether a file's code declares a symbol: `Review` bound in it by a
 * declaration (a key of an object it hands a call, `use({ Review })`, or a
 * member of a type, `interface Deps { Review }`, binds nothing), and for
 * `Review.read` each later part declared within one declaration that binds
 * `Review`, any of them (a local of an earlier function named the same is
 * not the one): a binding, a member, or a key of an object literal of its
 * own (`Schema.Struct({ read })`); a `'lab'` as written.
 */
const declaresIn = (source: Source, symbol: string) => {
  if (symbol.startsWith("'")) {
    const code = uncommented(source.text).replace(
      /^import\s[\s\S]*?\sfrom\s*['"][^'"]+['"];?/gm,
      '',
    );
    return code.includes(symbol);
  }
  const [head = '', ...members] = symbol.replace(/\(.*\)$/, '').split('.');
  return Option.exists(source.declared, (declared) =>
    declared
      .filter((d) => d.name === head)
      .some((d) =>
        Option.exists(d.spans, (span) =>
          members.every((name) =>
            declared.some((m) => m.name === name && span.start <= m.at && m.at < span.end),
          ),
        ),
      ),
  );
};

/** `declaresIn` over a text; `file` names the dialect (`.tsx`). */
const declares = (text: string, symbol: string, file = 'code.ts') =>
  declaresIn(sourceOf(text, file), symbol);

/** A package's name (`@manna/url-state`), written as a path: no file of this tree. */
const PACKAGE_NAME = /^@[\w-]+\/[\w.-]+/;

/** The directories a `.gitignore` names at any depth (`tmp/`, `**\/test-results/`): output, never in the tree. */
const ignoredDirectories = (gitignore: string): ReadonlySet<string> =>
  new Set(
    gitignore
      .split('\n')
      .map((line) =>
        line
          .trim()
          .replace(/^\*\*\//, '')
          .replace(/\/$/, ''),
      )
      .filter((line) => /^[\w.-]+$/.test(line)),
  );

/** The directories a `.gitignore` names in its own folder alone (`/.one/`). */
const ignoredBeside = (gitignore: string): ReadonlySet<string> =>
  ignoredDirectories(
    gitignore
      .split('\n')
      .flatMap((line) => [line.trim()].filter((l) => l.startsWith('/')).map((l) => l.slice(1)))
      .join('\n'),
  );

/**
 * The paths a `.gitignore` in `dir` names whole, from the repo's root: each
 * plain line (no glob, no `!`) under `dir`, so the root's `packages/core/data/webster.db`
 * and an app's `/ios` (`apps/hymnal/ios`). Output, never in the tree.
 */
const ignoredPaths = (gitignore: string, dir: string): ReadonlyArray<string> =>
  gitignore
    .split('\n')
    .map((line) =>
      line
        .trim()
        .replace(/^\*\*\//, '')
        .replace(/^\//, '')
        .replace(/\/$/, ''),
    )
    .filter((line) => /^[\w.-]+(?:\/[\w.-]+)*$/.test(line))
    .map((line) => [dir, line].filter((part) => part !== '').join('/'));

/** A path's folders from the root, shallowest first, and the path: `a/b/c` gives `a`, `a/b` and `a/b/c`. */
const foldersOf = (at: string) => {
  const parts = at.split('/').filter((part) => part !== '');
  return parts.map((_, i) => parts.slice(0, i + 1).join('/'));
};

/**
 * For each path from the root, the shallowest of it and its folders that the
 * tree's own `.gitignore` files ignore, by git's matcher (negations
 * included), in one `git check-ignore`. Git reads the tree through an empty
 * git dir of its own, whose config sets no excludes file and with no global
 * or system config, so a machine's excludes (`core.excludesFile`, its
 * default `~/.config/git/ignore`, `.git/info/exclude`) never count. Each folder is
 * asked with its trailing slash, and the path both ways, so a folder-only
 * pattern (`.build/`) matches it whether a build made it or not. Git
 * answers nothing beyond a link on disk (`tmp/logs/latest`, the active log
 * session), so a path is asked only down to its first link, and the link
 * without a slash.
 */
const ignoredUnder = Effect.fn('test.docs.ignoredUnder')(function* (
  root: string,
  paths: ReadonlyArray<string>,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const isLink = (folder: string) =>
    fs.readLink(path.join(root, folder)).pipe(
      Effect.as(true),
      Effect.orElseSucceed(() => false),
    );
  const askedOf = (at: string) =>
    Effect.gen(function* () {
      const folders = foldersOf(at);
      const link = yield* Effect.findFirst(folders, isLink);
      return Option.match(link, {
        onNone: () => [...folders.map((folder) => `${folder}/`), ...folders.slice(-1)],
        onSome: (linked) => [
          ...folders.slice(0, folders.indexOf(linked)).map((folder) => `${folder}/`),
          linked,
        ],
      });
    });
  const asked = Array.from(new Set((yield* Effect.forEach(paths, askedOf)).flat()));
  if (asked.length === 0) return new Map<string, Option.Option<string>>();
  const gitDir = yield* fs.makeTempDirectoryScoped({ prefix: 'docs-ignores-' });
  yield* fs.makeDirectory(path.join(gitDir, 'objects'));
  yield* fs.makeDirectory(path.join(gitDir, 'refs'));
  yield* fs.writeFileString(path.join(gitDir, 'HEAD'), 'ref: refs/heads/main\n');
  yield* fs.writeFileString(path.join(gitDir, 'config'), '[core]\n\texcludesFile = /dev/null\n');
  const child = yield* (yield* ChildProcessSpawner).spawn(
    ChildProcess.make(
      'git',
      [`--git-dir=${gitDir}`, `--work-tree=${root}`, 'check-ignore', '--no-index', '--stdin', '-z'],
      {
        cwd: root,
        env: { GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' },
        extendEnv: true,
        stdin: Stream.make(new TextEncoder().encode(asked.join('\0'))),
        forceKillAfter: '5 seconds',
      },
    ),
  );
  const [out, code] = yield* Effect.all(
    [Stream.mkString(Stream.decodeText(child.stdout)), child.exitCode],
    { concurrency: 2 },
  );
  if (Number(code) > 1) return yield* Effect.die(new Error(`git check-ignore exited ${code}`));
  const ignored = new Set(
    out
      .split('\0')
      .filter((at) => at !== '')
      .map((at) => at.replace(/\/$/, '')),
  );
  return new Map(
    paths.map(
      (at) => [at, Option.fromUndefinedOr(foldersOf(at).find((f) => ignored.has(f)))] as const,
    ),
  );
}, Effect.scoped);

/**
 * What a doc's anchors name that the tree lacks: a path that is gone, a
 * symbol its file no longer declares, or a `path:line` (a line moves under
 * an edit and still resolves; a symbol fails when it is renamed). A receipt
 * at a commit or of a deletion names the tree as it was, so it is not read.
 */
const anchorDrift = (
  found: ReadonlyArray<Found>,
  sourceAt: (file: string, text: string) => Source,
) =>
  found
    .filter(({ anchor, ours }) => ours && !anchor.receipt)
    .flatMap(({ anchor, file, text, stray }) => [
      ...[`${anchor.written}: name a symbol, not a line`].filter(() => anchor.line),
      ...Option.match(stray, {
        onSome: (top) => [
          `path ${anchor.path} lies under the ignored ${top}/, and no .gitignore or script names it`,
        ],
        onNone: () =>
          Option.match(file, {
            onNone: () => [`path ${anchor.path} does not exist`],
            onSome: (at) =>
              anchor.symbols
                .filter(
                  (symbol) => !Option.exists(text, (t) => declaresIn(sourceAt(at, t), symbol)),
                )
                .map((symbol) => `${at} has no ${symbol}`),
          }),
      }),
    ]);

/** A verify skill's cite of a journey's step, `<journey>/<step>` in kebab case, as its journey rules write it. */
const JOURNEY_CITE = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

const JourneySteps = Schema.fromJsonString(
  Schema.Struct({ steps: Schema.Array(Schema.Struct({ name: Schema.String })) }),
);

/** The step names of a journey file's text; none when it is no journey. */
const journeyStepsOf = (text: string): ReadonlyArray<string> =>
  Option.match(Schema.decodeOption(JourneySteps)(text), {
    onNone: () => [],
    onSome: (journey) => journey.steps.map((step) => step.name),
  });

/**
 * Each anchor looked up under the doc's bases: the first base that has its
 * first directory reads it. Under none, it is another tree's path, unless the
 * doc is whole and it is neither a package's (`@manna/url-state`, an
 * installed `effect/Schema`) nor a rule (`film/no-read-once`, by `rulesIn`
 * over every line, as a whole doc's `ruleDrift` reads it).
 *
 * A path is output when git, reading the tree's own `.gitignore` files
 * alone (`ignoredUnder`), ignores it or a folder above it from one of its
 * bases, and no base that git does not ignore has it on disk. Output is
 * judged by names alone, never by what a build left on the disk, so every
 * checkout says the same, in every doc, whole or not: it passes when it is
 * the ignored path itself (`ios/`, `data/built.db`), or when a script or the
 * lint config names it or a folder between it and the ignored one, from its
 * base or from the root (`tmp/logs` in `agent-tail run --log-dir tmp/logs`,
 * `ios/build`). Named by none, it lies under ignored output no checkout can
 * judge (`tmp/<typo>`, `ios/Podz`). An installed package's path
 * (`node_modules/effect`) is looked up like the tree's.
 *
 * A verify skill's `<journey>/<step>` names a step of the journey file
 * beside the doc (`first/first-welcome`, `first.journey.json`'s step): it
 * is found when that file holds the step, and read as a path otherwise.
 */
const findAnchors = Effect.fn('test.docs.findAnchors')(function* (root: string, doc: Doc) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const isDirectory = (at: string) =>
    Effect.map(
      Effect.option(fs.stat(path.join(root, at))),
      Option.exists((info) => info.type === 'Directory'),
    );
  const outputs = new Set(
    (yield* Effect.forEach(Array.from(new Set(['', ...doc.bases])), (dir) =>
      Effect.map(Effect.option(fs.readFileString(path.join(root, dir, '.gitignore'))), (text) =>
        Option.match(text, { onNone: () => [], onSome: (t) => ignoredPaths(t, dir) }),
      ),
    )).flat(),
  );
  const namers = yield* outputNamers(root);
  const rules = new Set(rulesIn(linesOf(markdownOf(doc.text))).map((rule) => `film/${rule}`));
  const elsewhere = (anchor: Anchor, first: string) =>
    Effect.map(
      isDirectory(path.join('node_modules', first)),
      (installed) => installed || PACKAGE_NAME.test(anchor.path) || rules.has(anchor.path),
    );
  const anchors = anchorsIn(doc);
  /** The journey file beside the doc whose steps hold the step `anchor` cites as `<journey>/<step>`; none when it names no such step. */
  const journeyOf = (anchor: Anchor) => {
    if (!JOURNEY_CITE.test(anchor.written)) return Effect.succeed(Option.none<string>());
    const [journey = '', step = ''] = anchor.written.split('/');
    const file = path.join(path.dirname(doc.path), `${journey}.journey.json`);
    return Effect.map(Effect.option(fs.readFileString(path.join(root, file))), (text) =>
      Option.filter(
        Option.map(text, () => file),
        () => Option.exists(text, (t) => journeyStepsOf(t).includes(step)),
      ),
    );
  };
  const candidatesOf = (anchor: Anchor) =>
    doc.bases.map((base) => ({ base, at: path.join(base, anchor.path).replace(/\/$/, '') }));
  const under = yield* ignoredUnder(
    root,
    anchors
      .filter((a) => !a.link && a.path.split('/')[0] !== 'node_modules')
      .flatMap((a) => candidatesOf(a).map((c) => c.at))
      .filter((at) => !at.startsWith('..') && !path.isAbsolute(at)),
  );
  /** Whether a script or the lint config names a path between `at` and the ignored `folder` it lies under, from its base or from the root. */
  const namedUnder = (base: string, at: string, folder: string) => {
    const parts = at.split('/');
    const depth = folder.split('/').length;
    return parts
      .slice(depth)
      .map((_, i) => parts.slice(0, depth + i + 1).join('/'))
      .flatMap((prefix) => [prefix, path.relative(base, prefix)])
      .some((written) => namers.some((text) => namesWhole(text, written)));
  };
  return yield* Effect.forEach(anchors, (anchor) =>
    Effect.gen(function* () {
      if (anchor.link) {
        const at = path.join(path.dirname(doc.path), anchor.path);
        const there = yield* fs.exists(path.join(root, at));
        return {
          anchor,
          ours: true,
          file: Option.liftPredicate(at, () => there),
          text: Option.none(),
          stray: Option.none(),
        } satisfies Found;
      }
      const journey = yield* journeyOf(anchor);
      if (Option.isSome(journey)) {
        return {
          anchor,
          ours: true,
          file: journey,
          text: Option.none(),
          stray: Option.none(),
        } satisfies Found;
      }
      const first = anchor.path.split('/')[0] ?? '';
      const candidates = candidatesOf(anchor).map((c) => ({
        ...c,
        output: Option.flatten(Option.fromUndefinedOr(under.get(c.at))),
      }));
      const tree = candidates.filter((c) => Option.isNone(c.output)).map((c) => c.base);
      const bases = yield* Effect.filter(tree, (base) => isDirectory(path.join(base, first)));
      const found = yield* Effect.filter(bases, (base) =>
        fs.exists(path.join(root, base, anchor.path)),
      );
      const ignored = candidates.flatMap((c) =>
        Option.toArray(Option.map(c.output, (folder) => ({ ...c, folder }))),
      );
      if (found.length === 0 && ignored.length > 0) {
        const named = ignored.some(
          ({ base, at, folder }) =>
            at === folder || outputs.has(at) || namedUnder(base, at, folder),
        );
        return {
          anchor,
          ours: !named,
          file: Option.none(),
          text: Option.none(),
          stray: Option.liftPredicate(ignored[0]?.folder ?? first, () => !named),
        } satisfies Found;
      }
      const file = Option.map(Option.fromUndefinedOr(found[0]), (base) =>
        path.join(base, anchor.path),
      );
      const read = Option.filter(file, () => anchor.symbols.length > 0);
      return {
        anchor,
        ours: bases.length > 0 || (doc.whole && !(yield* elsewhere(anchor, first))),
        file,
        text: yield* Option.match(read, {
          onNone: () => Effect.succeed(Option.none<string>()),
          onSome: (at) => Effect.option(fs.readFileString(path.join(root, at))),
        }),
        stray: Option.none(),
      } satisfies Found;
    }),
  );
});

/** The `--flag`s in a command's words that no `Flag` declares (`--no-x` by its `x`). */
const undeclaredFlags = (words: string, code: Code) =>
  matches(words, /(?:^|\s|\[)--([a-z][a-z\d-]*)/g)
    .map(firstGroup)
    .filter((flag) => !code.flags.has(flag.replace(/^no-/, '')));

/** A film command run by the CLI's own name (`film check --static --json`), up to a `#` comment. */
const FILM_BIN = /(?:^|[\s(])film ([a-z][\w-]*)([^#]*)/g;

/** Text that starts with the bin, after a shell's prompt (`$ `). */
const AT_BIN = /^\s*(?:\$\s+)?film /;

/**
 * Where a line writes a command. In a code block: each command of the line
 * that starts with the bin, the line cut at its shell comment (` # warns; …`)
 * and split at `&&`, `||`, `;` and `|`
 * (`cd apps/animations && film check …`); a block's comment
 * (`// the film render pass …`) starts with none. In prose (a paragraph's
 * line, a list item's or a quote's, its mark the parser's): each code span,
 * and a line that starts with the bin up to its first span, unless it holds
 * a sentence's `;` or `, ` (`film render writes stills; Vite takes --host`;
 * a command's list is written `--scene a,b`, no space). A
 * sentence that says "film" elsewhere is no command.
 */
const commandsIn = (line: Line): ReadonlyArray<string> => {
  if (line.code)
    return line.text
      .replace(/(?:^|\s)#.*$/, '')
      .split(/&&|\|\|?|;/)
      .filter((command) => AT_BIN.test(command));
  const spans = matches(line.text, SPAN).map((m) => group(m, 2));
  const head = line.text.split('`')[0] ?? '';
  if (!AT_BIN.test(head) || /;|,\s/.test(head)) return spans;
  return [head, ...spans];
};

/**
 * Each `--flag` given to a film command on a line, before its `#` comment:
 * by its script (`bun run render <film> --stills`) or by the CLI's name
 * (`film check --static`), written as a command.
 */
const flagDrift = (line: Line, code: Code) => [
  ...runsIn(line.text)
    .filter((run) => code.filmCommands.has(run.script))
    .flatMap((run) =>
      undeclaredFlags(run.rest, code).map(
        (flag) => `bun run ${run.script} --${flag}: no command declares the flag`,
      ),
    ),
  ...commandsIn(line)
    .flatMap((command) => matches(command, FILM_BIN))
    .filter((m) => code.commands.has(firstGroup(m)))
    .flatMap((m) =>
      undeclaredFlags(group(m, 2), code).map(
        (flag) => `film ${firstGroup(m)} --${flag}: no command declares the flag`,
      ),
    ),
];

/** A finding's name: a tagged error's (`DeadAir`, `TextOverlap`). */
const FINDING = /\b([A-Z][a-z]+(?:[A-Z][a-z]+)+)\b/g;

/**
 * On a line that runs `check`, each finding it names: every name on a
 * command line (`bun run check <film>  # warns VoiceLevel`); on a line that
 * names the run in passing (`` `bun run check <film> --sound` adds
 * `DeadAir` ``), each name in a span the code has as nothing else (a type
 * beside it, `SoundCheck`, a component, `PageShell`, or a name read off a
 * module, `TaggedError`, is not a finding named).
 */
const findingDrift = (line: string, code: Code) => {
  const commandLine = /^\s*(?:bun run|film) check\b/.test(line);
  if (!commandLine && !/`(?:bun run|film) check\b/.test(line)) return [];
  return matches(line, FINDING)
    .filter((m) => commandLine || /`$/.test(line.slice(0, m.index)))
    .map(firstGroup)
    .filter((name) => !code.tags.has(name) && (commandLine || !code.names.has(name)))
    .map((name) => `${name} is no finding`);
};

/** A code span that is a name, dotted or called: `drawRig`, `Effect.runPromise`, `loadRigs()`, `loadRigs(film)`. */
const BARE = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*(?:\([^()]*\))?$/;

/** A file's name (`load.ts`, `NORTH_STAR.md`, `arm.riv`): the anchors' to read, not a name of the code. */
const FILE_NAME =
  /\.(?:md|[cm]?[jt]sx?|json|jsonc|toml|ya?ml|riv|rml|css|html|svg|png|jpe?g|webp|wav|mp3|mp4|vtt|txt|lock|sh)$/;

/**
 * A part of a name written as code, never as a word of a sentence:
 * camelCase (`drawRig`), a PascalCase compound (`RiveEngine`), one led by
 * an acronym (`DOMParser`; letters only, so an id such as a playlist's is
 * none), UPPER_SNAKE (`FILM_SRC`) or an all-caps name of five letters or
 * more (`KNOBS`). A lowercase word (`clear`), a capitalised one (`Look`), a
 * short acronym (`GET`, `RIVE`) and a one-letter lead (`XZoom`, a pattern of
 * names) read as English, a unit, a protocol or a placeholder, and are not
 * read.
 */
const CODE_NAME =
  /^(?:[a-z][a-z\d]*[A-Z][A-Za-z\d]*|[A-Z][a-z\d]+(?:[A-Z][a-z\d]*)+|[A-Z]{2,}[A-Z][a-z]+(?:[A-Z][a-z]+)*|[A-Z][A-Z\d]*(?:_[A-Z\d]+)+|[A-Z][A-Z\d]{4,})$/;

/**
 * A receipt right after a span: `` `name` at `<commit>` `` names the tree as
 * it was, so that span is not read. A commit's hash holds a letter, so a
 * long number (`16777216`) is none.
 */
const AT_COMMIT = /^\s+at\s+`(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}`/;

/**
 * Each name a doc writes alone in a code span of its prose that the code
 * does not write (`written`, `Code.written`): each part of the span written
 * as code (`CODE_NAME`; `KNOBS` in `` `KNOBS[…]` `` is not alone; a symbol
 * after a path is read here too, as a word, and by its anchor, in its file),
 * so a renamed or removed name fails here. Not read: a code block
 * (commands, sketches); a link's text when it links a URL, since a name of
 * another tool is written as a link to its source
 * (`` [`waitUntil`](https://motioncanvas.io/api/core/flow) ``), while a link
 * to a file of ours is read; a line about another repo; and a span followed
 * by its receipt, `at <commit>`. A name to come (a proposal's) is not
 * written as code.
 */
const bareNameDrift = (text: string, written: ReadonlySet<string>) =>
  markdownOf(text, 'local')
    .lines.filter((line) => !line.code && !ANOTHER_REPO.test(line.text))
    .flatMap((line) =>
      matches(line.text, SPAN)
        .filter((m) => !AT_COMMIT.test(line.text.slice(m.index + m[0].length)))
        .map((m) => group(m, 2)),
    )
    .filter((span) => BARE.test(span) && !FILE_NAME.test(span))
    .flatMap((span) =>
      span
        .replace(/\(.*\)$/, '')
        .split('.')
        .filter((part) => CODE_NAME.test(part) && !written.has(part))
        .map((part) => `\`${span}\`: the code writes no ${part}`),
    );

/** What a doc names that the code does not have, one line each. */
const drift = (doc: Doc, code: Code): ReadonlyArray<string> => {
  const markdown = markdownOf(doc.text);
  return [
    ...routeDrift(markdown, code),
    ...spanDrift(markdown, code),
    ...pageDrift(markdown),
    ...ruleDrift(proseOf(markdown), code),
    ...scriptDrift(markdown, code),
    ...markdown.lines.flatMap((line) => [
      ...flagDrift(line, code),
      ...findingDrift(line.text, code),
    ]),
    ...bareNameDrift(doc.text, code.written),
  ].map((what) => `${doc.path}: ${what}`);
};

/** Every declared route documented: the declared routes no table row names. */
const undocumented = (docs: ReadonlyArray<Doc>, code: Code): ReadonlyArray<string> => {
  const documented = new Set(docs.flatMap((doc) => documentedRoutes(markdownOf(doc.text))));
  return Array.from(code.routes).filter((route) => !documented.has(route));
};

const Scripts = Schema.fromJsonString(
  Schema.Struct({ scripts: Schema.Record(Schema.String, Schema.String) }),
);

/**
 * The workspaces in `parent` (`apps`, `packages`) under `root`, as the
 * root's workspace globs (`packages/*`) take them: each folder there that
 * holds a `package.json`, by its path from the root. A file beside them
 * (Finder's `.DS_Store`) or a folder with no `package.json` is none.
 */
const workspacesIn = (root: string, parent: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const names = yield* fs.readDirectory(path.join(root, parent));
    return yield* Effect.filter(names.map((name) => `${parent}/${name}`).toSorted(), (dir) =>
      Effect.flatMap(fs.stat(path.join(root, dir)), (info) =>
        Effect.map(
          Effect.when(
            fs.exists(path.join(root, dir, 'package.json')),
            Effect.succeed(info.type === 'Directory'),
          ),
          Option.getOrElse(() => false),
        ),
      ),
    );
  });

/**
 * What names the tree's ignored output (`tmp/logs`, `tmp/judged`): each
 * script of the root and of each workspace, and the root's `.oxlintrc.json`.
 * A file or a folder not there (a scratch tree's) names nothing.
 */
const outputNamers = (root: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const workspaces = yield* Effect.forEach(['apps', 'packages'], (parent) =>
      Effect.orElseSucceed(workspacesIn(root, parent), (): ReadonlyArray<string> => []),
    );
    const scripts = yield* Effect.forEach(['', ...workspaces.flat()], (dir) =>
      Effect.map(
        Effect.option(
          Effect.flatMap(
            fs.readFileString(path.join(root, dir, 'package.json')),
            Schema.decodeUnknownEffect(Scripts),
          ),
        ),
        (read) => Option.match(read, { onNone: () => [], onSome: (p) => Object.values(p.scripts) }),
      ),
    );
    const oxlintrc = yield* Effect.option(fs.readFileString(path.join(root, '.oxlintrc.json')));
    return [...scripts.flat(), ...Option.toArray(oxlintrc)];
  });

/** Whether `text` names `written` whole: not inside a longer name (`tmp/logs` is not `tmp/logs2`). */
const namesWhole = (text: string, written: string) =>
  new RegExp(`(?<![\\w.-])${written.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w.-])`).test(text);

/** A file of code `Code.written` reads, at any depth. */
const CODE_FILE = /\.tsx?$/;

/** A config file `Code.written` reads at a package's top (`.oxlintrc.json`, `bunfig.toml`); deeper, a `.json` is data (the corpora's assets). */
const CONFIG_FILE = /\.(?:jsonc?|toml)$/;

/** A text that is one name (`'AnswerUnencoded'`, `'LAB_PORT'`), never a sentence or a path. */
const ONE_NAME = /^[A-Za-z_$][\w$]*$/;

/** The calls whose first argument is a test's title (`describe('loadRigs', …)`, `it.effect.layer(l)('…')`). */
const TEST_RUNNERS: ReadonlySet<string> = new Set(['describe', 'it', 'test', 'bench']);

/** The calls that send a DevTools protocol method by its name (`tools/chrome.ts`: `send('Page.reload')`). */
const PROTOCOL_SENDERS: ReadonlySet<string> = new Set(['send', 'sendOn', 'cdp']);

/** A protocol method as its senders write it: its domain, a dot, its name. */
const PROTOCOL_METHOD = /^[A-Z][A-Za-z]*\.[a-z][A-Za-z]*$/;

/** The name a call calls: `cdp` for `view.cdp(…)`, `send` for `send(…)`. */
const calledName = (callee: Node): string => {
  if (callee.type === 'MemberExpression') return calledName(callee.property);
  if (callee.type === 'Identifier') return callee.name;
  return '';
};

/** The words of each protocol method `call` sends (`Page.reload`: `Page`, `reload`); none for another call. */
const protocolWords = (call: CallExpression): ReadonlyArray<string> => {
  if (!PROTOCOL_SENDERS.has(calledName(call.callee))) return [];
  return call.arguments.flatMap((arg) => {
    if (arg.type !== 'Literal' || !Predicate.isString(arg.value)) return [];
    if (!PROTOCOL_METHOD.test(arg.value)) return [];
    return arg.value.split('.');
  });
};

/** The name a call's callee starts from: `it` for `it.effect.layer(l)`. */
const calleeRoot = (node: Node): string => {
  if (node.type === 'MemberExpression') return calleeRoot(node.object);
  if (node.type === 'CallExpression') return calleeRoot(node.callee);
  if (node.type === 'Identifier') return node.name;
  return '';
};

const isJsonObject = (value: Schema.Json): value is Schema.JsonObject =>
  Predicate.isObject(value) && !Array.isArray(value);

/** A config's keys, and its values that are one name, at any depth. */
const configWords = (value: Schema.Json, values: boolean): ReadonlyArray<string> => {
  if (Array.isArray(value)) return value.flatMap((v: Schema.Json) => configWords(v, values));
  if (isJsonObject(value))
    return Object.entries(value).flatMap(([key, v]) => [key, ...configWords(v, values)]);
  if (values && Predicate.isString(value) && ONE_NAME.test(value)) return [value];
  return [];
};

const decodeJson = Schema.decodeUnknownSync(Schema.Json);

/** A module path's words (`./dir/load.ts`: `dir`, `load`, `ts`); none for a computed import. */
const pathWords = (source: Option.Option<Node>): ReadonlyArray<string> =>
  Option.toArray(source).flatMap((node) => {
    if (node.type !== 'Literal' || !Predicate.isString(node.value)) return [];
    return matches(node.value, /[A-Za-z_$][\w$]*/g).map((m) => m[0]);
  });

/**
 * The names a file writes as an editor's rename reads them, by the parser.
 * Code (`.ts`, `.tsx`): each identifier (a binding, a reference, a member, a
 * key, a JSX tag), the words of each module path it imports or exports
 * from, the words of each protocol method it sends (`protocolWords`), and
 * each string that is one name (a tag, an env key), unless it is a test's
 * title. A comment, a sentence in a string or a template, and a
 * title are prose: a rename leaves them as they were, so they keep no name.
 * JSON: its keys and the values that are one name. TOML: its keys.
 */
const wordsOf = (file: string, text: string): ReadonlyArray<string> => {
  if (/\.jsonc?$/.test(file)) return configWords(decodeJson(JSONC.parse(text)), true);
  if (file.endsWith('.toml')) return configWords(decodeJson(TOML.parse(text)), false);
  const words: Array<string> = [];
  const strings: Array<{ readonly at: number; readonly value: string }> = [];
  const titles = new Set<number>();
  const fromPath = (source: Option.Option<Node>) => words.push(...pathWords(source));
  new Visitor({
    Identifier: (node) => words.push(node.name),
    PrivateIdentifier: (node) => words.push(node.name),
    JSXIdentifier: (node) => words.push(node.name),
    Literal: (node) => {
      if (Predicate.isString(node.value)) strings.push({ at: node.start, value: node.value });
    },
    CallExpression: (node) => {
      words.push(...protocolWords(node));
      if (TEST_RUNNERS.has(calleeRoot(node.callee)))
        node.arguments.slice(0, 1).forEach((title) => titles.add(title.start));
    },
    ImportDeclaration: (node) => fromPath(Option.some(node.source)),
    ImportExpression: (node) => fromPath(Option.some(node.source)),
    ExportNamedDeclaration: (node) => fromPath(Option.fromNullOr(node.source)),
    ExportAllDeclaration: (node) => fromPath(Option.some(node.source)),
  }).visit(parseSync(file, text).program);
  return [
    ...words,
    ...strings.filter((s) => !titles.has(s.at) && ONE_NAME.test(s.value)).map((s) => s.value),
  ];
};

/**
 * Where `writtenIn` keeps the names each file writes between runs, from the
 * repo's root: under the film package's installed packages, never in the tree.
 */
const WRITTEN_CACHE = 'packages/film/node_modules/.cache/film-docs/written.json';

/** How many of the tree's entries `writtenIn` stats or reads at once: the file system's waits overlap. */
const WALK = 32;

/**
 * The names each file wrote when last read, by its path and the hash of its
 * text, and the hash of what read them (`reader`): this file's text and the
 * lock, so a change to how names are read reads every file anew.
 */
const WrittenCache = Schema.fromJsonString(
  Schema.Struct({
    reader: Schema.String,
    files: Schema.Record(
      Schema.String,
      Schema.Struct({ hash: Schema.String, words: Schema.Array(Schema.String) }),
    ),
  }),
);

/** The names kept at `cache` by the same `reader`; none when there are none, they do not decode, or another reader kept them. */
const keptWords = (cache: string, reader: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const held = yield* Effect.option(
      Effect.flatMap(fs.readFileString(cache), Schema.decodeUnknownEffect(WrittenCache)),
    );
    return new Map(
      Option.match(
        Option.filter(held, (h) => h.reader === reader),
        {
          onNone: () => [],
          onSome: (h) => Object.entries(h.files),
        },
      ),
    );
  });

/** Keep `written` at `cache`, whole or not at all: written beside it, then moved over it. */
const keepWords = (cache: string, written: typeof WrittenCache.Type) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    yield* fs.makeDirectory(path.dirname(cache), { recursive: true });
    const beside = `${cache}.${process.pid}`;
    yield* fs.writeFileString(beside, yield* Schema.encodeEffect(WrittenCache)(written));
    yield* fs.rename(beside, cache);
  });

/**
 * The names the repo's code writes (`Code.written`, `wordsOf`): the root's
 * own code and config, and each workspace's config and the code of its
 * tree, past installed packages and the directories the `.gitignore` of the
 * root, or of a folder on the way, names (an app's own `.one/` holds a
 * platform's whole declarations). Each file's names are kept between runs
 * (`WRITTEN_CACHE`) by the hash of its text, so a file read before and
 * unchanged since is not parsed again.
 */
const writtenIn = Effect.fn('test.docs.writtenIn')(function* (
  root: string,
  workspaces: ReadonlyArray<string>,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const rootIgnored = ignoredDirectories(yield* fs.readFileString(path.join(root, '.gitignore')));
  const self = path.relative(root, import.meta.path);
  /** A directory's files `Code.written` reads, past what `above` and its own `.gitignore` name; at its `top`, its config too, and under it only when `deep`. */
  const filesIn = (
    dir: string,
    top: boolean,
    deep: boolean,
    above: ReadonlySet<string> = rootIgnored,
  ): Effect.Effect<ReadonlyArray<string>, PlatformError> =>
    Effect.gen(function* () {
      const names = yield* fs.readDirectory(path.join(root, dir));
      const own = yield* Effect.forEach(
        names.filter((name) => name === '.gitignore'),
        (name) => fs.readFileString(path.join(root, dir, name)),
      );
      const ignored = new Set([...above, ...own.flatMap((text) => [...ignoredDirectories(text)])]);
      const beside = new Set(own.flatMap((text) => [...ignoredBeside(text)]));
      return yield* Effect.map(
        Effect.forEach(
          names.filter(
            (name) => name !== 'node_modules' && !ignored.has(name) && !beside.has(name),
          ),
          (name) =>
            Effect.flatMap(fs.stat(path.join(root, dir, name)), (info) => {
              const at = path.join(dir, name);
              if (info.type === 'Directory' && deep) return filesIn(at, false, deep, ignored);
              const read =
                info.type !== 'Directory' &&
                at !== self &&
                (CODE_FILE.test(name) || (top && CONFIG_FILE.test(name)));
              return Effect.succeed([at].filter(() => read));
            }).pipe(
              Effect.catchIf(
                (error) => error.reason._tag === 'NotFound',
                () => Effect.succeed([]),
              ),
            ),
          { concurrency: WALK },
        ),
        (each) => each.flat(),
      );
    });
  const files = [
    ...(yield* filesIn('', true, false)),
    ...(yield* Effect.forEach(workspaces, (dir) => filesIn(dir, true, true))).flat(),
  ];
  const cache = path.join(root, WRITTEN_CACHE);
  const reader = Bun.hash(
    [
      yield* fs.readFileString(import.meta.path),
      yield* fs.readFileString(path.join(import.meta.dir, 'fixtures/doc-anchors.ts')),
      yield* fs.readFileString(path.join(root, 'bun.lock')),
      Bun.version,
    ].join('\u0000'),
  ).toString(36);
  const kept = yield* keptWords(cache, reader);
  const read = yield* Effect.forEach(
    files,
    (file) =>
      Effect.map(fs.readFileString(path.join(root, file)), (text) => {
        const hash = Bun.hash(text).toString(36);
        return Option.getOrElse(
          Option.filter(Option.fromUndefinedOr(kept.get(file)), (held) => held.hash === hash),
          () => ({ hash, words: [...new Set(wordsOf(file, text))] }),
        );
      }),
    { concurrency: WALK },
  );
  const fresh = read.some((each, i) => kept.get(files[i] ?? '') !== each);
  if (fresh || kept.size !== files.length)
    yield* keepWords(cache, {
      reader,
      files: Object.fromEntries(files.map((file, i) => [file, read[i] ?? { hash: '', words: [] }])),
    });
  return new Set(read.flatMap((each) => each.words));
});

/** The repo's code as the docs name it. */
const readCode = Effect.fn('test.docs.readCode')(function* (root: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const at = (...parts: ReadonlyArray<string>) => path.join(root, ...parts);
  const read = (...parts: ReadonlyArray<string>) => fs.readFileString(at(...parts));
  const sources = (dir: string) =>
    Effect.flatMap(fs.readDirectory(at(dir), { recursive: true }), (files) =>
      Effect.forEach(
        files.filter((f) => /\.tsx?$/.test(f) && !f.includes('node_modules')),
        (f) => read(dir, f),
      ),
    );
  /** A directory's entries; none for a directory that is not there (a package with no binaries). */
  const entriesOf = (dir: string) =>
    Effect.map(Effect.option(fs.readDirectory(at(dir))), (names) =>
      Option.getOrElse(names, (): ReadonlyArray<string> => []),
    );
  const scriptsOf = (dir: string) =>
    Effect.flatMap(read(dir, 'package.json'), Schema.decodeUnknownEffect(Scripts));
  const workspaces = yield* Effect.forEach(['apps', 'packages'], (parent) =>
    workspacesIn(root, parent),
  );
  const scriptsAt = new Map(
    yield* Effect.forEach(['', ...workspaces.flat()], (dir) =>
      Effect.map(scriptsOf(dir), (p) => [dir, new Set(Object.keys(p.scripts))] as const),
    ),
  );
  const packages = yield* Effect.forEach(['', 'apps/animations', 'packages/film'], scriptsOf);
  const scripts = packages.flatMap((p) => Object.entries(p.scripts));
  const plugin = yield* read('packages/film/lint/plugin.ts');
  const oxlintrc = yield* read('.oxlintrc.json');
  const tools = (yield* sources('packages/film/src/tools')).join('\n');
  const srcFiles = yield* sources('packages/film/src');
  const src = srcFiles.join('\n');
  const srcCode = srcFiles.map(uncommented).join('\n');
  const entries = yield* Effect.forEach(['packages/film', FILM_SRC], entriesOf);
  const bins = yield* Effect.forEach(['', ...workspaces.flat()], (dir) =>
    entriesOf(path.join(dir, 'node_modules', '.bin')),
  );
  return {
    routes: new Set(routesOf(LabHttpApi).map((r) => `${r.method} ${r.path}`)),
    registered: new Set(matches(plugin, /^ {4}'([a-z-]+)': /gm).map(firstGroup)),
    enabled: new Set(matches(oxlintrc, /"film\/([a-z-]+)": "error"/g).map(firstGroup)),
    entries: new Set(entries.flat()),
    bins: new Set(bins.flat()),
    scripts: new Set(scripts.map(([name]) => name)),
    scriptsAt,
    filmCommands: new Set(
      scripts.filter(([, run]) => run.startsWith('bun cli.ts ')).map(([name]) => name),
    ),
    commands: new Set(
      scripts.flatMap(([, run]) =>
        Option.toArray(Option.fromNullOr(/^bun cli\.ts ([a-z][\w-]*)/.exec(run))).map(firstGroup),
      ),
    ),
    flags: new Set([
      ...matches(tools, /Flag\.\w+\(\s*'([a-z][a-z-]*)'/g).map(firstGroup),
      ...allCommands.flatMap((command) => fieldsOf(command.tool).map((field) => field.name)),
    ]),
    tags: new Set(matches(src, /TaggedError<(\w+)>/g).map(firstGroup)),
    names: new Set(
      [
        ...matches(srcCode, /\b(?:interface|type|class|const|enum|function)\s+([A-Z]\w*)/g),
        ...matches(srcCode, /\.([A-Z]\w*)\b/g),
        ...matches(srcCode, /^import\s+(?:type\s+)?(?:\w+\s*,\s*)?\{([^}]*)\}/gm).flatMap((m) =>
          matches(firstGroup(m), /(?:^|[\s,])(?:type\s+)?([A-Z]\w*)/g),
        ),
        ...matches(srcCode, /^import\s+(?:type\s+)?(?:\w+\s*,\s*)?\*\s+as\s+([A-Z]\w*)/gm),
        ...matches(srcCode, /^import\s+(?:type\s+)?([A-Z]\w*)\s*(?:,|from\b)/gm),
      ].map(firstGroup),
    ),
    written: yield* writtenIn(root, workspaces.flat()),
  } satisfies Code;
});

/**
 * Each file a doc's anchors name, parsed once for every doc's test: the text
 * it was parsed from beside it, so a file read again with other text is
 * parsed again.
 */
const parsed = new Map<string, { readonly text: string; readonly source: Source }>();

const sourceAt = (file: string, text: string) =>
  Option.getOrElse(
    Option.filter(Option.fromUndefinedOr(parsed.get(file)), (held) => held.text === text),
    () => {
      const held = { text, source: sourceOf(text, file) };
      parsed.set(file, held);
      return held;
    },
  ).source;

/** What each doc's anchors name that the tree lacks, one line each: each file they name parsed once (`parsed`). */
const anchorsDrift = (root: string, docs: ReadonlyArray<Doc>) =>
  Effect.map(
    Effect.forEach(docs, (doc) =>
      Effect.map(findAnchors(root, doc), (found) =>
        anchorDrift(found, sourceAt).map((what) => `${doc.path}: ${what}`),
      ),
    ),
    (each) => each.flat(),
  );

/** The timeout of a test that runs `git`: a cold start's time is the machine's. */
const SPAWNS_MS = 30_000;

/** A seeded generator, so a red run names its seed. */
const seeded = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
};

/** One ignored output of a scratch tree: the folder or file from the root, and how a doc writes it whole from a base (a folder with its trailing slash). */
interface IgnoredOutput {
  readonly from: string;
  readonly written: ReadonlyArray<{ readonly base: string; readonly whole: string }>;
}

/**
 * A scratch tree's ignored outputs, one of each form a `.gitignore` takes: an
 * app's anchored folder (`/ios`), an app's folder at any depth (`.build/`),
 * the root's folder at any depth (`dist/`, `out`), the root's whole file
 * (`data/built.db`), a file pattern (`*.log`), and the root's `tmp/`.
 */
const IGNORED_OUTPUTS: ReadonlyArray<IgnoredOutput> = [
  {
    from: 'apps/app/ios',
    written: [
      { base: 'apps/app', whole: 'ios/' },
      { base: '', whole: 'apps/app/ios/' },
    ],
  },
  { from: 'apps/app/.build', written: [{ base: '', whole: 'apps/app/.build/' }] },
  { from: 'dist', written: [{ base: '', whole: 'dist/' }] },
  { from: 'apps/app/dist', written: [{ base: '', whole: 'apps/app/dist/' }] },
  { from: 'out', written: [{ base: '', whole: 'out/' }] },
  { from: 'tmp', written: [{ base: '', whole: 'tmp/' }] },
  { from: 'data/built.db', written: [{ base: '', whole: 'data/built.db' }] },
  { from: 'notes/run.log', written: [{ base: '', whole: 'notes/run.log' }] },
];

const OUTPUT_FOLDERS = ['Podz', 'Heartseed.xcodeproj', 'gen', 'cache', 'x1', 'Pods', 'latest2'];
const OUTPUT_FILES = ['project.pbxproj', 'Podfile.lock', 'index.js', 'a.json', 'App.swift'];

/** A path a generated doc writes, what a built tree makes for it, and what the docs test says of it in every tree. */
interface OutputCase {
  readonly written: string;
  readonly creates: ReadonlyArray<string>;
  readonly expected: ReadonlyArray<string>;
}

const underIgnored = (written: string, folder: string) =>
  `whole.md: path ${written} lies under the ignored ${folder}/, and no .gitignore or script names it`;

/** The cases of a seed: each output whole, paths one and two folders under it, two a script names, and the tree's own paths. */
const outputCases = (seed: number): ReadonlyArray<OutputCase> => {
  const next = seeded(seed);
  const pick = (from: ReadonlyArray<string>) => from[Math.floor(next() * from.length)] ?? '';
  return [
    ...IGNORED_OUTPUTS.flatMap((output) =>
      output.written.flatMap(({ base, whole }) => {
        const wholeCase = { written: whole, creates: [output.from], expected: [] };
        if (!whole.endsWith('/')) return [wholeCase];
        return [
          wholeCase,
          ...[0, 1, 2].flatMap(() => {
            const one = `${whole}${pick(OUTPUT_FOLDERS)}`;
            const two = `${one}/${pick(OUTPUT_FILES)}`;
            return [one, two].map((written) => ({
              written,
              creates: [[base, written].filter((part) => part !== '').join('/')],
              expected: [underIgnored(written, output.from)],
            }));
          }),
        ];
      }),
    ),
    { written: 'tmp/logs/latest', creates: ['tmp/logs/latest'], expected: [] },
    { written: 'ios/build/App.app', creates: ['apps/app/ios/build/App.app'], expected: [] },
    { written: 'src/kept.ts', creates: [], expected: [] },
    { written: 'src/main.ts', creates: [], expected: [] },
    { written: 'notes/keep.log', creates: [], expected: [] },
    {
      written: 'src/gone.ts',
      creates: [],
      expected: ['whole.md: path src/gone.ts does not exist'],
    },
    {
      written: 'data/gone.db',
      creates: [],
      expected: ['whole.md: path data/gone.db does not exist'],
    },
  ];
};

/**
 * A scratch git repo holding a generated tree's sources, `.gitignore` files
 * and scripts; `built` makes every output its cases name too, and `hostile`
 * adds a machine's own excludes that ignore the tree's sources: the repo's
 * `.git/info/exclude`, and a `core.excludesFile` its `.git/config` names.
 */
const outputTree = (cases: ReadonlyArray<OutputCase>, built: boolean, hostile: boolean) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const root = yield* fs.makeTempDirectoryScoped({ prefix: 'docs-output-' });
    const write = (file: string, text: string) =>
      Effect.andThen(
        fs.makeDirectory(path.dirname(path.join(root, file)), { recursive: true }),
        fs.writeFileString(path.join(root, file), text),
      );
    yield* (yield* ChildProcessSpawner).exitCode(
      ChildProcess.make('git', ['init', '-q', root], {
        env: { GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' },
        extendEnv: true,
        forceKillAfter: '5 seconds',
      }),
    );
    yield* write('.gitignore', 'tmp/\nout\ndist/\ndata/built.db\n*.log\n!notes/keep.log\n');
    yield* write('apps/app/.gitignore', '/ios\n.build/\n');
    yield* write(
      'package.json',
      '{ "name": "root", "scripts": { "logs": "agent-tail tail --log-dir tmp/logs -n 200" } }',
    );
    yield* write(
      'apps/app/package.json',
      '{ "name": "app", "scripts": { "ios:build": "xcodebuild -derivedDataPath ios/build" } }',
    );
    yield* write('src/kept.ts', 'export const kept = 1;\n');
    yield* write('apps/app/src/main.ts', 'export const main = 1;\n');
    yield* write('notes/keep.log', 'kept\n');
    yield* write('data/readme.md', 'data\n');
    const made = cases.flatMap((c) => c.creates).filter(() => built);
    const isFile = (at: string) => /\.\w+$/.test(at) && !/\.(?:xcodeproj|app|build)$/.test(at);
    yield* Effect.forEach(made.filter(isFile), (at) => write(at, 'built\n'), { discard: true });
    yield* Effect.forEach(
      made.filter((at) => !isFile(at)),
      (at) => fs.makeDirectory(path.join(root, at), { recursive: true }),
      { discard: true },
    );
    if (hostile) {
      yield* write('.git/info/exclude', 'src/\nnotes/\n');
      yield* write('.machine/excludes', 'apps/app/src/\n*.ts\nkeep.log\n');
      yield* write(
        '.git/config',
        `${yield* fs.readFileString(path.join(root, '.git/config'))}[core]\n\texcludesFile = ${root}/.machine/excludes\n`,
      );
    }
    return root;
  });

const ROOT = Effect.map(Path.Path, (path) => path.join(import.meta.dir, '..', '..', '..'));

/** Every doc the test reads, listed as the file loads: a test each. */
const PLACES = docPlaces(`${import.meta.dir}/../../..`);

// oxlint-disable-next-line effect/noAsyncFunction -- the repo's code as the docs name it, read once for every doc's test as the file loads, so no case's time limit holds its cost
const repoCode = await Effect.runPromiseExit(
  Effect.flatMap(ROOT, readCode).pipe(Effect.provide(BunServices.layer)),
);

const TOKENS_CSS = 'packages/film/src/player/tokens.css';

/** The design language's §3 block, as the parser reads it: the first css code block under `## 3. Tokens`. */
const tokenBlock = (doc: string) => {
  let section = '';
  const blocks: Array<string> = [];
  Bun.markdown.render(doc, {
    heading: (children, { level }) => {
      if (level === 2) section = children;
      return children;
    },
    code: (children, meta) => {
      if (section === '3. Tokens' && meta?.language === 'css') blocks.push(children);
      return children;
    },
  });
  return blocks[0] ?? '';
};

/** The player's sheet from its tokens (`:root {`) to the end of their queries, before the ground every page stands on. */
const declaredTokens = (sheet: string) => {
  const start = sheet.indexOf(':root {');
  const end = sheet.indexOf('/* The ground every page');
  return `${sheet.slice(start, end).trimEnd()}\n`;
};

/**
 * Where a comment names a `METHOD /api/…`: the method, and the path just
 * after it. A path that starts with no name (`/api/…`) stands for every
 * route, and names none.
 */
const CITED_ROUTE = /\b(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)\s+`?(?=\/api\/[a-z$<:])/g;

/** The bracket that opens each closing one. */
const OPENER = { ')': '(', ']': '[', '}': '{' } as const;

const closes = (c: string): c is keyof typeof OPENER => c in OPENER;

/** Whether `c` ends a path whose brackets `open` are open: a space, a quote, a backtick, or a bracket the path did not open. */
const endsPath = (c: string, open: ReadonlyArray<string>) =>
  /[\s'"`]/.test(c) || (closes(c) && open.at(-1) !== OPENER[c]);

/** Where the `${…}` at `at` in `text` ends: just past the brace that closes it, whatever it holds. */
const templateEnd = (text: string, at: number): number => {
  let depth = 0;
  for (let i = at + 1; i < text.length; i += 1) {
    depth += Number(text.charAt(i) === '{') - Number(text.charAt(i) === '}');
    if (depth === 0) return i + 1;
  }
  return text.length;
};

/** A path a comment cites: as written, and as read (each `${…}` in it `${}`). */
interface Cited {
  readonly written: string;
  readonly read: string;
}

/**
 * The path written at the start of `text`, whole. It runs to a space, a
 * quote, a backtick, or a bracket it did not open (a parenthesis around
 * it); a bracket it opens is its own (`knob(extra)`), a `${…}` is read to
 * the brace that closes it, and the stops that end a sentence (`.,;:`) are
 * not its own.
 */
const citedPath = (text: string): Cited => {
  const open: Array<string> = [];
  let read = '';
  let at = 0;
  while (at < text.length && !endsPath(text.charAt(at), open)) {
    const c = text.charAt(at);
    if (text.startsWith('${', at)) {
      at = templateEnd(text, at);
      read += '${}';
    } else {
      if (closes(c)) open.pop();
      if ('([{'.includes(c)) open.push(c);
      read += c;
      at += 1;
    }
  }
  const stops = read.length - read.replace(/[.,;:]+$/, '').length;
  return {
    written: text.slice(0, at - stops),
    read: read.slice(0, read.length - stops),
  };
};

/** A cited path as the API matches it: each parameter (`<x>`, `:x`, `${…}`) one segment, no query or hash. */
const pathOf = (read: string) =>
  read
    .replace(/\$\{\}|<[^>\s]+>|(?<=\/):\w+/g, 'x')
    .split(/[?#]/)
    .at(0) ?? '';

/**
 * Where a comment names a bare `/api/…` path, no method before it: not
 * inside a longer path or a URL's host (`http://lab/api/…`), not a word's.
 */
const CITED_PATH = /(?<![\w/.:-])(?=\/api\/[a-z$<:])/g;

/** A method just before a cited path (`GET /api/…`, `` POST `/api/…` ``): the route form reads it. */
const AFTER_METHOD = /\b(?:GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)\s+`?$/;

/** What the API declares, as a comment's route or path is read against it. */
interface Api {
  /** Whether it declares `method` at `pathname`. */
  readonly has: (method: string, pathname: string) => boolean;
  /** Whether `pathname` is a route's path under any method, or leads to some (`/api/films/probe`). */
  readonly reaches: (pathname: string) => boolean;
}

/** Whether `pathname`'s segments lead `route`'s: each the route's own, or any for a `:param`, `*` the rest. */
const leads = (pathname: string, route: string) => {
  const cited = pathname.split('/');
  const declared = route.split('/');
  return cited.every(
    (segment, i) =>
      declared.slice(0, i + 1).includes('*') ||
      declared[i] === segment ||
      (declared[i] ?? '').startsWith(':'),
  );
};

const apiOf = (api: typeof LabHttpApi): Api => {
  const routes = routesOf(api);
  return {
    has: declaresRoute(api),
    reaches: (pathname) => routes.some((route) => leads(pathname, route.path)),
  };
};

/** What oxc's parser gives a file: its program, comments and errors. */
type Parsed = ReturnType<typeof parseSync>;

/**
 * Each route or path a comment in `text` names that the API does not
 * declare, with its file and line: each comment as the parser (oxc) reads
 * it, and no string that looks like one. Outside a `.d.ts` file the tree's
 * comments are `/**` doc comments and tool directives (`effect/noComments`,
 * held by `strayComments`); a `.d.ts` file, which oxlint ignores, keeps any
 * comment, a `//` line too. A route (`GET /api/…`) is the method's;
 * a bare path is any method's route, a prefix of some (`/api/`,
 * `/api/films/probe`), or a path the file's own code writes (the routes a
 * test's own server answers, `tools/page-render.slow.test.ts`).
 */
const commentRouteDrift = (
  file: string,
  text: string,
  api: Api,
  parsed: Parsed = parseSync(file, text),
): ReadonlyArray<string> => {
  if (parsed.errors.length > 0) return [`${file}: the parser cannot read it`];
  /** The file's code, its comments left out, joined once: read for a bare path the API lacks. */
  const parts: Array<string> = [];
  let after = 0;
  for (const comment of parsed.comments) {
    parts.push(text.slice(after, comment.start));
    after = comment.end;
  }
  parts.push(text.slice(after));
  const code = parts.join('');
  const lineAt = (comment: { readonly start: number }, at: number) =>
    text.slice(0, comment.start + 2 + at).split('\n').length;
  return parsed.comments.flatMap((comment) => [
    ...matches(comment.value, CITED_ROUTE).flatMap((m) => {
      const method = firstGroup(m);
      const cited = citedPath(comment.value.slice(m.index + m[0].length));
      return Array.of(
        `${file}:${lineAt(comment, m.index)}: ${method} ${cited.written} is declared by no API`,
      ).filter(() => !api.has(method, pathOf(cited.read)));
    }),
    ...matches(comment.value, CITED_PATH)
      .filter((m) => !AFTER_METHOD.test(comment.value.slice(0, m.index)))
      .flatMap((m) => {
        const cited = citedPath(comment.value.slice(m.index));
        const pathname = pathOf(cited.read);
        return Array.of(
          `${file}:${lineAt(comment, m.index)}: ${cited.written} is declared by no API`,
        ).filter(
          () =>
            !api.reaches(pathname.replace(/\/\*?$/, '')) &&
            !code.includes(pathname.replace(/\/$/, '')),
        );
      }),
  ]);
};

/**
 * A tool directive's words, after any JSDoc gutter: a suppression, a
 * type-check or Effect diagnostics switch, a triple-slash reference, a
 * bundler annotation, a JSX pragma, or a formatter or coverage ignore.
 */
const DIRECTIVE =
  /^[\s*]*(?:(?:oxlint|eslint)-(?:disable|enable)|@effect-diagnostics|@ts-(?:expect-error|ignore|nocheck|check)\b|\/\s*<(?:reference|amd-module|amd-dependency)\b|[#@]__\w+__|@jsx|(?:prettier|oxfmt)-ignore|(?:c8|v8|istanbul)\s+ignore\b)/;

/**
 * Each comment of `text` that is neither a `/**` doc comment nor a tool
 * directive, with its file and line; none in a `.d.ts` file, which oxlint
 * ignores.
 */
const strayComments = (
  file: string,
  text: string,
  parsed: Parsed = parseSync(file, text),
): ReadonlyArray<string> => {
  if (file.endsWith('.d.ts')) return [];
  return parsed.comments
    .filter(
      (comment) =>
        !(comment.type === 'Block' && comment.value.startsWith('*')) &&
        !DIRECTIVE.test(comment.value),
    )
    .map(
      (comment) =>
        `${file}:${text.slice(0, comment.start).split('\n').length}: a comment that is neither a doc comment nor a tool directive`,
    );
};

describe('the docs', () => {
  it.effect.layer(BunServices.layer)(
    'let no comment in the film package, its browser tests or the app name a route the API does not declare, and none outside a .d.ts file be other than a doc comment or a tool directive',
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const fs = yield* FileSystem.FileSystem;
        const api = apiOf(LabHttpApi);
        const files = (yield* Effect.forEach(
          [FILM_SRC, 'packages/film/e2e', 'apps/animations/src'],
          (dir) =>
            Effect.map(fs.readDirectory(`${root}/${dir}`, { recursive: true }), (found) =>
              found
                .filter((f) => /\.tsx?$/.test(f) && !f.includes('node_modules'))
                .map((f) => `${dir}/${f}`),
            ),
        )).flat();
        expect(files.length).toBeGreaterThan(600);
        const read = yield* Effect.forEach(files, (file) =>
          Effect.map(fs.readFileString(`${root}/${file}`), (text) => {
            const parsed = parseSync(file, text);
            return {
              drift: commentRouteDrift(file, text, api, parsed),
              stray: strayComments(file, text, parsed),
            };
          }),
        );
        expect(read.flatMap(({ drift }) => drift)).toEqual([]);
        expect(read.flatMap(({ stray }) => stray)).toEqual([]);
        const kinds = [
          '// A line.',
          '/* A block. */',
          '/** A doc. */',
          '// oxlint-disable-next-line no-console',
          '/* @ts-expect-error a block directive */',
          'const a = 1; /* @__PURE__ */',
        ];
        expect(strayComments('red.ts', kinds.join('\n'))).toEqual([
          'red.ts:1: a comment that is neither a doc comment nor a tool directive',
          'red.ts:2: a comment that is neither a doc comment nor a tool directive',
        ]);
        expect(strayComments('red.d.ts', kinds.join('\n'))).toEqual([]);
        expect(
          commentRouteDrift(
            'red.ts',
            [
              '// POST /api/films/<film>/choices/level moved a knob',
              '/**',
              ' * GET /api/review/gone',
              ' */',
              '// POST /api/films/<film>/script/marks and GET /api/review/index',
              "const url = 'GET /api/nowhere';",
              'const a = 1; // POST /api/films/:film/choices/level after code',
              '/*',
              '  GET /api/review/also-gone',
              '*/',
              '// HEAD /api/review/index, OPTIONS /api/films/<film>/notes',
              '// GET /api/films/${encodeURIComponent(film)}/board/stale, GET /api/films/:film/board/files/:file.',
              '// GET /api/films/${encodeURIComponent({ name: film }.name)}/board/stale (GET /api/review/index).',
              '// `POST /api/films/<film>/script/marks(extra)` takes no mark',
              '// polls `/api/review/gone?since=` for a build, and /api/films/<film>/gone/too.',
              '// reads /api/review/index?fresh, under /api/films/probe, every route under /api/ and its own /api/own',
              "const own = new URL('/api/own', 'http://lab');",
              'const doc = `',
              '// GET /api/nowhere/in/a/string',
              ' * POST /api/never',
              '`;',
            ].join('\n'),
            api,
          ),
        ).toEqual([
          'red.ts:1: POST /api/films/<film>/choices/level is declared by no API',
          'red.ts:3: GET /api/review/gone is declared by no API',
          'red.ts:7: POST /api/films/:film/choices/level is declared by no API',
          'red.ts:9: GET /api/review/also-gone is declared by no API',
          'red.ts:11: HEAD /api/review/index is declared by no API',
          'red.ts:11: OPTIONS /api/films/<film>/notes is declared by no API',
          'red.ts:14: POST /api/films/<film>/script/marks(extra) is declared by no API',
          'red.ts:15: /api/review/gone?since= is declared by no API',
          'red.ts:15: /api/films/<film>/gone/too is declared by no API',
        ]);
        expect(commentRouteDrift('broken.ts', 'const = ;', api)).toEqual([
          'broken.ts: the parser cannot read it',
        ]);
      }),
  );

  it.effect('read every doc the framework, the runbook and the packages keep', () =>
    Effect.sync(() => {
      expect(PLACES.filter((place) => place.role === 'framework').length).toBeGreaterThan(10);
      expect(
        PLACES.filter((place) => place.role === 'spanned' || place.role === 'anchored').length,
      ).toBe(14);
      expect(PLACES.filter((place) => place.role === 'verify').length).toBeGreaterThan(5);
    }),
  );

  it.effect('let a doc be whole only in a role that reads its rules on every line', () =>
    Effect.sync(() => {
      const places: ReadonlyArray<DocPlace> = [
        { path: 'a.md', bases: [], whole: true, role: 'anchored' },
        { path: 'v.md', bases: [], whole: true, role: 'verify' },
        // @ts-expect-error a framework doc reads rules in its prose alone, so it is never whole
        { path: 'f.md', bases: [], whole: true, role: 'framework' },
        // @ts-expect-error a spanned doc reads no rules, so it is never whole
        { path: 's.md', bases: [], whole: true, role: 'spanned' },
      ];
      expect(places.map((place) => place.role)).toEqual([
        'anchored',
        'verify',
        'framework',
        'spanned',
      ]);
      expect(new Set(PLACES.filter((place) => place.whole).map((place) => place.role))).toEqual(
        new Set(['anchored', 'verify']),
      );
    }),
  );

  it.effect.layer(BunServices.layer)(
    'read each current architecture doc, and no record of a past state',
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const fs = yield* FileSystem.FileSystem;
        const files = (yield* fs.readDirectory(`${root}/${ARCHITECTURE}`, { recursive: true }))
          .filter((file) => file.endsWith('.md'))
          .sort();
        const read = new Set(PLACES.map((place) => place.path));
        expect(files.filter((file) => read.has(`${ARCHITECTURE}/${file}`))).toEqual(
          files.filter((file) => !isRecord(file)),
        );
        expect(files.filter((file) => !isRecord(file)).length).toBeGreaterThan(3);
        expect(
          [
            'audit-2026-08-14.md',
            'reviews/2026-08-14/notes.md',
            'checkpoints/initial.md',
            'inventories/persisted-stores.md',
            'checkpoints/TEMPLATE.md',
            'wiki-study-layer.md',
            'notes/checkpoints/x.md',
          ].map(isRecord),
        ).toEqual([true, true, true, true, false, false, false]);
      }),
  );

  it.effect.layer(BunServices.layer)(
    'document every declared route, and turn every registered rule on',
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const [code, docs] = yield* Effect.all([
          repoCode,
          Effect.forEach(
            PLACES.filter((place) => place.role === 'framework'),
            (place) => readDoc(root, place),
          ),
        ]);
        expect(undocumented(docs, code)).toEqual([]);
        expect(Array.from(code.registered).filter((rule) => !code.enabled.has(rule))).toEqual([]);
      }),
  );

  it.effect.layer(BunServices.layer)(
    "read as workspaces only the folders holding a package.json: Finder's .DS_Store beside them is none",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const root = yield* fs.makeTempDirectoryScoped();
        yield* fs.makeDirectory(`${root}/packages/kept`, { recursive: true });
        yield* fs.makeDirectory(`${root}/packages/bare`);
        yield* fs.writeFileString(`${root}/packages/kept/package.json`, '{}');
        yield* fs.writeFileString(`${root}/packages/.DS_Store`, 'Bud1');
        expect(yield* workspacesIn(root, 'packages')).toEqual(['packages/kept']);
      }).pipe(Effect.scoped),
  );

  it.effect.layer(BunServices.layer)(
    "read a path a .gitignore names, the root's or a base's own, as output; under an ignored folder at any depth, output only what a .gitignore or a script names, and refused otherwise",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const root = yield* fs.makeTempDirectoryScoped();
        yield* fs.makeDirectory(`${root}/data`);
        yield* fs.makeDirectory(`${root}/app/src`, { recursive: true });
        yield* fs.writeFileString(`${root}/.gitignore`, 'tmp/\ndata/built.db\n');
        yield* fs.writeFileString(`${root}/app/.gitignore`, '/ios\n');
        yield* fs.writeFileString(`${root}/app/src/kept.ts`, 'export const kept = 1;\n');
        yield* fs.writeFileString(
          `${root}/package.json`,
          '{ "scripts": { "logs": "agent-tail tail --log-dir tmp/logs -n 200" } }',
        );
        const lines = [
          'Built to `data/built.db`, the app to `app/ios`, logged in `tmp/logs/latest`, under `tmp/`.',
          'It reads `src/kept.ts`; mistyped, `src/gone.ts` and `data/gone.db`;',
          'under the ignored `app/ios`, a folder no code makes: `ios/Podz`.',
          'Logged, mistyped, in `tmp/lgos/latest`, `tmp/logs2`, and `tmp/log`.',
        ];
        const doc: Doc = {
          path: 'whole.md',
          bases: ['', 'app'],
          whole: true,
          text: lines.join('\n'),
        };
        expect(yield* anchorsDrift(root, [doc])).toEqual([
          'whole.md: path src/gone.ts does not exist',
          'whole.md: path data/gone.db does not exist',
          'whole.md: path ios/Podz lies under the ignored app/ios/, and no .gitignore or script names it',
          'whole.md: path tmp/lgos/latest lies under the ignored tmp/, and no .gitignore or script names it',
          'whole.md: path tmp/logs2 lies under the ignored tmp/, and no .gitignore or script names it',
          'whole.md: path tmp/log lies under the ignored tmp/, and no .gitignore or script names it',
        ]);
        expect(
          yield* anchorsDrift(root, [{ ...doc, whole: false, text: lines.at(-1) ?? '' }]),
        ).toEqual([
          'whole.md: path tmp/lgos/latest lies under the ignored tmp/, and no .gitignore or script names it',
          'whole.md: path tmp/logs2 lies under the ignored tmp/, and no .gitignore or script names it',
          'whole.md: path tmp/log lies under the ignored tmp/, and no .gitignore or script names it',
        ]);
      }).pipe(Effect.scoped),
    SPAWNS_MS,
  );

  it.effect.layer(BunServices.layer)(
    'read `<journey>/<step>` as a cite of a step of the journey file beside the doc, and as a path when no such journey or step is there',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const root = yield* fs.makeTempDirectoryScoped();
        yield* fs.makeDirectory(`${root}/skill/features`, { recursive: true });
        yield* fs.makeDirectory(`${root}/app/src`, { recursive: true });
        yield* fs.writeFileString(`${root}/app/src/kept.ts`, 'export const kept = 1;\n');
        yield* fs.writeFileString(
          `${root}/skill/features/first.journey.json`,
          '{ "feature": "first", "steps": [{ "name": "first-welcome" }] }',
        );
        const doc: Doc = {
          path: 'skill/features/first.md',
          bases: ['', 'app'],
          whole: true,
          text: [
            'The receipt `first/first-welcome`, beside `src/kept.ts`.',
            'A step the journey lacks: `first/first-gone`; a journey not there: `second/first-welcome`;',
            'a file gone: `src/gone.ts`.',
          ].join('\n'),
        };
        expect(yield* anchorsDrift(root, [doc])).toEqual([
          'skill/features/first.md: path first/first-gone does not exist',
          'skill/features/first.md: path second/first-welcome does not exist',
          'skill/features/first.md: path src/gone.ts does not exist',
        ]);
      }).pipe(Effect.scoped),
    SPAWNS_MS,
  );

  it.effect.layer(BunServices.layer)(
    "judges a path in ignored output by the tree's own .gitignore files and scripts alone, the same with the output absent, built, or under a machine's own excludes, over generated trees",
    () =>
      Effect.forEach(
        [1, 2, 3, 4, 5, 6, 7, 8],
        (seed) =>
          Effect.gen(function* () {
            const cases = outputCases(seed);
            const doc: Doc = {
              path: 'whole.md',
              bases: ['', 'apps/app'],
              whole: true,
              text: cases.map((c) => `It names \`${c.written}\`.`).join('\n'),
            };
            const said = yield* Effect.forEach(
              [
                ['absent', false, false],
                ['built', true, false],
                ['hostile', true, true],
              ] as const,
              ([tree, built, hostile]) =>
                Effect.gen(function* () {
                  const root = yield* outputTree(cases, built, hostile);
                  return { seed, tree, drift: yield* anchorsDrift(root, [doc]) };
                }),
            );
            const expected = cases.flatMap((c) => c.expected);
            expect(said.map(({ tree, drift }) => ({ seed, tree, drift }))).toEqual(
              said.map(({ tree }) => ({ seed, tree, drift: expected })),
            );
          }),
        { discard: true },
      ).pipe(Effect.scoped),
    SPAWNS_MS,
  );

  it.effect.layer(BunServices.layer)(
    'read a `film/<rule>` in a whole doc as a rule the plugin registers, not as a path',
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const code = yield* repoCode;
        const doc: Doc = {
          path: 'whole.md',
          bases: ['', 'apps/hymnal'],
          whole: true,
          text: [
            'A shared fixture builds as the file loads (`film/no-lazy-test-fixture`), never `film/no-such-rule`.',
            '',
            '```md',
            '- A fixture is built lazily (`film/no-such-fenced-rule`).',
            '```',
          ].join('\n'),
        };
        expect([
          ...NAMES_DRIFT.verify(doc, code),
          ...NAMES_DRIFT.anchored(doc, code),
          ...(yield* anchorsDrift(root, [doc])),
        ]).toEqual([
          'whole.md: rule film/no-such-rule is not registered',
          'whole.md: rule film/no-such-fenced-rule is not registered',
          'whole.md: rule film/no-such-rule is not registered',
          'whole.md: rule film/no-such-fenced-rule is not registered',
        ]);
      }),
    SPAWNS_MS,
  );

  it.effect.layer(BunServices.layer)(
    'fail a doc that names what the code no longer has',
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const code = yield* repoCode;
        const stale: Doc = {
          path: 'stale.md',
          bases: ['', FILM_SRC],
          whole: false,
          text: [
            '| `GET /index.json` | the old index |',
            'Mute a take with `film/no-such-rule`, then `bun run nothing`.',
            'See `packages/film/src/tools/gone.ts`.',
            'bun run render <film> --tag p7   # render a tagged variant',
            'bun run check <film>             # warns VoiceLevel, SeamLong',
            'Its frame is `/review/frame`; say it with `POST /review/project/<film>/say`.',
            'Hand him `/films/<film>/project` or `/sets/<folder>`, never `/asks/<ask>` nor `/films/<film>/export?build=<kept>` nor `/films/<film>/narration/<file>`.',
            'Served beside the pages: `/films/in-its-order/narration/full.wav`, `/films/in-its-order/board.json`, `/films/in-its-order/board/open.start.1.png`.',
            'Every page a Place (`packages/film/src/core/api.ts` `Places`, `pageHrefs`).',
            'The review is read by `tools/review.ts` `Review.write`, the bar at `lab/page-shell.tsx:346`.',
            'A request is made in `lab/api.ts` `uniqueId`, which it imports and calls.',
            'Mistyped (`pacakges/film/src/core/time.ts` `frameAtOrAfter`), in a doc that is not whole.',
            'Gone with its links (`player/lookbook.ts` deleted, `packages/ui/src/tabs/TabsRoot.tsx:101` at `4a471dae`).',
            '| `cgwire/kitsu` | its routes in `packages/kitsu/src/router.js` |',
            'Mute it with `film/frobnicate`, after `bun run --cwd apps/animations nothing-here`.',
            '`film check <film> --frobnicate --json`  # the film bin, as `bun run --cwd apps/animations lab` runs it',
            'After a mix, `bun run check <film> --sound` adds `NoSuchFinding`.',
            'See [the gone tool](tools/gone.ts), [a gone reference](reference/none.md#its-part),',
            'and [the README](packages/film/README.md#the-lab), [a site](https://example.com), [here](#here).',
            'Then `bun run --watch nothing-bin`, and read `xs[0](y)` in [the gone guide](guide/gone.md).',
            '```sh',
            'film check <film> --frob-fence',
            '```',
            '$ film check <film> --frob-prompt',
            '- film check <film> --frob-item',
            '````md',
            '```ts',
            'handlers[i](event);',
            '```',
            '````',
            'Read [the gone page](guide/gone-too.md) after the block.',
            '',
            '> film check <film> --frob-quote',
            '',
            '1) film check <film> --frob-paren',
            '',
            '```sh',
            'cd apps/animations && film check <film> --frob-cd',
            '```',
            '',
            '- Run:',
            '  ```sh',
            '  film check <film> --frob-listed',
            '  ```',
            '',
            '> ```sh',
            '> $ film check <film> --frob-quoted',
            '> ```',
            '',
            '````sh',
            'film check <film> --frob-4',
            '````',
            '',
            '| `x` | [the gone table](guide/gone-table.md) | `y(z)` |',
            '| --- | --- | --- |',
            '',
            '~~~md',
            '```',
            'x',
            '```',
            '~~~',
            'Read [the gone tilde](guide/gone-tilde.md).',
            '',
            '```',
            'Write the rule in `packages/film/src/gone-fenced.ts`.',
            '```',
            '',
            '```sh',
            'bun run lint',
            '```',
            '',
            '```sh',
            'bun run nothing-fenced',
            '```',
            '',
            '## Test',
            '',
            '```sh',
            'bun run nothing-headed',
            'bun run nothing-next',
            '```',
          ].join('\n'),
        };
        expect(drift(stale, code)).toEqual([
          'stale.md: route GET /index.json is declared by no API',
          'stale.md: path /review/frame is no route of the API',
          'stale.md: route POST /review/project/:film/say is declared by no API',
          'stale.md: page /films/<film>/project is no page of the lab',
          'stale.md: page /sets/<folder> is no page of the lab',
          'stale.md: rule film/no-such-rule is not registered',
          'stale.md: rule film/frobnicate is not registered',
          'stale.md: bun run nothing: no such script',
          'stale.md: bun run nothing-here: no such script',
          'stale.md: bun run nothing-bin: no such script',
          'stale.md: bun run nothing-fenced: no such script',
          'stale.md: bun run nothing-headed: no such script',
          'stale.md: bun run nothing-next: no such script',
          'stale.md: bun run render --tag: no command declares the flag',
          'stale.md: VoiceLevel is no finding',
          'stale.md: film check --frobnicate: no command declares the flag',
          'stale.md: NoSuchFinding is no finding',
          'stale.md: film check --frob-fence: no command declares the flag',
          'stale.md: film check --frob-prompt: no command declares the flag',
          'stale.md: film check --frob-item: no command declares the flag',
          'stale.md: film check --frob-quote: no command declares the flag',
          'stale.md: film check --frob-paren: no command declares the flag',
          'stale.md: film check --frob-cd: no command declares the flag',
          'stale.md: film check --frob-listed: no command declares the flag',
          'stale.md: film check --frob-quoted: no command declares the flag',
          'stale.md: film check --frob-4: no command declares the flag',
          'stale.md: `pageHrefs`: the code writes no pageHrefs',
          'stale.md: `NoSuchFinding`: the code writes no NoSuchFinding',
        ]);
        expect(yield* anchorsDrift(root, [stale])).toEqual([
          'stale.md: path packages/film/src/tools/gone.ts does not exist',
          'stale.md: packages/film/src/core/api.ts has no pageHrefs',
          'stale.md: packages/film/src/tools/review.ts has no Review.write',
          'stale.md: lab/page-shell.tsx:346: name a symbol, not a line',
          'stale.md: packages/film/src/lab/api.ts has no uniqueId',
          'stale.md: path packages/film/src/gone-fenced.ts does not exist',
          'stale.md: path tools/gone.ts does not exist',
          'stale.md: path reference/none.md does not exist',
          'stale.md: path guide/gone.md does not exist',
          'stale.md: path guide/gone-too.md does not exist',
          'stale.md: path guide/gone-table.md does not exist',
          'stale.md: path guide/gone-tilde.md does not exist',
        ]);
        const correct: Doc = {
          path: 'correct.md',
          bases: ['', FILM_SRC],
          whole: false,
          text: [
            'The rules live in `film/lint`, the lab in `film/lab`.',
            'Build with `bun run --bun vite build`.',
            'Watch it: `bun run --watch cli.ts lab`.',
            '```ts',
            'handlers[i](event);',
            '```',
            'Index it with `xs[0](y)`.',
            'After `bun run check <film>`, the `PageShell` shows `DeadAir`.',
            '`film check <film>` reports each finding as a `TaggedError`.',
            'The film render pass has no bearing on --fix, which belongs to oxlint.',
            '```ts',
            '// the film render pass ignores --fix; oxlint owns it',
            '```',
            '````md',
            '```ts',
            'handlers[i](event);',
            '```',
            '````',
            'After `film check <film>`, `UrlAtom` exposes the selected route.',
            '`bun run --cwd . lint` lints the repo.',
            'A film check run with --frob is not a command here.',
            'film check reads `--static` from its flags.',
            '`bun run lint -- --fix` fixes what it can; run `bun run --filter @manna/film test` first.',
            '',
            '- film render writes stills; Vite takes --host, not the CLI.',
            '- film render writes stills, and Vite takes --host, not the CLI.',
            '',
            '```sh',
            'bun run check <film>  # warns; film check --frob is wrong',
            '```',
            '',
            '> ```ts',
            '> handlers[i](event);',
            '> ```',
            '',
            '- ```ts',
            '  handlers[i](event);',
            '  ```',
            '',
            '| `film check <film> --static` | the static checks |',
            '| --- | --- |',
            '',
            '<!-- See [the draft](guide/draft.md). -->',
            '',
            '```ts',
            'a',
            '```ts',
            'Read [the gone guide](guide/gone.md).',
          ].join('\n'),
        };
        expect(drift(correct, code)).toEqual([]);
        expect(yield* anchorsDrift(root, [correct])).toEqual([]);
        expect(
          [
            ['const run = () => {\n  frobnicate(1);\n};\n', 'frobnicate'],
            ['use({ frobnicate: 1 });\n', 'frobnicate'],
            ['export const api = { read: 1 };\nuse({ write: 2 });\n', 'api.write'],
            ['const { frobnicate } = use();\n', 'frobnicate'],
            ['export class Review {\n  static read() {}\n}\n', 'Review.read'],
            ['interface Api {\n  readonly read: number;\n}\n', 'Api.read'],
            ['export const api = { read: 1, write };\n', 'api.write'],
            ['export const Store = Schema.Struct({ mtime: Schema.Number });\n', 'Store.mtime'],
            [
              'interface Deps {\n  readonly Review: unknown;\n}\nexport class Review {\n  static read() {}\n}\n',
              'Review.read',
            ],
            [
              'const f = () => {\n  const Review = 1;\n};\nexport class Review {\n  static read() {}\n}\n',
              'Review.read',
            ],
            [
              'interface Deps {\n  readonly Review: { read: 1 };\n}\nexport class Review {}\n',
              'Review.read',
            ],
            ['use({ Review: { read: 1 } });\n', 'Review.read'],
          ].map(([text = '', symbol = '']) => declares(text, symbol)),
        ).toEqual([false, false, false, true, true, true, true, true, true, true, false, false]);
        const whole: Doc = {
          path: 'whole.md',
          bases: ['', FILM_SRC],
          whole: true,
          text: 'Its time (`pacakges/film/src/core/time.ts` `frameAtOrAfter`), through `@manna/url-state`, `effect/Schema` and `tmp/logs/latest`.',
        };
        expect(yield* anchorsDrift(root, [whole])).toEqual([
          'whole.md: path pacakges/film/src/core/time.ts does not exist',
        ]);
      }),
    SPAWNS_MS,
  );

  it.effect('read the names code writes as a rename reads them, and a bare name against them', () =>
    Effect.sync(() => {
      const code = [
        "import { a } from './dir/pathWord.ts';",
        "export * from 'pkg/exportWord';",
        "describe('titleGone', () => { it.effect.layer(x)('layeredTitleGone', () => {}); });",
        "const tag = 'TagWord';",
        "const prose = 'a sentence naming proseGone';",
        'const tpl = `templateGone`;',
        '// commentGone',
        '/* blockGone */',
        'const obj = { keyWord: 1 };',
        "view.cdp('Domain.memberWord'); sendOn(wire, 'Domain.sentWord', { a });",
        "Effect.fn('Service.spanGone')(a); send('a sentence naming Domain.sentenceGone');",
        'class K { #privateWord = 1; }',
      ].join('\n');
      const written = new Set([
        ...wordsOf('code.ts', code),
        ...wordsOf('view.tsx', 'export const v = <PanelWord />;'),
        ...wordsOf(
          'config.json',
          '{ "files": ["**/*.ts"], // a comment\n "jsPluginsWord": ["ValueWord", "a sentence"], "laterKey": 1 }',
        ),
        ...wordsOf('bunfig.toml', '# tomlCommentGone\n[test]\nconcurrentTestGlob = "x"\n'),
      ]);
      expect(
        [
          ...['a', 'pathWord', 'exportWord', 'tag', 'TagWord', 'keyWord', 'privateWord'],
          ...['memberWord', 'sentWord'],
          ...['PanelWord', 'jsPluginsWord', 'ValueWord', 'laterKey', 'test', 'concurrentTestGlob'],
        ].filter((name) => !written.has(name)),
      ).toEqual([]);
      expect(
        [
          ...['titleGone', 'layeredTitleGone', 'proseGone', 'templateGone', 'commentGone'],
          ...['blockGone', 'tomlCommentGone', 'spanGone', 'sentenceGone'],
        ].filter((name) => written.has(name)),
      ).toEqual([]);
      const known = new Set(['drawRig', 'loadRigs', 'KNOBS', 'drawImage', 'RiveEngine']);
      expect(
        bareNameDrift(
          [
            'Loads with `loadRigsGone`, `Effect.runPoseGone` and `drawRigGone(rig)`; seconds in `TIMELINES_GONE`, `KNOBSGONE`.',
            'Parsed by `DOMParserGone` over `HTTPServerGone`.',
            'Linked to our file: [`linkedGone`](../canvas/rive.ts).',
            'Its budget is `16777216` bytes, held by `budgetGone`.',
            '',
            '- `rigGone` at `acb1daca`, then `loadRigsGone2`.',
          ].join('\n'),
          known,
        ),
      ).toEqual([
        '`loadRigsGone`: the code writes no loadRigsGone',
        '`Effect.runPoseGone`: the code writes no runPoseGone',
        '`drawRigGone(rig)`: the code writes no drawRigGone',
        '`TIMELINES_GONE`: the code writes no TIMELINES_GONE',
        '`KNOBSGONE`: the code writes no KNOBSGONE',
        '`DOMParserGone`: the code writes no DOMParserGone',
        '`HTTPServerGone`: the code writes no HTTPServerGone',
        '`linkedGone`: the code writes no linkedGone',
        '`budgetGone`: the code writes no budgetGone',
        '`loadRigsGone2`: the code writes no loadRigsGone2',
      ]);
      expect(
        bareNameDrift(
          [
            'The rig is `loadRigs()` over `KNOBS`; `drawRig` draws with `drawImage`, typed `RiveEngine`.',
            'Run `clear`, then `Look` at the `GET` from `RIVE`, on `XZoom`, in `PLH0Szn1yYNefD9pHcnyRivKRGpYGc2yfB`.',
            'Read `NORTH_STAR.md` and `rigs[key].memberGone`.',
            'Motion Canvas waits with [`waitUntilGone`](https://motioncanvas.io/api/core/flow).',
            'The rejected `atBeginGone` at `acb1daca` pair.',
            '',
            '| `motion-canvas/motion-canvas` | `rowGone` |',
            '| --- | --- |',
            '',
            '```ts',
            'blockSketchGone(ctx);',
            '```',
          ].join('\n'),
          known,
        ),
      ).toEqual([]);
    }),
  );

  it.effect.layer(BunServices.layer)(
    'keep the names of a file read before and unchanged since, and read a changed file anew',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const root = yield* fs.makeTempDirectoryScoped({ prefix: 'docs-written-' });
        const write = (file: string, text: string) =>
          fs.writeFileString(path.join(root, file), text);
        yield* write('.gitignore', '');
        yield* write('bun.lock', '{}');
        yield* write('kept.ts', 'export const keptName = 1;\n');
        yield* write('changed.ts', 'export const nameBefore = 1;\n');
        expect([...(yield* writtenIn(root, []))]).toEqual(
          expect.arrayContaining(['keptName', 'nameBefore']),
        );
        const cache = path.join(root, WRITTEN_CACHE);
        const held = yield* Effect.flatMap(
          fs.readFileString(cache),
          Schema.decodeUnknownEffect(WrittenCache),
        );
        const kept = held.files['kept.ts'] ?? { hash: '', words: [] };
        yield* keepWords(cache, {
          ...held,
          files: { ...held.files, 'kept.ts': { ...kept, words: ['plantedName'] } },
        });
        yield* write('changed.ts', 'export const nameAfter = 1;\n');
        const again = [...(yield* writtenIn(root, []))];
        expect(again).toEqual(expect.arrayContaining(['plantedName', 'nameAfter']));
        expect(again).not.toContain('nameBefore');
        expect(again).not.toContain('keptName');
      }).pipe(Effect.scoped),
  );

  it.effect.layer(BunServices.layer)(
    "read no name from the output an app's own .gitignore names, there or at any depth, and still read the sources beside it",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const root = yield* fs.makeTempDirectoryScoped({ prefix: 'docs-written-' });
        const write = (file: string, text: string) =>
          Effect.andThen(
            fs.makeDirectory(path.dirname(path.join(root, file)), { recursive: true }),
            fs.writeFileString(path.join(root, file), text),
          );
        yield* write('.gitignore', 'tmp/\n');
        yield* write('bun.lock', '{}');
        yield* write('apps/a/.gitignore', '/.one/\ngen\n');
        yield* write('apps/a/.one/types.ts', 'export const besideName = 1;\n');
        yield* write('apps/a/src/gen/x.ts', 'export const belowName = 1;\n');
        yield* write('apps/a/src/.one/x.ts', 'export const deeperName = 1;\n');
        yield* write('apps/b/gen/x.ts', 'export const otherAppName = 1;\n');
        const names = yield* writtenIn(root, ['apps/a', 'apps/b']);
        expect(
          ['besideName', 'belowName', 'deeperName', 'otherAppName'].filter((n) => names.has(n)),
        ).toEqual(['deeperName', 'otherAppName']);
      }).pipe(Effect.scoped),
  );

  it.effect.layer(BunServices.layer)(
    "show the design language's tokens as the player's sheet declares them",
    () =>
      Effect.gen(function* () {
        const root = yield* ROOT;
        const fs = yield* FileSystem.FileSystem;
        const [doc, sheet] = yield* Effect.all([
          fs.readFileString(`${root}/${DESIGN_LANGUAGE}`),
          fs.readFileString(`${root}/${TOKENS_CSS}`),
        ]);
        expect(tokenBlock(doc)).toEqual(declaredTokens(sheet));
        expect(tokenBlock(doc).length).toBeGreaterThan(0);
      }),
  );
});

/**
 * What a doc names that the code lacks, beyond its anchors, by its role: a
 * framework doc's every name (`drift`), a passing doc's routes and spans
 * (the owner's runbook, the prior arts and the app's README name routes
 * too), an anchored doc's rules (`film/<rule>`, on every line its anchors
 * are read from, and never read as a path), and a verify skill's doc its
 * rules likewise and each `bun run`
 * (`bun run --cwd apps/firsttheblade verify:drive`: a script of that package).
 */
const NAMES_DRIFT: Record<DocPlace['role'], (doc: Doc, code: Code) => ReadonlyArray<string>> = {
  framework: drift,
  spanned: (doc, code) =>
    spanDrift(markdownOf(doc.text), code).map((what) => `${doc.path}: ${what}`),
  anchored: (doc, code) =>
    ruleDrift(linesOf(markdownOf(doc.text)), code).map((what) => `${doc.path}: ${what}`),
  verify: (doc, code) => {
    const markdown = markdownOf(doc.text);
    return [...ruleDrift(linesOf(markdown), code), ...scriptDrift(markdown, code)].map(
      (what) => `${doc.path}: ${what}`,
    );
  },
};

describe.concurrent('each doc', () => {
  for (const place of PLACES) {
    it.effect.layer(BunServices.layer)(
      `${place.path}: name only routes, rules, scripts, paths, symbols, flags and findings the code has`,
      () =>
        Effect.gen(function* () {
          const root = yield* ROOT;
          const [code, doc] = yield* Effect.all([repoCode, readDoc(root, place)]);
          expect([
            ...NAMES_DRIFT[place.role](doc, code),
            ...(yield* anchorsDrift(root, [doc])),
          ]).toEqual([]);
        }),
      SPAWNS_MS,
    );
  }
});
