/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noTryCatch, effect/noNewPromise -- a simulator drive, a host boundary: it builds the pilot, drives its simulator through simctl and agent-device one step after another and reads its screenshots, as tools/web-parity.ts drives the web. */

/**
 * The One 3 pilot's iOS checks, the parts of v2 a web drive cannot see: the
 * hymn page's native bar in the ground colour (v2's `src/stack.ts`) in light
 * and dark, the find field's return key titled Search (v2's
 * `returnKeyType="search"`), and the field's text held inside its border at
 * the largest accessibility text size (v2's cap, `maxFontSizeMultiplier`),
 * and each stanza heading on a hymn page named by its section's name (v2's
 * `aria-label` on the heading, `src/reader/HymnPage.tsx:489`).
 * Each check prints one line, `ok` or `FAIL`, and the drive exits 1 when
 * any fails.
 *
 * `bun tools/ios-pilot.ts [--no-build]`, behind the iOS build lock
 * (`lockf -k /tmp/manna-ios-build.lock …`). It builds the pilot
 * (`bun run build:app-one3:ios`) unless `--no-build`, installs it on the
 * simulator named `verify-hymnal-one3` (`IOS_PILOT_SIMULATOR` names another),
 * and leaves that simulator shut down at its default text size and light
 * appearance. `IOS_PILOT_STEPS` (comma-separated: `pilot`, `lists`,
 * `player`, `bar-title`, `dials`, `find`, `now-mark`, `settings`, `chords`,
 * `follow`, `pager`, `reader-head`, `press`, `tuner`, `offline`, `chord-rows`, `switch`) runs only those
 * checks.
 * `AGENT_DEVICE` names the agent-device binary (default `agent-device`).
 */

import { $ } from 'bun';

import { theme } from '../src/theme';
import { onScreen } from './ios-touch';
import { barTitleChecks } from './ios-steps/one3-hy-bar-title';
import { chordRowsChecks } from './ios-steps/one3-hy-chord-rows';
import { chordsChecks } from './ios-steps/one3-hy-chords';
import { dialsChecks } from './ios-steps/one3-hy-dials';
import { findChecks } from './ios-steps/one3-hy-find';
import { followChecks } from './ios-steps/one3-hy-follow';
import { iosListsSteps } from './ios-steps/one3-hy-lists';
import { nowMarkChecks } from './ios-steps/one3-hy-now-mark';
import { offlineChecks } from './ios-steps/one3-hy-offline';
import { pagerChecks } from './ios-steps/one3-hy-pager';
import { playerChecks } from './ios-steps/one3-hy-player';
import { readerHeadChecks } from './ios-steps/one3-hy-reader-head';
import { rowPressChecks } from './ios-steps/one3-hy-row-press';
import { settingsChecks } from './ios-steps/one3-hy-settings';
import { switchChecks } from './ios-steps/one3-hy-switch';
import { tunerChecks } from './ios-steps/one3-hy-native';

const hymnal = new URL('..', import.meta.url).pathname;
const app = 'im.cvr.hymnal.one3';
const ad = Bun.env['AGENT_DEVICE'] ?? 'agent-device';
const shots = Bun.env['IOS_PILOT_SHOTS'] ?? `${Bun.env['TMPDIR'] ?? '/tmp'}/ios-pilot`;
const simulator = Bun.env['IOS_PILOT_SIMULATOR'] ?? 'verify-hymnal-one3';
const steps = Bun.env['IOS_PILOT_STEPS']?.split(',');
/** Whether the checks named `name` run (`IOS_PILOT_STEPS`; all when it is unset). */
const runs = (name: string) => steps === undefined || steps.includes(name);

const devices: { devices: Record<string, { name: string; udid: string }[]> } = JSON.parse(
  (await $`xcrun simctl list devices --json`.quiet()).stdout.toString(),
);
const udid: string | undefined = Object.values(devices.devices)
  .flat()
  .find((d) => d.name === simulator)?.udid;
