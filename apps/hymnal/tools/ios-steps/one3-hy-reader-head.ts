/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The hymn page's head on iOS (unit one3-hy-reader-head), run by
 * `tools/ios-pilot.ts`: the `Favourite` star in the title bar, at its
 * trailing edge right of the title, which never runs under it, for hymn 128
 * (the longest title) at the usual and the largest text size; a press 4
 * points off the star's centre that drifts 4 points turning Favourite on and
 * off, VoiceOver hearing each state; the heading under the bar holding no
 * button and reaching the page's right margin. Then the stanza number drawn
 * plain, in light and dark at the usual and the smallest text size: its `1`
 * and `2` at least 1.15 times as tall in ink as `Refrain`'s `R`, the
 * `1`'s stem at least 2.2 points wide, and the `1` standing on a foot at
 * least twice its stem's width (`stanzaNumberLook`'s serif figure; a sans
 * `1` is a bare stem with a flag, and read as an `i` on the phone), while
 * `Refrain` keeps its 13 points (its `R` 8 to 10.5 points of ink). Each check prints one line, `ok` or `FAIL`.
 */

import { type TextSize, openLink, contentSize, appearance } from '../ios-sim';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';

type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; identifier?: string; rect?: Rect };
type Rgb = readonly [number, number, number];

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
/** Whether a pixel is ink on `ground`: more than 48 apart in some channel. */
const inked = (at: Rgb, ground: Rgb) => at.some((v, i) => Math.abs(v - (ground[i] ?? 0)) > 48);
const right = (r: Rect) => r.x + r.width;
const inside = (a: Rect, b: Rect) =>
  a.x >= b.x && a.y >= b.y && right(a) <= right(b) && a.y + a.height <= b.y + b.height;
const box = (r: Rect | undefined) =>
  r
    ? `${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`
    : 'none';

