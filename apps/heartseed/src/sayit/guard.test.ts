/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish -- the guard reads the app's own source files from disk, synchronously, and parses them; a parsed node's absent parts are null. */

/**
 * The rules no unit run can see, read from the app's sources:
 *
 * - A release build never hears a scripted recital. `src/app.ts` reads
 *   `__DEV__` once, in its `dev` line, and nothing from the environment, and
 *   hands it with One's device info to `src/app/heard.ts`, which reads
 *   neither: it asks `sourceKind({ dev, simulator })` for the kind, and calls
 *   `replaySource` only in the branch where that kind is `'replay'`. The rule
 *   itself (`src/sayit/source.ts`) reads neither `__DEV__` nor the
 *   environment, and the probe's plan reaches no screen but through it.
 * - The app builds one Dictation: only `src/app/services.ts`, which
 *   `src/app.ts` alone builds, (and the development probe) build the service, and Today reaches it only through
 *   `src/app.ts`.
 * - Say it reads no word aloud: Say it names no voice, and Today and Say it
 *   name no speech synthesis or announcement. Today holds Listen alone
 *   (`voiceView`, `listenTo` and `readingAloud` from `src/app.ts`) and
 *   reads aloud only through `listenTo`; the voice's pill
 *   (`src/settings/choices.tsx`) alone takes `cycleVoice` and the natural
 *   voice's line (`naturalView`, `retryNatural`). The first
 *   minute's hear phase and Today's Listen are the voice's two readers,
 *   beside the light probe (`app/probe/light.tsx`), a development probe.
 *   Only the natural voice's router (`src/natural/route.ts`) and its
 *   development probe (`app/probe/natural.tsx`) build the voice.
 * - Today's hold on the words of a reading under way grows its voice atoms
 *   by `seekTo`, `holdReading` and `letGo`, which come only from
 *   `src/app.ts`: only Today, the first minute's hear phase and the light
 *   probe take them, and hand them
 *   to the reading view (`src/reading/view.tsx`), and no other source
 *   seeks, pauses or resumes the voice itself.
 * - A word lit is felt by a soft tick: the app's one call of One's haptics
 *   is `impact('soft')`, in Say it's live parts.
 *
 * The scans read tracked files only: One writes `app/routes.d.ts` and
 * `.one-native-source.*` (both gitignored).
 */

import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parseSync, Visitor } from 'oxc-parser';

const APP = join(import.meta.dir, '..', '..');

const generated = (path: string) =>
  path === 'app/routes.d.ts' ||
  path.split('/').some((part) => part.startsWith('.one-native-source.'));

/** The app's non-test TypeScript sources under `folder`, as paths from the app. */
const sourcesUnder = (folder: string): ReadonlyArray<string> =>
  readdirSync(join(APP, folder), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(APP, join(entry.parentPath, entry.name)))
    .filter(
      (path) =>
        /\.tsx?$/.test(path) &&
        !/\.test\.tsx?$/.test(path) &&
        !path.startsWith('src/test/') &&
        !generated(path),
    )
    .toSorted();

const SOURCES = [...sourcesUnder('app'), ...sourcesUnder('src')];

/** The reading view's hold atoms of `src/app.ts`, which Today takes beside the voice's pill and Listen, and the first minute beside its own reading. */
const HOLD = ['seekTo', 'holdReading', 'letGo'];

const read = (path: string) => readFileSync(join(APP, path), 'utf8');

/** A source with its comments blanked, so a doc comment's words count for nothing. */
const code = (path: string) => {
  const text = read(path);
  const { comments } = parseSync(path, text, { sourceType: 'module' });
  return comments.reduce(
    (out, comment) =>
      out.slice(0, comment.start) +
      ' '.repeat(comment.end - comment.start) +
      out.slice(comment.end),
    text,
  );
};

