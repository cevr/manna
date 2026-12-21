/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The player's iOS checks (unit one3-hy-player), run by `tools/ios-pilot.ts`:
 * what a web drive cannot see of the bar and the sheet. In light and dark:
 * the bar over a hymn page in the `bar` role's fill, named as v2 names it;
 * Play sounding the recording (Pause, the seeker's place running), the bar
 * sprung taller; the seeker and the position bar adjustable elements; Sound
 * off keeping the score clock; a pan up on the bar opening the player as a
 * form sheet (its grabber, half the screen, the page under it) with its
 * groups and its own native Pause button; a drag on the position bar seeking
 * while the sheet stands; no tick line by the position bar; the grabber pulled
 * up standing the sheet at its full detent; the title closing the sheet onto
 * its page; a hymn opened over the sheet taking its place. Then, in light,
 * each toggle's state told to VoiceOver in both states (Sound, a stanza chip,
 * the sheet's switches); at the largest text size, the stanza heading held to
 * v2's cap of 1.3; and the built app's background modes holding audio. Each
 * check prints one line, `ok` or `FAIL`.
 */

import { $ } from 'bun';

import { theme } from '../../src/theme';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; rect?: Rect };
type Shot = { scale: number; at: (px: number, py: number) => Rgb };

export interface IosDrive {
  readonly udid: string;
  readonly drive: (args: string[]) => Promise<string>;
  readonly driveWhile: <A>(
    args: string[],
    after: number,
    during: () => Promise<A>,
  ) => Promise<{ seen: A; out: string }>;
  readonly screenshot: (name: string, pointWidth: number) => Promise<Shot>;
  readonly report: (name: string, ok: boolean, seen: string) => void;
  readonly open: () => Promise<void>;
}

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 6);

/** Seconds of a place told as `m:ss of m:ss`. */
const seconds = (value: string | undefined) => {
  const m = /(\d+):(\d\d)/.exec(value ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
};

/** The drive's reads of the tree, and the hymn page it starts each check from. */
const reader = ({ udid, drive, open }: IosDrive) => {
  /** Every element of the tree, the sheet's included. */
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  /** Waits up to `ms` for an element labelled `label`. */
  const until = async (label: string, ms: number) => {
    for (let t = 0; t < ms; t += 500) {
      const hit = find(await all(), label);
      if (hit) return hit;
      await Bun.sleep(500);
    }
    return undefined;
  };
  const hymn = async () => {
    await open();
    await $`xcrun simctl openurl ${udid} hymnal://hymns/100`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await until('Play hymn 100', 10000);
    await Bun.sleep(600);
  };
  return { all, until, hymn };
};
type Reader = ReturnType<typeof reader>;

const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));
/** The stanza chip labelled `label`: inside the Stanzas group, not the page's stanza heading of the same name. */
const chip = (ns: Node[], label: string) => {
  const group = find(ns, 'Stanzas')?.rect;
  return ns.find(
    (n) =>
      n.label === label &&
      group !== undefined &&
      n.rect !== undefined &&
      n.rect.y >= group.y &&
      n.rect.y + n.rect.height <= group.y + group.height + 1,
  );
};
const centre = (r: Rect) =>
  [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] as const;
const titled = (title: string, of: Node[]) =>
  of.some((n) => n.type === 'StaticText' && n.label === title);
const adjustable = (n: Node | undefined) => n?.type === 'Slider' || n?.type === 'Adjustable';

/** The bar over hymn 100's page: its region, buttons and fill; its height at rest. */
async function barChecks(d: IosDrive, r: Reader, scheme: 'light' | 'dark') {
  const { screenshot, report } = d;
  await r.hymn();
  const ns = await r.all();
  const region = find(ns, 'Player', 'Other');
  const names = ['Key', 'Open player', 'Sound', 'Play hymn 100'].map((l) =>
    find(ns, l, l === 'Sound' ? undefined : 'Button') ? l : `no ${l}`,
  );
  const shot = await screenshot(`player-bar-${scheme}`, 402);
  const fill = shot.at(90 * shot.scale, ((region?.rect?.y ?? 0) + 6) * shot.scale);
  const bar = hex(theme[scheme].bar);
  report(
    `player bar on a hymn page, ${scheme}`,
    region !== undefined && names.every((n) => !n.startsWith('no ')) && near(fill, bar),
    `region=${region ? 'Player' : 'none'} buttons=${names.join(',')} fill=${fill.join(',')} bar=${bar.join(',')}`,
  );
  return region?.rect?.height ?? 0;
}

