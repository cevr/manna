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

/** The id of the simulator named `name`; throws when there is none. */
export const simulatorId = async (name: string) => {
  const devices: { devices: Record<string, { name: string; udid: string }[]> } = JSON.parse(
    (await run(['xcrun', 'simctl', 'list', 'devices', '--json'])).stdout,
  );
  const found = Object.values(devices.devices)
    .flat()
    .find((d) => d.name === name)?.udid;
  if (found === undefined) throw new Error(`no simulator named ${name}`);
  return found;
};

export const booted = async (udid: string) => {
  await tried(['xcrun', 'simctl', 'boot', simulator(udid)]);
  await run(['xcrun', 'simctl', 'bootstatus', simulator(udid), '-b']);
};
export const shutDown = async (udid: string) =>
  tried(['xcrun', 'simctl', 'shutdown', simulator(udid)]);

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
/** Settings ended, by the step that opened it: left running, it tells the system its shortcuts, which some half a minute later has it opened again. */
export const settingsEnded = async (udid: string) =>
  run(['xcrun', 'simctl', 'terminate', simulator(udid), 'com.apple.Preferences']);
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
/** The tuner's requests for the microphone in the app's log since `from`, in ms: the app's own lines alone, since `log show` logs its arguments, these words among them. */
export const microphoneAsks = async (udid: string, from: number) => {
  const shown = await run([
    'xcrun',
    'simctl',
    'spawn',
    simulator(udid),
    'log',
    'show',
    '--start',
    `@${Math.floor(from / 1000)}`,
    '--style',
    'compact',
    '--predicate',
    'process == "Hymnal" AND eventMessage CONTAINS "[tuner] asks for the microphone"',
  ]);
  return shown.stdout.split('\n').filter((l) => l.includes('[tuner] asks for the microphone'))
    .length;
};