/** The module specifiers a source imports, with the names it takes from each. */
const importsOf = (path: string) => {
  const found: Array<{ readonly from: string; readonly names: ReadonlyArray<string> }> = [];
  new Visitor({
    ImportDeclaration: (node) =>
      void found.push({
        from: node.source.value,
        names: (node.specifiers ?? []).flatMap((specifier) => {
          if (specifier.type !== 'ImportSpecifier' || specifier.imported.type !== 'Identifier')
            return [];
          return [specifier.imported.name];
        }),
      }),
  }).visit(parseSync(path, read(path), { sourceType: 'module' }).program);
  return found;
};

describe('the source a build hears', () => {
  const live = 'src/app.ts';
  const path = 'src/app/heard.ts';
  const text = read(path);
  const program = parseSync(path, text, { sourceType: 'module' }).program;
  const liveText = read(live);
  const liveProgram = parseSync(live, liveText, { sourceType: 'module' }).program;
  const slice = (node: { readonly start: number; readonly end: number }, from = text) =>
    from.slice(node.start, node.end).replace(/\s+/g, ' ');
  const declared = new Map<string, string>();
  const liveDeclared = new Map<string, string>();
  const replayBranches: Array<{ readonly start: number; readonly end: number }> = [];
  const replayCalls: number[] = [];
  const devReads: number[] = [];
  new Visitor({
    VariableDeclarator: (node) => {
      if (node.id.type === 'Identifier' && node.init !== null)
        declared.set(node.id.name, slice(node.init));
    },
    IfStatement: (node) => {
      if (slice(node.test) === "kind === 'replay'") replayBranches.push(node.consequent);
    },
    CallExpression: (node) => {
      if (node.callee.type === 'Identifier' && node.callee.name === 'replaySource')
        replayCalls.push(node.start);
    },
  }).visit(program);
  new Visitor({
    VariableDeclarator: (node) => {
      if (node.id.type === 'Identifier' && node.init !== null)
        liveDeclared.set(node.id.name, slice(node.init, liveText));
    },
    Identifier: (node) => {
      if (node.name === '__DEV__') devReads.push(node.start);
    },
  }).visit(liveProgram);

  it('takes dev from __DEV__ alone, and the kind from sourceKind over dev and the device info', () => {
    expect(liveDeclared.get('dev')).toBe("typeof __DEV__ !== 'undefined' && __DEV__");
    expect(declared.get('kind')).toBe('sourceKind({ dev, simulator })');
    expect(declared.get('simulator')).toBe('yield* onSimulator');
    expect(declared.get('onSimulator')).toMatch(
      /^Effect\.flatMap\(Device, \(device\) => device\.simulator\)\.pipe\( Effect\.timeout\(DEVICE_WAIT\), Effect\.orElseSucceed\(\(\) => false\),? \)$/,
    );
    expect(liveDeclared.get('liveDevice')).toMatch(
      /^Layer\.succeed\( Device, Device\.of\(\{ simulator: Effect\.tryPromise\(\(\) => One\.Device\.getInfo\(\)\)\.pipe\( Effect\.map\(\(info\) => info\.isSimulator\),? \),? \}\),? \)$/,
    );
    expect(liveDeclared.get('appSource')).toMatch(
      /^heardSource\(\{ dev, microphoneSource, replaySource,? \}\)\.pipe\(Layer\.provide\(liveDevice\)\)$/,
    );
    const dev = liveText.indexOf('const dev = ');
    expect(devReads.length).toBe(2);
    expect(devReads.every((at) => at > dev && at < liveText.indexOf(';', dev))).toBe(true);
    const shared = SOURCES.filter((source) => source.startsWith('src/app/'));
    expect(shared).toContain(path);
    expect(shared.filter((source) => /__DEV__/.test(code(source)))).toEqual([]);
    for (const source of [live, ...shared])
      expect(code(source)).not.toMatch(/process\.env|import\.meta\.env/);
    expect(code(live).match(/\bdev\s*:[^,\n]*/g)).toBeNull();
    expect(code('src/app/services.ts').match(/\bdev\s*:[^,\n]*/g)).toEqual([
      'dev: parts.dev ?? false',
    ]);
    expect(code(live)).toMatch(/natural: naturalModule,\s*dev,/);
  });

  it('calls replaySource only where the kind is the replay, with the simulator plan', () => {
    expect(replayCalls.length).toBe(1);
    expect(
      replayCalls.every((at) =>
        replayBranches.some((branch) => at > branch.start && at < branch.end),
      ),
    ).toBe(true);
    expect(code(path)).toContain('replaySource(recite(passage.text, SIMULATOR_PLAN))');
  });

  it('decides by a rule that reads no build flag or environment, whose plan reaches no screen but through src/app.ts', () => {
    expect(code('src/sayit/source.ts')).not.toMatch(/__DEV__|process\.env|import\.meta\.env/);
    const planners = SOURCES.filter((source) =>
      importsOf(source).some(({ names }) => names.includes('SIMULATOR_PLAN')),
    );
    expect(planners).toEqual([path]);
    const hearers = SOURCES.filter((source) =>
      importsOf(source).some(({ names }) => names.includes('heardSource')),
    );
    expect(hearers).toEqual([live]);
    const replayers = SOURCES.filter((source) => /\breplaySource\b/.test(code(source)));
    expect(replayers).toEqual([
      'app/probe/dictation.tsx',
      'src/app.ts',
      'src/app/heard.ts',
      'src/dictation/source.ios.ts',
      'src/dictation/source.ts',
    ]);
  });
});

