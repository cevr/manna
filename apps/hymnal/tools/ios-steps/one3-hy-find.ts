/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive, a host boundary: it drives the pilot through agent-device one step after another and reads its tree and screenshots, as tools/ios-pilot.ts does. */

/**
 * The find's iOS checks (unit one3-hy-find), run by `tools/ios-pilot.ts`:
 * the folded find bar at the home list's foot (`Search` with its hint and
 * the `#`, ids for drivers, the glass in light and dark, a tap beside the
 * capsule reaching the list); Search growing the capsule into a focused
 * box with `Cancel`, the bar over the keyboard, the box's clear button, the
 * results (a found line under its title, `Hymns about this` and `More
 * matches` with no hymn twice, a verse's hymns), the results out of reach
 * under a hymn pushed from them and back with the keyboard down, `Cancel`
 * folding it; the `#` putting the keyboard away and opening the drums
 * (adjustable, named, a turn of the hundreds setting the rest to 0, the
 * list following the number, `Open`, a swipe down and a tap outside closing
 * them, reaching nothing behind), chosen while they are open; on a hymn page
 * the bar over the player's bar, a result or `Open` putting the hymn in
 * the page's place, Back going home, the `#` giving way to the key dials;
 * the bar's glide between home and a hymn page and the capsule's growth,
 * filmed, and with Reduce Motion a fade at once. Each check prints one
 * line, `ok` or `FAIL`, named `find: …`. `IOS_FIND_ONLY` (comma-separated
 * step names) runs only those steps.
 */

import { $ } from 'bun';

import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';
import { drifted, onTitle } from './press';

/** The find bar's sizes, in points: `src/player/bar.ts`'s `HASH`, `HASH_GAP`, `DOCKED_LIFT` and `REST`, which the tools' typecheck cannot import (their `~` paths are the app's). */
const HASH = 44;
const HASH_GAP = 8;
const REST = 56;
const DOCKED_LIFT = (REST - HASH) / 2;
/** The drums' stop, in points (`src/player/dial.ts`'s `DETENT`). */
const DETENT = 52;

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  type?: string;
  label?: string;
  value?: string;
  identifier?: string;
  focused?: boolean;
  hittable?: boolean;
  rect?: Rect;
};

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb, by = 6) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= by);
/** The glass laid over the ground in `scheme`, as the screen draws the folded capsule over an empty row. */
const glassOver = (scheme: 'light' | 'dark'): Rgb => {
  const glass = hex(theme[scheme].glass);
  const under = hex(theme[scheme].ground);
  const alpha = Number.parseInt(theme[scheme].glass.slice(7, 9), 16) / 255;
  const mix = (i: 0 | 1 | 2) => Math.round(glass[i] * alpha + under[i] * (1 - alpha));
  return [mix(0), mix(1), mix(2)];
};
const centre = (r: Rect) =>
  [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] as const;
const none: Rect = { x: 0, y: 0, width: 0, height: 0 };

/** A BMP's pixels (as `ffmpeg` writes them), read at device pixels. */
const bitmap = async (path: string) => {
  const b = Buffer.from(await Bun.file(path).arrayBuffer());
  const offset = b.readUInt32LE(10);
  const width = b.readInt32LE(18);
  const rawHeight = b.readInt32LE(22);
  const height = Math.abs(rawHeight);
  const bpp = b.readUInt16LE(28) / 8;
  const stride = Math.ceil((width * bpp) / 4) * 4;
  const at = (px: number, py: number): Rgb => {
    const x = Math.min(width - 1, Math.max(0, Math.round(px)));
    const y = Math.min(height - 1, Math.max(0, Math.round(py)));
    const row = rawHeight > 0 ? height - 1 - y : y;
    const i = offset + row * stride + x * bpp;
    return [b[i + 2] ?? 0, b[i + 1] ?? 0, b[i] ?? 0];
  };
  return { width, height, at };
};
type Bitmap = Awaited<ReturnType<typeof bitmap>>;

/** The screen filmed while `act` runs and `ms` after it, as frames at 60 a second, scaled to the screen's 402 points' width. */
const film = async (
  udid: string,
  name: string,
  act: () => Promise<unknown>,
  ms: number,
): Promise<Bitmap[]> => {
  const dir = `${Bun.env['IOS_PILOT_SHOTS'] ?? `${Bun.env['TMPDIR'] ?? '/tmp'}/ios-pilot`}/${name}-${Date.now()}`;
  await $`mkdir -p ${dir}`.quiet();
  const video = `${dir}.mp4`;
  const recorder = Bun.spawn(
    ['xcrun', 'simctl', 'io', udid, 'recordVideo', '--codec=h264', '--force', video],
    { stdout: 'ignore', stderr: 'ignore' },
  );
  await Bun.sleep(1500);
  await act();
  await Bun.sleep(ms);
  recorder.kill('SIGINT');
  await recorder.exited;
  await $`ffmpeg -loglevel error -y -i ${video} -vf fps=60,scale=402:-1 ${dir}/%04d.bmp`
    .nothrow()
    .quiet();
  const names = (await $`ls ${dir}`.quiet()).stdout
    .toString()
    .trim()
    .split('\n')
    .filter((f) => f.endsWith('.bmp'))
    .sort();
  const frames: Bitmap[] = [];
  for (const f of names) frames.push(await bitmap(`${dir}/${f}`));
  return frames;
};

