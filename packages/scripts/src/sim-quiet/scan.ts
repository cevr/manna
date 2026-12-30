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

/** Between two words of a command line: spaces, or a line carried on. */
const SPACE = /(?:\s|\\\n)+/.source;
/** The same within one line, which a program's name may end. */
const SAME_LINE = /(?:[^\S\n]|\\\n)+/.source;
/** Between two words of a command: a command line's space, or the end of one item of a list and the start of the next. */
const GAP = `(?:${SPACE}|['"\\x60]\\s*,\\s*['"\\x60])`;
/** Options before the word looked for, each with its value or none: `--set testing `. */
const OPTIONS = `(?:${SPACE}--?[\\w-]+(?:=[^\\s'"]+)?(?:${SPACE}(?:"[^"\\n]*"|[^\\s'",-][^\\s'",]*))?)*`;
/** The programs that drive an app in a simulator. */
const DRIVERS = '(?:agent-device|argent|idb)';
/** Where a program may lie, or whose package it is, and the version asked for. */
const PLACE = /(?:[^\s'"\x60=;|&()]*\/)?/.source;
const VERSION = /(?:@[\w.^~-]+)?/.source;
/** The words that make an `argent` a program and not the colour. */
const ARGENT = /(?:run|e2e|server|lens|mcp|tools|link|--?[a-z]|["']?\$)/.source;
/** The commands that start nothing and reach no app. */
const STILL = /(?:list-targets|devices|help|version|--help|--version)(?![\w-])/.source;
/**
 * The words a sentence goes on with after a program's name (`idb read no
 * screen`). Any other word is a command, so a program's new command is one too.
 */
const SAID =
  /(?:is(?!\s+(?:visible|hidden|exists|editable|enabled|selected|focused|checked|text)\b)|was|are|has|had|can|cannot|could|did|does|will|would|must|should|may|not|never|read|said|gave|failed|answered|and|or|in|on|for|to|from|with|at)\b/
    .source;

const STARTS: ReadonlyArray<Start> = [
  {
    what: 'simctl',
    found: new RegExp(`(?<![=!]==?\\s*)(['"\\x60])${PLACE}simctl\\1`, 'g'),
    held: throughPilot,
  },
  {
    what: 'a simctl command line that starts a simulator or something in it',
    found: new RegExp(
      `(?<!['"\\x60])\\bsimctl[^\\S\\n]*(?:['"\\x60)]|\\\\?$)|\\bsimctl${OPTIONS}${SPACE}["']?(?:(?:boot|bootstatus|launch|spawn|openurl|push)\\b|\\$)`,
      'gm',
    ),
    held: ({ line }) => heldInLine(line),
  },
  {
    what: "a driver of a simulator's app",
    found: new RegExp(
      [
        `(?<![=!]==?\\s*)(['"\\x60])${PLACE}${DRIVERS}${VERSION}\\1`,
        `(?<![\\w-])(?:argent${VERSION}${SAME_LINE}(?=${ARGENT})|(?:agent-device|idb)${VERSION}${SAME_LINE})(?!${SAID}|${STILL})(?:--?)?["']?[\\w$]`,
        `=(?:["']?\\$\\([^)\\n]*[\\s/]|${PLACE})${DRIVERS}(?=\\)|\\s*(?:$|[;&]))`,
      ].join('|'),
      'gm',
    ),
    held: (at) => at.file === NAMES || throughPilot(at) || heldInLine(at.line),
  },
  {
    what: "a build tool's run on a simulator",
    found: new RegExp(
      `(?<![=!]==?\\s*)(['"\\x60])run[:-]ios\\1(?!\\s*:)|(?<!['"\\x60])\\brun[:-]ios\\b|\\brun[:-]ios\\b(?=\\s+\\S)|\\bexpo${GAP}start\\b[^\\n;&|\\]]*?(?:--ios|\\s-i|['"]-i)\\b`,
      'g',
    ),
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
    found: new RegExp(
      [
        `\\bopen(?:${GAP}-\\w+)*?${GAP}-\\w*[ab]${GAP}['"]?(?:Simulator|com\\.apple\\.iphonesimulator)\\b`,
        `\\bopen${GAP}[^\\n;|&]*?\\bSimulator\\.app\\b`,
        `\\bSimulator\\.app/Contents/MacOS/Simulator\\b`,
        `\\bapp(?:lication)?(?:\\s+id)?\\s*\\(?\\s*\\\\?["'](?:Simulator|com\\.apple\\.iphonesimulator)\\b`,
      ].join('|'),
      'gi',
    ),
    held: ({ line }) => heldInLine(line),
  },
];

/** A test, or a file of one's fixtures, in a language that holds a command as a string. */
const TEST = /(?:\.test|\/fixtures\/.*)\.[cm]?[jt]sx?$/;
/** A call that starts a process, its list of words not yet closed. */
const SPAWNER =
  /(?:\bBun\.spawn(?:Sync)?|\b(?:spawnSync|execSync|execFile(?:Sync)?|execa\w*)|(?<![\w.$])(?:exec|spawn)|\bChildProcess\.make)\s*\([^()]*$|(?<![\w\\])\$`[^`]*$/;
/** A string that ends on its line. */
const STRING = /(['"`])(?:\\.|(?!\1)[^\\\n])*\1/g;

/** Whether what follows is handed to a process, by a call that is not itself inside a string. */
const spawned = (before: string) =>
  Option.exists(Option.fromNullishOr(SPAWNER.exec(before)), ({ index }) => {
    const line = before.slice(before.lastIndexOf('\n', index) + 1, index);
    return !/['"`]/.test(line.replaceAll(STRING, ''));
  });

const COMMENT = /^[^\S\n]*(?:\/\/|\/\*|\*|#).*$/gm;

/** The text with its comment lines blanked, each line where it was. */
const codeOf = (text: string) => text.replaceAll(COMMENT, '');

/**
 * Each start in `file` outside a door, as `<file>:<line> <what>`. A test's
 * strings are its cases, so there a command counts only when a call that
 * starts a process is handed it.
 */
export const unmuted = (file: string, text: string): ReadonlyArray<string> => {
  if (DOORS.includes(file)) return [];
  const code = codeOf(text);
  const lines = code.split('\n');
  const pilot = pilotCalls(file, code);
  const test = TEST.test(file);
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
      return Option.toArray(
        Option.liftPredicate(
          `${file}:${at} ${what}`,
          () => !held(start) && (!test || spawned(before)),
        ),
      );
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

/** The files the search leaves out: text and data, and by name this file's own patterns. */
export const LEFT_OUT = [
  ...['md', 'txt', 'jsonl', 'svg', 'html'].map((ending) => `:!*.${ending}`),
  ':(exclude,glob)**/[!p]*.json',
  ':!packages/scripts/src/sim-quiet/scan.ts',
];

const CODE = new Set(
  'ts tsx mts cts js jsx mjs cjs sh bash zsh fish ksh command applescript py rb pl php lua swift yml yaml'.split(
    ' ',
  ),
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
