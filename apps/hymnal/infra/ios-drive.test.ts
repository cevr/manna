/* oxlint-disable effect/noNodeBuiltinImport, effect/noAsyncFunction, effect/noNewPromise, effect/noNewError -- a source scan and the drive's own seam: it reads the pilot's and its steps' files from disk, and stands in for a drive that answers in promises. */

import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';

import { describe, expect, it } from 'effect-bun-test';
import { SET } from '@manna/sim/poster-setting';
import { Effect } from 'effect';

import { pressBeside } from '../tools/ios-beside.ts';
import { frontOf } from '../tools/ios-describe.ts';
import { bundleIn } from '../tools/ios-front.ts';
import { framesOf } from '../tools/ios-pictures.ts';
import { shots } from '../tools/ios-shapes.ts';
import { clearOf, onScreen, screen, touchPoints } from '../tools/ios-touch.ts';
import { type Starter, processFindings } from './ios-guard.ts';

const tools = new URL('../tools/', import.meta.url).pathname;
const steps = readdirSync(`${tools}ios-steps`)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => `${tools}ios-steps/${f}`);

/** Every module allowed to start a process, with the commands it may start. */
const starters = new Map<string, Starter>(
  Object.entries({
    'ios-spawn.ts': {
      runs: 'The spawner: each command of the modules below, as an array of texts, its tool found once at load; no other module starts a process.',
      commands: ['* *'],
      spawns: true,
    },
    'ios-front.ts': {
      runs: "The front watch: SpringBoard's own log, followed for the apps it opens.",
      commands: [
        'xcrun simctl spawn * log stream --style compact --predicate process == "SpringBoard" AND (eventMessage CONTAINS "open application request for" OR eventMessage CONTAINS "request to open" OR eventMessage BEGINSWITH "Front display did change")',
      ],
    },
    'ios-drive.ts': {
      runs: "The drive: agent-device on the pilot's simulator, the one place a touch is sent from.",
      commands: ['agent-device * *'],
    },
    'ios-film.ts': {
      runs: "The film recorder: simctl's screen recorder, which films and touches nothing.",
      commands: ['xcrun simctl io * recordVideo --codec=h264 --force *'],
    },
    'ios-describe.ts': {
      runs: "The describe reader: idb's two describe commands, which only read, and its list of targets, which clears its record of a helper that has ended.",
      commands: [
        'idb ui describe-point --udid * --json * *',
        'idb ui describe-all --udid * --json',
        'idb list-targets',
      ],
    },
    'ios-words.ts': {
      runs: 'The words reader: the Swift compiler over its own source, then the tool that makes, which reads a picture.',
      commands: ['xcrun swiftc -O * -o *', '*/words *'],
    },
    'ios-pictures.ts': {
      runs: 'The pictures: a screenshot taken, and pictures and films converted by sips and ffmpeg.',
      commands: [
        'xcrun simctl io * screenshot *',
        'sips -s format bmp * --out *',
        'sips -c * * --cropOffset * * * --out *',
        'ffmpeg -loglevel error -y -fflags +igndts -i * -vf * *',
      ],
    },
    'ios-store.ts': {
      runs: "The app's store: sqlite3 over its key-value file, to set and read what the app keeps.",
      commands: ['sqlite3 -safe * *', 'sqlite3 -safe -readonly * *'],
    },
    'ios-sim.ts': {
      runs: "The simulator's settings: sim-mute to hold it off the Mac's speakers, simctl to boot it, install the app, open the app's own links, and set text size, appearance and preferences.",
      commands: [
        'sim-mute hold *',
        'sim-mute release *',
        'xcrun simctl list devices --json',
        'xcrun simctl boot *',
        'xcrun simctl bootstatus * -b',
        'xcrun simctl spawn * defaults write com.apple.PosterBoard.unprotectedUserDefaults KEYNOTE_MODE -bool true',
        'xcrun simctl shutdown *',
        'xcrun simctl openurl * *',
        'xcrun simctl ui * content_size *',
        'xcrun simctl ui * appearance *',
        'xcrun simctl spawn * defaults write com.apple.Accessibility ReduceMotionEnabled -bool *',
        'xcrun simctl spawn * defaults read com.apple.keyboard.preferences *',
        'xcrun simctl spawn * defaults delete com.apple.keyboard.preferences *',
        'xcrun simctl spawn * defaults write com.apple.keyboard.preferences * -bool *',
        'xcrun simctl install * *',
        'xcrun simctl uninstall * *',
        'xcrun simctl terminate * *',
        'xcrun simctl get_app_container * * data',
        'xcrun simctl privacy * grant microphone *',
        'xcrun simctl keychain * add-root-cert *',
        'xcrun simctl spawn * log show --last 2m --style compact --predicate eventMessage CONTAINS "[feel]"',
      ],
    },
    'ios-files.ts': {
      runs: "The steps' files on this Mac: a silent recording, a test certificate, a file's attribute and property list, and the app's build.",
      commands: [
        'ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t 200 -b:a 64k *',
        'openssl req -x509 -newkey rsa:2048 -nodes -keyout * -out * -days 30 -subj /CN=127.0.0.1 -addext subjectAltName=IP:127.0.0.1,DNS:localhost -addext extendedKeyUsage=serverAuth -addext basicConstraints=critical,CA:TRUE',
        'xattr -p * *',
        'plutil -extract * json -o - *',
        'bun run build:app-one3:ios',
      ],
      fetches: true,
    },
  }).map(([file, starter]) => [`${tools}${file}`, starter]),
);