/** Play: Pause, the seeker running and adjustable, the bar sprung taller, Sound off's clock. */
async function playChecks(d: IosDrive, r: Reader, scheme: 'light' | 'dark', rest: number) {
  const { drive, report } = d;
  await drive(['press', 'label="Play hymn 100"']);
  const pause = await r.until('Pause hymn 100', 10000);
  await Bun.sleep(2500);
  const ns = await r.all();
  const seek = find(ns, 'Seek');
  const tall = find(ns, 'Player', 'Other')?.rect?.height ?? 0;
  report(
    `player plays: Pause, the seeker running, the bar taller, ${scheme}`,
    pause !== undefined && seconds(seek?.value) > 0 && tall > rest + 20,
    `pause=${pause ? 'shown' : 'none'} seek="${seek?.value ?? 'none'}" height ${Math.round(rest)} -> ${Math.round(tall)}`,
  );
  report(
    `player seeker is adjustable, ${scheme}`,
    adjustable(seek),
    `Seek type=${seek?.type ?? 'none'}`,
  );
  const before = seconds(seek?.value);
  await drive(['press', 'label="Sound"']);
  await Bun.sleep(2500);
  const silent = seconds(find(await r.all(), 'Seek')?.value);
  await drive(['press', 'label="Sound"']);
  report(
    `player Sound off keeps the score clock, ${scheme}`,
    silent > before,
    `seek ${before}s -> ${silent}s with Sound off`,
  );
  return find(ns, 'Open player', 'Button')?.rect;
}

/** A pan up on the bar opens the form sheet; its position bar; a drag on it; its title. */
async function sheetChecks(
  d: IosDrive,
  r: Reader,
  scheme: 'light' | 'dark',
  opener: Rect | undefined,
) {
  const { drive, report } = d;
  const pauses = (ns: ReadonlyArray<Node>) =>
    ns.filter((n) => n.label === 'Pause hymn 100' && n.type === 'Button').length;
  const barPauses = pauses(await r.all());
  if (opener) {
    const [x, y] = centre(opener);
    await drive(['gesture', 'pan', String(x), String(y), '0', '-220', '250']);
  }
  const grabber = await r.until('Sheet Grabber', 5000);
  await Bun.sleep(800);
  const ns = await r.all();
  const groups = ['Recording', 'Stanzas', 'Start', 'Chord settings'].map((l) =>
    find(ns, l) ? l : `no ${l}`,
  );
  const position = find(ns, 'Position');
  const under = find(ns, 'Hymns', 'Button') !== undefined;
  report(
    `player pan up on the bar opens the form sheet, ${scheme}`,
    grabber?.value === 'Half screen' &&
      under &&
      groups.every((g) => !g.startsWith('no ')) &&
      find(ns, '100, Great Is Thy Faithfulness', 'Button') !== undefined,
    `grabber=${grabber?.value ?? 'none'} page under=${under} groups=${groups.join(',')}`,
  );
  report(
    `player sheet's Pause is a native button beside the bar's, ${scheme}`,
    pauses(ns) > barPauses,
    `Pause hymn 100 Buttons: ${barPauses} under the bar, ${pauses(ns)} with the sheet up`,
  );
  report(
    `player position bar is adjustable, ${scheme}`,
    adjustable(position),
    `Position type=${position?.type ?? 'none'}`,
  );
  const at = position?.rect;
  if (at) {
    const y = String(Math.round(at.y + at.height / 2));
    await drive([
      'gesture',
      'pan',
      String(Math.round(at.x + at.width * 0.2)),
      y,
      String(Math.round(at.width * 0.5)),
      '0',
      '600',
    ]);
  }
  await Bun.sleep(1500);
  const dragged = await r.all();
  const moved = seconds(find(dragged, 'Position')?.value);
  const stood = find(dragged, 'Sheet Grabber')?.value ?? 'none';
  report(
    `player drag on the position bar seeks, the sheet stands, ${scheme}`,
    moved > 130 && moved < 190 && stood === 'Half screen',
    `position after a drag to 70% of 3:40: ${moved}s, grabber ${stood}`,
  );
  return moved;
}

/**
 * The sheet's position bar draws a track and a thumb and nothing under or over
 * them (v2's 1db1aad5c: no tick line). The form sheet is glass, its ground the
 * page blurred under it, so each pixel 7 to 17 points above and below the
 * track's centre, away from the thumb, is held to the ground 3 points either
 * side of it: a line or a tick stands out from both, the blur from neither.
 */