if (udid === undefined) throw new Error(`no simulator named ${simulator}`);
const pin = ['--session', `ios-pilot-${simulator}`, '--udid', udid, '--platform', 'ios'];
/** The runner's answer to a command sent while a command before it (a heavy snapshot's capture) still runs past its watchdog: the command was never run. */
const busy = /The iOS runner is still finishing a previous command/;
/** The commands that touch the app: the driver's answer to each must be its success. */
const touches = new Set([
  'press',
  'click',
  'longpress',
  'gesture',
  'swipe',
  'scroll',
  'type',
  'fill',
  'back',
  'pinch',
]);
/** Throws when the driver answered the touch `args` with anything but its success. */
const touched = (args: string[], out: string) => {
  if (touches.has(args[0] ?? '') && out.startsWith('Error'))
    throw new Error(`driver refused ${args.join(' ')}: ${out.split('\n')[0]}`);
};
/**
 * Runs agent-device `args` on the pilot's simulator and answers what it
 * printed. A touch outside the screen throws before it is sent. A command
 * the runner refuses as busy never ran, so it waits for the runner to be
 * free (until the runner itself calls its work wedged) and sends it once
 * more, printing how many refusals it waited out; a touch the driver answers
 * with anything but its success throws, naming the answer, so no check
 * reads a touch that never happened as the app's.
 */
const drive = async (args: string[]) => {
  onScreen(args);
  let refused = 0;
  for (;;) {
    const r = await $`${ad} ${args} ${pin}`.nothrow().quiet();
    const out = (r.stdout.toString() + r.stderr.toString()).trim();
    if (busy.test(out)) {
      refused++;
      await Bun.sleep(500);
      continue;
    }
    if (refused > 0)
      console.log(`driver: ${args.slice(0, 2).join(' ')} waited out ${refused} busy refusals`);
    touched(args, out);
    return out;
  }
};
/**
 * Runs the touch `args` as the drive does, and `during` once `after` ms
 * have passed while the touch still runs, answering what `during` saw and
 * what the driver printed. A touch the runner refused as busy never ran, so
 * `during` read nothing held: the touch and its read are sent again once the
 * runner is free. A touch that ended before `after` was not held while
 * `during` read, so it throws, as a refused touch does.
 */
const driveWhile = async <A>(args: string[], after: number, during: () => Promise<A>) => {
  onScreen(args);
  let refused = 0;
  for (;;) {
    const held = Bun.spawn([ad, ...args, ...pin], { stdout: 'pipe', stderr: 'pipe' });
    const answer = Promise.all([
      new Response(held.stdout).text(),
      new Response(held.stderr).text(),
      held.exited,
    ]).then(([o, e]) => (o + e).trim());
    const early = await Promise.race([answer, Bun.sleep(after).then(() => undefined)]);
    if (early !== undefined && busy.test(early)) {
      refused++;
      await Bun.sleep(500);
      continue;
    }
    if (refused > 0)
      console.log(`driver: ${args.slice(0, 2).join(' ')} waited out ${refused} busy refusals`);
    if (early !== undefined) {
      touched(args, early);
      throw new Error(
        `${args.join(' ')} ended before ${after} ms, so nothing was read while it held: ${early.split('\n')[0]}`,
      );
    }
    const seen = await during();
    const out = await answer;
    if (busy.test(out)) {
      refused++;
      await Bun.sleep(500);
      continue;
    }
    touched(args, out);
    return { seen, out };
  }
};

type Rgb = readonly [number, number, number];
const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 6);

/** A screenshot's pixels, read through sips' BMP; points are in the screen's own points. */
const screenshot = async (name: string, pointWidth: number) => {
  const png = `${shots}/${name}.png`;
  const bmp = `${shots}/${name}.bmp`;
  await $`xcrun simctl io ${udid} screenshot ${png}`.quiet();
  await $`sips -s format bmp ${png} --out ${bmp}`.quiet();
  const b = Buffer.from(await Bun.file(bmp).arrayBuffer());
  const offset = b.readUInt32LE(10);
  const width = b.readInt32LE(18);
  const rawHeight = b.readInt32LE(22);
  const height = Math.abs(rawHeight);
  const bpp = b.readUInt16LE(28) / 8;
  const stride = Math.ceil((width * bpp) / 4) * 4;
  const scale = width / pointWidth;
  const at = (px: number, py: number): Rgb => {
    const x = Math.min(width - 1, Math.max(0, Math.round(px)));
    const y = Math.min(height - 1, Math.max(0, Math.round(py)));
    const row = rawHeight > 0 ? height - 1 - y : y;
    const i = offset + row * stride + x * bpp;
    return [b[i + 2] ?? 0, b[i + 1] ?? 0, b[i] ?? 0];
  };
  return { png, width, height, scale, at };
};

/** The rows a raw snapshot holds, each as one JSON line. */
const rawNodes = async (): Promise<Node[]> =>
  (await drive(['snapshot', '--raw']))
    .split('\n')
    .filter((l) => l.startsWith('{"index"'))
    .map((l) => JSON.parse(l));

/** The find's test seam in the simulator's copy of the app: a file in its documents holding how long to hold back the hymns about the query, in ms (`find/pause.ios.ts`). */
const pauseSeam = async () =>
  `${(await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout.toString().trim()}/Documents/hymnal-about-pause`;