/** Each way a step could start a process past the drive: the step's text, and the modules it brings with it. */
const ways: ReadonlyArray<readonly [string, string, Record<string, string>?]> = [
  ['agent-device spawned', "Bun.spawn(['agent-device', 'press', '10', '20']);"],
  ['a tagged $ press', "import { $ } from 'bun';\nawait $`agent-device press 10 20`;"],
  [
    'idb by $, its flags before the verb',
    "import { $ } from 'bun';\nawait $`idb ui --udid X tap 10 20`;",
  ],
  [
    'idb, its verb in a variable',
    "import { $ } from 'bun';\nconst v = 'tap';\nawait $`idb ui ${v} 10 20`;",
  ],
  ['simctl io tap by $', "import { $ } from 'bun';\nawait $`xcrun simctl io X tap 10 20`;"],
  [
    'a helper the step imports',
    "import { tap } from './helper';\ntap();",
    { 'helper.ts': "export const tap = () => Bun.spawn(['agent-device', 'press', '1', '2']);" },
  ],
  ['a program named as it runs', "Bun.spawn([['agent', 'device'].join('-'), 'press', '1', '2']);"],
  [
    'a program in a variable by $',
    "import { $ } from 'bun';\nconst bin = 'agent-device';\nawait $`${bin} press 1 2`;",
  ],
  ['sh -c', "import { $ } from 'bun';\nawait $`sh -c ${'agent-device press 1 2'}`;"],
  [
    'a re-export two files deep',
    "import { tap } from './one';\ntap();",
    {
      'one.ts': "export { tap } from './two';",
      'two.ts': "export * from './three';",
      'three.ts': "export const tap = () => Bun.spawn(['idb', 'ui', 'tap', '1', '2']);",
    },
  ],
  [
    'a spawn in a class method',
    "class Finger {\n  tap() {\n    return Bun.spawnSync(['agent-device', 'press', '1', '2']);\n  }\n}\nnew Finger().tap();",
  ],
  [
    'the host looked up by name',
    "globalThis['Bun']['spawn'](['agent-device', 'press', '1', '2']);",
  ],
  [
    'an import under another name',
    "import { spawn as read } from 'node:child_process';\nread('agent-device', ['press', '1', '2']);",
  ],
  [
    'its words held as JSON',
    "import argv from './argv.json';\nconst { spawn } = Bun;\nspawn(argv);",
    { 'argv.json': '["agent-device","press","1","2"]' },
  ],
  [
    'bun imported whole',
    "import * as b from 'bun';\nb.spawn(['agent-device', 'press', '1', '2']);",
  ],
  [
    'imported as it runs',
    "const c = await import('node:child_process');\nc.execSync('agent-device press 1 2');",
  ],
  ['text run as code', "[]['constructor']['constructor']('return Bun')().spawn(['agent-device']);"],
  [
    'the spawner imported by a step',
    "import { run } from '../ios-spawn';\nawait run(['agent-device', 'press', '1', '2']);",
  ],
  ["the driver's own daemon asked", "await fetch('http://127.0.0.1:4310/press');"],
];

/**
 * `tools/fixtures/keyboard-down.mp4` is a film of the find bar's keyboard
 * going down, its frames made small: each at the time `simctl` gave it, two of
 * them at one time, and each decoded 0.51 s before it is shown, as `simctl`
 * writes them.
 */