async function tickCheck(d: IosDrive, r: Reader, scheme: 'light' | 'dark', placed: number) {
  const bar = find(await r.all(), 'Position')?.rect;
  const shot = await d.screenshot(`player-sheet-${scheme}`, 402);
  if (!bar) {
    d.report(`player position bar draws no tick line, ${scheme}`, false, 'no Position');
    return;
  }
  const mid = bar.y + bar.height / 2;
  const thumb = bar.x + (placed / 220) * bar.width;
  const at = (x: number, y: number) => shot.at(x * shot.scale, y * shot.scale);
  const apart = (a: Rgb, b: Rgb) => Math.max(...a.map((v, i) => Math.abs(v - (b[i] ?? 0))));
  let marked = 0;
  let looked = 0;
  let most = 0;
  for (let x = bar.x + 2; x < bar.x + bar.width - 2; x += 1)
    for (const side of [-1, 1])
      for (let off = 7; off <= 17; off += 1) {
        if (Math.abs(x - thumb) < 20) continue;
        const y = mid + side * off;
        const here = at(x, y);
        const away = Math.min(apart(here, at(x, y - 3)), apart(here, at(x, y + 3)));
        looked += 1;
        most = Math.max(most, away);
        if (away > 24) marked += 1;
      }
  d.report(
    `player position bar draws no tick line, ${scheme}`,
    looked > 300 && marked === 0,
    `${marked} of ${looked} pixels by the track stand out from the ground 3 points either side (most ${most})`,
  );
}

/** The sheet's grabber pulled up stands it at its full detent, as v2's [0.5, 1]. */
async function detentCheck(d: IosDrive, r: Reader, scheme: 'light' | 'dark') {
  const grabber = find(await r.all(), 'Sheet Grabber');
  if (grabber?.rect) {
    const [x, y] = centre(grabber.rect);
    await d.drive(['gesture', 'pan', String(x), String(y), '0', '-420', '500']);
  }
  await Bun.sleep(1200);
  const full = find(await r.all(), 'Sheet Grabber')?.value ?? 'none';
  d.report(
    `player sheet stands at its full detent, ${scheme}`,
    grabber?.value === 'Half screen' && full !== 'Half screen' && full !== 'none',
    `grabber ${grabber?.value ?? 'none'} -> ${full}`,
  );
}

/** The sheet's title closes it onto its hymn's page. */
async function titleCheck(d: IosDrive, r: Reader, scheme: 'light' | 'dark') {
  const { drive, report } = d;
  const open = find(await r.all(), 'Sheet Grabber') !== undefined;
  await drive(['press', 'label="100, Great Is Thy Faithfulness"']);
  await Bun.sleep(1500);
  const ns = await r.all();
  const closed = open && find(ns, 'Sheet Grabber') === undefined;
  const page = titled('Great Is Thy Faithfulness', ns);
  report(
    `player title closes the sheet onto its page, ${scheme}`,
    closed && page,
    `sheet was open=${open} closed=${closed} page 100=${page}`,
  );
}

/** Hymn 5 opened by its link while the sheet is up takes the sheet's place: back goes to 100. */
async function overChecks(d: IosDrive, r: Reader, scheme: 'light' | 'dark') {
  const { udid, drive, report } = d;
  await drive(['press', 'label="Open player"']);
  const up = (await r.until('Sheet Grabber', 5000)) !== undefined;
  await $`xcrun simctl openurl ${udid} hymnal://hymns/5`.nothrow().quiet();
  await Bun.sleep(1200);
  await drive(['alert', 'accept']);
  await Bun.sleep(1500);
  const ns = await r.all();
  const sheetGone = up && find(ns, 'Sheet Grabber') === undefined;
  const over = titled('All My Hope On God Is Founded', ns);
  const back = ns.find(
    (n) => n.type === 'Button' && (n.rect?.y ?? 999) < 130 && (n.rect?.x ?? 999) < 80,
  )?.rect;
  if (back) {
    const [x, y] = centre(back);
    await drive(['press', String(x), String(y)]);
  }
  await Bun.sleep(1500);
  const after = await r.all();
  const under =
    titled('Great Is Thy Faithfulness', after) && !titled('All My Hope On God Is Founded', after);
  report(
    `player a hymn opened over the sheet takes its place, ${scheme}`,
    sheetGone && over && under,
    `sheet was up=${up} gone=${sheetGone} hymn 5 shown=${over} back to 100=${under}`,
  );
  await drive(['press', 'label="Pause hymn 100"']);
}

/** The Stanzas group's height in chips (32 points, fixed) as the system's text size reads it. */
async function stanzasHeight(d: IosDrive, r: Reader, size: string) {
  await $`xcrun simctl ui ${d.udid} content_size ${size}`.quiet();
  await r.hymn();
  await d.drive(['press', 'label="Open player"']);
  await r.until('Stanzas', 5000);
  await Bun.sleep(800);
  const ns = await r.all();
  return (find(ns, 'Stanzas')?.rect?.height ?? 0) / (chip(ns, 'Stanza 1')?.rect?.height ?? 1);
}

