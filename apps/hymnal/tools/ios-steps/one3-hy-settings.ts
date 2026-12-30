/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The settings' iOS checks (unit one3-hy-settings), run by
 * `tools/ios-pilot.ts` on a fresh install of the pilot, which they leave
 * fresh again: the home title row's gear opening Settings as a half-height
 * sheet; its headings, radios (`radio button, checked`) and switches as v2
 * names them, the Chords heading standing apart; chords on showing Chord
 * style and Chord placement and off hiding them; the placement chosen shown
 * on a sample line; Sounds and haptics turning
 * off and on; About's credits and links, and the Gemma Terms shown in place
 * and hidden; Appearance chosen in Settings redrawing a hymn page and its
 * bar at once; a hymn page's head line a button `About this hymn` whose
 * value is the line, at the largest text size wrapping with its `›` after
 * the words on the last row, opening the sheet About this hymn with Done, the hymn,
 * its groups and links; Done closing it; a hymn row opening that hymn where
 * the sheet was; an irregular metre grouping no hymns; a topic closing onto
 * home's Topics tab at it; a passage searching home for itself with the
 * keyboard down; the player sheet's Reading group; its dial held to v2's
 * cap of 1.3 at the largest text size; at that size every label pressed in
 * Settings read whole in the picture, the Gemma Terms button standing two
 * lines tall; and every setting chosen through
 * the screens coming back after a relaunch. Each check prints one line.
 */

import { pressBeside } from '../ios-beside';
import { inHymnal } from '../ios-front';
import { shots } from '../ios-shapes';
import { openLink, contentSize, appearance, installed, uninstalled } from '../ios-sim';
import { app, screen } from '../ios-touch';
import { wordReader } from '../ios-words';
import { stored as storeValue } from '../ios-store';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';
import { drifted, onTitle } from './press';

type Rgb = readonly [number, number, number];
type Shot = Awaited<ReturnType<IosDrive['screenshot']>>;
type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  index?: number;
  parentIndex?: number;
  type?: string;
  label?: string;
  value?: string;
  selected?: boolean;
  rect?: Rect;
};

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 6);
const centre = (r: Rect) => [
  String(Math.round(r.x + r.width / 2)),
  String(Math.round(r.y + r.height / 2)),
];
const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));
const heading = (ns: Node[], label: string, level: string) =>
  ns.some((n) => n.label === label && n.value === level && n.type === 'Other');
const radios = (ns: Node[], labels: ReadonlyArray<string>) =>
  labels.map((l) => `${l}:${find(ns, l)?.value ?? 'none'}`).join(' ');
const head100 = 'Faithfulness of God · Psalms 36:5 +4';
const RADIO = 'radio button, checked';
const OFF = 'radio button, unchecked';
const hymnLinks = (ns: Node[]) =>
  ns.filter((n) => n.type === 'Link' && /^\d+, /.test(n.label ?? ''));
const groupsOf = (ns: Node[]) =>
  ['More like this', 'Topics', 'Scripture', 'Sing to another tune'].filter((g) =>
    heading(ns, g, '2'),
  );