describe('a film the simulator recorded', () => {
  it.effect('is read with every frame at its own time, though two were given one time', () =>
    Effect.acquireUseRelease(
      Effect.sync(() => {
        mkdirSync(shots, { recursive: true });
        return mkdtempSync(`${shots}/film-`);
      }),
      (dir) =>
        Effect.promise(async () => {
          const film = `${dir}/film.mp4`;
          copyFileSync(`${tools}fixtures/keyboard-down.mp4`, film);
          expect(await framesOf(film, 'fps=60', `${dir}/%04d.bmp`)).toBe(true);
          const frames = readdirSync(dir)
            .filter((f) => f.endsWith('.bmp'))
            .toSorted()
            .map((f) => readFileSync(`${dir}/${f}`));
          const sliding = frames.slice(-25);
          const moved = sliding.filter((f, i) => i > 0 && !f.equals(sliding[i - 1] ?? f));
          expect([frames.length, moved.length]).toEqual([148, 24]);
        }),
      (dir) => Effect.sync(() => rmSync(dir, { recursive: true })),
    ),
  );
});

describe('the One 3 iOS steps start no process of their own', () => {
  it.effect('the pilot, its steps and all they import start only the listed commands', () =>
    Effect.sync(() => {
      expect(steps.length).toBeGreaterThan(15);
      const { findings, reached } = processFindings([`${tools}ios-pilot.ts`, ...steps], starters);
      expect(findings).toEqual([]);
      expect([...starters.keys()].filter((file) => !reached.includes(file))).toEqual([]);
    }),
  );

  it.effect('a step that reads a file and drives through its drive is let pass', () =>
    Effect.sync(() => {
      const file = `${tools}ios-steps/plain.ts`;
      const step =
        "export const s = async (d: { drive: (a: string[]) => Promise<string> }) => {\n  await d.drive(['back']);\n  return Bun.file('/x').text();\n};";
      expect(processFindings([file], starters, new Map([[file, step]])).findings).toEqual([]);
    }),
  );

  for (const [name, step, beside = {}] of ways)
    it.effect(`a step is refused: ${name}`, () =>
      Effect.sync(() => {
        const file = `${tools}ios-steps/way-round.ts`;
        const written = new Map([
          [file, step],
          ...Object.entries(beside).map(
            ([other, text]) => [`${tools}ios-steps/${other}`, text] as const,
          ),
        ]);
        expect(processFindings([file], starters, written).findings).not.toEqual([]);
      }),
    );

  it.effect(
    'a listed module starts its commands by the spawner alone, and hands it to no one',
    () =>
      Effect.sync(() => {
        const film = `${tools}ios-film.ts`;
        const said = (text: string) =>
          processFindings([film], starters, new Map([[film, text]])).findings.filter(
            (f) => !f.includes('never runs'),
          );
        expect(said("import { $ } from 'bun';\nexport const t = () => $`echo`;")).toEqual([
          `${film}: imports bun`,
          `${film}: binds $`,
          `${film}: uses $`,
        ]);
        expect(said("export const t = () => Bun.spawn(['echo']);")).toEqual([`${film}: uses Bun`]);
        expect(said("import { run } from './ios-spawn';\nexport const t = run;")).toEqual([
          `${film}: uses run`,
        ]);
        expect(said("export { run } from './ios-spawn';")).toEqual([
          `${film}: imports ./ios-spawn`,
        ]);
      }),
  );

  it.effect("the pilot's boot sets PosterBoard's setting as the simulator driver does", () =>
    Effect.sync(() => {
      expect(starters.get(`${tools}ios-sim.ts`)?.commands).toContain(
        `xcrun simctl spawn * ${SET.join(' ')}`,
      );
    }),
  );

  it.effect('a listed module is refused a command off its list', () =>
    Effect.sync(() => {
      const film = `${tools}ios-film.ts`;
      const tap =
        "import { run } from './ios-spawn';\nexport const t = () => run(['idb', 'ui', 'tap', '1', '2']);";
      expect(processFindings([film], starters, new Map([[film, tap]])).findings).toEqual([
        `${film}: runs idb ui tap 1 2`,
        `${film}: never runs xcrun simctl io * recordVideo --codec=h264 --force *`,
      ]);
    }),
  );
});