/** The pilot's tree and its reads. */
const kitOf = (d: IosDrive) => {
  const { udid, drive, open } = d;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const byId = (ns: Node[], id: string) => ns.find((n) => n.identifier === id);
  const named = (ns: Node[], label: string, type?: string) =>
    ns.find((n) => n.label === label && (type === undefined || n.type === type));
  const until = async (seen: (ns: Node[]) => boolean, ms: number) => {
    let ns = await all();
    for (let t = 0; t < ms && !seen(ns); t += 400) {
      await Bun.sleep(400);
      ns = await all();
    }
    return ns;
  };
  const press = async (rect: Rect | undefined) => {
    const [x, y] = centre(rect ?? none);
    return drive(['press', String(x), String(y)]);
  };
  const pressId = async (id: string) => press(byId(await all(), id)?.rect);
  /** Presses a hymn's row as a finger does, on its title's text (`press.ts`). */
  const pressRow = async (rect: Rect | undefined) => {
    const [x, y] = onTitle(rect ?? none);
    return drifted(drive, x, y);
  };
  const home = async () => {
    await open();
    return until((ns) => byId(ns, 'find-number') !== undefined, 8000);
  };
  /** Hymn `n`'s page by its link, sent once the list is up. */
  const hymn = async (n: number) => {
    await home();
    await $`xcrun simctl openurl ${udid} hymnal://hymns/${n}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    return until((ns) => named(ns, `Play hymn ${n}`, 'Button') !== undefined, 8000);
  };
  const onPage = (ns: Node[]) => ns.some((n) => n.type === 'NavigationBar');
  const playing = (ns: Node[]) =>
    ns.find((n) => /^Play hymn \d+$/.test(n.label ?? ''))?.label?.replace('Play hymn ', '') ??
    'none';
  /** An element's hint (`help`) as idb reads the whole screen, found by its label: agent-device does not read it. */
  const hint = async (label: string) => {
    let out = await $`idb ui describe-all --udid ${udid} --json`.nothrow().quiet();
    for (let tries = 0; tries < 3 && out.exitCode !== 0; tries++) {
      await Bun.sleep(1000);
      out = await $`idb ui describe-all --udid ${udid} --json`.nothrow().quiet();
    }
    try {
      const read: { help?: string | null; AXLabel?: string | null }[] = JSON.parse(
        out.stdout.toString(),
      );
      return read.find((n) => n.AXLabel === label)?.help ?? '';
    } catch {
      return `unread: ${out.stderr.toString().slice(0, 200)}`;
    }
  };
  const rows = (ns: Node[]) =>
    ns.filter((n) => n.type === 'Link' && /^\d+, /.test(n.label ?? '') && (n.rect?.y ?? 0) > 40);
  return {
    all,
    byId,
    named,
    until,
    press,
    pressId,
    pressRow,
    home,
    hymn,
    onPage,
    playing,
    hint,
    rows,
  };
};
type Kit = ReturnType<typeof kitOf>;

/** The folded bar: Search with its hint, the `#`, each by its id; docked over the home list's foot; its glass in light and dark; a tap beside the capsule reaches the row beneath. */
async function folded(d: IosDrive, k: Kit) {
  await foldedGlass(d, k);
  await foldedBar(d, k);
}

async function foldedGlass(d: IosDrive, k: Kit) {
  const { report, udid, screenshot } = d;
  for (const scheme of ['light', 'dark'] as const) {
    await $`xcrun simctl ui ${udid} appearance ${scheme}`.quiet();
    const ns = await k.home();
    const capsule = k.byId(ns, 'find-capsule')?.rect ?? none;
    const shot = await screenshot(`find-folded-${scheme}`, 402);
    const seen = [capsule.x + HASH, capsule.x + 6].map((x) =>
      shot.at(x * shot.scale, (capsule.y + capsule.height - 8) * shot.scale),
    );
    report(
      `find: the folded capsule is the glass over the page, ${scheme}`,
      capsule.width === 2 * HASH && seen.every((c) => near(c, glassOver(scheme))),
      `capsule ${Math.round(capsule.x)},${Math.round(capsule.y)} ${capsule.width}x${capsule.height} pixels ${seen.map((c) => c.join(',')).join(' ')} glass ${glassOver(scheme).join(',')}`,
    );
  }
  await $`xcrun simctl ui ${udid} appearance light`.quiet();
}

/** Whether Search and the `#` read as the folded bar's: buttons named, the `#` not expanded. */
const foldedControls = (search: Node | undefined, hash: Node | undefined, told: string) =>
  search?.type === 'Button' &&
  search.label === 'Search' &&
  told === 'Opens search' &&
  hash?.type === 'Button' &&
  hash.label === 'Find a hymn by number' &&
  hash.value !== 'expanded';

async function foldedBar(d: IosDrive, k: Kit) {
  const { report } = d;
  const ns = await k.home();
  const search = k.byId(ns, 'find-search');
  const hash = k.byId(ns, 'find-number');
  const bar = k.byId(ns, 'find-bar')?.rect ?? none;
  const told = await k.hint('Search');
  report(
    'find: the folded bar holds Search (hint Opens search) and the #, each by its id, docked over the list',
    foldedControls(search, hash, told) &&
      Math.abs(874 - (bar.y + bar.height) - (34 + DOCKED_LIFT)) < 1.5,
    `search=${search?.type}:${search?.label} hint="${told}" hash=${hash?.type}:${hash?.label}:${hash?.value ?? ''} bar bottom over the window's ${Math.round(874 - (bar.y + bar.height))}`,
  );
  const beneath = k
    .rows(ns)
    .find(
      (n) =>
        (n.rect?.y ?? 0) <= bar.y + 22 && (n.rect?.y ?? 0) + (n.rect?.height ?? 0) >= bar.y + 22,
    );
  await d.drive(['press', String(Math.round(bar.x + 60)), String(Math.round(bar.y + 22))]);
  const after = await k.until(k.onPage, 4000);
  report(
    'find: a tap beside the folded capsule reaches the row beneath',
    beneath !== undefined && k.onPage(after) && k.playing(after) === beneath.label?.split(',')[0],
    `row beneath=${beneath?.label ?? 'none'} page=${k.playing(after)}`,
  );
}

/** Search: the capsule grows into a focused box with Cancel over the keyboard; the box's clear button; the results; Cancel folds it. */
async function searching(d: IosDrive, k: Kit) {
  await opened(d, k);
  await results(d, k);
  await pushed(d, k);
  await cancelled(d, k);
}

/** Whether the open bar's box and Cancel read as they should: a focused text field named by the search label, a Cancel button. */
const openControls = (box: Node | undefined, cancel: Node | undefined) =>
  box?.type === 'TextField' &&
  box.label === 'Number, title or first line' &&
  box.focused === true &&
  cancel?.type === 'Button' &&
  cancel.label === 'Cancel';

/** Search grows the capsule into a focused box over the keyboard. */
async function opened(d: IosDrive, k: Kit) {
  const { report } = d;
  let ns = await k.home();
  const before = ns.some((n) => n.type === 'TextField');
  await k.pressId('find-search');
  await k.until((all) => k.byId(all, 'find-box')?.focused === true, 3000);
  await Bun.sleep(800);
  ns = await k.all();
  const box = k.byId(ns, 'find-box');
  const capsule = k.byId(ns, 'find-capsule')?.rect ?? none;
  const cancel = k.byId(ns, 'find-cancel');
  const chosen = k.byId(ns, 'find-chosen')?.rect ?? none;
  const marks = ns.filter((n) => n.type === 'Image' && n.label === 'Search');
  report(
    'find: Search grows the capsule into a focused box named by the search label, Cancel at its right, the chosen mark behind its magnifier, the magnifier unseen',
    !before &&
      openControls(box, cancel) &&
      Math.abs(capsule.x - 16) < 1 &&
      Math.abs(capsule.x + capsule.width + 12 - (cancel?.rect?.x ?? 0)) < 1 &&
      Math.abs(chosen.x - capsule.x) < 1 &&
      marks.length === 0,
    `field before=${before} box=${box?.type}:${box?.label}:focused=${box?.focused} capsule ${Math.round(capsule.x)}..${Math.round(capsule.x + capsule.width)} cancel at ${Math.round(cancel?.rect?.x ?? 0)} mark at ${Math.round(chosen.x)} magnifiers read ${marks.length}`,
  );
  await overKeyboard(d, ns, capsule);
}

/** The open bar rides the risen keyboard: its bottom `HASH_GAP` over the keyboard's top (the suggestions' strip over the keys' node, read on the screen). */
async function overKeyboard(d: IosDrive, ns: Node[], capsule: Rect) {
  const bottom = capsule.y + capsule.height;
  const keys = ns.find((n) => n.type === 'Keyboard')?.rect ?? none;
  const shot = await d.screenshot('find-keyboard', 402);
  const top = keys.height > 0 ? keyboardTop(shot, keys.y, 200) : 874;
  const empty = shot.at(
    (capsule.x + capsule.width - HASH - 12) * shot.scale,
    (capsule.y + capsule.height / 2) * shot.scale,
  );
  d.report(
    "find: the open box's empty part is the glass over the page",
    near(empty, glassOver('light')),
    `pixel ${empty.join(',')} glass ${glassOver('light').join(',')}`,
  );
  d.report(
    "find: the open bar rides the risen keyboard, HASH_GAP over the keyboard's top",
    keys.height > 0 && Math.abs(top - HASH_GAP - bottom) < 1.5,
    `bar bottom ${Math.round(bottom)} keyboard top ${Math.round(top)} (keys from ${Math.round(keys.y)})`,
  );
}

/** The keyboard's top on a screen, in points: up from its keys' top (`keys`) at `x`, the highest row still the colour just over the keys (the suggestions' strip, the keyboard's own ground). */
const keyboardTop = (
  shot: { at: (x: number, y: number) => Rgb; scale: number },
  keys: number,
  x: number,
) => {
  const s = shot.scale;
  const under = shot.at(x * s, (keys - 2) * s);
  let top = keys;
  for (let y = Math.round((keys - 2) * s); y > Math.round(300 * s); y--) {
    if (!near(shot.at(x * s, y), under, 6)) break;
    top = y / s;
  }
  return top;
};

/** The results of a query: a found line, the hymns about it, the clear button, a verse. */
async function results(d: IosDrive, k: Kit) {
  const { report, drive } = d;
  await drive(['type', 'when peace like a river']);
  let ns: Node[];
  ns = await k.until((all) => all.some((n) => n.label === 'More matches'), 4000);
  const found = k.rows(ns).find((n) => n.label?.startsWith('530, It Is Well With My Soul'));
  const numbers = k.rows(ns).map((n) => n.label?.split(',')[0]);
  report(
    'find: a result found by a line shows that line under its title, and the hymns about the query stand under the strongest five, each hymn once',
    (found?.label ?? '').includes('When peace, like a river') &&
      ns.some((n) => n.label === 'Hymns about this') &&
      ns.some((n) => n.label === 'More matches') &&
      new Set(numbers).size === numbers.length,
    `530=${found?.label ?? 'none'} sections=${ns
      .filter((n) => n.label === 'Hymns about this' || n.label === 'More matches')
      .map((n) => n.label)
      .join(',')} rows=${numbers.join(' ')}`,
  );
  const clear = k.named(ns, 'Clear text', 'Button');
  await k.press(clear?.rect);
  ns = await k.until((all) => (k.byId(all, 'find-box')?.value ?? '') === '', 2000);
  const emptied = k.byId(ns, 'find-box');
  const emptiedValue = emptied === undefined ? 'no box' : (emptied.value ?? '');
  report(
    "find: the box's clear button, shown while it has text, empties it and its results",
    clear !== undefined && emptiedValue === '' && k.rows(ns).length === 0,
    `clear=${clear?.label ?? 'none'} value="${emptiedValue}" rows=${k.rows(ns).length}`,
  );
  await drive(['type', 'John 3:16']);
  ns = await k.until((all) => k.rows(all).length > 0, 4000);
  report(
    'find: a verse finds the hymns that cite it',
    k.rows(ns).length > 0 && !ns.some((n) => (n.label ?? '').startsWith('No hymn matches')),
    `rows=${k
      .rows(ns)
      .slice(0, 4)
      .map((n) => n.label?.split(',')[0])
      .join(' ')}`,
  );
}

/** A hymn pushed from the results, and Back to them; the tap that must stay on the page lands where a result stood under none of the page's own buttons or links (its About this hymn line, its Favourite). */
async function pushed(d: IosDrive, k: Kit) {
  const { report, drive } = d;
  let ns = await k.all();
  const listed = k.rows(ns);
  const first = listed[0];
  await k.pressRow(first?.rect);
  ns = await k.until(k.onPage, 5000);
  const page = k.playing(ns);
  const labels = new Set(listed.map((n) => n.label));
  const under = ns.filter((n) => labels.has(n.label)).length;
  const controls = ns
    .filter((n) => n.type === 'Button' || n.type === 'Link')
    .map((n) => n.rect ?? none);
  const second = listed.slice(1).find((n) => {
    const [x, y] = centre(n.rect ?? none);
    return !controls.some((r) => x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height);
  });
  await k.press(second?.rect);
  await Bun.sleep(1200);
  ns = await k.all();
  report(
    'find: a hymn pushed from the results leaves them under it, unread and out of reach: a tap where a result stood stays on the page',
    second !== undefined && k.onPage(ns) && under === 0 && k.playing(ns) === page,
    `results ${listed.length}, page ${page}, results read under it ${under}, page after a tap on ${second?.label ?? 'none'}'s place ${k.playing(ns)}`,
  );
  await drive(['back']);
  ns = await k.until((all) => !k.onPage(all) && k.rows(all).length > 0, 5000);
  const back = k.byId(ns, 'find-box');
  report(
    'find: Back finds the results as left, the query kept and the keyboard down',
    k.rows(ns)[0]?.label === first?.label && back?.value === 'John 3:16' && back.focused !== true,
    `first=${k.rows(ns)[0]?.label ?? 'none'} value="${back?.value ?? 'none'}" focused=${back?.focused}`,
  );
}

/** Cancel folds the box and clears the query. */
async function cancelled(d: IosDrive, k: Kit) {
  const { report } = d;
  await k.pressId('find-cancel');
  const ns = await k.until((all) => k.byId(all, 'find-box') === undefined, 3000);
  const folded = k.byId(ns, 'find-capsule')?.rect ?? none;
  await k.pressId('find-search');
  const reopened = await k.until((all) => k.byId(all, 'find-box') !== undefined, 3000);
  const value = k.byId(reopened, 'find-box')?.value ?? '';
  await k.pressId('find-cancel');
  report(
    'find: Cancel folds the box back into the capsule over the list, and Search opens it again empty',
    Math.abs(folded.width - 2 * HASH) < 2 && k.rows(ns).length > 0 && value === '',
    `capsule width ${folded.width} list rows ${k.rows(ns).length} query after "${value}"`,
  );
}

/** The drums, from the home list: the `#` puts the keyboard away and opens them; adjustable and named; a turn; the list follows; Open; a tap outside and a swipe down close them. */
async function drums(d: IosDrive, k: Kit) {
  await drumsOpened(d, k);
  await drumsTurned(d, k);
  await drumsShut(d, k);
  await drumsOpenHymn(d, k);
}

/** The drums' dials as their names and values. */
const dialsOf = (ns: Node[]) =>
  ns.filter((n) => n.type === 'Slider').map((n) => `${n.label}=${n.value}`);
/** The number a drum's value names (`…, number 300`). */
const numberOf = (value: string | undefined) => /number (\d+)$/.exec(value ?? '')?.[1] ?? 'none';

/** A drag up a drum by `stops` stops, slow enough to land where it is let go; the tree after. */
const turnDrum = async (d: IosDrive, k: Kit, label: string, stops: number) => {
  const [x, y] = centre(k.named(await k.all(), label)?.rect ?? none);
  await d.drive(['gesture', 'pan', String(x), String(y), '0', String(-stops * DETENT), '1500']);
  await Bun.sleep(1200);
  return k.all();
};

/** The drums open on the `#` (`find-drums`), read once settled. */
const openDrums = async (k: Kit) => {
  await Bun.sleep(600);
  await k.pressId('find-number');
  await k.until((all) => k.byId(all, 'find-open') !== undefined, 3000);
  await Bun.sleep(600);
  return k.all();
};

async function drumsOpened(d: IosDrive, k: Kit) {
  await k.home();
  await k.pressId('find-search');
  const typed = await k.until((all) => k.byId(all, 'find-box')?.focused === true, 3000);
  const keyed = (all: Node[]) => all.some((n) => n.type === 'Keyboard');
  const typing = k.byId(typed, 'find-box')?.focused === true && keyed(typed);
  const ns = await openDrums(k);
  const keyboard = keyed(ns);
  const hash = k.byId(ns, 'find-number');
  const at = hash?.rect ?? none;
  const mark = k.byId(ns, 'find-chosen')?.rect ?? none;
  const focused = k.byId(ns, 'find-box')?.focused === true;
  const dials = dialsOf(ns);
  d.report(
    'find: the # puts the keyboard away, opens the drums and reads expanded; it alone is chosen; the drums are adjustable, named by their place',
    typing &&
      !focused &&
      !keyboard &&
      hash?.value === 'expanded' &&
      Math.abs(mark.x - at.x) < 1.5 &&
      /^Hundreds=\d, number \d+ Tens=\d, number \d+ Ones=\d, number \d+$/.test(dials.join(' ')),
    `typing=${typing} focused after=${focused} keyboard after=${keyboard} hash=${hash?.value} mark at ${Math.round(mark.x)} # at ${Math.round(at.x)} drums=${dials.join(' ')}`,
  );
  await k.pressId('find-cancel');
  await Bun.sleep(600);
}

async function drumsTurned(d: IosDrive, k: Kit) {
  await k.home();
  await openDrums(k);
  const before = dialsOf(await turnDrum(d, k, 'Ones', 2));
  const ns = await turnDrum(d, k, 'Hundreds', 4);
  const dials = dialsOf(ns);
  const number = numberOf(dials[0]);
  const listed = k
    .rows(ns)
    .filter((n) => (n.rect?.y ?? 0) < 400)
    .map((n) => n.label);
  d.report(
    'find: a turn of the hundreds sets the drums right of it to 0, and the home list goes to that hymn',
    before.includes('Ones=3, number 3') &&
      /^[1-6]00$/.test(number) &&
      dials.includes(`Tens=0, number ${number}`) &&
      dials.includes(`Ones=0, number ${number}`) &&
      listed.some((l) => l?.startsWith(`${number}, `)),
    `drums before ${before.join(' ')} after ${dials.join(' ')} list top ${listed.slice(0, 3).join(' | ')}`,
  );
}

async function drumsShut(d: IosDrive, k: Kit) {
  await d.drive(['press', '200', '200']);
  let ns = await k.until((all) => k.byId(all, 'find-drums') === undefined, 3000);
  const outside = k.byId(ns, 'find-drums') === undefined;
  d.report(
    'find: a tap outside the drums closes them and opens nothing beneath',
    outside && !k.onPage(ns),
    `drums shut=${outside} page=${k.onPage(ns)}`,
  );
  const capsule = k.byId(await openDrums(k), 'find-capsule')?.rect ?? none;
  await d.drive([
    'press',
    String(Math.round(capsule.x + HASH / 2)),
    String(Math.round(capsule.y + HASH / 2)),
  ]);
  ns = await k.until((all) => k.byId(all, 'find-drums') === undefined, 3000);
  const shut = k.byId(ns, 'find-drums') === undefined;
  const box = k.byId(ns, 'find-box') !== undefined;
  d.report(
    'find: while the drums are open Search takes no touch: a tap where it stands closes them',
    shut && !box,
    `drums shut=${shut} box open=${box}`,
  );
}

async function drumsOpenHymn(d: IosDrive, k: Kit) {
  let ns = await openDrums(k);
  const open = k.byId(ns, 'find-open')?.rect ?? none;
  const from = [Math.round(open.x + 30), Math.round(open.y - 4)];
  await d.drive(['gesture', 'pan', ...from.map(String), '0', '90', '250']);
  ns = await k.until((all) => k.byId(all, 'find-drums') === undefined, 3000);
  const swiped = k.byId(ns, 'find-drums') === undefined;
  await openDrums(k);
  ns = await turnDrum(d, k, 'Hundreds', 3);
  const dialled = numberOf(k.named(ns, 'Hundreds')?.value);
  const button = k.byId(ns, 'find-open');
  const width = button?.rect?.width ?? 0;
  await k.press(button?.rect);
  ns = await k.until(k.onPage, 5000);
  d.report(
    'find: a swipe down closes the drums; Open, full width, opens the dialled hymn',
    swiped && button?.label === 'Open' && width > 340 && k.playing(ns) === dialled,
    `swiped shut=${swiped} open=${button?.label}:${Math.round(width)} dialled ${dialled} page=${k.playing(ns)}`,
  );
}

/** On a hymn page: the bar over the player's bar; a result and Open put their hymn in the page's place, and Back goes home; the `#` gives way to the key dials. */
async function onHymn(d: IosDrive, k: Kit) {
  const { report, drive } = d;
  let ns = await k.hymn(100);
  const bar = k.byId(ns, 'find-bar')?.rect ?? none;
  const player = ns.find((n) => n.label === 'Player')?.rect ?? none;
  report(
    "find: on a hymn page the bar stands HASH_GAP over the player's bar",
    player.height > 0 && Math.abs(player.y - (bar.y + bar.height) - HASH_GAP) < 1.5,
    `bar bottom ${Math.round(bar.y + bar.height)} player top ${Math.round(player.y)}`,
  );
  await k.pressId('find-search');
  await k.until((all) => k.byId(all, 'find-box')?.focused === true, 3000);
  await drive(['type', 'Rock of Ages']);
  ns = await k.until((all) => k.rows(all).some((n) => n.label?.startsWith('300, ')), 4000);
  await k.pressRow(k.rows(ns).find((n) => n.label?.startsWith('300, '))?.rect);
  ns = await k.until((all) => k.playing(all) === '300', 5000);
  const closed = k.byId(ns, 'find-box') === undefined;
  await drive(['back']);
  ns = await k.until((all) => !k.onPage(all), 4000);
  report(
    "find: a result on a hymn page puts its hymn in the page's place and closes the search; Back goes home",
    closed && !k.onPage(ns) && k.byId(ns, 'find-number') !== undefined,
    `search closed=${closed} after back: page=${k.onPage(ns)}`,
  );
  ns = await k.hymn(100);
  await k.pressId('find-number');
  ns = await k.until((all) => all.some((n) => n.label === 'Ones'), 3000);
  const startsAt = ns.find((n) => n.label === 'Ones')?.value ?? '';
  const ones = ns.find((n) => n.label === 'Ones')?.rect ?? none;
  const [x, y] = centre(ones);
  await drive(['gesture', 'pan', String(x), String(y), '0', String(-DETENT), '600']);
  await Bun.sleep(1200);
  await k.pressId('find-open');
  ns = await k.until((all) => k.playing(all) === '101', 5000);
  const replaced = k.playing(ns);
  await drive(['back']);
  ns = await k.until((all) => !k.onPage(all), 4000);
  report(
    "find: the drums open on the page's hymn, and Open puts the dialled hymn in the page's place; Back goes home",
    startsAt.endsWith('number 100') && replaced === '101' && !k.onPage(ns),
    `drums at ${startsAt} page after Open ${replaced} after back page=${k.onPage(ns)}`,
  );
  ns = await k.hymn(100);
  const key = k.named(ns, 'Key', 'Button');
  await k.press(key?.rect);
  ns = await k.until((all) => all.some((n) => n.label === 'Key' && n.type === 'Slider'), 3000);
  let dialsUp = ns.some((n) => n.label === 'Key' && n.type === 'Slider');
  if (!dialsUp) {
    await k.press(key?.rect);
    ns = await k.until((all) => all.some((n) => n.label === 'Key' && n.type === 'Slider'), 3000);
    dialsUp = ns.some((n) => n.label === 'Key' && n.type === 'Slider');
  }
  const hidden = k.byId(ns, 'find-number') === undefined;
  await k.press(key?.rect);
  ns = await k.until((all) => k.byId(all, 'find-number') !== undefined, 3000);
  report(
    'find: the # gives way while the key dials stand over the bar, and comes back as they close',
    dialsUp && hidden && k.byId(ns, 'find-number') !== undefined,
    `dials up=${dialsUp} # hidden=${hidden} back=${k.byId(ns, 'find-number') !== undefined}`,
  );
}

/** The run of glass, in points, that reads as the whole capsule (44 points less its edges): a capsule half faded over a changing page shows shorter runs, not read as a place. */
const WHOLE = 36;
/** The column the capsule's top is read on, in points: inside the folded capsule, clear of the magnifier and of the chosen mark round the `#`, so the glass runs its whole height there. */
const CLEAR_X = 338;
/** Where the capsule's top stands in a frame: the first row, from 600 points down, at `x` points where the glass shows for the next `WHOLE` points or more, in points; -1 while no whole capsule shows. */
const capsuleTop = (frame: Bitmap, x: number, glass: Rgb) => {
  const s = frame.width / 402;
  let run = 0;
  for (let y = Math.round(600 * s); y < Math.round(860 * s); y++) {
    const seen = near(frame.at(x * s, y), glass, 10);
    if (!seen && run >= WHOLE * s) return Math.round((y - run) / s);
    run = seen ? run + 1 : 0;
  }
  return -1;
};
/** How far left the capsule reaches in a frame, along the row `y` points down, in points. */
const capsuleLeft = (frame: Bitmap, y: number, glass: Rgb) => {
  const s = frame.width / 402;
  let left = -1;
  for (let x = Math.round(386 * s); x > Math.round(10 * s); x--)
    if (near(frame.at(x, y * s), glass, 10)) left = x / s;
  return left;
};

/** The bar's glide from the home list to a hymn page and the capsule's growth, filmed with the software keyboard kept down (the box's growth read where the folded capsule stood); with Reduce Motion, each a change at once. */
async function motion(d: IosDrive, k: Kit) {
  const { report, udid } = d;
  const glass = glassOver('light');
  await keyboardPrefs(udid, 'true');
  for (const reduced of [false, true]) {
    await $`xcrun simctl spawn ${udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool ${reduced}`.quiet();
    await Bun.sleep(1200);
    let ns = await k.home();
    const row = k.rows(ns).find((n) => (n.rect?.y ?? 0) > 300);
    const glide = await film(udid, `find-glide-${reduced}`, () => k.pressRow(row?.rect), 900);
    const tops = glide.map((f) => Math.round(capsuleTop(f, CLEAR_X, glass)));
    const docked = tops[0] ?? 0;
    const over = tops.at(-1) ?? 0;
    const between = tops.filter((t) => t > 0 && t < docked && t > over).length;
    ns = await k.home();
    const growth = await film(udid, `find-grow-${reduced}`, () => k.pressId('find-search'), 700);
    const lefts = growth.map((f) => Math.round(capsuleLeft(f, 812, glass)));
    const grown = lefts.filter((l) => l > 20 && l < 290).length;
    await k.pressId('find-cancel');
    if (!reduced)
      report(
        "find: the bar glides from the home list up over the hymn page's bar, and the capsule grows leftward, each through the frames between",
        docked - over > 40 && between >= 4 && grown >= 4,
        `capsule top ${docked} → ${over}, ${between} frames between; capsule left ${lefts[0]} → ${lefts.at(-1)}, ${grown} frames between (${glide.length}, ${growth.length} frames)`,
      );
    else
      report(
        'find: with Reduce Motion the bar stands at its new place and the capsule at its new width at once, under a fade',
        docked - over > 40 && between <= 1 && grown <= 1,
        `capsule top ${docked} → ${over}, ${between} frames between; capsule left ${lefts[0]} → ${lefts.at(-1)}, ${grown} frames between`,
      );
  }
  await $`xcrun simctl spawn ${udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool false`.quiet();
  await keyboardPrefs(udid, 'false');
}

/** The section headings the results draw among their rows. */
const SECTIONS = ['Hymns about this', 'More matches'];

/** A query whose results span both sections ("amazing", as the verifier found it), read once the hymns about it have come in after the typing's pause: every row and heading from the first shown to the last stands flush against the one before it, and `More matches` is on the screen among them, as v2 draws it. */
async function unbroken(d: IosDrive, k: Kit) {
  await k.home();
  await k.pressId('find-search');
  await k.until((all) => k.byId(all, 'find-box')?.focused === true, 3000);
  await d.drive(['type', 'amazing']);
  await k.until((all) => all.some((n) => n.label === 'Hymns about this'), 4000);
  await Bun.sleep(1500);
  const ns = await k.all();
  const drawn = ns
    .filter(
      (n) =>
        (n.rect?.y ?? 0) > 40 &&
        (n.rect?.y ?? 0) < 874 &&
        ((n.type === 'Link' && /^\d+, /.test(n.label ?? '')) || SECTIONS.includes(n.label ?? '')),
    )
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0));
  const gaps = drawn.slice(1).flatMap((n, i) => {
    const above = drawn[i]?.rect ?? none;
    const gap = (n.rect?.y ?? 0) - (above.y + above.height);
    return Math.abs(gap) > 1 ? [`${Math.round(gap)} over ${n.label?.split(',')[0]}`] : [];
  });
  const more = drawn.find((n) => n.label === 'More matches');
  d.report(
    'find: results spanning both sections draw every row from the first shown to the last with no gap, More matches on the screen among them',
    drawn.length > 8 && gaps.length === 0 && more !== undefined && more !== drawn.at(-1),
    `gaps=${gaps.join(' ') || 'none'} shown=${drawn.map((n) => `${n.label?.split(',')[0]}@${Math.round(n.rect?.y ?? 0)}`).join(' ')}`,
  );
  await k.pressId('find-cancel');
}

