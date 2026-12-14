/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The docked bar over another hymn's page (unit one3-hy-bar-title), run by
 * `tools/ios-pilot.ts`: while a long-titled hymn plays (hymn 3, and 128, the
 * hymnal's longest title), on the next hymn's page reached by a swipe and on
 * hymn 181's reached by its link, the bar names the playing hymn inside the
 * opener's own frame, clear of the page's compact Play: the opener's frame
 * ends left of the Play's, no ink stands in the gap between them (a pixel
 * read over the bar's row), and the Play lies wholly on the screen named as
 * v2 names it, `Play hymn <n>`; at the usual text size its word reads
 * `Play <n>` and the title ends in an ellipsis (Vision), as v2's
 * `numberOfLines={1}` title does (`src/player/PlayerBar.tsx`). At the
 * largest text size the words grow uncapped, as v2's, so the opener may hold
 * little or nothing of the title and the Play's word may take two lines. In
 * light and dark. Each check prints one line, `ok` or `FAIL`.
 */

import { $ } from 'bun';

import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';

type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; rect?: Rect };
type Rgb = readonly [number, number, number];
type Line = { x: number; y: number; w: number; h: number; text: string };

const shots = Bun.env['IOS_PILOT_SHOTS'] ?? `${Bun.env['TMPDIR'] ?? '/tmp'}/ios-pilot`;

/** Vision's text recognition over a screenshot: each line found, its box in the image's pixels; on the CPU, as `one3-hy-lists.ts` reads it. */
const ocrSource = `import Foundation
import Vision
import AppKit
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let image = NSImage(contentsOf: url), let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(2) }
let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
request.usesCPUOnly = true
try VNImageRequestHandler(cgImage: cg).perform([request])
let h = Double(cg.height), w = Double(cg.width)
for o in request.results ?? [] {
  guard let t = o.topCandidates(1).first else { continue }
  let b = o.boundingBox
  print("\\(Int(b.minX * w)) \\(Int((1 - b.maxY) * h)) \\(Int(b.width * w)) \\(Int(b.height * h))\\t\\(t.string)")
}
`;

/** The playing hymns, each with its title, and the page a swipe left turns to. */
const PLAYING = [
  { number: 3, title: 'God Himself Is With Us', next: 4 },
  { number: 128, title: 'Break Forth, O Beauteous Heavenly Light', next: 129 },
] as const;
/** The hymn opened by its link over each. */
const LINKED = 181;

const SIZES = [
  ['usual', 'large'],
  ['largest', 'accessibility-extra-extra-extra-large'],
] as const;

const right = (r: Rect) => r.x + r.width;
const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const apart = (a: Rgb, b: Rgb) => Math.max(...a.map((v, i) => Math.abs(v - (b[i] ?? 0))));
const span = (r: Rect | undefined) => (r ? `${Math.round(r.x)}-${Math.round(right(r))}` : 'none');
const told = (lines: Line[]) =>
  lines.map((l) => `"${l.text}"@${Math.round(l.x)}-${Math.round(l.x + l.w)}`).join(' ') || 'none';

/** The pixels off the bar's fill, by more than 40 in a channel, over the opener's height from the opener's end (or the Play's start, if sooner) to 3 points into the Play, whose word stands 4 points in. */
const gapInk = (
  shot: { scale: number; at: (px: number, py: number) => Rgb },
  opener: Rect | undefined,
  button: Rect | undefined,
  fill: Rgb,
) => {
  if (opener === undefined || button === undefined) return -1;
  let ink = 0;
  for (let x = Math.min(right(opener), button.x) + 1; x <= button.x + 3; x += 1 / shot.scale)
    for (let y = opener.y; y <= opener.y + opener.height; y += 1 / shot.scale)
      if (apart(shot.at(x * shot.scale, y * shot.scale), fill) > 40) ink += 1;
  return ink;
};

/** Whether one of Vision's lines over the bar starts with the number and a part of `title` (a word at least) ended by an ellipsis. */
const endsCut = (lines: Line[], title: string) =>
  lines.some((line) => {
    const shown = (/^\d+\s+(.+?)(…|\.\.\.)/.exec(line.text)?.[1] ?? '').trim();
    return (
      shown.length >= (title.split(' ')[0]?.length ?? 1) &&
      title.startsWith(shown) &&
      shown.length < title.length
    );
  });

