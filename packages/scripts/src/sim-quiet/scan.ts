/**
 * What starts a simulator, or something in one, in a file's text, and the
 * doors that hold its sound off the Mac's speakers first. A start outside a
 * door is one the owner could hear.
 */
import { Option } from 'effect';

/** The driver's door: `simctl` over a device only `hold` answers. */
const DRIVER = 'packages/sim/src/mute.ts';
/** The pilot's door and its rule: it refuses a simulator not yet held muted. */
const PILOT = ['apps/hymnal/tools/ios-spawn.ts', 'apps/hymnal/tools/ios-mute.ts'];
/** The one unmuted path, by name: the control run of the owner's ear check. */
const EAR_CHECK = 'packages/sim/sim-mute/ear-check.sh';
/** The list of the drivers' names, which starts nothing. */
const NAMES = 'packages/sim/src/tools.ts';

const importsFrom = (text: string, module: RegExp) =>
  [...text.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)].some((found) => module.test(found[1] ?? ''));

const throughPilot = (file: string, text: string) =>
  PILOT.includes(file) ||
  (file.startsWith('apps/hymnal/tools/') && importsFrom(text, /^\.{1,2}\/ios-spawn(\.ts)?$/));
const throughDriver = (text: string) => importsFrom(text, /^(@manna\/sim\/mute|\.\/mute\.ts)$/);
/** A command line that holds the mute itself, before what it starts. */
const heldInLine = (line: string) => /sim-mute (hold \S+ &&|run --) /.test(line);

interface Start {
  readonly what: string;
  readonly found: RegExp;
  readonly held: (file: string, text: string, line: string) => boolean;
}

const STARTS: ReadonlyArray<Start> = [
  {
    what: 'a simctl verb that starts a simulator or something in it',
    found:
      /\bsimctl(?:['"`]\s*,\s*['"`]|\s+)(?:boot|bootstatus|launch|spawn|openurl)\b|\bsimctl(?:['"`]\s*,\s*(?=[^'"`\s\])])|\s+["']?\$)/g,
    held: (file, text, line) =>
      file === DRIVER || file === EAR_CHECK || throughPilot(file, text) || heldInLine(line),
  },
  {
    what: "agent-device, which drives a simulator's app",
    found: /[([]\s*['"`]agent-device['"`]\s*,|^\s*agent-device\s/gm,
    held: (file, text) => file === NAMES || throughPilot(file, text) || throughDriver(text),
  },
  {
    what: "a build tool's run on a simulator",
    found: /\b(?:one|expo)\s+run:ios\b|\brun-ios\b/g,
    held: (_file, _text, line) => heldInLine(line),
  },
  {
    what: 'the Simulator app',
    found:
      /\bopen(?:['"]\s*,\s*['"]|\s+)(?:-\w+\s+)*-\w*[ab](?:['"]\s*,\s*['"]|\s+)['"]?(?:Simulator|com\.apple\.iphonesimulator)\b/g,
    held: (_file, _text, line) => heldInLine(line),
  },
];

const COMMENT = /^[^\S\n]*(?:\/\/|\/\*|\*|#).*$/gm;

/** The text with its comment lines blanked, each line where it was. */
const codeOf = (text: string) => text.replaceAll(COMMENT, '');

/** Each start in `file` outside a door, as `<file>:<line> <what>`. */
export const unmuted = (file: string, text: string): ReadonlyArray<string> => {
  const code = codeOf(text);
  const lines = code.split('\n');
  return STARTS.flatMap(({ what, found, held }) =>
    [...code.matchAll(found)].flatMap((match) => {
      const at = code.slice(0, match.index).split('\n').length;
      return Option.toArray(
        Option.liftPredicate(`${file}:${at} ${what}`, () => !held(file, text, lines[at - 1] ?? '')),
      );
    }),
  );
};

/** The words one of which each start holds, to find the files worth reading. */
export const WORDS = [
  'simctl',
  'agent-device',
  'Simulator',
  'iphonesimulator',
  'run:ios',
  'run-ios',
];
/** The files that can start a process: code, scripts and manifests, tests, their fixtures and this file's own patterns left out. */
export const FILES = [
  ...['ts', 'tsx', 'mts', 'cts', 'js', 'jsx', 'mjs', 'cjs', 'sh', 'py', 'swift', 'yml', 'yaml'].map(
    (ending) => `*.${ending}`,
  ),
  '*package.json',
  ':!*.test.*',
  ':!**/fixtures/**',
  ':!packages/scripts/src/sim-quiet/scan.ts',
];