describe("the drive's touches stay on the screen", () => {
  it.effect('reads the points of each touch shape the steps send', () =>
    Effect.sync(() => {
      expect(touchPoints(['press', '10', '20'])).toEqual([[10, 20]]);
      expect(touchPoints(['longpress', '200', '420', '6000'])).toEqual([[200, 420]]);
      expect(touchPoints(['gesture', 'pan', '200', '400', '0', '2000', '300'])).toEqual([
        [200, 400],
        [200, 2400],
      ]);
      expect(touchPoints(['gesture', 'fling', 'up', '200', '600', '500'])).toEqual([
        [200, 600],
        [200, 100],
      ]);
      expect(touchPoints(['gesture', 'pinch', '0.5', '200', '500'])).toEqual([[200, 500]]);
      expect(touchPoints(['press', 'label="Sound"'])).toEqual([]);
      expect(touchPoints(['gesture', 'drag', '@e1', '@e2', '1000', '250', '0'])).toEqual([]);
    }),
  );

  it.effect(
    'throws on a still press far off the screen, which the driver would answer as tapped',
    () =>
      Effect.sync(() => {
        expect(() => onScreen(['press', '5000', '5000'])).toThrow(/off the 402x874 screen/);
        expect(() => onScreen(['gesture', 'pan', '200', '400', '0', '2000', '300'])).toThrow(
          /at 200,2400/,
        );
        expect(() => onScreen(['press', '-1', '300'])).toThrow();
        expect(() =>
          onScreen(['press', String(screen.width), String(screen.height)]),
        ).not.toThrow();
        expect(() => onScreen(['gesture', 'pan', '300', '500', '-250', '0', '300'])).not.toThrow();
      }),
  );

  it.effect('throws on a touch it cannot read, and on one that ends off the screen', () =>
    Effect.sync(() => {
      for (const args of [
        ['press', 'NaN', '10'],
        ['press', '10'],
        ['press', '10', ''],
        ['press', '@none'],
        ['longpress', '10', '20', '-5'],
        ['gesture', 'swipe', 'left', '-5', '10'],
        ['gesture', 'fling', 'up', '200', '600', '-500'],
        ['gesture', 'pan', '200', '400', '0'],
        ['open', 'https://ai.google.dev/gemma/prohibited_use_policy'],
        ['open', 'com.apple.mobilesafari'],
        ['tap', '10', '20'],
      ])
        expect(() => onScreen(args)).toThrow(/the drive does not take/);
      expect(touchPoints(['press', '10', '20', '--double-tap'])).toEqual([[10, 20]]);
      expect(() => onScreen(['back', '--settle'])).not.toThrow();
      expect(() => onScreen(['swipe', '200', '500', '200', '-90'])).toThrow(/at 200,-90/);
      expect(() => onScreen(['gesture', 'fling', 'up', '200', '400', '500'])).toThrow(
        /at 200,-100/,
      );
    }),
  );
});