/** The drive's reads and moves, shared by the checks. */
const kit = (d: IosDrive) => {
  const { udid, drive } = d;
  /** Every element of the tree, a sheet's included. */
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (label: string, ms: number, type?: string) => {
    for (let t = 0; t < ms; t += 500) {
      const hit = find(await all(), label, type);
      if (hit) return hit;
      await Bun.sleep(500);
    }
    return undefined;
  };
  /** Presses a node: a link (a hymn's row, a topic, a passage) as a finger does, on its title's text (`press.ts`); any other control still, at its middle. */
  const tap = async (n: Node | undefined) => {
    if (n?.rect && n.type === 'Link') await drifted(drive, ...onTitle(n.rect, 40));
    else if (n?.rect) await drive(['press', ...centre(n.rect)]);
    await Bun.sleep(700);
  };
  /** Presses the button `label`, which stands beside links out of the app, at its middle. */
  const tapBeside = async (label: string) => {
    const rect = find(await all(), label, 'Button')?.rect ?? { x: 0, y: 0, width: 0, height: 0 };
    const hands = { all, drive, inHymnal: () => inHymnal(udid) };
    await pressBeside(hands, label, ['press', ...centre(rect)]);
    await Bun.sleep(700);
  };
  const press = async (label: string) => {
    await drive(['press', `label="${label}"`]);
    await Bun.sleep(600);
  };
  /** Presses a Settings row (a choice) named `label` as a finger does, on its words (`press.ts`). */
  const row = async (label: string) => {
    const n = find(await all(), label);
    if (n?.rect) await drifted(drive, ...onTitle(n.rect, 40));
    await Bun.sleep(600);
  };
  const link = async (url: string) => {
    await openLink(udid, url);
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1200);
  };
  /** Scrolls down until `label` shows, then on while its middle lies under the foot of the screen, where a finger cannot press it. */
  const reach = async (label: string) => {
    await drive(['scroll', 'down', '--until', `label="${label}"`]);
    await Bun.sleep(600);
    const rect = find(await all(), label)?.rect;
    if (rect && Number(centre(rect)[1]) > screen.height - 34)
      await drive(['swipe', '200', '600', '200', '430']);
    await Bun.sleep(600);
  };
  /** The value the app stored under `key`, read from its key-value store (`none` before the first write). */
  const stored = async (key: string) => storeValue(udid, key);
  /** The pilot installed again, its stored settings and lists gone. */
  const fresh = async () => {
    await drive(['close']);
    await uninstalled(udid);
    await installed(udid);
  };
  /** The pilot launched again on whichever home tab it kept, its Settings button shown. */
  const relaunch = async () => {
    await drive(['open', app, '--relaunch']);
    return until('Settings', 20000, 'Button');
  };
  /** Settings opened by its link; the gear's own press is `gearCheck`'s. */
  const settingsSheet = async () => {
    await link('hymnal://settings');
    return until('Sheet Grabber', 5000);
  };
  /** The sheet shown pulled down by its grabber. */
  const close = async () => {
    const grabber = find(await all(), 'Sheet Grabber');
    if (grabber?.rect) {
      const [x, y] = centre(grabber.rect);
      const by = Math.min(700, 830 - Number(y));
      await drive(['gesture', 'pan', String(x), String(y), '0', String(by), '300']);
    }
    await Bun.sleep(1200);
  };
  const aboutOf100 = async () => {
    await link('hymnal://hymns/100');
    await tap(find(await all(), 'About this hymn', 'Button'));
    return until('Done', 5000, 'Button');
  };
  return {
    d,
    all,
    until,
    row,
    tap,
    tapBeside,
    press,
    link,
    reach,
    stored,
    fresh,
    relaunch,
    settingsSheet,
    close,
    aboutOf100,
  };
};
type Kit = ReturnType<typeof kit>;

export async function settingsChecks(d: IosDrive) {
  const k = kit(d);
  await appearance(d.udid, 'light');
  await k.fresh();
  await d.open();
  await gearCheck(k);
  await chordsChecks(k);
  await placementSample(k);
  await aboutAppCheck(k);
  await appearanceCheck(k);
  await aboutSheetChecks(k);
  await aboutMoves(k);
  await readingChecks(k);
  await readingCap(k);
  await largestLabels(k);
  await persistCheck(k);
  await contentSize(d.udid, 'large');
  await k.fresh();
}

/** The gear in the home title row; the Settings sheet's headings, radios and switches. */
async function gearCheck(k: Kit) {
  const { report } = k.d;
  let ns = await k.all();
  const gear = find(ns, 'Settings', 'Button')?.rect;
  const title = ns.find((n) => n.label === 'Hymns' && n.type !== 'Button')?.rect;
  const level =
    gear && title ? Math.abs(gear.y + gear.height / 2 - (title.y + title.height / 2)) : 99;
  const glyph = ns.some((n) => /⚙|gear/i.test(n.label ?? ''));
  await k.press('Settings');
  const sheet = await k.until('Sheet Grabber', 5000);
  ns = await k.all();
  report(
    'settings: the gear in the home title row opens Settings as a sheet',
    level < 8 && !glyph && sheet?.value === 'Half screen' && heading(ns, 'Settings', '1'),
    `gear ${gear ? 'Settings button' : 'none'} off the title's middle ${Math.round(level)} pt, glyph told=${glyph}, sheet ${sheet?.value ?? 'none'}, heading=${heading(ns, 'Settings', '1')}`,
  );
  await k.close();
  await k.settingsSheet();
  ns = await k.all();
  const appearance = radios(ns, ['System', 'Light', 'Dark']);
  const chords = find(ns, 'Chords', 'Switch')?.value ?? 'none';
  const feel = find(ns, 'Sounds and haptics', 'Switch')?.value ?? 'none';
  const heads = ['Appearance', 'Chords'].filter((h) => heading(ns, h, '2'));
  report(
    'settings: headings, the Appearance radios and the switches as v2 names them',
    heads.length === 2 &&
      find(ns, 'Appearance', 'Other') !== undefined &&
      appearance === `System:${RADIO} Light:${OFF} Dark:${OFF}` &&
      chords === '0' &&
      feel === '1' &&
      find(ns, 'Chord style') === undefined,
    `${appearance} | Chords ${chords} | Sounds and haptics ${feel} | headings ${heads.join(', ')}`,
  );
}

