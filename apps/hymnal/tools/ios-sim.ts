/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- the pilot's simulator settings, a host boundary: it runs simctl. */

import { $ } from 'bun';

import { app } from './ios-touch';

const built = new URL('../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url).pathname;

/** The id of the simulator named `name`; throws when there is none. */
export const simulatorId = async (name: string) => {
  const devices: { devices: Record<string, { name: string; udid: string }[]> } = JSON.parse(
    (await $`xcrun simctl list devices --json`.quiet()).stdout.toString(),
  );
  const found = Object.values(devices.devices)
    .flat()
    .find((d) => d.name === name)?.udid;
  if (found === undefined) throw new Error(`no simulator named ${name}`);
  return found;
};

export const booted = async (udid: string) => {
  await $`xcrun simctl boot ${udid}`.nothrow().quiet();
  await $`xcrun simctl bootstatus ${udid} -b`.quiet();
};
export const shutDown = (udid: string) => $`xcrun simctl shutdown ${udid}`.nothrow().quiet();

/** One of the app's own links opened on the simulator; any other address throws, so no step can open a page outside the app. */
export const openLink = async (udid: string, url: string) => {
  if (!url.startsWith('hymnal://')) throw new Error(`not one of the app's links: ${url}`);
  return $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
};

export const contentSize = (udid: string, size: string) =>
  $`xcrun simctl ui ${udid} content_size ${size}`.quiet();
export const appearance = (udid: string, scheme: string) =>
  $`xcrun simctl ui ${udid} appearance ${scheme}`.quiet();
export const reduceMotion = (udid: string, on: boolean) =>
  $`xcrun simctl spawn ${udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool ${on}`.quiet();
/** One of the simulator's keyboard preferences; none when it was never set. */
export const keyboardPreference = async (udid: string, key: string) => {
  const read =
    await $`xcrun simctl spawn ${udid} defaults read com.apple.keyboard.preferences ${key}`
      .nothrow()
      .quiet();
  return read.exitCode === 0 ? read.stdout.toString().trim() : undefined;
};
/** A keyboard preference set to `on`, or taken away when `on` is none. */
export const keyboardPreferenceSet = (
  udid: string,
  key: string,
  on: 'true' | 'false' | undefined,
) =>
  on === undefined
    ? $`xcrun simctl spawn ${udid} defaults delete com.apple.keyboard.preferences ${key}`
        .nothrow()
        .quiet()
    : $`xcrun simctl spawn ${udid} defaults write com.apple.keyboard.preferences ${key} -bool ${on}`
        .nothrow()
        .quiet();

/** The app the pilot built, installed over whatever is there. */
export const installed = (udid: string) => $`xcrun simctl install ${udid} ${built}`.quiet();
export const uninstalled = (udid: string) =>
  $`xcrun simctl uninstall ${udid} ${app}`.nothrow().quiet();
export const terminated = (udid: string) =>
  $`xcrun simctl terminate ${udid} ${app}`.nothrow().quiet();
/** The app's data folder on this Mac. */
export const container = async (udid: string) =>
  (await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout.toString().trim();
export const microphoneGranted = (udid: string) =>
  $`xcrun simctl privacy ${udid} grant microphone ${app}`.nothrow().quiet();
/** The certificate at `path` trusted by the simulator. */
export const trusted = (udid: string, path: string) =>
  $`xcrun simctl keychain ${udid} add-root-cert ${path}`.quiet();
/** The haptics the app logged in the last two minutes. */
export const feelLog = (udid: string) =>
  $`xcrun simctl spawn ${udid} log show --last 2m --style compact --predicate ${'eventMessage CONTAINS "[feel]"'}`
    .nothrow()
    .quiet();