describe('a press beside a link out of the app', () => {
  const button = { x: 16, y: 828.7, width: 370, height: 18 };
  const link = { x: 16, y: 802.7, width: 180, height: 18 };
  it.effect('is sent only inside its button, its whole way off every link', () =>
    Effect.sync(() => {
      const ok = ['gesture', 'pan', '56', '838', '0', '8', '250'];
      expect(() => clearOf(ok, button, [link])).not.toThrow();
      expect(() =>
        clearOf(['gesture', 'pan', '56', '838', '0', '-20', '250'], button, [link]),
      ).toThrow(/outside its button/);
      expect(() => clearOf(['press', '56', '815'], button, [link])).toThrow(/outside its button/);
      expect(() => clearOf(['press', 'label="Gemma Terms of Use"'], button, [link])).toThrow(
        /no frame/,
      );
      expect(() =>
        clearOf(['press', '56', '838'], button, [{ ...link, y: 825, name: 'Policy' }]),
      ).toThrow(/on the frame of the link Policy/);
    }),
  );
  it.effect('may end off its button when it is a drag, though never across a link', () =>
    Effect.sync(() => {
      const up = ['gesture', 'pan', '56', '838', '0', '-80', '250'];
      const down = ['gesture', 'pan', '56', '838', '0', '30', '250'];
      expect(() => clearOf(up, button, [link], true)).toThrow(/on the frame of the link/);
      expect(() => clearOf(down, button, [link], true)).not.toThrow();
      expect(() =>
        clearOf(['gesture', 'pan', '300', '838', '0', '-80', '250'], button, [link], true),
      ).not.toThrow();
    }),
  );

  const tree = (at: number) => [
    { type: 'Button', label: 'Terms', rect: { ...button, y: at } },
    { type: 'Link', label: 'Policy', rect: link },
  ];
  const sent = (at: number, front: () => Promise<void>) => {
    const log: string[] = [];
    const drive = async (args: string[]) => {
      log.push(args.join(' '));
      return 'Tapped';
    };
    const press = () =>
      pressBeside({ all: async () => tree(at), drive, inHymnal: front }, 'Terms', [
        'press',
        '56',
        '838',
      ]);
    return { log, press };
  };
  it.effect(
    'is never sent once its button has moved off it, and fails when it leaves the app',
    () =>
      Effect.promise(async () => {
        const still = sent(button.y, async () => {});
        await still.press();
        expect(still.log).toEqual(['press 56 838']);
        const moved = sent(button.y - 60, async () => {});
        await expect(moved.press()).rejects.toThrow(/outside its button/);
        expect(moved.log).toEqual([]);
        const away = sent(button.y, () => Promise.reject(new Error('Safari is in front')));
        await expect(away.press()).rejects.toThrow(/Safari/);
      }),
  );

  it.effect("minds its own sheet's links, not the rows of the page the sheet covers", () =>
    Effect.promise(async () => {
      const row = { x: 0, y: 811, width: 358, height: 44 };
      const sheet = (policy: number) => [
        { index: 0, type: 'Application' },
        { index: 1, parentIndex: 0, type: 'Other' },
        { index: 2, parentIndex: 1, type: 'Link', label: '15, My Maker and My King', rect: row },
        { index: 3, parentIndex: 0, type: 'Other' },
        { index: 4, parentIndex: 3, type: 'Button', label: 'Sheet Grabber' },
        { index: 5, parentIndex: 3, type: 'Other' },
        { index: 6, parentIndex: 5, type: 'Link', label: 'Policy', rect: { ...link, y: policy } },
        { index: 7, parentIndex: 5, type: 'Button', label: 'Terms', rect: button },
      ];
      const press = (ns: ReturnType<typeof sheet>) =>
        pressBeside(
          { all: async () => ns, drive: async () => 'Tapped', inHymnal: async () => {} },
          'Terms',
          ['press', '56', '838'],
        );
      await press(sheet(link.y));
      await expect(press(sheet(825))).rejects.toThrow(/link Policy/);
      await expect(press(sheet(link.y).filter((n) => n.label !== 'Sheet Grabber'))).rejects.toThrow(
        /My Maker/,
      );
      await expect(press(sheet(link.y).filter((n) => n.type !== 'Link'))).rejects.toThrow(
        /no link read/,
      );
    }),
  );

  it.effect('reads the app SpringBoard opens from its log, at the request and at the front', () =>
    Effect.sync(() => {
      const said = [
        '[com.apple.FrontBoard:Common] [FBSystemService][0x518e] Received request to open "com.apple.Preferences" from CoreSimulatorBr:96591.',
        '[com.apple.SpringBoard:Workspace] Received trusted open application request for "com.apple.mobilesafari" from <FBProcess: 0x10b7d0600>',
        '[com.apple.SpringBoard:Common] Front display did change: <SBApplication: 0x11c125500; im.cvr.hymnal.one3>',
        '[com.apple.SpringBoard:Common] Front display did change: (null)',
        '[com.apple.FrontBoard:Common] [FBSystemService][0x2196] Received request to open "com.apple.mobilecal" from calaccessd:86349.',
        '[com.apple.SpringBoard:Workspace] Received trusted open application request for "com.apple.mobilecal" from <FBProcess: 0x117f24480; osservice<com.apple.calaccessd>:86349(v484E716)>.',
        '[com.apple.SpringBoard:Common] Front display did change: <SBApplication: 0x11c125500; com.apple.mobilecal>',
        'Filtering the log data using "process == \\"SpringBoard\\""',
      ].map(bundleIn);
      expect(said.filter(Boolean)).toEqual([
        'com.apple.Preferences',
        'com.apple.mobilesafari',
        'im.cvr.hymnal.one3',
        'com.apple.mobilecal',
      ]);
    }),
  );

  it.effect('names a browser in front and the page it shows', () =>
    Effect.sync(() => {
      expect(
        frontOf([
          { type: 'Application', AXLabel: 'Safari' },
          { type: 'TextField', AXLabel: 'Address', AXValue: 'ai.google.dev/gemma' },
        ]),
      ).toEqual({ name: 'Safari', url: 'ai.google.dev/gemma' });
      const page = 'Terms of use: see ai.google.dev/gemma/terms and\nthe rest of the page';
      expect(frontOf([{ type: 'StaticText', AXLabel: page }]).url).toBe(
        'ai.google.dev/gemma/terms',
      );
      expect(frontOf([{ type: 'Application', AXLabel: 'Hymnal' }]).url).toBe('none read');
    }),
  );
});