/** The picture of a line under the placements: one image to VoiceOver, its chords no buttons to a finger. */
const pictured = (n: Node) => (n.label ?? '').startsWith('Example: ');

/** The placement chosen in Settings over home shown on the sample line, light and dark; the sheet opened again before and after, chords off as found. */
async function placementSample(k: Kit) {
  await k.close();
  await k.settingsSheet();
  await k.tap(find(await k.all(), 'Chords', 'Switch'));
  const shown: string[] = [];
  for (const choice of ['On the beat', 'Simpler', 'As the file plays', 'On the beat']) {
    await k.reach(choice);
    await k.row(choice);
    shown.push((await k.all()).find(pictured)?.label ?? 'none');
    if (choice === 'Simpler')
      for (const scheme of ['light', 'dark'] as const) {
        await appearance(k.d.udid, scheme);
        await Bun.sleep(700);
        await k.d.screenshot(`placement-settings-${scheme}`, 402);
      }
    await appearance(k.d.udid, 'light');
  }
  k.d.report(
    'settings: with no hymn open, the placement chosen shows on a sample line, two chords or more laid each way',
    shown.every((said) => said.split(' on ').length > 2) &&
      new Set(shown.slice(0, 3)).size === 3 &&
      shown[3] === shown[0] &&
      !shown.includes('none'),
    shown.join(' | '),
  );
  const before = await k.all();
  const chord = before.find((n) => n.type === 'Button' && inPicture(before, n.rect));
  await k.tap(chord);
  await Bun.sleep(1500);
  const labels = (ns: Node[]) => ns.map((n) => n.label ?? '').join(' | ');
  k.d.report(
    "settings: a press on a chord of the sample line opens nothing, as it is the picture's",
    chord !== undefined && labels(await k.all()) === labels(before),
    `pressed ${chord?.label ?? 'none'} at ${chord?.rect ? centre(chord.rect).join(',') : 'none'}`,
  );
  await k.close();
  await k.settingsSheet();
  await k.tap(find(await k.all(), 'Chords', 'Switch'));
}

/** Chords on and off with what it shows, the switch and the stored setting agreeing after each press; the Chords heading apart; Sounds and haptics turned, stored with it. */
async function chordsChecks(k: Kit) {
  const { report } = k.d;
  await k.tap(find(await k.all(), 'Chords', 'Switch'));
  const ns = await k.all();
  const onSeen = `switch ${find(ns, 'Chords', 'Switch')?.value ?? 'none'} stored ${await k.stored('chords')}`;
  const style = radios(ns, ['Simple', 'Advanced']);
  const placement = radios(ns, ['On the beat', 'Simpler', 'As the file plays']);
  const last = find(ns, 'Dark')?.rect;
  const head = ns.find((n) => n.label === 'Chords' && n.value === '2')?.rect;
  const apart = last && head ? head.y - (last.y + last.height) : -1;
  await k.tap(find(ns, 'Chords', 'Switch'));
  const off = await k.all();
  const offSeen = `switch ${find(off, 'Chords', 'Switch')?.value ?? 'none'} stored ${await k.stored('chords')}`;
  report(
    'settings: chords on show Chord style and Chord placement, off hides them, the switch and the stored setting agreeing after each press',
    onSeen === 'switch 1 stored true' &&
      offSeen === 'switch 0 stored false' &&
      style === `Simple:${RADIO} Advanced:${OFF}` &&
      placement === `On the beat:${RADIO} Simpler:${OFF} As the file plays:${OFF}` &&
      heading(ns, 'Chord placement', '2') &&
      find(off, 'Chord style') === undefined &&
      find(off, 'Simpler') === undefined,
    `on (${onSeen}): ${style} | ${placement} | off (${offSeen}): Chord style ${find(off, 'Chord style') ? 'shown' : 'gone'}`,
  );
  report(
    'settings: the Chords heading stands apart from the Appearance group',
    apart >= 20,
    `the Appearance group's last radio to the Chords heading ${Math.round(apart)} pt (the page's gap is 8, the heading's own 16)`,
  );
  const turn = async () => {
    await k.tap(find(await k.all(), 'Sounds and haptics', 'Switch'));
    return `${find(await k.all(), 'Sounds and haptics', 'Switch')?.value ?? 'none'}/${await k.stored('feel')}`;
  };
  const seen = [await turn(), await turn()];
  report(
    'settings: Sounds and haptics turns off and on, the switch and the stored setting agreeing after each press',
    seen.join(' ') === '0/false 1/true',
    `1 -> ${seen.join(' -> ')}`,
  );
}

