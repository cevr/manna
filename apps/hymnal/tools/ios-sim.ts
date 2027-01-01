/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- the pilot's simulator settings, a host boundary: it runs simctl. */

import { fileIn, oneOf, matching, simulator } from './ios-shapes';
import { run, tried } from './ios-spawn';
import { app } from './ios-touch';

const built = new URL('../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url).pathname;

/** The text sizes the steps set, of the simulator's own. */
const sizes = ['large', 'extra-small', 'accessibility-extra-extra-extra-large'] as const;
export type TextSize = (typeof sizes)[number];
const schemes = ['light', 'dark'] as const;
type Scheme = (typeof schemes)[number];
const preference = (key: string) => matching("a preference's name", /^[A-Za-z]\w*$/, key);

/** What the mute's tool said, without the mark before each line. */
const said = (text: string) =>
  text
    .split('\n')
    .map((line) => line.replace(/^\[?sim-mute[\]:] /, '').trim())
    .filter((line) => line !== '');

/** Holds the simulator's sound off the Mac's speakers, for as long as it is booted; answers why it could not, or nothing. */
const muted = async (named: string) => {
  const held = await tried(['sim-mute', 'hold', named]);
  for (const line of said(held.stdout).filter((l) => l.includes('stale')))
    console.log(`sim-mute: ${line}`);
  return held.exitCode === 0 ? undefined : (said(held.stderr).at(-1) ?? `exited ${held.exitCode}`);
};

/** The id of the simulator named `name`, held muted before anything is asked of it; the run ends here when it cannot be, and throws when there is none. */
export const simulatorId = async (name: string) => {
  const refused = await muted(matching("a simulator's name", /^[\w-]+$/, name));
  if (refused !== undefined) {
    console.error(`${name} cannot be muted, so nothing was started: ${refused}`);
    process.exit(1);
  }
  const devices: { devices: Record<string, { name: string; udid: string }[]> } = JSON.parse(
    (await run(['xcrun', 'simctl', 'list', 'devices', '--json'])).stdout,
  );
  const found = Object.values(devices.devices)
    .flat()
    .find((d) => d.name === name)?.udid;
  if (found === undefined) throw new Error(`no simulator named ${name}`);
  return found;
};

/** The simulator booted, held muted from before it boots and seen to be held once it has, and iOS's PosterBoard told to draw no gallery at a boot (packages/sim/README.md, The poster store). */
export const booted = async (udid: string) => {
  const held = async () => {
    const refused = await muted(simulator(udid));
    if (refused !== undefined) throw new Error(`the simulator cannot be muted: ${refused}`);
  };
  await held();
  await tried(['xcrun', 'simctl', 'boot', simulator(udid)]);
  await run(['xcrun', 'simctl', 'bootstatus', simulator(udid), '-b']);
  await run([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'defaults',
    'write',
    'com.apple.PosterBoard.unprotectedUserDefaults',
    'KEYNOTE_MODE',
    '-bool',
    'true',
  ]);
  await held();
};
/** The simulator shut down and its mute ended, with the peak the app played into it printed. */
export const shutDown = async (udid: string) => {
  await tried(['xcrun', 'simctl', 'shutdown', simulator(udid)]);
  const ended = await tried(['sim-mute', 'release', simulator(udid)]);
  console.log(`sim-mute: ${said(ended.stdout + ended.stderr).at(-1) ?? 'said nothing'}`);
};

/** One of the app's own links opened on the simulator; any other address throws, so no step can open a page outside the app. */
export const openLink = async (udid: string, url: string) =>
  tried([
    'xcrun',
    'simctl',
    'openurl',
    simulator(udid),
    matching("one of the app's links", /^hymnal:\/\/\S*$/, url),
  ]);

export const contentSize = async (udid: string, size: TextSize) =>
  run(['xcrun', 'simctl', 'ui', simulator(udid), 'content_size', oneOf(sizes, size)]);
export const appearance = async (udid: string, scheme: Scheme) =>
  run(['xcrun', 'simctl', 'ui', simulator(udid), 'appearance', oneOf(schemes, scheme)]);
export const reduceMotion = async (udid: string, on: boolean) =>
  run([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'defaults',
    'write',
    'com.apple.Accessibility',
    'ReduceMotionEnabled',
    '-bool',
    oneOf(['true', 'false'], on ? 'true' : 'false'),
  ]);
/** One of the simulator's keyboard preferences; none when it was never set. */
export const keyboardPreference = async (udid: string, key: string) => {
  const read = await tried([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'defaults',
    'read',
    'com.apple.keyboard.preferences',
    preference(key),
  ]);
  return read.exitCode === 0 ? read.stdout.trim() : undefined;
};
/** A keyboard preference set to `on`, or taken away when `on` is none. */
export const keyboardPreferenceSet = async (
  udid: string,
  key: string,
  on: 'true' | 'false' | undefined,
) =>
  on === undefined
    ? tried([
        'xcrun',
        'simctl',
        'spawn',
        simulator(udid),
        'defaults',
        'delete',
        'com.apple.keyboard.preferences',
        preference(key),
      ])
    : tried([
        'xcrun',
        'simctl',
        'spawn',
        simulator(udid),
        'defaults',
        'write',
        'com.apple.keyboard.preferences',
        preference(key),
        '-bool',
        oneOf(['true', 'false'], on),
      ]);

/** The app the pilot built, installed over whatever is there. */
export const installed = async (udid: string) =>
  run(['xcrun', 'simctl', 'install', simulator(udid), built]);
export const uninstalled = async (udid: string) =>
  tried(['xcrun', 'simctl', 'uninstall', simulator(udid), app]);
export const terminated = async (udid: string) =>
  tried(['xcrun', 'simctl', 'terminate', simulator(udid), app]);
/** The app's data folder on this Mac. */
export const container = async (udid: string) =>
  (await run(['xcrun', 'simctl', 'get_app_container', simulator(udid), app, 'data'])).stdout.trim();
export const microphoneGranted = async (udid: string) =>
  tried(['xcrun', 'simctl', 'privacy', simulator(udid), 'grant', 'microphone', app]);
/** The certificate at `path` trusted by the simulator. */
export const trusted = async (udid: string, path: string) =>
  run(['xcrun', 'simctl', 'keychain', simulator(udid), 'add-root-cert', fileIn(path)]);
/** The haptics the app logged in the last two minutes. */
export const feelLog = async (udid: string) =>
  tried([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'log',
    'show',
    '--last',
    '2m',
    '--style',
    'compact',
    '--predicate',
    'eventMessage CONTAINS "[feel]"',
  ]);