/**
 * The results of "love" dragged slowly up 300 points over 5 s, begun once
 * the typing ends, the app opened afresh holding the hymns about the query
 * back `pause` ms by the find's test seam (none: the shipped `PAUSE`):
 * whether those hymns had come before the drag, whether they came, and the
 * top row once the list rests.
 */
const draggedResults = async (pause: number | undefined) => {
  const seam = await pauseSeam();
  if (pause === undefined)
    await Bun.file(seam)
      .delete()
      .catch(() => undefined);
  else await Bun.write(seam, String(pause));
  await open();
  const search = (await nodes()).find((n) => n.label === 'Search' && n.type === 'Button');
  await drive(['press', `@${search?.ref ?? 'none'}`]);
  await Bun.sleep(1200);
  await drive(['type', 'love']);
  const early = (await rawNodes()).some((n) => n.label === 'Hymns about this');
  await drive(['gesture', 'pan', '200', '480', '0', '-300', '5000']);
  await Bun.sleep(2000);
  const ns = await rawNodes();
  const top = ns
    .filter((n) => (n.rect?.y ?? 0) + (n.rect?.height ?? 0) > 50 && (n.rect?.y ?? 0) < 874)
    .filter(
      (n) =>
        (n.type === 'Link' && /^\d+, /.test(n.label ?? '')) ||
        n.label === 'Hymns about this' ||
        n.label === 'More matches',
    )
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];
  return {
    early,
    came: ns.some((n) => n.label === 'Hymns about this'),
    top: `${top?.label?.split(',')[0] ?? 'none'}@${Math.round(top?.rect?.y ?? 0)}`,
  };
};

/** The hymns about the query coming in during a slow drag of the results (held back 4 s by the test seam) leave the list following the finger to the drag's end: it rests where the same drag rests with them in before it began, as v2's does. */
const dragThroughAbout = async () => {
  const before = await draggedResults(undefined);
  const during = await draggedResults(4000);
  await Bun.file(await pauseSeam()).delete();
  report(
    "find: the hymns about the query coming in during a drag of the results leave the list following the finger to the drag's end",
    before.came &&
      during.came &&
      !during.early &&
      before.top !== 'none@0' &&
      during.top === before.top,
    `in before the drag: rests at ${before.top}; in during it (came before it ${during.early}, came ${during.came}): rests at ${during.top}`,
  );
};

let failed = 0;
const report = (name: string, ok: boolean, seen: string) => {
  if (!ok) failed++;
  console.log(`${ok ? 'ok' : 'FAIL'} ${name}: ${seen}`);
};

type Node = {
  index?: number;
  parentIndex?: number;
  value?: string;
  type?: string;
  label?: string;
  ref?: string;
  rect?: { x: number; y: number; width: number; height: number };
};
const nodes = async (): Promise<Node[]> => {
  const out = await drive(['snapshot', '-i', '--json']);
  try {
    return JSON.parse(out.slice(out.indexOf('{'))).data?.nodes ?? [];
  } catch {
    console.log(`snapshot unread: ${out.slice(0, 300)}`);
    return [];
  }
};
const open = async () => {
  const opened = await drive(['open', app, '--relaunch']);
  const shown = await drive(['wait', 'text', 'Praise to the Lord', '20000']);
  if (/^Error/m.test(opened) || /^Error/m.test(shown))
    throw new Error(
      `the pilot did not open its home: ${opened.slice(0, 300)} ${shown.slice(0, 300)}`,
    );
};

/**
 * How tall the field's placeholder ink stands, in points: from its highest
 * ascender to its lowest descender, read from 8 points into the field
 * (past the caret's blink) to 128 (`Number, t`, its comma's descender and
 * its capital's height, short of the capsule's rounded end). A height and not a reach, since the open find
 * box is narrower than its placeholder at the largest text size, which ends
 * it with an ellipsis.
 */
const inkHeight = (
  shot: Awaited<ReturnType<typeof screenshot>>,
  rect: NonNullable<Node['rect']>,
  ground: Rgb,
) => {
  let top = Number.POSITIVE_INFINITY;
  let bottom = Number.NEGATIVE_INFINITY;
  for (
    let x = Math.round((rect.x + 8) * shot.scale);
    x < Math.min(rect.x + rect.width, rect.x + 128) * shot.scale;
    x += 2
  )
    for (let y = Math.round(rect.y * shot.scale); y < (rect.y + rect.height) * shot.scale; y++)
      if (!near(shot.at(x, y), ground)) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
  return bottom < top ? 0 : (bottom - top + 1) / shot.scale;
};