/** About: credits and links, the Gemma Terms shown in place and hidden. */
async function aboutAppCheck(k: Kit) {
  const { report } = k.d;
  await k.reach('Gemma Terms of Use');
  const ns = await k.all();
  const links = ['CC BY 3.0', 'ai.google.dev/gemma/terms', 'Gemma Prohibited Use Policy'].map(
    (l) => `${l}:${find(ns, l)?.type ?? 'none'}`,
  );
  const credit = ns.some((n) =>
    (n.label ?? '').startsWith('Piano: Salamander Grand Piano V3 by Alexander Holm'),
  );
  const terms = (of: Node[]) => of.some((n) => (n.label ?? '').length > 2000);
  const shut = terms(ns);
  await k.tapBeside('Gemma Terms of Use');
  const shown = terms(await k.all());
  await k.tapBeside('Gemma Terms of Use');
  const hidden = terms(await k.all());
  report(
    'settings: About credits and links, the Gemma Terms shown in place and hidden',
    heading(ns, 'About', '2') &&
      credit &&
      links.every((l) => l.endsWith(':Link')) &&
      !shut &&
      shown &&
      !hidden,
    `heading=${heading(ns, 'About', '2')} credit=${credit} ${links.join(' ')} terms ${shut} -> ${shown} -> ${hidden}`,
  );
  await k.close();
}

/** Dark chosen in Settings over a hymn page: the page and its bar drawn dark at once. */
async function appearanceCheck(k: Kit) {
  const { screenshot, report } = k.d;
  await k.link('hymnal://hymns/100');
  await k.link('hymnal://settings');
  await k.row('Dark');
  await k.close();
  const bar = (await k.all()).find((n) => n.type === 'NavigationBar')?.rect ?? {
    x: 0,
    y: 62,
    width: 402,
    height: 54,
  };
  const shot = await screenshot('settings-dark-page', 402);
  const dark = hex(theme.dark.ground);
  const barPixel = shot.at(386 * shot.scale, (bar.y + bar.height * 0.5) * shot.scale);
  const pagePixel = shot.at(386 * shot.scale, 600 * shot.scale);
  report(
    'settings: Appearance chosen in Settings redraws the open hymn page and its bar at once',
    near(barPixel, dark) && near(pagePixel, dark),
    `bar ${barPixel.join(',')} page ${pagePixel.join(',')} dark ground ${dark.join(',')}`,
  );
  await k.link('hymnal://settings');
  await k.row('System');
  await k.close();
}

/** The head line's button and the sheet it opens; Done; an irregular metre. */
async function aboutSheetChecks(k: Kit) {
  const { report } = k.d;
  await k.link('hymnal://hymns/100');
  const line = find(await k.all(), 'About this hymn', 'Button');
  report(
    'about: the head line is a button About this hymn whose value is the line',
    line?.value === head100,
    `button ${line ? 'About this hymn' : 'none'}, value "${line?.value ?? 'none'}"`,
  );
  await k.tap(line);
  const sheet = await k.until('Done', 5000, 'Button');
  let ns = await k.all();
  const groups = groupsOf(ns);
  const rows = hymnLinks(ns);
  const words = ['FAITH AND TRUST', 'Faithfulness', 'Psalms 36:5'].filter((l) =>
    find(ns, l, 'Link'),
  );
  report(
    'about: the sheet shows Done, the hymn, its groups as headings and its rows as links',
    sheet !== undefined &&
      ns.some((n) => n.label === '100 Great Is Thy Faithfulness') &&
      groups.length === 4 &&
      rows.length >= 8 &&
      find(rows, '535, I Am Trusting Thee, Lord Jesus') !== undefined &&
      words.length === 3,
    `Done ${sheet ? 'shown' : 'none'}, groups ${groups.join(', ')}, hymn links ${rows.length}, topic and passage links ${words.join(', ')}`,
  );
  await k.tap(find(ns, 'Done', 'Button'));
  const closed = find(await k.all(), 'Done', 'Button') === undefined;
  report('about: Done closes the sheet', sheet !== undefined && closed, `closed=${closed}`);
  await k.link('hymnal://hymns/622');
  await k.tap(find(await k.all(), 'About this hymn', 'Button'));
  await k.until('Done', 5000, 'Button');
  ns = await k.all();
  const irregular = groupsOf(ns);
  report(
    'about: an irregular metre groups no hymns',
    irregular.length > 0 && !irregular.includes('Sing to another tune'),
    `622: ${irregular.join(', ')}`,
  );
  await k.tap(find(ns, 'Done', 'Button'));
}