/**
 * Each toggle of the bar and the sheet tells VoiceOver its state, in both
 * states: Sound and a stanza chip as v2's `aria-checked` (on One 3.2.1 the
 * value `checkbox, checked` or `checkbox, unchecked`), the Intro, Click
 * and Chords switches as the system's switch (`1` or `0`).
 */
async function toggleChecks(d: IosDrive, r: Reader) {
  const { drive, report } = d;
  const value = async (label: string) => {
    const ns = await r.all();
    return (label.startsWith('Stanza ') ? chip(ns, label) : find(ns, label))?.value ?? 'none';
  };
  const both = async (label: string) => {
    const was = await value(label);
    await drive(['press', `label="${label}"`]);
    await Bun.sleep(700);
    const now = await value(label);
    await drive(['press', `label="${label}"`]);
    await Bun.sleep(700);
    return [was, now, await value(label)] as const;
  };
  const told = (seen: readonly string[], on: string, off: string) =>
    seen[0] === on && seen[1] === off && seen[2] === on;
  await r.hymn();
  const sound = await both('Sound');
  report(
    'player Sound tells VoiceOver checked or unchecked',
    told(sound, 'checkbox, checked', 'checkbox, unchecked'),
    `Sound value ${sound.join(' -> ')}`,
  );
  await drive(['press', 'label="Open player"']);
  await r.until('Stanzas', 5000);
  await Bun.sleep(800);
  const stanza = await both('Stanza 1');
  await drive(['scroll', 'down']);
  await Bun.sleep(800);
  const intro = await both('Intro');
  const ns = await r.all();
  const switches = ['Click', 'Chords'].map((l) => {
    const n = find(ns, l);
    return `${l} ${n?.type ?? 'none'} ${n?.value ?? 'none'}`;
  });
  report(
    'player stanza chip tells VoiceOver checked or unchecked',
    told(stanza, 'checkbox, checked', 'checkbox, unchecked'),
    `Stanza 1 value ${stanza.join(' -> ')}`,
  );
  report(
    'player sheet switches tell VoiceOver on or off',
    told(intro, '1', '0') && switches.every((w) => /^\w+ Switch [01]$/.test(w)),
    `Intro value ${intro.join(' -> ')}; ${switches.join('; ')}`,
  );
}

/** The built app declares audio among its background modes, as v2's `audio: { background: true }`. */
async function backgroundCheck(d: IosDrive) {
  const plist = `${import.meta.dir}/../../app-one3/.one/native/ios-simulator/Hymnal.app/Info.plist`;
  const read = await $`plutil -extract UIBackgroundModes json -o - ${plist}`.nothrow().quiet();
  const modes = read.stdout.toString().trim();
  d.report(
    'player plays on in the background: UIBackgroundModes holds audio',
    modes.includes('"audio"'),
    `UIBackgroundModes ${modes || 'none'}`,
  );
}

/** Every stanza of hymn 100 chosen again, whatever an earlier sitting left stored. */
async function allStanzas(d: IosDrive, r: Reader) {
  await r.hymn();
  await d.drive(['press', 'label="Open player"']);
  await r.until('Stanzas', 5000);
  await Bun.sleep(800);
  if (find(await r.all(), 'All') !== undefined) await d.drive(['press', 'label="All"']);
  await Bun.sleep(500);
}

export async function playerChecks(d: IosDrive) {
  const r = reader(d);
  await allStanzas(d, r);
  await backgroundCheck(d);
  await $`xcrun simctl ui ${d.udid} content_size large`.quiet();
  for (const scheme of ['light', 'dark'] as const) {
    await $`xcrun simctl ui ${d.udid} appearance ${scheme}`.quiet();
    const opener = await playChecks(d, r, scheme, await barChecks(d, r, scheme));
    const placed = await sheetChecks(d, r, scheme, opener);
    await tickCheck(d, r, scheme, placed);
    await detentCheck(d, r, scheme);
    await titleCheck(d, r, scheme);
    await overChecks(d, r, scheme);
  }
  await $`xcrun simctl ui ${d.udid} appearance light`.quiet();
  await toggleChecks(d, r);
  const large = await stanzasHeight(d, r, 'large');
  const largest = await stanzasHeight(d, r, 'accessibility-extra-extra-extra-large');
  await $`xcrun simctl ui ${d.udid} content_size large`.quiet();
  d.report(
    "player stanza heading held to v2's cap of 1.3",
    large > 0 && largest - large > 0.05 && largest - large < 0.4,
    `Stanzas group height in chips: large=${large.toFixed(2)} largest=${largest.toFixed(2)}`,
  );
}
