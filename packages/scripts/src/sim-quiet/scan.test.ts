import { describe, expect, test } from 'bun:test';

import { unmuted } from './scan.ts';

const lines = (file: string, text: string) =>
  unmuted(file, text).map((found) => found.split(' ')[0]);

describe('a simulator started outside the mute', () => {
  test.each([
    ['apps/new/scripts/play.ts', "Bun.spawn(['xcrun', 'simctl', 'boot', udid]);"],
    ['apps/new/scripts/play.ts', "run('xcrun', [\n  'simctl',\n  'launch', udid, app]);"],
    ['apps/new/scripts/play.ts', '$`xcrun simctl spawn ${udid} log stream`;'],
    ['apps/new/scripts/play.ts', "run('xcrun', ['simctl', verb, udid]);"],
    ['apps/new/scripts/play.ts', "succeed('agent-device', ['open', app]);"],
    ['apps/new/scripts/play.sh', 'xcrun simctl bootstatus "$udid" -b'],
    ['apps/new/scripts/play.sh', 'xcrun simctl "$verb" "$udid"'],
    ['apps/new/scripts/play.sh', 'open -a Simulator'],
    ['apps/new/package.json', '{ "scripts": { "ios": "one run:ios" } }'],
    ['packages/sim/src/drive.ts', "succeed('xcrun', ['simctl', 'boot', udid], short);"],
    ['apps/hymnal/tools/ios-new.ts', "Bun.spawn(['xcrun', 'simctl', 'spawn', udid]);"],
    ['packages/sim/sim-mute/other.sh', 'xcrun simctl boot "$udid"'],
  ])('is found in %s: %s', (file, text) => {
    expect(lines(file, `\n${text}`)).toHaveLength(1);
  });

  test.each([
    ['packages/sim/src/mute.ts', "succeed('xcrun', ['simctl', verb, device]);"],
    [
      'apps/hymnal/tools/ios-new.ts',
      "import { run } from './ios-spawn';\nrun(['xcrun', 'simctl', 'boot', udid]);",
    ],
    [
      'apps/new/scripts/play.ts',
      "import { muting } from '@manna/sim/mute';\nsucceed('agent-device', ['open', app]);",
    ],
    ['apps/new/package.json', '{ "ios": "../sim/sim-mute hold any && one run:ios" }'],
    ['packages/sim/sim-mute/ear-check.sh', 'xcrun simctl boot "$udid"'],
    ['apps/new/scripts/read.ts', "run('xcrun', ['simctl', 'list', 'devices', '-j']);"],
    ['apps/new/scripts/read.ts', ' * `xcrun simctl boot <udid>` starts it.'],
  ])('is not found in %s: %s', (file, text) => {
    expect(lines(file, text)).toEqual([]);
  });
});