export async function barTitleChecks(d: IosDrive) {
  const { udid, drive, report, open } = d;
  await $`mkdir -p ${shots}`.quiet();
  await Bun.write(`${shots}/bar-ocr.swift`, ocrSource);
  await $`xcrun swiftc -O ${shots}/bar-ocr.swift -o ${shots}/bar-ocr`.quiet();
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const find = (ns: Node[], label: string, type?: string) =>
    ns.find((n) => n.label === label && (type === undefined || n.type === type));
  const until = async (label: string, ms: number) => {
    for (let t = 0; t < ms; t += 500) {
      const ns = await all();
      if (find(ns, label)) return ns;
      await Bun.sleep(500);
    }
    return all();
  };
  /** Vision's lines over `png` inside `band` (points), its pixels `scale` a point; a failed read is tried again, three times at most. */
  const read = async (png: string, band: Rect, scale: number): Promise<Line[]> => {
    let out = '';
    for (let tries = 1; tries <= 3; tries++) {
      const run = await $`${shots}/bar-ocr ${png}`.nothrow().quiet();
      out = run.stdout.toString();
      if (run.exitCode === 0) break;
      await Bun.sleep(1000);
    }
    return out
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [box = '', text = ''] = l.split('\t');
        const [x = 0, y = 0, w = 0, h = 0] = box.split(' ').map(Number);
        return { x: x / scale, y: y / scale, w: w / scale, h: h / scale, text };
      })
      .filter((l) => l.y + l.h / 2 >= band.y && l.y + l.h / 2 <= band.y + band.height);
  };
  let silenced = false;
  /** Hymn `n` opened by its link from a fresh home. */
  const page = async (n: number) => {
    await open();
    await $`xcrun simctl openurl ${udid} hymnal://hymns/${n}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    return until(`Play hymn ${n}`, 10000);
  };
  /** Sound on again on hymn 3's page, read back until the switch says so and then held a second for the store to keep it, three tries at most. */
  const soundOn = async () => {
    let value = find(await page(3), 'Sound')?.value ?? '';
    for (let tries = 0; tries < 3 && !/(^|, )checked$/.test(value); tries++) {
      await drive(['press', 'label="Sound"']);
      await Bun.sleep(1000);
      value = find(await all(), 'Sound')?.value ?? '';
    }
    await Bun.sleep(1000);
  };
  /** Hymn `n` opened by its link, Sound off (on again once the checks end), and played past its first second. */
  const play = async (n: number) => {
    const ns = await page(n);
    if (/(^|, )checked$/.test(find(ns, 'Sound')?.value ?? '')) {
      await drive(['press', 'label="Sound"']);
      silenced = true;
    }
    await Bun.sleep(400);
    await drive(['press', `label="Play hymn ${n}"`]);
    await until(`Pause hymn ${n}`, 10000);
    await Bun.sleep(800);
  };
  /** The bar over page `page` while `hymn` plays: its frames from the tree, its lines from the screen. */
  const look = async (
    hymn: (typeof PLAYING)[number],
    page: number,
    how: string,
    scheme: 'light' | 'dark',
    size: (typeof SIZES)[number][0],
  ) => {
    const ns = await until(`Play hymn ${page}`, 8000);
    await Bun.sleep(600);
    const name = `bar-title-${scheme}-${size}-${hymn.number}-${page}`;
    const shot = await d.screenshot(name, 402);
    const region = find(ns, 'Player', 'Other')?.rect;
    const opener = find(ns, 'Open player', 'Button')?.rect;
    const button = find(ns, `Play hymn ${page}`, 'Button')?.rect;
    const lines = region
      ? await read(`${shots}/${name}.png`, { ...region, height: 56 }, shot.scale)
      : [];
    const framed = opener !== undefined && button !== undefined && right(opener) <= button.x + 0.5;
    const whole = button !== undefined && button.x >= 0 && right(button) <= 402;
    const ink = gapInk(shot, opener, button, hex(theme[scheme].bar));
    const text = lines.map((l) => l.text).join(' ');
    const word = size !== 'usual' || new RegExp(`Play ${page}\\b`).test(text.replace(/\s+/g, ' '));
    const ellipsis = size !== 'usual' || endsCut(lines, hymn.title);
    report(
      `bar title: ${hymn.number} playing, page ${page} by ${how}: the title inside the opener, clear of Play ${page}${size === 'usual' ? ', cut with an ellipsis' : ''}, ${scheme}, ${size} text`,
      framed && whole && ink === 0 && word && ellipsis,
      `opener ${span(opener)} Play hymn ${page} ${span(button)}; ink pixels in the gap ${ink}; lines ${told(lines)}`,
    );
  };
  for (const [size, content] of SIZES)
    for (const scheme of ['light', 'dark'] as const) {
      await $`xcrun simctl ui ${udid} content_size ${content}`.quiet();
      await $`xcrun simctl ui ${udid} appearance ${scheme}`.quiet();
      for (const hymn of PLAYING) {
        await play(hymn.number);
        await drive(['gesture', 'pan', '300', '500', '-250', '0', '300']);
        await Bun.sleep(2200);
        await look(hymn, hymn.next, 'a swipe', scheme, size);
        await $`xcrun simctl openurl ${udid} hymnal://hymns/${LINKED}`.nothrow().quiet();
        await Bun.sleep(1200);
        await drive(['alert', 'accept']);
        await look(hymn, LINKED, 'its link', scheme, size);
        await drive(['press', `label="Pause hymn ${hymn.number}"`]);
      }
    }
  await $`xcrun simctl ui ${udid} content_size large`.nothrow().quiet();
  await $`xcrun simctl ui ${udid} appearance light`.nothrow().quiet();
  if (silenced) await soundOn();
}
