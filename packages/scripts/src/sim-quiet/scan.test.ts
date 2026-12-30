import { describe, expect, test } from 'bun:test';

import { readable, runs, unmuted } from './scan.ts';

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
    [
      'apps/hymnal/tools/ios-new.ts',
      "import { run } from './ios-spawn';\nawait run(['bun', '--version']);\nBun.spawn(['xcrun', 'simctl', 'boot', udid]);",
    ],
    [
      'apps/hymnal/tools/ios-new.ts',
      "import { run } from './ios-spawn';\nother.run(['agent-device', 'open', app]);",
    ],
    [
      'apps/new/scripts/play.ts',
      "import { hold } from '@manna/sim/mute';\nsucceed('agent-device', ['open', app]);",
    ],
    ['apps/new/scripts/read.ts', "run('xcrun', ['simctl', 'list', 'devices', '-j']);"],
    ['apps/new/scripts/play.ts', "const tool = 'simctl';\nrun('xcrun', [tool, 'boot', udid]);"],
    ['apps/new/scripts/play.ts', "exec('xcrun simctl ' + verb);"],
    ['apps/new/scripts/play.ts', "succeed('argent', ['run', 'launch-app']);"],
    ['apps/new/scripts/play.sh', 'S="xcrun simctl"; $S boot "$udid"'],
    ['apps/new/scripts/play.sh', 'S=simctl\nxcrun $S boot "$udid"'],
    ['apps/new/scripts/play.sh', 'cd app && agent-device open app'],
    [
      'apps/new/scripts/test.sh',
      "xcodebuild -scheme App \\\n  test -destination 'platform=iOS Simulator,name=x'",
    ],
    [
      'apps/new/scripts/test.ts',
      "run('xcodebuild', [\n  '-scheme', 'App',\n  'test-without-building',\n]);",
    ],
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
      'apps/hymnal/tools/ios-new.ts',
      "import { start as begin, tried } from './ios-spawn';\nbegin([\n  'xcrun',\n  'simctl',\n  'io']);\ntried(['agent-device', 'open']);",
    ],
    [
      'apps/new/scripts/play.ts',
      "import { hold, simctl } from '@manna/sim/mute';\nyield* simctl('boot', device, [], short);",
    ],
    ['apps/new/scripts/play.ts', "if (tool === 'xcrun' && args[0] === 'simctl') return;"],
    ['apps/new/scripts/list.sh', 'xcrun simctl list devices'],
    ['apps/new/scripts/test.sh', "xcodebuild test -scheme App -destination 'platform=macOS'"],
    ['apps/new/scripts/build.sh', 'xcodebuild -scheme App -derivedDataPath test-out build'],
    ['apps/new/package.json', '{ "ios": "../sim/sim-mute hold any && one run:ios" }'],
    ['packages/sim/sim-mute/ear-check.sh', 'xcrun simctl boot "$udid"'],
    ['apps/new/scripts/read.ts', ' * `xcrun simctl boot <udid>` starts it.'],
  ])('is not found in %s: %s', (file, text) => {
    expect(lines(file, text)).toEqual([]);
  });

  test.each([
    ['bin/play', 'xcrun simctl boot x', true],
    ['bin/play.bash', 'xcrun simctl boot x', true],
    ['bin/play.zsh', 'xcrun simctl boot x', true],
    ['bin/play.tool', '#!/bin/sh\nxcrun simctl boot x', true],
    ['apps/new/package.json', '{}', true],
    ['docs/play.md', '#!/bin/sh', false],
    ['data/plays.json', '{}', false],
    ['docs/play.tool', 'plain text', false],
  ])('is looked for in %s when it can run: %s', (file, text, looked) => {
    expect(readable(file) && runs(file, text)).toBe(looked);
  });
});