/** A hymn row, a topic and a passage pressed in the sheet. */
async function aboutMoves(k: Kit) {
  const { report } = k.d;
  await k.aboutOf100();
  await k.tap(find(await k.all(), '535, I Am Trusting Thee, Lord Jesus', 'Link'));
  await Bun.sleep(800);
  let ns = await k.all();
  const page = ns.some(
    (n) => n.type === 'StaticText' && n.label === 'I Am Trusting Thee, Lord Jesus',
  );
  const gone = find(ns, 'Done', 'Button') === undefined;
  await k.d.drive(['back']);
  await Bun.sleep(1200);
  const under = (await k.all()).some(
    (n) => n.type === 'StaticText' && n.label === 'Great Is Thy Faithfulness',
  );
  report(
    'about: a hymn row closes the sheet and opens that hymn over the page it came from',
    page && gone && under,
    `535 shown=${page} sheet gone=${gone} back to 100=${under}`,
  );

  await k.aboutOf100();
  await k.reach('FAITH AND TRUST');
  await k.tap(find(await k.all(), 'FAITH AND TRUST', 'Link'));
  await Bun.sleep(1200);
  ns = await k.all();
  const home =
    find(ns, 'Settings', 'Button') !== undefined && find(ns, 'Done', 'Button') === undefined;
  const topic = ns.some(
    (n) =>
      (n.label ?? '').toUpperCase() === 'FAITH AND TRUST' &&
      (n.rect?.y ?? 0) >= 54 &&
      (n.rect?.y ?? 0) < 420,
  );
  report(
    "about: a topic closes onto home's Topics tab at it",
    home && topic,
    `home=${home} Topics tab ${find(ns, 'Topics', 'Button')?.value ?? 'none'} topic in view=${topic}`,
  );

  await k.aboutOf100();
  await k.reach('Psalms 36:5');
  await k.tap(find(await k.all(), 'Psalms 36:5', 'Link'));
  await Bun.sleep(1500);
  ns = await k.all();
  const field = ns.find((n) => n.type === 'TextField' || n.type === 'SearchField');
  const keyboard = ns.some((n) => n.type === 'Keyboard' || n.type === 'Key');
  const found = hymnLinks(ns).length;
  report(
    'about: a passage searches home for it with the keyboard down',
    find(ns, 'Done', 'Button') === undefined &&
      (field?.value ?? '').includes('Psalms 36:5') &&
      !keyboard &&
      found > 0,
    `query "${field?.value ?? 'none'}" keyboard=${keyboard} results ${found}`,
  );
}

/** The player sheet's Reading group. */
async function readingChecks(k: Kit) {
  const { report } = k.d;
  await k.link('hymnal://player?hymn=100');
  await k.reach('Keep screen on');
  const ns = await k.all();
  const size = find(ns, 'Text size');
  const fonts = radios(ns, ['System', 'Serif']);
  const spacing = radios(ns, ['Compact', 'Normal', 'Roomy']);
  const awake = find(ns, 'Keep screen on', 'Switch')?.value ?? 'none';
  report(
    "reading: the player sheet's Reading group: Text size, Font, Line spacing, Keep screen on",
    find(ns, 'Reading', 'Other') !== undefined &&
      (size?.type === 'Slider' || size?.type === 'Adjustable') &&
      size?.value === '100%' &&
      heading(ns, 'Font', '2') &&
      heading(ns, 'Line spacing', '2') &&
      fonts === `System:${RADIO} Serif:${OFF}` &&
      spacing === `Compact:${OFF} Normal:${RADIO} Roomy:${OFF}` &&
      awake === '0',
    `Text size ${size?.type ?? 'none'} ${size?.value ?? ''} | ${fonts} | ${spacing} | Keep screen on ${awake}`,
  );
  await k.close();
}