/** The top result row and where it stands, as `<number>@<y>`. */
const topRow = (k: Kit, ns: Node[]) => {
  const row = k.rows(ns).find((n) => (n.rect?.y ?? 0) + (n.rect?.height ?? 0) > 50);
  return `${row?.label?.split(',')[0] ?? 'none'}@${Math.round(row?.rect?.y ?? 0)}`;
};

/** Results flicked up while the keyboard is up (the drag puts it down), a hymn opened from them, and Back: the results stand where the reader left them, the same top row at the same height, as v2 keeps them. */
async function keptPlace(d: IosDrive, k: Kit) {
  await k.home();
  await k.pressId('find-search');
  await k.until((all) => k.byId(all, 'find-box')?.focused === true, 3000);
  await d.drive(['type', 'amazing']);
  await k.until((all) => all.some((n) => n.label === 'Hymns about this'), 4000);
  await Bun.sleep(1500);
  await d.drive(['gesture', 'pan', '200', '420', '0', '-170', '1400']);
  await Bun.sleep(2500);
  let ns = await k.all();
  const left = topRow(k, ns);
  const keyboard = ns.some((n) => n.type === 'Keyboard');
  await k.pressRow(k.rows(ns).find((n) => n.label?.startsWith('163,'))?.rect);
  await k.until(k.onPage, 5000);
  await Bun.sleep(1500);
  await d.drive(['back']);
  await k.until((all) => !k.onPage(all) && k.rows(all).length > 0, 5000);
  await Bun.sleep(1500);
  ns = await k.all();
  const back = topRow(k, ns);
  d.report(
    'find: results flicked with the keyboard up, then a hymn opened from them and Back, stand where the reader left them, the same top row at the same height',
    !keyboard && left !== 'none@0' && back === left,
    `left ${left} back ${back} keyboard after the flick ${keyboard}`,
  );
  await k.pressId('find-cancel');
}