const steps = (d: IosDrive) => {
  const all = async (): Promise<Node[]> =>
    (await d.drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const hymn = async (n: number, until: string) => {
    await d.open();
    await openLink(d.udid, `hymnal://hymns/${n}`);
    await Bun.sleep(1200);
    await d.drive(['alert', 'accept']);
    for (let t = 0; t < 10000; t += 500) {
      if ((await all()).some((x) => x.label === until)) break;
      await Bun.sleep(500);
    }
    await Bun.sleep(800);
  };
  return { all, hymn };
};

const TITLE = 'Break Forth, O Beauteous Heavenly Light';

/** The bar's frames on hymn 128: the star inside the bar, right of the title, the heading free. */
async function barPlace(d: IosDrive, s: ReturnType<typeof steps>, size: TextSize) {
  await contentSize(d.udid, size);
  await s.hymn(128, TITLE);
  const ns = await s.all();
  const bar = ns.find((n) => n.type === 'NavigationBar')?.rect;
  const title = ns.find((n) => n.type === 'StaticText' && n.label === TITLE)?.rect;
  const stars = ns.filter((n) => n.type === 'Button' && n.label?.startsWith('Favourite') === true);
  const star = stars[0]?.rect;
  const name = ns.find((n) => n.identifier === 'hymn-name')?.rect;
  d.report(
    `reader head: hymn 128's Favourite star lies inside the title bar, right of the title, which ends before it, ${size}`,
    stars.length === 1 &&
      bar !== undefined &&
      title !== undefined &&
      star !== undefined &&
      inside(star, bar) &&
      right(title) <= star.x,
    `bar=${box(bar)} title=${box(title)} stars=${stars.length} star=${box(star)}`,
  );
  return { star, name, bar };
}

/** The heading under the bar: no button in its row, and it reaches the page's right margin. */
function headingFree(d: IosDrive, ns: Node[], name: Rect | undefined, bar: Rect | undefined) {
  const inRow = ns.filter(
    (n) =>
      n.type === 'Button' &&
      n.rect !== undefined &&
      name !== undefined &&
      n.rect.y < name.y + name.height &&
      n.rect.y + n.rect.height > name.y &&
      bar !== undefined &&
      n.rect.y >= bar.y + bar.height,
  );
  d.report(
    "reader head: the heading's right edge is free: no button beside it, the heading to the page's right margin",
    name !== undefined && inRow.length === 0 && Math.abs(right(name) - 382) <= 1,
    `heading=${box(name)} buttons in its row=${inRow.map((n) => n.label).join(',') || 'none'}`,
  );
}

/** A press 4 points right of the star's centre that drifts 4 points down: Favourite on, then off. */
async function press(d: IosDrive, s: ReturnType<typeof steps>, star: Rect | undefined) {
  const label = async () =>
    (await s.all()).find((n) => n.type === 'Button' && n.label?.startsWith('Favourite') === true)
      ?.label ?? 'none';
  const at = star ? [star.x + star.width / 2 + 4, star.y + star.height / 2] : [0, 0];
  const drift = () =>
    d.drive([
      'gesture',
      'pan',
      String(Math.round(at[0] ?? 0)),
      String(Math.round(at[1] ?? 0)),
      '0',
      '4',
      '120',
    ]);
  const before = await label();
  await drift();
  await Bun.sleep(900);
  const on = await label();
  await drift();
  await Bun.sleep(900);
  const off = await label();
  d.report(
    "reader head: a press 4 pt off the star's centre drifting 4 pt turns Favourite over and back, VoiceOver hearing each",
    [before, on].toSorted().join('|') === 'Favourite|Favourite, selected' && off === before,
    `${before} -> ${on} -> ${off}`,
  );
}

/** The ink of the first glyph in a label's box: its height, its widest run at mid height and its widest in the lowest tenth (its foot), in points. */
async function ink(d: IosDrive, rect: Rect | undefined, name: string, ground: Rgb) {
  if (!rect) return { height: 0, stem: 0, foot: 0 };
  const shot = await d.screenshot(name, 402);
  const k = shot.scale;
  let top = -1;
  let bottom = -1;
  const x0 = Math.round(rect.x * k);
  const x1 = Math.round((rect.x + 14) * k);
  for (let y = Math.round((rect.y - 2) * k); y < (rect.y + rect.height + 2) * k; y++)
    for (let x = x0; x < x1; x++)
      if (inked(shot.at(x, y), ground)) {
        if (top < 0) top = y;
        bottom = y;
        break;
      }
  const widest = (y: number) => {
    let most = 0;
    let run = 0;
    for (let x = x0; x < x1; x++) {
      run = inked(shot.at(x, y), ground) ? run + 1 : 0;
      most = Math.max(most, run);
    }
    return most;
  };
  const stem = widest(Math.round((top + bottom) / 2));
  let foot = 0;
  for (let y = Math.round(bottom - (bottom - top) / 10); y <= bottom; y++)
    foot = Math.max(foot, widest(y));
  return { height: top < 0 ? 0 : (bottom - top + 1) / k, stem: stem / k, foot: foot / k };
}

/** The stanza number's `1` and `2` drawn plain, `Refrain` as it was, in `scheme` at `size`. */
async function stanzaNumber(
  d: IosDrive,
  s: ReturnType<typeof steps>,
  scheme: 'light' | 'dark',
  size: TextSize,
) {
  await contentSize(d.udid, size);
  await appearance(d.udid, scheme);
  await s.hymn(100, 'Great Is Thy Faithfulness');
  const ns = await s.all();
  const label = (name: string) =>
    ns
      .filter((n) => n.label === name && n.value !== undefined && n.rect !== undefined)
      .toSorted((a, b) => (a.rect?.height ?? 0) - (b.rect?.height ?? 0))[0]?.rect;
  const ground = hex(theme[scheme].ground);
  const one = await ink(d, label('Stanza 1'), `reader-head-${scheme}-${size}`, ground);
  const two = await ink(d, label('Stanza 2'), `reader-head-${scheme}-${size}`, ground);
  const refrain = await ink(d, label('Refrain'), `reader-head-${scheme}-${size}`, ground);
  const f = (n: number) => n.toFixed(1);
  d.report(
    `reader head: the stanza number reads as a number, 1 and 2 a sixth taller than Refrain's R, the 1's stem 2.2 pt on a foot twice as wide, Refrain as it was, ${scheme}, ${size}`,
    one.height >= 1.15 * refrain.height &&
      two.height >= 1.15 * refrain.height &&
      one.stem >= 2.2 &&
      one.foot >= 2 * one.stem &&
      refrain.height > 8 &&
      refrain.height < 10.5,
    `1: ${f(one.height)} pt tall, stem ${f(one.stem)}, foot ${f(one.foot)}; 2: ${f(two.height)} pt; Refrain's R: ${f(refrain.height)} pt`,
  );
}

export async function readerHeadChecks(d: IosDrive) {
  const s = steps(d);
  await appearance(d.udid, 'light');
  const usual = await barPlace(d, s, 'large');
  headingFree(d, await s.all(), usual.name, usual.bar);
  await press(d, s, usual.star);
  await barPlace(d, s, 'accessibility-extra-extra-extra-large');
  for (const scheme of ['light', 'dark'] as const)
    for (const size of ['large', 'extra-small'] as const) await stanzaNumber(d, s, scheme, size);
  await contentSize(d.udid, 'large');
  await appearance(d.udid, 'light');
}
