/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The tuner's iOS checks (unit one3-hy-native), run by `tools/ios-pilot.ts`
 * (`IOS_PILOT_STEPS=tuner`) on a fresh install of the pilot: the microphone
 * granted and the feed seam written into the app's documents, so
 * `hymnal://tuner?feed=A2:-12` feeds a tone in place of the ear. The fed
 * reading names the A string 12 cents flat with the hint `Tighten` and the A
 * string's circle lit; the screen's controls named as v2 names them (`Done`,
 * the `Auto` switch, each string's name); a tap on a string picks it
 * (named `<name>, selected`, as One 3.26.4 hands iOS no selected trait;
 * with v2's hint, Auto off) and a second tap goes back to Auto;
 * Done closes it. The tuner opens from Settings' `Tuner` row, from the
 * chord sheet's `Tuner` button and from the KEY wheel's Tuner, and Done
 * comes back to each. What the feed gives frame by frame is written in the
 * seam's file (`app-one3/tuner/script.ts`), and a fed tuner notes what it did
 * in its documents (`hymnal-tuner-log`): by these it holds the string's tick
 * after eight frames in tune and no sooner, the reading said at most once a
 * second, no frame read while the app is not active, the screen an
 * interruption leaves (`Tap to listen again`), a sounding hymn paused, and the
 * needle's and the picked circle's motion filmed against v2's times. The
 * microphone refused on the system's own prompt shows `Microphone is off for
 * Hymnal`, whose `Open Settings` opens Settings: the one check that leaves
 * the hymnal, held to Settings alone. The run plays a hymn, which the
 * pilot holds off the Mac's speakers (`ios-mute.ts`). The real microphone is not heard here: the feed stands
 * for it. Each check prints one line.
 */

import {
  openLink,
  installed,
  uninstalled,
  booted,
  container,
  shutDown,
  microphoneGranted,
  feelLog,
} from '../ios-sim';
import { describeAll, describePoint, inFront } from '../ios-describe';
import { type Bitmap, bitmap } from '../ios-bitmap';
import { folder, removed } from '../ios-files';
import { filmed } from '../ios-film';
import { frontBegins, strayed, watchFront } from '../ios-front';
import { everyTake } from '../ios-takes';
import { app } from '../ios-touch';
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
/** One thing a fed tuner did, and when (ms). */
type Note = { at: number; what: string };

const STRINGS = ['Low E string', 'A string', 'D string', 'G string', 'B string', 'High E string'];
const tunerLink = 'hymnal://tuner?feed=A2:-12';
/** More frames than any check waits for. */
const ON = 100_000;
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
  /** Every node on the screen. Under a system prompt the driver reads through XCTest, which prints a node's keys in no fixed order. */
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"'))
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
  const documents = async () => `${await container(udid)}/Documents`;
  const link = async (url: string) => {
    await openLink(udid, url);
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
  const fresh = async (granted: boolean) => {
    await drive(['close']);
    await uninstalled(udid);
    await installed(udid);
    if (granted) await microphoneGranted(udid);
    await folder(await documents());
    await Bun.write(`${await documents()}/hymnal-tuner-feed`, '1');
  };
  /** The tuner opened over a fresh home, fed `script` frame by frame, its notes begun anew. */
  const fed = async (script: ReadonlyArray<string>) => {
    await Bun.write(`${await documents()}/hymnal-tuner-feed`, script.join('\n'));
    await removed(`${await documents()}/hymnal-tuner-log`);
    await d.open();
    await link(tunerLink);
    await tunerUp(8000);
  };
  /** What the fed tuner noted so far, each with its time in ms. */
  const noted = async (): Promise<Note[]> => {
    const file = Bun.file(`${await documents()}/hymnal-tuner-log`);
    if (!(await file.exists())) return [];
    return (await file.text())
      .split('\n')
      .filter((l) => l !== '')
      .map((l) => ({ at: Number(l.slice(0, l.indexOf(' '))), what: l.slice(l.indexOf(' ') + 1) }));
  };
  /** The notes once they satisfy `done`, or after `ms`. */
  const notedUntil = async (done: (notes: Note[]) => boolean, ms: number) => {
    let notes = await noted();
    for (let t = 0; t < ms && !done(notes); t += 300) {
      await Bun.sleep(300);
      notes = await noted();
    }
    return notes;
  };
  /** An element's hint (`help`) as idb reads it at the node's centre: agent-device does not read hints. */
  const hintAt = async (n: Node | undefined) => {
    const [x = 0, y = 0] = centre(n?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    let help = '';
    for (let tries = 0; tries < 4 && help === ''; tries++) {
      if (tries > 0) await Bun.sleep(800);
      const out = await describePoint(udid, x, y);
      const read: { help?: string | null } = JSON.parse(out.stdout.toString() || '{}');
      help = read.help ?? '';
    }
    return help;
  };
  return { all, find, until, press, link, tunerUp, done, fresh, fed, noted, notedUntil, hintAt };
};
type Kit = ReturnType<typeof kit>;

const reads = (notes: Note[]) => notes.filter((n) => n.what === 'read').length;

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
  const log = (await feelLog(d.udid)).stdout.toString();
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

/** The labels on the screen, read by idb, which sends no touch: a step reads so while the Settings it opened still runs, since the system's shortcuts wake that Settings unseen at a time of their own, and the drive sends nothing once another app was asked for. */
async function labelsInFront(udid: string) {
  const out = await describeAll(udid);
  if (out.exitCode !== 0) return [];
  const all: { AXLabel?: string | null }[] = JSON.parse(out.stdout);
  return all.map((e) => e.AXLabel ?? '');
}

/** Waits until the screen says `words`, at most `ms`. */
async function saidInFront(udid: string, words: string, ms: number) {
  const by = Date.now() + ms;
  while (Date.now() < by && !(await labelsInFront(udid)).includes(words)) await Bun.sleep(300);
}

/** The microphone refused on the system's prompt: the denied screen, and its button opening Settings and nothing else; the hymnal shown again asks no second time, by the tuner's own notes: refused once, iOS answers a request with no prompt. */
async function denied(d: IosDrive, k: Kit) {
  await d.open();
  await openLink(d.udid, tunerLink);
  let refused = false;
  for (let i = 0; i < 20 && !refused; i++) {
    await Bun.sleep(600);
    const ns = await k.all();
    const no = ns.find((n) => n.type === 'Button' && /^Don.t Allow$/.test(n.label ?? ''));
    refused = no !== undefined;
    await k.press(no ?? k.find(ns, 'Open', 'Button'));
  }
  const off = await k.until('Microphone is off for Hymnal', 6000);
  const ns = await k.all();
  const settings = k.find(ns, 'Open Settings', 'Button');
  const gauge = ns.some((n) => n.label === 'Pluck any string');
  d.report(
    'tuner: the microphone refused, the screen says Microphone is off for Hymnal over Open Settings, with no gauge',
    refused && off !== undefined && settings !== undefined && !gauge,
    `prompt refused=${refused} words=${off?.label ?? 'none'} button=${settings?.label ?? 'none'} gauge=${gauge}`,
  );
  await k.press(settings);
  const right = 'com.apple.Preferences was opened, Settings in front';
  const by = Date.now() + 10_000;
  let front = (await strayed(d.udid)) ?? 'the hymnal alone';
  while (!front.startsWith(right) && Date.now() < by)
    front = (await strayed(d.udid)) ?? 'the hymnal alone';
  const opened = front.startsWith(right);
  d.report('tuner: Open Settings opens Settings, and nothing else', opened, front);
  frontBegins(d.udid);
  await d.drive(['open', app]);
  const words = 'Microphone is off for Hymnal';
  await saidInFront(d.udid, words, 6000);
  await Bun.sleep(1000);
  const labels = await labelsInFront(d.udid);
  const said = labels.includes(words);
  const prompted = labels.some((l) => /^Don.t Allow$/.test(l));
  const since = (await strayed(d.udid)) ?? 'the hymnal alone';
  const { name } = await inFront(d.udid);
  const asked = (await k.noted()).filter((n) => n.what === 'asks for the microphone').length;
  d.report(
    'tuner: back from Settings with the microphone still off, it says so and does not ask again',
    said && name === 'Hymnal' && !prompted && asked === 1,
    `words said=${said} in front=${name} prompted again=${prompted} asked=${asked}; since then: ${since}`,
  );
}

/** The simulator started again, its front watched anew: it ends the Settings a step opened. Left running, Settings tells the system its shortcuts, which some half a minute later has it opened again. */
async function startedAgain(d: IosDrive) {
  await d.drive(['close']);
  await shutDown(d.udid);
  await booted(d.udid);
  await watchFront(d.udid);
}

/** Nothing heard yet, in Auto and then with a string picked: the reading says Listening. */
async function listening(d: IosDrive, k: Kit) {
  await k.fed([`- ${ON}`]);
  const auto = await k.until('Listening', 3000);
  await k.press(k.find(await k.all(), 'Low E string', 'Button'));
  const picked = Boolean(await k.until('Low E string, selected', 3000));
  const said = await k.until('Listening', 3000);
  d.report(
    'tuner: with nothing heard yet the reading says Listening, in Auto and with a string picked',
    auto !== undefined && picked && said !== undefined,
    `Auto=${auto?.label ?? 'none'} Low E picked=${picked} then=${said?.label ?? 'none'}`,
  );
}

/** A tone in tune shows from its fourth frame, and its last reading rides out two frames of silence: `frames` of it are one fewer shown in tune in a row. */
async function tickAfter(k: Kit, frames: number) {
  await k.fed([`A2:0 ${frames}`, `- ${ON}`]);
  const notes = await k.notedUntil((ns) => reads(ns) >= frames + 10, 15000);
  const tick = k.find(await k.all(), 'A string, tuned', 'Button') !== undefined;
  return { tick, seen: `${frames - 1} in tune: tick=${tick} (${reads(notes)} frames read)` };
}

/** The tick after eight frames in a row in tune, not after seven, kept once the string is silent. */
async function latch(d: IosDrive, k: Kit) {
  const seven = await tickAfter(k, 8);
  const eight = await tickAfter(k, 9);
  d.report(
    'tuner: a string in tune for eight frames in a row gets its tick and keeps it once silent; for seven it gets none',
    !seven.tick && eight.tick,
    `${seven.seen}; ${eight.seen}`,
  );
}

/** A pitch gliding from 40 cents flat to 40 sharp and back, a new reading each half second: said, at most once a second. */
async function saidRate(d: IosDrive, k: Kit) {
  const up = [-40, -32, -24, -16, -8, 0, 8, 16, 24, 32, 40];
  const glide = [...up, ...up.toReversed()];
  await k.fed([...glide.map((cents) => `A2:${cents} 11`), `- ${ON}`]);
  const notes = await k.notedUntil((ns) => reads(ns) >= glide.length * 11 + 20, 40000);
  const said = notes.filter((n) => n.what.startsWith('said A string'));
  const gaps = said.slice(1).map((n, i) => n.at - (said[i]?.at ?? 0));
  const least = Math.min(...gaps);
  d.report(
    'tuner: a reading that changes twice a second is said, at most once a second',
    said.length >= 6 && least >= 990,
    `${glide.length} readings, ${said.length} said, least gap ${least} ms: ${said.map((n) => n.what.slice(15)).join(' / ')}`,
  );
}

/** The system's notice pulled over the listening tuner: the app is not active, and no frame is read until it is again. */
async function away(d: IosDrive, k: Kit) {
  await k.fed([`A2:-12 ${ON}`]);
  const before = reads(await k.notedUntil((ns) => reads(ns) >= 20, 8000));
  await d.drive(['swipe', '100', '2', '100', '700']);
  await Bun.sleep(1500);
  const gone = await k.noted();
  await d.screenshot('tuner-away', 402);
  await Bun.sleep(3000);
  const later = await k.noted();
  await d.drive(['open', app]);
  const back = await k.notedUntil((ns) => reads(ns) >= reads(later) + 20, 8000);
  const shown = await k.until('A string, 12 cents flat', 6000);
  const stopped = gone.some((n) => n.what === 'stop reason=away');
  d.report(
    'tuner: no frame is read while the app is not active; active again, it listens again',
    before >= 20 &&
      stopped &&
      reads(later) === reads(gone) &&
      reads(back) >= reads(later) + 20 &&
      shown !== undefined,
    `read before=${before} stopped=${stopped} read in 3 s away=${reads(later) - reads(gone)} read after=${reads(back) - reads(later)} reading=${shown?.label ?? 'none'}`,
  );
}

/** An interruption ends the listening: the ended screen, no frame read, and its button listening again. */
async function ended(d: IosDrive, k: Kit) {
  await k.fed(['A2:-12 40', 'interruption', `A2:-12 ${ON}`]);
  const again = await k.until('Tap to listen again', 10000, 'Button');
  const hint = (await k.all()).find((n) => /^(Tighten|Pluck any string)$/.test(n.label ?? ''));
  const at = await k.noted();
  await Bun.sleep(1500);
  const still = await k.noted();
  await k.press(again);
  const shown = await k.until('A string, 12 cents flat', 6000);
  const gone = k.find(await k.all(), 'Tap to listen again') === undefined;
  d.report(
    'tuner: an interruption ends the listening on Tap to listen again, which listens again',
    again !== undefined &&
      hint === undefined &&
      at.some((n) => n.what === 'stop reason=interruption') &&
      reads(still) === reads(at) &&
      shown !== undefined &&
      gone,
    `button=${again?.label ?? 'none'} hint=${hint?.label ?? 'none'} read while ended=${reads(still) - reads(at)} after the tap=${shown?.label ?? 'none'}`,
  );
}

/** Hymn 100 sounding as the tuner opens over it: paused before the tuner listens, and still paused, its seeker gone, after Done. */
async function pausesHymn(d: IosDrive, k: Kit) {
  await k.fed([`A2:-12 ${ON}`]);
  await d.open();
  await k.link('hymnal://hymns/100');
  await k.press(await k.until('Play hymn 100', 10000, 'Button'));
  const playing = await k.until('Pause hymn 100', 6000, 'Button');
  await Bun.sleep(2500);
  const ran = Boolean(k.find(await k.all(), 'Seek'));
  const from = (await k.noted()).length;
  await k.link(tunerLink);
  const up = await k.tunerUp(6000);
  const notes = (await k.notedUntil((ns) => reads(ns.slice(from)) > 0, 6000)).slice(from);
  const order = notes.filter((n) => n.what !== 'read').map((n) => n.what);
  const paused = order.indexOf('paused player');
  const listens = order.findIndex((what) => what.startsWith('listen '));
  await k.done();
  const play = await k.until('Play hymn 100', 4000, 'Button');
  await Bun.sleep(2500);
  const after = await k.all();
  const still = Boolean(k.find(after, 'Play hymn 100', 'Button')) && !k.find(after, 'Seek');
  d.report(
    'tuner: a hymn that sounds is paused as the tuner opens, before it listens, and stays paused after Done',
    playing !== undefined &&
      up &&
      paused >= 0 &&
      listens > paused &&
      play !== undefined &&
      ran &&
      still,
    `playing=${Boolean(playing)} opened=${up} notes=${order.join(' / ')} after Done=${play?.label ?? 'none'} seeker while it sounded=${ran} still paused later=${still}`,
  );
}

/** The screen's pixels a point. */
const DENSITY = 3;
/** The points of `part` filmed at the screen's own pixels, 60 frames a second. */
const filmOf = (
  udid: string,
  name: string,
  part: Rect,
  act: () => Promise<unknown>,
  ms: number,
) => {
  const [w, h, x, y] = [part.width, part.height, part.x, part.y].map((v) =>
    Math.round(v * DENSITY),
  );
  return filmed({ udid, name, filter: `fps=60,crop=${w}:${h}:${x}:${y}` }, act, ms, bitmap);
};
const median = (of: ReadonlyArray<number>) =>
  of.toSorted((a, b) => a - b)[Math.floor(of.length / 2)] ?? Number.NaN;
const MS = 1000 / 60;

/** The needle's reach in points from its pivot, clear of its hub and of the gauge's ticks. */
const REACH = { from: 40, to: 100 } as const;
/** The part of the gauge the needle sweeps, its pivot at the foot's middle, over the hint `hint`. */
const gaugeOver = (hint: Rect): Rect => ({
  x: 201 - REACH.to,
  y: hint.y - 14 - 8 - REACH.to,
  width: 2 * REACH.to,
  height: REACH.to,
});
/** The degree the needle stands at in a frame, by the ink along each way out of its pivot; none when no way holds a needle. */
const needleAt = (frame: Bitmap) => {
  const ink = hex(theme.light.ink);
  const scale = frame.width / (2 * REACH.to);
  let best = { ink: 0, turns: [Number.NaN] };
  for (let turn = -60; turn <= 60; turn += 0.5) {
    const a = (turn * Math.PI) / 180;
    let dark = 0;
    for (let r = REACH.from; r < REACH.to; r += 2)
      if (
        near(
          frame.at((REACH.to + r * Math.sin(a)) * scale, (REACH.to - r * Math.cos(a)) * scale),
          ink,
        )
      )
        dark++;
    if (dark > best.ink) best = { ink: dark, turns: [turn] };
    else if (dark === best.ink) best.turns.push(turn);
  }
  if (best.ink < 15) return Number.NaN;
  return median(best.turns);
};

/** The times in ms the needle takes from one rest to the next, from the last frame at the one to the first at the other. A rest is four frames or more, each within half a degree of the one before, and stands at their median: a turn's slow first and last frames are the turn's, so its whole time is told. */
const turnsOf = (angles: ReadonlyArray<number>) => {
  const runs: Array<{ angles: number[]; from: number }> = [];
  for (const [i, angle] of angles.entries()) {
    const now = runs.at(-1);
    if (now !== undefined && Math.abs(angle - (now.angles.at(-1) ?? angle)) <= 0.5)
      now.angles.push(angle);
    else runs.push({ angles: [angle], from: i });
  }
  const rests = runs
    .filter((run) => run.angles.length >= 4)
    .map((run) => ({
      at: median(run.angles),
      from: run.from,
      to: run.from + run.angles.length - 1,
    }));
  return rests.slice(1).map((r, i) => ({
    ms: (r.from - (rests[i]?.to ?? 0)) * MS,
    from: rests[i]?.at ?? 0,
    to: r.at,
  }));
};

/** A tone jumping from 40 cents flat to 40 sharp and back: the needle turns to centre as the pitch is lost and out again as it is found. The way to centre is one timing of v2's 90 ms; the way out is turned anew by each frame's reading, thousandths of a cent from the last, as v2's is, so it is told, not held. */
async function needleFilm(d: IosDrive, k: Kit) {
  await k.fed(Array.from({ length: 60 }, () => ['A2:-40 22', 'A2:40 22']).flat());
  const hint = await k.until('Tighten', 8000);
  const { ok, seen } = await everyTake(async (n) => {
    if (!hint?.rect) return { frames: 1, ok: false, seen: 'no hint under the gauge' };
    const part = gaugeOver(hint.rect);
    const frames = await filmOf(d.udid, `tuner-needle-${n}`, part, () => Bun.sleep(0), 3000);
    const turns = turnsOf(frames.map(needleAt));
    const times = turns.filter((t) => Math.abs(t.to) <= 1).map((t) => t.ms);
    const wide = turns.some((t) => t.to <= -38) && turns.some((t) => t.to >= 38);
    return {
      frames: frames.length,
      ok: wide && times.length >= 2 && times.every((ms) => ms >= 3.5 * MS && ms <= 7.5 * MS),
      seen: `${frames.length} frames, ${turns.map((t) => `${t.from}°→${t.to}° ${t.ms.toFixed(0)}`).join(', ')}; to centre in ${times.map((ms) => ms.toFixed(0)).join(', ')} ms`,
    };
  });
  d.report(
    "tuner: the needle turns to each pitch, and to centre in v2's 90 ms as the pitch is lost, filmed",
    ok,
    seen,
  );
}

/** The system's notice pulled a little way and let go: the app is not active for a moment, the gauge still in view, and the needle goes from 40 cents flat to centre in v2's 120 ms. Pulled once before it is filmed: the first notice after a boot darkens the whole screen as the needle lands. */
async function restFilm(d: IosDrive, k: Kit) {
  await k.fed([`A2:-40 ${ON}`]);
  const pull = () => d.drive(['swipe', '100', '2', '100', '60']);
  await k.until('Tighten', 8000);
  await pull();
  await k.notedUntil((ns) => ns.some((note) => note.what === 'stop reason=away'), 4000);
  const { ok, seen } = await everyTake(async (n) => {
    const hint = await k.until('Tighten', 8000);
    if (!hint?.rect) return { frames: 1, ok: false, seen: 'no hint under the gauge' };
    const from = (await k.noted()).length;
    const frames = await filmOf(d.udid, `tuner-rest-${n}`, gaugeOver(hint.rect), pull, 2500);
    const away = (await k.noted()).slice(from).some((note) => note.what === 'stop reason=away');
    const turns = turnsOf(frames.map(needleAt));
    const rests = turns.filter((t) => t.from <= -38 && Math.abs(t.to) <= 1).map((t) => t.ms);
    return {
      frames: frames.length,
      ok: away && rests.length >= 1 && rests.every((ms) => ms >= 5.5 * MS && ms <= 9.5 * MS),
      seen: `${frames.length} frames, stopped as away=${away}, to rest in ${rests.map((ms) => ms.toFixed(0)).join(', ')} ms; ${turns.map((t) => `${t.from}°→${t.to}° ${t.ms.toFixed(0)}`).join(', ')}`,
    };
  });
  d.report(
    "tuner: the needle goes to rest in v2's 120 ms as the listening stops, filmed",
    ok,
    seen,
  );
}

/** How wide the accent stands in a frame of a string's circle, in points. */
const accentWidth = (frame: Bitmap, part: Rect) => {
  const accent = hex(theme.light.accent);
  let [left, right] = [frame.width, -1];
  for (let y = 0; y < frame.height; y++)
    for (let x = 0; x < frame.width; x++)
      if (near(frame.at(x, y), accent)) {
        left = Math.min(left, x);
        right = Math.max(right, x);
      }
  return (Math.max(0, right - left + 1) * part.width) / frame.width;
};

/** A picked string's circle: up to 1.12 of its size, then back on a spring that first passes under its size by 6 %, 433 ms after its height, as v2's (damping 12, stiffness 220, Reanimated's mass of 4). */
async function circleFilm(d: IosDrive, k: Kit) {
  const { ok, seen } = await everyTake(async (n) => {
    await k.fed([`- ${ON}`]);
    const circle = k.find(await k.all(), 'Low E string', 'Button')?.rect;
    if (!circle) return { frames: 1, ok: false, seen: 'no Low E circle' };
    const [x = 0, y = 0] = centre(circle);
    const part = { x: x - 32, y: y - 32, width: 64, height: 64 };
    const act = () => d.drive(['press', String(x), String(y)]);
    const frames = await filmOf(d.udid, `tuner-circle-${n}`, part, act, 2500);
    const widths = frames.map((frame) => accentWidth(frame, part));
    const begins = widths.findIndex((w) => w > circle.width * 0.8);
    const lit = widths.slice(begins);
    const rest = lit.at(-1) ?? 0;
    const top = Math.max(...lit);
    const topAt = lit.lastIndexOf(top);
    const under = lit.slice(topAt, topAt + 45);
    const low = Math.min(...under);
    const lowAt = median(under.flatMap((w, i) => [i].filter(() => w === low)));
    return {
      frames: frames.length,
      ok:
        begins >= 0 &&
        top / rest >= 1.08 &&
        top / rest <= 1.14 &&
        topAt * MS <= 170 &&
        low / rest >= 0.92 &&
        low / rest <= 0.955 &&
        lowAt * MS >= 350 &&
        lowAt * MS <= 520,
      seen: `${frames.length} frames, rest ${rest.toFixed(1)} points, up to ${(top / rest).toFixed(3)} by ${(topAt * MS).toFixed(0)} ms, down to ${(low / rest).toFixed(3)} ${(lowAt * MS).toFixed(0)} ms after`,
    };
  });
  d.report(
    "tuner: a picked string's circle grows to 1.12 and springs back as v2's, filmed",
    ok,
    seen,
  );
}

export async function tunerChecks(d: IosDrive) {
  const k = kit(d);
  await k.fresh(false);
  await denied(d, k);
  await startedAgain(d);
  await k.fresh(true);
  await feelVoice(d);
  await fedReading(d, k);
  await fedNames(d, k);
  await fedPick(d, k);
  await fedDone(d, k);
  await fromSettings(d, k);
  await fromChordSheet(d, k);
  await fromWheel(d, k);
  await listening(d, k);
  await latch(d, k);
  await saidRate(d, k);
  await away(d, k);
  await ended(d, k);
  await needleFilm(d, k);
  await restFilm(d, k);
  await circleFilm(d, k);
  await pausesHymn(d, k);
  await d.drive(['close']);
  await uninstalled(d.udid);
}
