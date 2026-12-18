/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The tuner's iOS checks (unit one3-hy-native), run by `tools/ios-pilot.ts`
 * (`IOS_PILOT_STEPS=tuner`) on a fresh install of the pilot: the microphone
 * granted and the feed seam written into the app's documents, so
 * `hymnal://tuner?feed=A2:-12` feeds a tone in place of the ear. The fed
 * reading names the A string 12 cents flat with the hint `Tighten` and the A
 * string's circle lit; the screen's controls named as v2 names them (`Done`,
 * the `Auto` switch, each string's name); a tap on a string picks it
 * (named `<name>, selected`, as One 3.2.1 hands iOS no selected trait;
 * with v2's hint, Auto off) and a second tap goes back to Auto;
 * Done closes it. The tuner opens from Settings' `Tuner` row, from the
 * chord sheet's `Tuner` button and from the KEY wheel's Tuner, and Done
 * comes back to each. The real microphone is not heard here: the feed
 * stands for it. Each check prints one line.
 */

import { $ } from 'bun';
import { Option } from 'effect';

import { itemsOf, ORIGIN_X, overOf } from '../../src/player/wheel';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';

type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  ref?: string;
  type?: string;
  label?: string;
  value?: string;
  hint?: string;
  selected?: boolean;
  rect?: Rect;
};
type Rgb = readonly [number, number, number];

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;
const STRINGS = ['Low E string', 'A string', 'D string', 'G string', 'B string', 'High E string'];
const chordLink = `hymnal://chord?${String(
  new URLSearchParams({
    chords: JSON.stringify([{ root: 0, quality: '' }]),
    played: JSON.stringify({ tonic: 'C', minor: false }),
  }),
)}`;

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 12);
const centre = (r: Rect) => [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)];

