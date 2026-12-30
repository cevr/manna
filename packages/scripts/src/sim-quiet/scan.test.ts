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
    ['apps/new/scripts/play.ts', "Bun.spawnSync(['bunx', 'one', 'run:ios']);"],
    [
      'apps/new/scripts/play.ts',
      "Bun.spawnSync(['sh', '-c', 'agent-device open im.cvr.hymnal --platform ios']);",
    ],
    ['apps/new/scripts/play.sh', 'bunx agent-device open im.cvr.hymnal'],
    ['apps/new/scripts/play.sh', 'node_modules/.bin/agent-device open im.cvr.hymnal'],
    ['apps/new/scripts/play.sh', 'AGENT_DEVICE_SESSION=x agent-device open im.cvr.hymnal'],
    ['apps/new/scripts/play.sh', 'if agent-device open im.cvr.hymnal; then'],
    ['apps/new/scripts/play.sh', 'xcrun simctl --set testing boot "$1"'],
    ['apps/new/scripts/play.sh', 'osascript -e \'tell application "Simulator" to activate\''],
    ['apps/new/scripts/play.ts', "execSync('agent-device open im.cvr.hymnal');"],
    ['apps/new/scripts/play.ts', "execSync('bunx one run:ios');"],
    ['apps/new/scripts/play.ts', "spawn('expo', ['run:ios', '--device', name]);"],
    ['apps/new/scripts/play.ts', 'execSync(`run:ios --device ${name}`);'],
    ['apps/new/scripts/play.ts', "spawn('sh', ['-c', 'xcrun simctl boot \"$1\"', 'sh', udid]);"],
    ['apps/new/scripts/play.sh', 'sh -c \'xcrun simctl --set "$DIR" --noxpc launch "$1" app\''],
    ['apps/new/scripts/play.sh', 'xcrun simctl --set testing \\\n  boot "$1"'],
    ['apps/new/scripts/play.sh', 'npx agent-device@0.21.35 open app'],
    ['apps/new/scripts/play.sh', 'pnpm dlx agent-device open app'],
    ['apps/new/scripts/play.sh', 'bun x agent-device \\\n  open app'],
    ['apps/new/scripts/play.sh', 'bunx @swmansion/argent run launch-app'],
    ['apps/new/scripts/play.sh', 'npx --yes expo run:ios'],
    ['apps/new/scripts/play.sh', 'npx expo start --ios'],
    ['apps/new/scripts/play.ts', "Bun.spawn(['npx', 'agent-device@0.21.35', 'open', app]);"],
    ['apps/new/scripts/play.ts', "Bun.spawn(['bun', 'x', '@swmansion/argent', 'run', tool]);"],
    [
      'apps/new/scripts/play.ts',
      "Bun.spawn([`${root}/node_modules/.bin/agent-device`, 'open', app]);",
    ],
    ['apps/new/scripts/play.sh', 'while ! idb launch "$app"; do sleep 1; done'],
    ['apps/new/scripts/play.sh', 'AD=$(command -v agent-device)\n"$AD" open app'],
    ['apps/new/scripts/play.sh', 'agent-device is visible label=Hymns'],
    ['apps/new/scripts/play.ts', "Bun.spawn(['open', '-a', 'Simulator']);"],
    ['apps/new/scripts/play.sh', 'open -n -a Simulator --args -CurrentDeviceUDID "$1"'],
    ['apps/new/scripts/play.sh', 'open "$(xcode-select -p)/Applications/Simulator.app"'],
    [
      'apps/new/scripts/play.sh',
      'osascript -l JavaScript -e \'Application("Simulator").activate()\'',
    ],
    ['apps/new/scripts/play.pl', "system('xcrun simctl boot x');"],
    ['apps/new/play.test.ts', "Bun.spawnSync(['xcrun', 'simctl', 'boot', udid]);"],
    ['apps/new/play.test.ts', 'await $`agent-device open ${app}`;'],
    ['apps/new/fixtures/play.ts', "execSync('agent-device open app');"],
    ['apps/new/fixtures/play.sh', 'agent-device open app'],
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
    [
      'apps/new/scripts/play.ts',
      'fail(`idb read no screen, even after idb list-targets: ${why}`);',
    ],
    ['apps/new/scripts/play.ts', "Error('agent-device is not installed');"],
    ['apps/new/scripts/play.ts', "if (tool === 'agent-device' || word !== 'run:ios') return;"],
    ['apps/new/scripts/play.sh', 'command -v agent-device >/dev/null || exit 1'],
    ['apps/new/scripts/play.sh', 'npx agent-device --version'],
    ['apps/new/scripts/play.sh', 'xcrun simctl --set testing list devices'],
    ['apps/new/scripts/play.ts', "const words = 'azure and argent of a shield';"],
    [
      'apps/new/play.test.ts',
      "expect(read('agent-device open app')).toEqual(['xcrun simctl boot x']);",
    ],
    ['apps/new/play.test.ts', "  ['spawned', \"Bun.spawn(['agent-device', 'press']);\"],"],
  ])('is not found in %s: %s', (file, text) => {
    expect(lines(file, text)).toEqual([]);
  });

  test.each([
    ['bin/play', 'xcrun simctl boot x', true],
    ['bin/play.bash', 'xcrun simctl boot x', true],
    ['bin/play.pl', 'system("xcrun simctl boot x")', true],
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
