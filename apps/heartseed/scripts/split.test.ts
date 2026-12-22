/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish -- the test reads the app's own source files from disk, synchronously, and parses them; a parsed node's absent parts are null. */

/**
 * What v2 and the One 3 tree both import stands apart from either host: no
 * shared module reaches `one`, a `react-native` package or a `.swift` file
 * through its imports, however many modules away. Each shared module is
 * walked from its own source: every static and dynamic import, every
 * re-export and every `require` of a string is followed into each file that
 * may answer it, a platform's (`.ios`, `.native`, `.android`, `.web`) beside
 * the plain one, since One takes the iOS file on a phone. An import of types
 * alone is erased, so it is not followed. What lies outside the app is held
 * to a list: Effect, the core, the bundled texts and data files.
 */

import { describe, expect, it } from 'bun:test';
import { Predicate } from 'effect';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { parseSync, Visitor } from 'oxc-parser';

const APP = join(import.meta.dir, '..');

/** The modules both trees import: all of `src/app/`, the look's pure parts, and each module the One 3 ledger's rows call shared logic (O1 to O7, O9). */
const SHARED: ReadonlyArray<string> = [
  ...readdirSync(join(APP, 'src/app')).map((name) => `src/app/${name}`),
  'src/dictation/attempt.ts',
  'src/display.ts',
  'src/field/removal.ts',
  'src/first/verse.ts',
  'src/fsrs.ts',
  'src/garden.ts',
  'src/handbook.ts',
  'src/home.ts',
  'src/home/drawn.ts',
  'src/home/start.ts',
  'src/lists.ts',
  'src/look/scheme.ts',
  'src/matcher.ts',
  'src/matcher/align.ts',
  'src/matcher/hearings.ts',
  'src/matcher/numbers.ts',
  'src/matcher/words.ts',
  'src/natural/fall.ts',
  'src/natural/lexicon.ts',
  'src/natural/module.ts',
  'src/natural/plan.ts',
  'src/natural/state.ts',
  'src/passage.ts',
  'src/phrase.ts',
  'src/promises.ts',
  'src/promises/taught.ts',
  'src/sayit.ts',
  'src/session.ts',
  'src/session/run.ts',
  'src/voice/reading.ts',
];

const PLATFORMS = ['', '.ios', '.native', '.android', '.web'];
const ENDINGS = ['.ts', '.tsx'];

/** A module only a host has: One, a React Native package, a Swift source. */
const isHost = (name: string) =>
  /^(?:one|react-native[^/]*|@react-native[^/]*)(?:\/|$)/u.test(name) || name.endsWith('.swift');

/** A module outside the app that any host can load. */
const isOpen = (name: string) =>
  /^(?:effect(?:\/|$)|@manna\/core\/|virtual:heartseed-)/u.test(name) || name.endsWith('.json');

const literal = (node: { readonly type: string; readonly value?: unknown } | undefined) => {
  if (node?.type !== 'Literal' || !Predicate.isString(node.value)) return [];
  return [node.value];
};

/** The modules a source loads when it runs, as it names them. */
const loadsOf = (file: string, text: string): ReadonlyArray<string> => {
  const found: string[] = [];
  new Visitor({
    ImportDeclaration: (node) => {
      const erased =
        node.importKind === 'type' ||
        (node.specifiers.length > 0 &&
          node.specifiers.every(
            (each) => each.type === 'ImportSpecifier' && each.importKind === 'type',
          ));
      if (!erased) found.push(node.source.value);
    },
    ExportAllDeclaration: (node) => {
      if (node.exportKind !== 'type') found.push(node.source.value);
    },
    ExportNamedDeclaration: (node) => {
      if (node.exportKind !== 'type' && node.source !== null) found.push(node.source.value);
    },
    ImportExpression: (node) => void found.push(...literal(node.source)),
    CallExpression: (node) => {
      if (node.callee.type === 'Identifier' && node.callee.name === 'require')
        found.push(...literal(node.arguments[0]));
    },
  }).visit(parseSync(file, text, { sourceType: 'module' }).program);
  return found;
};

/** Every file of the app that may answer `name` imported from `file`; none when it is no source of the app's. */
const answersOf = (file: string, name: string): ReadonlyArray<string> => {
  if (!name.startsWith('.')) return [];
  const path = normalize(join(dirname(file), name));
  const bases = [path.replace(/\.tsx?$/u, ''), join(path, 'index')];
  return bases
    .flatMap((base) =>
      PLATFORMS.flatMap((platform) => ENDINGS.map((ending) => `${base}${platform}${ending}`)),
    )
    .filter((each) => existsSync(join(APP, each)));
};