const kit = (d: IosDrive) => {
  const { udid, drive } = d;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const find = (ns: Node[], label: string, type?: string) =>
    ns.find((n) => n.label === label && (type === undefined || n.type === type));
  const until = async (label: string, ms: number, type?: string) => {
    for (let t = 0; t < ms; t += 500) {
      const hit = find(await all(), label, type);
      if (hit) return hit;
      await Bun.sleep(500);
    }
    return undefined;
  };
  const press = async (n: Node | undefined) => {
    if (n?.rect) await drive(['press', ...centre(n.rect).map(String)]);
    await Bun.sleep(800);
  };
  const link = async (url: string) => {
    await $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1000);
  };
  /** The tuner shown: its Auto switch and Done, and no other screen's Done under it. */
  const tunerUp = async (ms: number) => Boolean(await until('Auto', ms, 'Switch'));
  const done = async () => {
    await press(find(await all(), 'Done', 'Button'));
    await Bun.sleep(800);
  };
  /** The pilot installed afresh, the microphone granted and the feed seam written. */
  const fresh = async () => {
    await drive(['close']);
    await $`xcrun simctl uninstall ${udid} ${app}`.nothrow().quiet();
    await $`xcrun simctl install ${udid} ${built}`.quiet();
    await $`xcrun simctl privacy ${udid} grant microphone ${app}`.nothrow().quiet();
    const docs = (await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout
      .toString()
      .trim();
    await $`mkdir -p ${docs}/Documents`.quiet();
    await Bun.write(`${docs}/Documents/hymnal-tuner-feed`, '1');
  };
  /** An element's hint (`help`) as idb reads it at the node's centre: agent-device does not read hints. */
  const hintAt = async (n: Node | undefined) => {
    const [x, y] = centre(n?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    let help = '';
    for (let tries = 0; tries < 4 && help === ''; tries++) {
      if (tries > 0) await Bun.sleep(800);
      const out = await $`idb ui describe-point --udid ${udid} --json ${x} ${y}`.nothrow().quiet();
      const read: { help?: string | null } = JSON.parse(out.stdout.toString() || '{}');
      help = read.help ?? '';
    }
    return help;
  };
  return { all, find, until, press, link, tunerUp, done, fresh, hintAt };
};
type Kit = ReturnType<typeof kit>;

/** The fed A2 at -12 cents: the reading, the hint, the lit circle and the needle. */
async function fedReading(d: IosDrive, k: Kit) {
  const { report, screenshot } = d;
  await d.open();
  await k.link('hymnal://tuner?feed=A2:-12');
  const reading = await k.until('A string, 12 cents flat', 8000);
  const ns = await k.all();
  const hint = k.find(ns, 'Tighten');
  const shot = await screenshot('tuner-fed', 402);
  const accent = hex(theme.light.accent);
  const at = (label: string) => {
    const [x, y] = centre(k.find(ns, label, 'Button')?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    return shot.at((x ?? 0) * shot.scale + 14 * shot.scale, (y ?? 0) * shot.scale);
  };
  const lit = near(at('A string'), accent) && !near(at('Low E string'), accent);
  report(
    'tuner: a fed A2 at -12 cents reads "A string, 12 cents flat" with the hint Tighten and the A string lit',
    reading !== undefined && hint !== undefined && lit,
    `reading=${reading?.label ?? 'none'} hint=${hint?.label ?? 'none'} A pixel=${at('A string').join(',')} Low E pixel=${at('Low E string').join(',')} accent=${accent.join(',')}`,
  );
  const ink = hex(theme.light.ink);
  const pivotY = (hint?.rect?.y ?? 0) - 14 - 8;
  const along = (degrees: number) => {
    let dark = 0;
    for (let r = 40; r <= 100; r += 4) {
      const x = 201 + r * Math.sin((degrees * Math.PI) / 180);
      const y = pivotY - r * Math.cos((degrees * Math.PI) / 180);
      if (near(shot.at(x * shot.scale, y * shot.scale), ink)) dark++;
    }
    return dark;
  };
  report(
    'tuner: the needle stands 12° to the flat side for -12 cents (±50 cents across ±50°)',
    along(-12) >= 12 && along(12) <= 2 && along(0) <= 2,
    `ink along -12°=${along(-12)}/16, +12°=${along(12)}, 0°=${along(0)}`,
  );
}

/** The screen's controls named as v2 names them, the gauge hidden. */
async function fedNames(d: IosDrive, k: Kit) {
  const ns = await k.all();
  const names = STRINGS.filter((s) => k.find(ns, s, 'Button'));
  const auto = k.find(ns, 'Auto', 'Switch');
  const done = Boolean(k.find(ns, 'Done', 'Button'));
  const marks = ns.filter((n) => /^[♭♯]$/.test(n.label ?? '')).length;
  d.report(
    'tuner: Done, the Auto switch (on) and the six strings named as v2 names them; the gauge hidden',
    done && auto?.value === '1' && names.length === 6 && marks === 0,
    `Done=${done} Auto=${auto?.value ?? 'none'} strings=${names.join('|')} gauge marks=${marks}`,
  );
}

/** A tap on Low E picks it; a second tap goes back to Auto. */
async function fedPick(d: IosDrive, k: Kit) {
  await k.press(k.find(await k.all(), 'Low E string', 'Button'));
  const picked = await k.all();
  const lowNow = k.find(picked, 'Low E string, selected', 'Button');
  const autoOff = k.find(picked, 'Auto', 'Switch');
  const hinted = await k.hintAt(lowNow);
  await k.press(lowNow);
  const back = await k.all();
  const lowBack = k.find(back, 'Low E string', 'Button');
  const autoBack = k.find(back, 'Auto', 'Switch');
  d.report(
    'tuner: a tap on Low E picks it (selected, hint Goes back to Auto, Auto off); a second tap goes back to Auto',
    lowNow !== undefined &&
      hinted === 'Goes back to Auto' &&
      autoOff?.value === '0' &&
      lowBack !== undefined &&
      autoBack?.value === '1',
    `picked=${lowNow?.label ?? 'none'} hint=${hinted} Auto=${autoOff?.value}; again=${lowBack?.label ?? 'none'} Auto=${autoBack?.value}`,
  );
}

/** Done closes the tuner onto the screen it opened over. */
async function fedDone(d: IosDrive, k: Kit) {
  const wasUp = await k.tunerUp(1000);
  await k.done();
  const home = !(await k.tunerUp(1500)) && Boolean(await k.until('Hymns', 5000));
  d.report(
    'tuner: Done closes the tuner onto the screen it opened over',
    wasUp && home,
    `tuner up before=${wasUp} home after Done=${home}`,
  );
}

/** Settings' Tuner row, with chords on: it opens the tuner; Done comes back to Settings. */
async function fromSettings(d: IosDrive, k: Kit) {
  await k.link('hymnal://settings');
  await k.until('Sheet Grabber', 5000);
  const chords = k.find(await k.all(), 'Chords', 'Switch');
  if (chords?.value !== '1') await k.press(chords);
  await d.drive(['scroll', 'down', '--until', 'label="Tuner"']);
  await Bun.sleep(800);
  const row = await k.until('Tuner', 4000, 'Button');
  await k.press(row);
  const up = await k.tunerUp(6000);
  await k.done();
  const back = Boolean(await k.until('Sounds and haptics', 4000)) && !(await k.tunerUp(500));
  d.report(
    "tuner: Settings' Tuner row (chords on) opens the tuner and Done comes back to Settings",
    row !== undefined && up && back,
    `row=${row?.label ?? 'none'} opened=${up} back to Settings=${back}`,
  );
}

/** The chord sheet's Tuner button: it opens the tuner; Done comes back to the sheet. */
async function fromChordSheet(d: IosDrive, k: Kit) {
  await k.link(chordLink);
  const button = await k.until('Tuner', 5000, 'Button');
  await k.press(button);
  const up = await k.tunerUp(6000);
  await k.done();
  const back =
    Boolean(await k.until('Tuner', 4000, 'Button')) &&
    Boolean(k.find(await k.all(), 'Sheet Grabber'));
  d.report(
    "tuner: the chord sheet's Tuner button opens the tuner and Done comes back to the sheet",
    button !== undefined && up && back && !(await k.tunerUp(500)),
    `button=${button?.label ?? 'none'} opened=${up} back to the sheet=${back}`,
  );
}

/** The KEY wheel's Tuner on hymn 100 with chords on: held out of Key and slid to; Done comes back to the hymn. */
async function fromWheel(d: IosDrive, k: Kit) {
  await k.link('hymnal://hymns/100');
  await k.until('Play hymn 100', 8000, 'Button');
  const key = k.find(await k.all(), 'Key', 'Button');
  const [, oy] = centre(key?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  const target = (await k.all()).find((n) => {
    if (!n.ref || !n.rect || n.rect.width > 200) return false;
    const [x, y] = centre(n.rect);
    const at = { x: (x ?? 0) - ORIGIN_X, y: (y ?? 0) - (oy ?? 0) };
    return at.y < -150 && Option.contains(overOf(itemsOf(true), at), 'tuner');
  });
  await d.drive(['gesture', 'drag', `@${key?.ref}`, `@${target?.ref}`, '900', '700', '400']);
  const up = await k.tunerUp(6000);
  await k.done();
  const back = Boolean(await k.until('Play hymn 100', 4000, 'Button')) && !(await k.tunerUp(500));
  d.report(
    "tuner: the KEY wheel's Tuner (held out of Key, slid to) opens the tuner and Done comes back to the hymn",
    key !== undefined && target !== undefined && up && back,
    `key=${Boolean(key)} slid to="${target?.label ?? target?.type ?? 'none'}" opened=${up} back=${back}`,
  );
}

/** The feel's voice loaded through the Swift module `native/feel/Voice.swift` once the first screen drew: `[feel] ready` in the app's log. */
async function feelVoice(d: IosDrive) {
  await d.open();
  await Bun.sleep(4000);
  const log = (
    await $`xcrun simctl spawn ${d.udid} log show --last 2m --style compact --predicate ${'eventMessage CONTAINS "[feel]"'}`
      .nothrow()
      .quiet()
  ).stdout.toString();
  const lines = log.split('\n').filter((l) => l.includes('[feel] '));
  d.report(
    "tuner: the feel's voice loads through Voice.swift after the first screen ([feel] ready)",
    lines.some((l) => /\[feel\] ready(?!\.failed)/.test(l)) && !lines.some((l) => /failed/.test(l)),
    lines
      .slice(-3)
      .map((l) => l.slice(l.indexOf('[feel]')))
      .join(' / ') || 'no [feel] line',
  );
}

export async function tunerChecks(d: IosDrive) {
  const k = kit(d);
  await k.fresh();
  await feelVoice(d);
  await fedReading(d, k);
  await fedNames(d, k);
  await fedPick(d, k);
  await fedDone(d, k);
  await fromSettings(d, k);
  await fromChordSheet(d, k);
  await fromWheel(d, k);
  await d.drive(['close']);
  await $`xcrun simctl uninstall ${d.udid} ${app}`.nothrow().quiet();
}