/** How many rows of the dial's row hold the current stop's `A`, drawn in the `chord` role: its ink's height in points. */
const markHeight = (shot: Shot, rect: Rect) => {
  const chord = hex(theme.light.chord);
  let rows = 0;
  for (let y = Math.round(rect.y * shot.scale); y < (rect.y + rect.height) * shot.scale; y++) {
    for (let x = Math.round(rect.x * shot.scale); x < (rect.x + rect.width) * shot.scale; x += 2)
      if (shot.at(x, y).every((v, i) => Math.abs(v - (chord[i] ?? 0)) <= 30)) {
        rows++;
        break;
      }
  }
  return rows / shot.scale;
};

/**
 * The head line's ink in a shot, inside its button's frame: its rows of
 * muted ink (runs of pixel rows holding the line's words), each with the
 * words' end (the `›`'s own blended edge left out), and the accent `›`'s
 * box, in points.
 */
const headInk = (shot: Shot, rect: Rect) => {
  const muted = hex(theme.light.muted);
  const accent = hex(theme.light.accent);
  const close = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 10);
  const s = shot.scale;
  const ink: Array<readonly [number, number]> = [];
  const mark = { left: Infinity, top: Infinity, bottom: -Infinity };
  for (let y = Math.round(rect.y * s) - 4; y < (rect.y + rect.height) * s + 4; y++)
    for (let x = Math.round(rect.x * s) - 4; x < (rect.x + rect.width) * s + 4; x++) {
      const c = shot.at(x, y);
      if (close(c, accent)) {
        mark.left = Math.min(mark.left, x / s);
        mark.top = Math.min(mark.top, y / s);
        mark.bottom = Math.max(mark.bottom, y / s);
      } else if (close(c, muted)) ink.push([x / s, y / s]);
    }
  const rows: Array<{ top: number; bottom: number; end: number }> = [];
  for (const [x, y] of ink) {
    const last = rows.at(-1);
    const words = x < mark.left - 1 || y < mark.top - 1 || y > mark.bottom + 1;
    if (last && y - last.bottom <= 2 / s) {
      last.bottom = y;
      if (words) last.end = Math.max(last.end, x);
    } else rows.push({ top: y, bottom: y, end: words ? x : -1 });
  }
  return { rows, mark };
};

/** At the largest text size hymn 100's head line wraps, and its `›` stands on the last row, just after the words end, as v2's does. */
async function headLineWraps(k: Kit) {
  const { report, screenshot } = k.d;
  await k.link('hymnal://hymns/100');
  const button = find(await k.all(), 'About this hymn', 'Button');
  const shot = await screenshot('settings-head-line-largest', 402);
  const { rows, mark } = button?.rect ? headInk(shot, button.rect) : { rows: [], mark: undefined };
  const last = rows.at(-1);
  const middle = mark ? (mark.top + mark.bottom) / 2 : -1;
  const onLast = last !== undefined && middle >= last.top && middle <= last.bottom;
  const gap = mark && last ? mark.left - last.end : -1;
  const height = last ? last.bottom - last.top : 0;
  report(
    "about: at the largest text size the head line wraps and its › follows the words' end on the last row",
    rows.length >= 2 &&
      onLast &&
      gap > 0 &&
      gap < height * 1.5 &&
      button?.value === 'Faithfulness of God · Psalms 36:5 +4',
    `rows ${rows.length} (${rows.map((r) => `${r.top.toFixed(0)}..${r.bottom.toFixed(0)} to x ${r.end.toFixed(0)}`).join(', ')}); › at y ${middle.toFixed(0)} x ${mark?.left.toFixed(0)}, on the last row=${onLast}, ${gap.toFixed(1)} pt after the words; value "${button?.value ?? 'none'}"`,
  );
}

/** The Text size dial's current `A` at the usual and the largest text size: grown only to v2's cap of 1.3. */
async function readingCap(k: Kit) {
  const { udid, report, screenshot } = k.d;
  const measure = async (name: string) => {
    await k.relaunch();
    await k.link('hymnal://player?hymn=100');
    await k.reach('Compact');
    const rect = find(await k.all(), 'Text size')?.rect;
    const height = rect ? markHeight(await screenshot(`settings-size-${name}`, 402), rect) : 0;
    await k.close();
    return height;
  };
  const large = await measure('large');
  await contentSize(udid, 'accessibility-extra-extra-extra-large');
  const big = await measure('largest');
  await headLineWraps(k);
  await contentSize(udid, 'large');
  report(
    "reading: at the largest text size the size dial's A grows only to v2's cap of 1.3",
    large > 0 && big / large > 1.15 && big / large <= 1.4,
    `A ink ${large.toFixed(1)} -> ${big.toFixed(1)} pt (${(big / Math.max(large, 1)).toFixed(2)})`,
  );
}