interface Reach {
  /** Each host's module reached, as `<the source that names it> <the module>`. */
  readonly host: ReadonlyArray<string>;
  /** Each other module reached that is neither the app's own source nor on the list. */
  readonly other: ReadonlyArray<string>;
  /** The app's sources walked, the entries among them. */
  readonly walked: ReadonlyArray<string>;
}

/** The modules a source of the app loads, each source read and parsed once however many walks pass it. */
const loadsIn = (() => {
  const read = new Map<string, ReadonlyArray<string>>();
  return (file: string): ReadonlyArray<string> => {
    const known = read.get(file);
    if (known !== undefined) return known;
    const loads = loadsOf(file, readFileSync(join(APP, file), 'utf8'));
    read.set(file, loads);
    return loads;
  };
})();

/** What `entries` reach through their imports. */
const reachOf = (entries: ReadonlyArray<string>): Reach => {
  const host = new Set<string>();
  const other = new Set<string>();
  const walked = new Set(entries);
  for (const file of walked) {
    for (const name of loadsIn(file)) {
      const answers = answersOf(file, name);
      for (const each of answers) walked.add(each);
      if (isHost(name)) host.add(`${file} ${name}`);
      else if (answers.length === 0 && !isOpen(name)) other.add(`${file} ${name}`);
    }
  }
  return {
    host: [...host].toSorted(),
    other: [...other].toSorted(),
    walked: [...walked].toSorted(),
  };
};

describe('what both trees import', () => {
  it.each(SHARED.map((file) => [file]))(
    '%s reaches no `one`, `react-native` or `.swift` import, nor any module off the list',
    (file) => {
      const { host, other } = reachOf([file]);
      expect({ host, other }).toEqual({ host: [], other: [] });
    },
  );

  it('are walked from the app’s services, commands and atoms down to its matcher and garden', () => {
    const { walked } = reachOf(SHARED);
    expect(walked).toEqual(
      expect.arrayContaining([
        'src/app/atoms.ts',
        'src/app/commands.ts',
        'src/app/device.ts',
        'src/app/heard.ts',
        'src/app/services.ts',
        'src/garden.ts',
        'src/matcher/align.ts',
        'src/natural/route.ts',
        'src/session/service.ts',
      ]),
    );
  });
});

describe('the One 3 store', () => {
  it('is handed what opens it: it reaches no `one`, `react-native` or `.swift` import, nor any module off the list', () => {
    const { host, other } = reachOf(['app-one3/state/store.ts']);
    expect({ host, other }).toEqual({ host: [], other: [] });
  });
});

describe('what v2 keeps', () => {
  it('src/app.ts gives the live layers: the walk finds One, React Native and the four Swift packages under it', () => {
    expect(reachOf(['src/app.ts']).host).toEqual([
      'src/app.ts one',
      'src/dictation/source.ios.ts ../../native/dictation/Dictation.swift',
      'src/foreground/source.ts react-native',
      'src/garden/chime.ios.ts ../../native/growth/Growth.swift',
      'src/natural/source.ios.ts ../../native/natural/Natural.swift',
      'src/sayit/live.ts one',
      'src/store.ts one',
      'src/voice/source.ios.ts ../../native/voice/Voice.swift',
    ]);
  });

  it('src/home/icons.ts reaches the icons’ images and nothing else', () => {
    const { host, other } = reachOf(['src/home/icons.ts']);
    expect(host).toEqual([]);
    expect(other).toHaveLength(24);
    expect(
      other.filter((each) => !/ \.\.\/\.\.\/assets\/home\/[a-z]+-(?:dark|light)\.png$/u.test(each)),
    ).toEqual([]);
  });
});

describe('the imports read', () => {
  it('are each one that runs, static, dynamic, re-exported or required, and none of types alone', () => {
    const text = [
      "import a from 'default';",
      "import 'bare';",
      "import { type B, c } from 'mixed';",
      "import * as d from 'space';",
      "export * from 'all';",
      "export { e } from 'named';",
      "const f = () => import('dynamic');",
      "const g = require('required');",
      "import type { H } from 'type';",
      "import { type I } from 'type-name';",
      "export type { J } from 'type-export';",
      "export type * from 'type-all';",
    ].join('\n');
    expect(loadsOf('src/made.ts', text).toSorted()).toEqual([
      'all',
      'bare',
      'default',
      'dynamic',
      'mixed',
      'named',
      'required',
      'space',
    ]);
  });
});