await $`mkdir -p ${shots}`.quiet();
if (!Bun.argv.includes('--no-build')) {
  const built = await $`bun run build:app-one3:ios`.cwd(hymnal).nothrow().quiet();
  if (built.exitCode !== 0)
    throw new Error(`the pilot's iOS build failed: ${built.stderr.toString().slice(-600)}`);
}
/** The built app installed afresh, its store empty, and the simulator's display settings at their defaults, whatever a step or a run before left: a step that throws leaves its Reduce Motion, text size and appearance on. */
const afresh = async () => {
  await drive(['close']);
  await $`xcrun simctl uninstall ${udid} ${app}`.nothrow().quiet();
  await $`xcrun simctl spawn ${udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool false`.quiet();
  await $`xcrun simctl ui ${udid} content_size large`.quiet();
  await $`xcrun simctl ui ${udid} appearance light`.quiet();
  await $`xcrun simctl install ${udid} ${hymnal}/app-one3/.one/native/ios-simulator/Hymnal.app`.quiet();
};

await $`xcrun simctl boot ${udid}`.nothrow().quiet();
await $`xcrun simctl bootstatus ${udid} -b`.quiet();
try {
  await afresh();
  if (runs('pilot')) {
    for (const scheme of ['light', 'dark'] as const) {
      await $`xcrun simctl ui ${udid} appearance ${scheme}`.quiet();
      await open();
      /** Hymn 100 is open once its page's navigation bar shows (the home list has none): the system asks before it opens the link, so its prompt is accepted until then, and the link is sent again once if it never came. */
      const hymnShown = async () => (await nodes()).some((n) => n.type === 'NavigationBar');
      for (let sent = 0; sent < 2 && !(await hymnShown()); sent++) {
        await $`xcrun simctl openurl ${udid} hymnal://hymns/100`.nothrow().quiet();
        for (let i = 0; i < 20 && !(await hymnShown()); i++) {
          await drive(['alert', 'accept']);
          await Bun.sleep(500);
        }
      }
      const shown = await drive(['wait', 'text', 'Great Is Thy Faithfulness', '10000']);
      if (/^Error/m.test(shown)) throw new Error(`hymn 100 did not open: ${shown.slice(0, 300)}`);
      await Bun.sleep(800);
      if (scheme === 'light') {
        /** The hymn's stanza groups and their headings, read until the page shows them (up to 10 s): the title the wait found may be hymn 100's row on the home list's Recent shelf, under a push still on its way. */
        const stanzaHeads = async () => {
          const raw: Node[] = (await drive(['snapshot', '--raw']))
            .split('\n')
            .filter((l) => l.startsWith('{"index"'))
            .map((l) => JSON.parse(l));
          return raw
            .filter((n) => /^Stanza \d+$/.test(n.label ?? '') && n.value !== '2')
            .map((group) => ({
              group: group.label,
              head: raw.find((n) => n.parentIndex === group.index && n.value === '2')?.label,
            }));
        };
        let heads = await stanzaHeads();
        for (let i = 0; i < 20 && heads.length === 0; i++) {
          await Bun.sleep(500);
          heads = await stanzaHeads();
        }
        report(
          'stanza headings named as v2 names them',
          heads.length > 0 && heads.every(({ group, head }) => head === group),
          heads.map(({ group, head }) => `${group}: heading "${head ?? 'none'}"`).join(', ') ||
            'no stanza group',
        );
      }
      const bar = (await nodes()).find((n) => n.type === 'NavigationBar');
      const shot = await screenshot(`bar-${scheme}`, 402);
      const ground = hex(theme[scheme].ground);
      const top = bar?.rect ?? { x: 0, y: 62, width: 402, height: 54 };
      const seen = [0.3, 0.5, 0.8].map((f) =>
        shot.at(shot.width * 0.96, (top.y + top.height * f) * shot.scale),
      );
      report(
        `hymn bar ground, ${scheme}`,
        seen.every((c) => near(c, ground)),
        `bar=${bar === undefined ? 'none' : 'shown'} pixels=${seen.map((c) => c.join(',')).join(' ')} ground=${ground.join(',')}`,
      );
    }
    await $`xcrun simctl ui ${udid} appearance light`.quiet();
    await open();
    const search = (await nodes()).find((n) => n.label === 'Search' && n.type === 'Button');
    await drive(['press', `@${search?.ref ?? 'none'}`]);
    await Bun.sleep(1200);
    const field = (await nodes()).find((n) => n.type === 'TextField');
    const glassAlpha = Number.parseInt(theme.light.glass.slice(7, 9), 16) / 255;
    const over = (i: 0 | 1 | 2) =>
      Math.round(
        hex(theme.light.glass)[i] * glassAlpha + hex(theme.light.ground)[i] * (1 - glassAlpha),
      );
    const boxFill: Rgb = [over(0), over(1), over(2)];
    const small = inkHeight(
      await screenshot('find-large', 402),
      field?.rect ?? { x: 0, y: 0, width: 0, height: 0 },
      boxFill,
    );
    const pressed = await drive(['press', `@${field?.ref ?? 'none'}`]);
    await drive(['type', 'faith']);
    await Bun.sleep(1500);
    const tree = await drive(['snapshot', '--raw']);
    if (!pressed.startsWith('Tapped')) console.log(`field not pressed: ${pressed.slice(0, 300)}`);
    const keys = [...tree.matchAll(/"type":"Key"[^\n]*?"label":"([^"]+)"/g)].map((m) => m[1] ?? '');
    const ret = keys.filter((k) =>
      ['search', 'go', 'return', 'done', 'Search', 'Go', 'Return'].includes(k),
    );
    report(
      'find field return key',
      ret.length === 1 && ret[0]?.toLowerCase() === 'search',
      `return keys=${ret.join(',') || 'none'} of ${keys.length} keys`,
    );

    await $`xcrun simctl ui ${udid} content_size accessibility-extra-extra-extra-large`.quiet();
    await open();
    const searchBig = (await nodes()).find((n) => n.label === 'Search' && n.type === 'Button');
    await drive(['press', `@${searchBig?.ref ?? 'none'}`]);
    await Bun.sleep(1200);
    const big = (await nodes()).find((n) => n.type === 'TextField');
    const shot = await screenshot('find-xxxl', 402);
    const ground = hex(theme.light.ground);
    const rect = big?.rect ?? { x: 0, y: 0, width: 0, height: 0 };
    let strays = 0;
    for (let x = Math.round(shot.width * 0.968); x < shot.width - 2; x += 2)
      for (let y = Math.round(rect.y * shot.scale); y < (rect.y + rect.height) * shot.scale; y += 3)
        if (!near(shot.at(x, y), ground)) strays++;
    const grown = inkHeight(shot, rect, boxFill) / Math.max(small, 1);
    report(
      "find field text grown with the text size to v2's cap of 1.3",
      small > 0 && grown > 1.15 && grown < 1.4,
      `placeholder height large=${small.toFixed(1)} largest=${(small * grown).toFixed(1)} ratio=${grown.toFixed(2)}`,
    );
    report(
      'find field text inside its border at the largest text size',
      big !== undefined && strays === 0,
      `field=${Math.round(rect.x)},${Math.round(rect.y)} ${Math.round(rect.width)}x${Math.round(rect.height)} stray pixels past the border=${strays}`,
    );
  }
  const d = { udid, drive, driveWhile, screenshot, report, open };
  /** The steps after the pilot's own, in order; each begins `afresh`, so none hangs on what a step before it left: an app uninstalled (tuner ends so), chords left on (pager ends so), Reduce Motion on (a step that threw). */
  const after: ReadonlyArray<readonly [string, () => Promise<void>]> = [
    ['lists', () => iosListsSteps({ udid, drive, report, shots })],
    ['player', () => playerChecks(d)],
    ['bar-title', () => barTitleChecks(d)],
    ['dials', () => dialsChecks(d)],
    [
      'find',
      async () => {
        await findChecks(d);
        await dragThroughAbout();
      },
    ],
    ['now-mark', () => nowMarkChecks(d)],
    ['settings', () => settingsChecks(d)],
    ['chords', () => chordsChecks(d)],
    ['follow', () => followChecks(d)],
    ['pager', () => pagerChecks(d)],
    ['reader-head', () => readerHeadChecks(d)],
    ['press', () => rowPressChecks(d)],
    ['tuner', () => tunerChecks(d)],
    ['offline', () => offlineChecks(d)],
    ['chord-rows', () => chordRowsChecks(d)],
    ['switch', () => switchChecks(d)],
  ];
  for (const [name, step] of after)
    if (runs(name)) {
      await afresh();
      await step();
    }
} finally {
  await $`xcrun simctl ui ${udid} content_size large`.nothrow().quiet();
  await $`xcrun simctl ui ${udid} appearance light`.nothrow().quiet();
  await drive(['close']);
  await $`xcrun simctl shutdown ${udid}`.nothrow().quiet();
}
process.exit(failed === 0 ? 0 : 1);