/** The least height of the Gemma Terms button at the largest text size, in points: two of the 53-point lines iOS draws its 15-point words in there. */
const TERMS_TWO_LINES = 2 * 53;

/** A label or Vision's reading of it as the letters alone, those Vision takes for one another told as one. */
const letters = (text: string) =>
  text
    .toLowerCase()
    .replaceAll(/[^a-z0-9]/g, '')
    .replaceAll(/[l1]/g, 'i')
    .replaceAll('0', 'o');

/** The rows a control's words stand in: its frame's, and for a switch, whose frame is its knob's alone, the two lines beside it. */
const rowOf = (type: string, { y, height }: Rect) => {
  const beside = type === 'Switch' ? 40 : 0;
  return { top: y - beside, bottom: y + height + beside };
};

/** Whether `rect`'s middle lies in the placement's picture. */
const inPicture = (ns: Node[], rect: Rect | undefined) => {
  const picture = ns.find(pictured)?.rect;
  const middle = (rect?.y ?? 0) + (rect?.height ?? 0) / 2;
  return picture !== undefined && middle >= picture.y && middle <= picture.y + picture.height;
};

/** What a finger presses on the shown sheet, by name: buttons, switches, links and radios, those of the screen under the sheet (told before its grabber) and the chords of the placement's picture, which take no press, left out. */
const pressables = (ns: Node[]) =>
  ns
    .slice(ns.findIndex((n) => n.label === 'Sheet Grabber') + 1)
    .flatMap(({ label, type = '', value = '', rect }) =>
      label &&
      rect &&
      !inPicture(ns, rect) &&
      (['Button', 'Switch', 'Link'].includes(type) || [RADIO, OFF].includes(value))
        ? [{ key: `${type} ${label}`, label, rect, ...rowOf(type, rect) }]
        : [],
    );

/** Whether `words`, read from a picture, hold every letter of `label` in order, one letter misread at most (`Tuner` as `luner`); a label cut short holds too few letters. */
const readsWhole = (words: string, label: string) => {
  const read = letters(words);
  const want = letters(label);
  return Array.from({ length: Math.max(0, read.length - want.length + 1) }, (_, at) => at).some(
    (at) => [...want].filter((letter, k) => letter !== read[at + k]).length <= 1,
  );
};

/**
 * Each pressable of the shown sheet, scrolled to its end: its height and
 * the words Vision reads in the rows its frame spans, taken once that frame
 * stands wholly on the screen; `unread` those that never stood so.
 */
async function labelsDrawn(k: Kit, name: string) {
  const { drive, screenshot } = k.d;
  const words = await wordReader();
  const drawn = new Map<string, { label: string; height: number; words: string }>();
  const met = new Set<string>();
  let before = '';
  for (let page = 0; page < 30; page++) {
    const shown = pressables(await k.all());
    const place = JSON.stringify(shown);
    if (place === before) break;
    before = place;
    for (const { key } of shown) met.add(key);
    const whole = shown.filter(
      ({ key, rect, top, bottom }) =>
        !drawn.has(key) && rect.height > 0 && top >= 70 && bottom <= screen.height,
    );
    if (whole.length > 0) {
      const shot = await screenshot(`${name}-${page}`, screen.width);
      const lines = (await words(`${shots}/${name}-${page}.png`))
        .toString()
        .split('\n')
        .filter(Boolean)
        .map((l) => {
          const [box = '', text = ''] = l.split('\t');
          const [x = 0, y = 0, , h = 0] = box.split(' ').map((v) => Number(v) / shot.scale);
          return { x, middle: y + h / 2, text };
        })
        .toSorted((a, b) => (Math.abs(a.middle - b.middle) < 12 ? a.x - b.x : a.middle - b.middle));
      for (const { key, label, rect, top, bottom } of whole)
        drawn.set(key, {
          label,
          height: rect.height,
          words: lines
            .filter((l) => l.middle >= top && l.middle <= bottom)
            .map((l) => l.text)
            .join(' '),
        });
    }
    await drive(['swipe', '200', '620', '200', '420']);
    await Bun.sleep(1200);
  }
  const cut = [...drawn.values()].filter((d) => !readsWhole(d.words, d.label));
  return { drawn, cut, unread: [...met].filter((key) => !drawn.has(key)) };
}

