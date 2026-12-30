/* oxlint-disable effect/noAsyncFunction -- the simulator tools' own seam, which answers in promises. */

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { muteDoor } from '../tools/ios-mute.ts';
import { start } from '../tools/ios-spawn.ts';

/** No simulator's id, so a start this fails to refuse reaches nothing. */
const udid = '00000000-0000-4000-8000-000000000000';
const boot = ['xcrun', 'simctl', 'boot', udid];

/** A door over a stand-in for the host, and what it ran. */
const doorWith = (codes: number[] = []) => {
  const ran: string[] = [];
  const door = muteDoor(async (argv) => {
    ran.push(argv.join(' '));
    return { exitCode: Number(argv[1] === 'release' && (codes.shift() ?? 0)) };
  });
  return { door, ran };
};

describe("the pilot's simulator is reached only while it is held muted", () => {
  it.effect('the spawner itself starts nothing on a simulator before the mute is held', () =>
    Effect.sync(() => {
      for (const argv of [
        ['xcrun', 'simctl', 'boot', udid],
        ['xcrun', 'simctl', 'list', 'devices', '--json'],
        ['agent-device', '--version'],
      ] as const)
        expect(() => start(argv)).toThrow(/is not held muted/);
    }),
  );

  it.effect('no other way through the door starts a simulator before the mute is held', () =>
    Effect.sync(() => {
      const { door } = doorWith();
      const starts = [
        ['idb', 'boot', udid],
        ['idb', 'launch', 'im.cvr.hymnal'],
        ['idb', 'ui', 'tap', '1', '2'],
        ['xcrun', 'simctl', '--set', 'testing', 'boot', udid],
        ['xcrun', 'xcodebuild', 'test'],
        ['xcrun', '--sdk', 'iphonesimulator', 'simctl', 'boot', udid],
        ['bun', 'x', 'agent-device', 'open', 'im.cvr.hymnal'],
        ['bun', 'run', 'ios'],
      ];
      for (const argv of starts) expect(() => door.admit(argv)).toThrow(/is not held muted/);
      door.ended(['sim-mute', 'hold', udid], 0);
      for (const argv of starts) expect(() => door.admit(argv)).not.toThrow();
    }),
  );

  it.effect('what starts nothing on a simulator needs no mute', () =>
    Effect.sync(() => {
      const { door } = doorWith();
      for (const argv of [
        ['idb', 'list-targets'],
        ['xcrun', 'simctl', 'shutdown', udid],
        ['xcrun', 'swiftc', '-O', 'words.swift', '-o', 'words'],
        ['bun', 'run', 'build:app-one3:ios'],
        ['plutil', '-p', 'Info.plist'],
      ])
        expect(() => door.admit(argv)).not.toThrow();
    }),
  );

  it.effect('the spawner knows no other program that starts a simulator', () =>
    Effect.sync(() => {
      for (const program of ['argent', 'xcodebuild', 'open', 'osascript', 'sh', 'bunx', 'npx'])
        // @ts-expect-error -- none of these is one of its tools
        expect(() => start([program, '--version'])).toThrow(/no such tool/);
    }),
  );

  it.effect('a hold that failed opens nothing; one that held does, until it is released', () =>
    Effect.sync(() => {
      const { door } = doorWith();
      door.ended(['sim-mute', 'hold', udid], 1);
      expect(() => door.admit(boot)).toThrow(/is not held muted/);
      door.ended(['sim-mute', 'hold', udid], 0);
      expect(() => door.admit(boot)).not.toThrow();
      door.ended(['sim-mute', 'release', udid], 0);
      expect(() => door.admit(boot)).toThrow(/is not held muted/);
    }),
  );

  it.effect(
    'a stopped run shuts its simulator down, then ends the mute, and starts nothing more',
    () =>
      Effect.promise(async () => {
        const { door, ran } = doorWith();
        door.admit(['sim-mute', 'hold', udid]);
        await door.end();
        expect(ran).toEqual([`xcrun simctl shutdown ${udid}`, `sim-mute release ${udid}`]);
        expect(() => door.admit(boot)).toThrow(/was stopped/);
      }),
  );

  it.effect('a stopped run whose driver boots the simulator again shuts it down again', () =>
    Effect.promise(async () => {
      const { door, ran } = doorWith([3]);
      const session = ['--session', 'ios-pilot', '--udid', udid];
      door.ended(['sim-mute', 'hold', udid], 0);
      door.admit(['sim-mute', 'hold', udid]);
      door.admit(['agent-device', 'press', '10', '10', ...session]);
      await door.end();
      const again = [`xcrun simctl shutdown ${udid}`, `sim-mute release ${udid}`];
      expect(ran).toEqual([`agent-device close ${session.join(' ')}`, ...again, ...again]);
    }),
  );
});
