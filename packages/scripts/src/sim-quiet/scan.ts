/**
 * What starts a simulator, or drives an app in one, in a file's text, and the
 * doors that hold its sound off the Mac's speakers first. A start outside a
 * door is one the owner could hear. A file is judged by each call it makes,
 * never by what it imports.
 */
import { Array as Arr, Option } from 'effect';

/** The driver's door: the one module that runs `simctl` and the drivers. */
const DRIVER = 'packages/sim/src/mute.ts';
/** The pilot's door and its rule: it refuses a simulator not yet held muted. */
const PILOT = ['apps/hymnal/tools/ios-spawn.ts', 'apps/hymnal/tools/ios-mute.ts'];
/** The one unmuted path, by name: the control run of the owner's ear check. */
const EAR_CHECK = 'packages/sim/sim-mute/ear-check.sh';
/** The list of the drivers' names, which starts nothing. */
const NAMES = 'packages/sim/src/tools.ts';
const DOORS = [DRIVER, ...PILOT, EAR_CHECK];

/** A command line that holds the mute itself, before what it starts. */
const heldInLine = (line: string) => /sim-mute (hold \S+ &&|run --) /.test(line);

/** What a file in the pilot's folder calls the functions it imports from the pilot's door. */
const pilotCalls = (file: string, code: string): ReadonlyArray<string> => {
  if (!file.startsWith('apps/hymnal/tools/')) return [];
  return [
    ...code.matchAll(/\bimport\s*\{([^}]*)\}\s*from\s*['"]\.{1,2}\/ios-spawn(?:\.ts)?['"]/g),
  ].flatMap(([, names = '']) =>
    names
      .split(',')
      .flatMap((name) => Option.toArray(Arr.last(name.trim().split(/\s+/))))
      .filter((name) => name !== ''),
  );
};

/** The function whose argument list, a list of words, begins just before what is found: `run(['xcrun', `. */
const CALLEE = /(?<![\w.$])(\w+)\(\s*\[\s*(?:['"]xcrun['"]\s*,\s*)?$/;

interface Found {
  readonly file: string;
  /** The code before the start, from the start on, and the line it is on. */
  readonly before: string;
  readonly after: string;
  readonly line: string;
  readonly pilot: ReadonlyArray<string>;
}

interface Start {
  readonly what: string;
  readonly found: RegExp;
  readonly held: (at: Found) => boolean;
}

const throughPilot = ({ before, pilot }: Found) =>
  Option.exists(Option.fromNullishOr(CALLEE.exec(before)?.[1]), (name) => pilot.includes(name));

const STARTS: ReadonlyArray<Start> = [
  {
    what: 'simctl',
    found: /(?<![=!]==?\s*)(['"`])simctl\1/g,
    held: throughPilot,
  },
  {
    what: 'a simctl command line that starts a simulator or something in it',
    found:
      /(?<!['"`])\bsimctl(?:\s+["']?(?:boot|bootstatus|launch|spawn|openurl|push)\b|\s+["']?\$|[^\S\n]*(?:['"`)]|\\?$))/gm,
    held: ({ line }) => heldInLine(line),
  },
  {
    what: "a driver of a simulator's app",
    found:
      /(?<![=!]==?\s*)(['"`])(?:agent-device|argent|idb)\1|(?:^|[;|(]|&&|\$`|:\s*")[^\S\n]*(?:agent-device|argent|idb)[^\S\n]+[\w"'$-]/gm,
    held: (at) => at.file === NAMES || throughPilot(at) || heldInLine(at.line),
  },
  {
    what: "a build tool's run on a simulator",
    found: /\b(?:one|expo)\s+run:ios\b|\brun-ios\b/g,
    held: ({ line }) => heldInLine(line),
  },
  {
    what: "xcodebuild's tests on a simulator",
    found:
      /\bxcodebuild\b(?:['"`]\s*,\s*[^\]]*?['"]|(?:[^\n;&|]|\\\n)*?\s)test(?:-without-building)?(?![\w-])/g,
    held: ({ after, line }) => heldInLine(line) || /^[^;\]]{0,300}platform=macOS/.test(after),
  },
  {
    what: 'the Simulator app',
    found:
      /\bopen(?:['"]\s*,\s*['"]|\s+)(?:-\w+\s+)*-\w*[ab](?:['"]\s*,\s*['"]|\s+)['"]?(?:Simulator|com\.apple\.iphonesimulator)\b/g,
    held: ({ line }) => heldInLine(line),
  },
];

const COMMENT = /^[^\S\n]*(?:\/\/|\/\*|\*|#).*$/gm;

/** The text with its comment lines blanked, each line where it was. */
const codeOf = (text: string) => text.replaceAll(COMMENT, '');

/** Each start in `file` outside a door, as `<file>:<line> <what>`. */
export const unmuted = (file: string, text: string): ReadonlyArray<string> => {
  if (DOORS.includes(file)) return [];
  const code = codeOf(text);
  const lines = code.split('\n');
  const pilot = pilotCalls(file, code);
  return STARTS.flatMap(({ what, found, held }) =>
    [...code.matchAll(found)].flatMap((match) => {
      const before = code.slice(0, match.index);
      const at = before.split('\n').length;
      const start = {
        file,
        before,
        after: code.slice(match.index),
        line: lines[at - 1] ?? '',
        pilot,
      };
      return Option.toArray(Option.liftPredicate(`${file}:${at} ${what}`, () => !held(start)));
    }),
  );
};

/** The words one of which each start holds, to find the files worth reading. */
export const WORDS = [
  'simctl',
  'agent-device',
  'argent',
  'idb',
  'xcodebuild',
  'Simulator',
  'iphonesimulator',
  'run:ios',
  'run-ios',
];

/** The files the search leaves out: text and data, tests, their fixtures and this file's own patterns. */
export const LEFT_OUT = [
  ...['md', 'txt', 'jsonl', 'svg', 'html'].map((ending) => `:!*.${ending}`),
  ':(exclude,glob)**/[!p]*.json',
  ':!*.test.*',
  ':!**/fixtures/**',
  ':!packages/scripts/src/sim-quiet/scan.ts',
];

const CODE = new Set(
  'ts tsx mts cts js jsx mjs cjs sh bash zsh fish command py rb swift yml yaml'.split(' '),
);
/** Text and data, which no one runs, whatever its first line. */
const DATA = new Set('md mdx json jsonl txt svg html css tsv csv lock toml'.split(' '));

const endingOf = (file: string) => {
  const name = file.slice(file.lastIndexOf('/') + 1);
  return Option.liftPredicate(name.slice(name.lastIndexOf('.') + 1), () => name.includes('.'));
};

/** Whether a file by this name may start a process, so its text is worth reading. */
export const readable = (file: string) =>
  /(^|\/)package\.json$/.test(file) || !Option.exists(endingOf(file), (ending) => DATA.has(ending));

/** Whether a file starts processes: code, a script or a manifest by its name, one with no ending, or any that begins with `#!`. */
export const runs = (file: string, text: string) =>
  /(^|\/)package\.json$/.test(file) ||
  Option.match(endingOf(file), { onNone: () => true, onSome: (ending) => CODE.has(ending) }) ||
  text.startsWith('#!');