/** At the largest text size, with every row of Settings shown: no pressed label cut in the picture (the tree tells its whole name either way), and the Gemma Terms button as tall as its words' two lines. */
async function largestLabels(k: Kit) {
  const { udid, report } = k.d;
  await k.relaunch();
  await k.settingsSheet();
  await k.tap(find(await k.all(), 'Chords', 'Switch'));
  await contentSize(udid, 'accessibility-extra-extra-extra-large');
  await k.relaunch();
  await k.settingsSheet();
  const { drawn, cut, unread } = await labelsDrawn(k, 'settings-largest');
  await contentSize(udid, 'large');
  await k.fresh();
  const terms = drawn.get('Button Gemma Terms of Use');
  report(
    'settings: at the largest text size the Gemma Terms button stands as tall as the two lines its words take',
    (terms?.height ?? 0) >= TERMS_TWO_LINES,
    `${Math.round(terms?.height ?? 0)} pt, two lines ${TERMS_TWO_LINES} pt; read "${terms?.words ?? 'none'}"`,
  );
  report(
    "settings: at the largest text size every pressed label's words are drawn whole",
    drawn.size > 0 && cut.length === 0 && unread.length === 0,
    `${drawn.size} read: ${[...drawn.values()].map((d) => `${d.label} ${Math.round(d.height)}`).join(' | ')}; cut ${cut.map((c) => `"${c.label}" as "${c.words}"`).join(', ') || 'none'}; never whole on the screen ${unread.join(', ') || 'none'}`,
  );
}

/** Every setting chosen through the screens, read again after the app is relaunched. */
async function persistCheck(k: Kit) {
  const { report } = k.d;
  const read = async (labels: ReadonlyArray<string>) => {
    const ns = await k.all();
    return labels.map((l) => {
      const [label = l, type] = l.split(':');
      const n = ns.find(
        (o) =>
          (o.label === label || (o.label ?? '').startsWith(`${label}, `)) &&
          (type === undefined || o.type === type),
      );
      return `${label}=${n?.value ?? (n && (n.selected ? 'selected' : n.label === label ? 'unselected' : n.label)) ?? 'none'}`;
    });
  };
  const readAll = async () => {
    await k.relaunch();
    await k.settingsSheet();
    await k.reach('Sounds and haptics');
    const s = await read([
      'Dark',
      'Chords:Switch',
      'Advanced',
      'Simpler',
      'Sounds and haptics:Switch',
    ]);
    await k.close();
    const tab = await read(['Lists:Button']);
    await k.link('hymnal://hymns/100');
    const page = await read(['Sound', 'Favourite:Button']);
    await k.link('hymnal://');
    await k.link('hymnal://player?hymn=100');
    await k.reach('Keep screen on');
    const sheet = await read([
      'Intro:Switch',
      'Click:Switch',
      'Serif',
      'Roomy',
      'Keep screen on:Switch',
    ]);
    await k.close();
    return [...s, ...tab, ...page, ...sheet];
  };
  const before = await readAll();
  await k.relaunch();
  await k.settingsSheet();
  await k.row('Dark');
  await k.tap(find(await k.all(), 'Chords', 'Switch'));
  await k.row('Advanced');
  await k.reach('Sounds and haptics');
  await k.row('Simpler');
  await k.tap(find(await k.all(), 'Sounds and haptics', 'Switch'));
  await k.close();
  await k.press('Lists');
  await k.link('hymnal://hymns/100');
  await k.press('Sound');
  await k.press('Favourite');
  await k.link('hymnal://');
  await k.link('hymnal://player?hymn=100');
  await k.reach('Intro');
  await k.tap(find(await k.all(), 'Click', 'Switch'));
  await k.tap(find(await k.all(), 'Intro', 'Switch'));
  await k.reach('Keep screen on');
  await k.row('Serif');
  await k.row('Roomy');
  await k.tap(find(await k.all(), 'Keep screen on', 'Switch'));
  await k.close();
  const after = await readAll();
  const kept = before.filter((b, i) => b !== after[i]);
  report(
    'settings: every setting chosen through the screens comes back after a relaunch',
    kept.length === before.length,
    `first ${before.join(' ')} | after a relaunch ${after.join(' ')}`,
  );
}