const findSteps: ReadonlyArray<readonly [string, (d: IosDrive, k: Kit) => Promise<void>]> = [
  ['folded', folded],
  ['searching', searching],
  ['unbroken', unbroken],
  ['keptPlace', keptPlace],
  ['drums', drums],
  ['onHymn', onHymn],
  ['motion', motion],
];
/**
 * The simulated device's keyboard preferences that keep its software
 * keyboard down while a hardware keyboard was last seen
 * (`com.apple.keyboard.preferences`, inside the device): set off for the
 * find's checks, so the keyboard rises as on a phone, and each set back as it
 * was after.
 */
const KEYBOARD_KEYS = ['HardwareKeyboardLastSeen', 'AutomaticMinimizationEnabled'] as const;
const KEYBOARD_DOMAIN = 'com.apple.keyboard.preferences';
const prefs = (udid: string, args: string[]) =>
  $`xcrun simctl spawn ${udid} defaults ${args}`.nothrow().quiet();
/** Each keyboard key set to `on` (`true`: the software keyboard stays down). */
const keyboardPrefs = async (udid: string, on: 'true' | 'false') => {
  for (const key of KEYBOARD_KEYS) await prefs(udid, ['write', KEYBOARD_DOMAIN, key, '-bool', on]);
};

export async function findChecks(d: IosDrive) {
  const k = kitOf(d);
  const only = (Bun.env['IOS_FIND_ONLY'] ?? '').split(',').filter(Boolean);
  const was: { key: string; value: string | undefined }[] = [];
  for (const key of KEYBOARD_KEYS) {
    const read = await prefs(d.udid, ['read', KEYBOARD_DOMAIN, key]);
    was.push({ key, value: read.exitCode === 0 ? read.stdout.toString().trim() : undefined });
  }
  await keyboardPrefs(d.udid, 'false');
  await $`xcrun simctl ui ${d.udid} content_size large`.quiet();
  await $`xcrun simctl ui ${d.udid} appearance light`.quiet();
  try {
    for (const [name, step] of findSteps)
      if (only.length === 0 || only.includes(name)) await step(d, k);
  } finally {
    for (const { key, value } of was)
      await prefs(
        d.udid,
        value === undefined
          ? ['delete', KEYBOARD_DOMAIN, key]
          : ['write', KEYBOARD_DOMAIN, key, '-bool', value === '1' ? 'true' : 'false'],
      );
  }
}