describe('the one Dictation', () => {
  it('is built only in src/app.ts and the development probe, and Today reaches it through src/app.ts', () => {
    const builders = SOURCES.filter(
      (source) =>
        !source.startsWith('src/dictation') &&
        importsOf(source).some(
          ({ from, names }) => /(^|\/)dictation$/.test(from) && names.includes('layer'),
        ),
    );
    expect(builders).toEqual(['app/probe/dictation.tsx', 'src/app/services.ts']);
    const makers = SOURCES.filter((source) =>
      importsOf(source).some(({ names }) => names.includes('appServices')),
    );
    expect(makers).toEqual(['src/app.ts']);
    const today = importsOf('app/index.tsx').map(({ from }) => from);
    expect(today).toContain('../src/app');
    expect(today.filter((from) => from.includes('dictation'))).toEqual([]);
  });
});

describe('Say it aloud', () => {
  it('reads no word aloud: Say it names no voice, and Today and Say it name no speech synthesis or announcement', () => {
    const files = SOURCES.filter(
      (source) =>
        source === 'app/index.tsx' || source === 'src/sayit.ts' || source.startsWith('src/sayit/'),
    );
    expect(files.length).toBeGreaterThanOrEqual(6);
    const speaking = files.filter((source) =>
      /SpeechSynthesis|One\.Speech|announceForAccessibility|AccessibilityInfo/.test(code(source)),
    );
    expect(speaking).toEqual([]);
    const voiced = files.filter(
      (source) => source !== 'app/index.tsx' && /voice|Voice/.test(code(source)),
    );
    expect(voiced).toEqual([]);
  });

  it('lets Today hold Listen alone: it takes only voiceView, listenTo and readingAloud of the voice, from src/app.ts, and reads aloud only through listenTo', () => {
    const today = importsOf('app/index.tsx');
    expect(today.filter(({ from }) => /voice/.test(from))).toEqual([]);
    const taken = today
      .filter(({ from }) => /(^|\/)app$/.test(from))
      .flatMap(({ names }) =>
        names.filter(
          (name) =>
            /voice|Voice|listen|hush|read|Read|natural|Natural/.test(name) && !HOLD.includes(name),
        ),
      );
    expect(taken.toSorted()).toEqual(['listenTo', 'readingAloud', 'voiceView']);
    expect(code('app/index.tsx')).not.toMatch(/\.read\(|\blisten\b|\bhush\b|\.choose\(/);
    expect([...code('app/index.tsx').matchAll(/\blistenTo\b/g)].length).toBe(2);
    expect(code('app/index.tsx')).toContain('useAtomSet(listenTo)');
  });

  it('leaves reading aloud to the first minute’s hear phase, Today’s Listen and the light probe: only src/first takes the hear phase’s reading atoms from src/app.ts, only Today and the light probe take Listen, only the choices take the pill’s cycle and the natural voice’s line, and only the natural voice’s router and its development probe build the voice', () => {
    const takers = (atoms: readonly string[]) =>
      SOURCES.filter((source) =>
        importsOf(source).some(
          ({ from, names }) =>
            /(^|\/)app$/.test(from) && names.some((name) => atoms.includes(name)),
        ),
      );
    expect(takers(['listen', 'hush'])).toEqual(['src/first/screen.tsx']);
    expect(takers(['voiceView'])).toEqual([
      'app/index.tsx',
      'app/probe/light.tsx',
      'src/first/screen.tsx',
      'src/settings/choices.tsx',
    ]);
    expect(takers(['cycleVoice'])).toEqual(['src/settings/choices.tsx']);
    expect(takers(['listenTo', 'readingAloud'])).toEqual(['app/index.tsx', 'app/probe/light.tsx']);
    expect(takers(['naturalView', 'retryNatural'])).toEqual(['src/settings/choices.tsx']);
    const builders = SOURCES.filter(
      (source) =>
        !source.startsWith('src/voice') &&
        importsOf(source).some(
          ({ from, names }) => /(^|\/)voice$/.test(from) && names.includes('layer'),
        ),
    );
    expect(builders).toEqual(['app/probe/natural.tsx', 'src/natural/route.ts']);
  });

  it('grows Today’s voice atoms by the hold’s seekTo, holdReading and letGo, from src/app.ts alone: only Today, the first minute’s hear phase and the light probe take them (the reading view is handed them), and no other source seeks, pauses or resumes the voice', () => {
    const atoms = code('src/app/atoms.ts');
    expect(HOLD.filter((name) => atoms.includes(`  ${name}: runtime.fn(`))).toEqual(HOLD);
    const made =
      /export const \{([^}]*)\} = appAtoms\(runtime\);/.exec(code('src/app.ts'))?.[1] ?? '';
    expect(HOLD.filter((name) => made.split(/[\s,]+/).includes(name))).toEqual(HOLD);
    const takers = SOURCES.filter((source) =>
      importsOf(source).some(
        ({ from, names }) => /(^|\/)app$/.test(from) && names.some((name) => HOLD.includes(name)),
      ),
    );
    expect(takers).toEqual(['app/index.tsx', 'app/probe/light.tsx', 'src/first/screen.tsx']);
    for (const taker of takers) {
      const taken = importsOf(taker)
        .filter(({ from }) => /(^|\/)app$/.test(from))
        .flatMap(({ names }) => names.filter((name) => HOLD.includes(name)));
      expect(taken.toSorted()).toEqual(HOLD.toSorted());
    }
    const voiceOwners = (source: string) =>
      source === 'src/app/atoms.ts' ||
      source === 'src/voice.ts' ||
      source.startsWith('src/voice/') ||
      source.startsWith('src/natural/');
    const steering = SOURCES.filter(
      (source) => !voiceOwners(source) && /\.(seek|pause|resume)\b/.test(code(source)),
    );
    expect(steering).toEqual([]);
  });
});

describe('the tick', () => {
  it('is soft: the app’s one call of One’s haptics is impact("soft"), in Say it’s live parts', () => {
    const calls = SOURCES.flatMap((source) =>
      [...code(source).matchAll(/One\.Haptics\.(\w+)\(([^)]*)\)/g)].map(
        (match) => `${source} ${match[1]}(${match[2]})`,
      ),
    );
    expect(calls).toEqual(["src/sayit/live.ts impact('soft')"]);
  });
});
