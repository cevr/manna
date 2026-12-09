/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive, a host boundary: it drives the pilot on its simulator through simctl and agent-device one step after another and reads its screenshots, as tools/ios-pilot.ts does. */

/**
 * The simulator checks of the One 3 unit one3-hy-lists, run by
 * `tools/ios-pilot.ts` on its simulator: what a v2 phone reader sees of the
 * home list (`src/home/Home.native.tsx`, `src/reader/HymnList.native.tsx`).
 * The tabs and the one kept, the Lists tab's empty state and its groups, the
 * Recent shelf and the Recent screen with their stack titles and back
 * labels, Recent written as a hymn opens, a favourite's star, the pinned
 * topic and the pinned tab row read from the screen (Vision's text
 * recognition, `ocr.swift` below), a group's heading, the pinch and
 * `Done` in and out of `All at once` and a tile's pick, the number rail's
 * drag and bubble, the list's place kept across a push and a search, the
 * hymn's title in the header as the push starts, and the list's end clear
 * of the home indicator. The reader's lists are set in the app's own store
 * (`one-kv-hymnal.sqlite`, the simulator's copy) while the app is closed.
 * Each check prints `ok` or `FAIL` through `report`.
 */

import { $ } from 'bun';

type Node = {
  index?: number;
  parentIndex?: number;
  value?: string;
  type?: string;
  label?: string;
  identifier?: string;
  selected?: boolean;
  rect?: { x: number; y: number; width: number; height: number };
};

export interface ListsSim {
  readonly udid: string;
  readonly drive: (args: Array<string>) => Promise<string>;
  readonly report: (name: string, ok: boolean, seen: string) => void;
  readonly shots: string;
}

const app = 'im.cvr.hymnal.one3';
const hymnal = new URL('../..', import.meta.url).pathname;

/** Vision's text recognition over a screenshot: each line found, its box in the image's pixels. */
const ocrSource = `import Foundation
import Vision
import AppKit
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let image = NSImage(contentsOf: url), let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(2) }
let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
try VNImageRequestHandler(cgImage: cg).perform([request])
let h = Double(cg.height), w = Double(cg.width)
for o in request.results ?? [] {
  guard let t = o.topCandidates(1).first else { continue }
  let b = o.boundingBox
  print("\\(Int(b.minX * w)) \\(Int((1 - b.maxY) * h)) \\(Int(b.width * w)) \\(Int(b.height * h))\\t\\(t.string)")
}
`;

type Line = { x: number; y: number; w: number; h: number; text: string };

/** The generated hymnal's hymns, each with its number, title and topic. */
const loadHymnal = (): Promise<{
  default: Array<{ number: number; title: string; topic: string }>;
}> => import(`${hymnal}.one-hymnal/hymnal.js`);

/** The drive's helpers over one simulator: its screen read through snapshots and Vision, its store, its gestures. */
async function kitOf({ udid, drive, report, shots }: ListsSim) {
  const sections = (await loadHymnal()).default;
  const topicOf = (n: number) => sections.find((h) => h.number === n)?.topic ?? '';
  await Bun.write(`${shots}/ocr.swift`, ocrSource);
  await $`xcrun swiftc -O ${shots}/ocr.swift -o ${shots}/ocr`.quiet();

  const raw = async (): Promise<Array<Node>> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const shot = async (name: string) => {
    const png = `${shots}/lists-${name}.png`;
    await $`xcrun simctl io ${udid} screenshot ${png}`.quiet();
    return png;
  };
  /** The lines Vision reads between `top` and `bottom` points down the screen (3 pixels a point). */
  const read = async (png: string, top: number, bottom: number): Promise<Array<Line>> =>
    (await $`${shots}/ocr ${png}`.quiet()).stdout
      .toString()
      .trim()
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [box = '', text = ''] = l.split('\t');
        const [x = 0, y = 0, w = 0, h = 0] = box.split(' ').map(Number);
        return { x: x / 3, y: y / 3, w: w / 3, h: h / 3, text };
      })
      .filter((l) => l.y + l.h / 2 >= top && l.y + l.h / 2 <= bottom);
  const find = (all: Array<Node>, label: string) => all.find((n) => n.label === label);
  /** What a screen shows, as one line: each named node and where it stands. */
  const face = (nodes: Array<Node>) =>
    nodes
      .map((n) => `${n.label ?? ''}${n.selected ? '*' : ''}@${Math.round(n.rect?.y ?? 0)}`)
      .join('|');
  /** The screen once two snapshots 400 ms apart agree: rows a list inserts or moves have come to rest. */
  const steady = async () => {
    let now = await raw();
    for (let tries = 0; tries < 10; tries++) {
      await Bun.sleep(400);
      const next = await raw();
      if (face(next) === face(now)) return next;
      now = next;
    }
    return now;
  };
  /** Presses the node named `label` at its middle, and once more if the screen has not changed (a press lost while the app settles). */
  const tap = async (label: string) => {
    const before = await steady();
    const node = find(before, label);
    if (!node?.rect) return `no ${label}`;
    const r = node.rect;
    const at = [String(Math.round(r.x + r.width / 2)), String(Math.round(r.y + r.height / 2))];
    await drive(['press', ...at]);
    if (face(await steady()) !== face(before)) return 'pressed';
    return drive(['press', ...at]);
  };
  const close = async () => {
    await drive(['close']);
    await $`xcrun simctl terminate ${udid} ${app}`.nothrow().quiet();
  };
  /** Sets the app's store to `values` alone, every other key back to its default, while the app is closed. */
  const store = async (values: Record<string, string>) => {
    await close();
    const dir = (await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout
      .toString()
      .trim();
    const db = `${dir}/Library/one-kv-hymnal.sqlite`;
    const sql = Object.entries(values)
      .map(([k, v]) => `INSERT OR REPLACE INTO one_kv (key, value) VALUES ('${k}', '${v}');`)
      .join(' ');
    await $`sqlite3 ${db} ${`CREATE TABLE IF NOT EXISTS one_kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL); DELETE FROM one_kv; ${sql}`}`.quiet();
  };
  const open = async () => {
    await drive(['open', app, '--relaunch']);
    await drive(['wait', 'text', 'Praise to the Lord', '20000']);
    await Bun.sleep(900);
  };
  /** The screen recorded while `act` runs, as one PNG a frame at 30 frames a second. */
  const recorded = async (name: string, act: () => Promise<void>) => {
    const dir = `${shots}/lists-${name}-${Date.now()}`;
    await $`mkdir -p ${dir}`.quiet();
    const video = `${dir}.mp4`;
    const recorder = Bun.spawn(
      ['xcrun', 'simctl', 'io', udid, 'recordVideo', '--codec', 'h264', '--force', video],
      { stdout: 'ignore', stderr: 'ignore' },
    );
    await Bun.sleep(2000);
    await act();
    recorder.kill('SIGINT');
    await recorder.exited;
    await $`ffmpeg -loglevel error -y -i ${video} -vf fps=30 ${dir}/f%03d.png`.quiet();
    return [...new Bun.Glob('f*.png').scanSync(dir)].sort().map((f) => `${dir}/${f}`);
  };
  const back = async () => {
    const all = await raw();
    const button = all.find(
      (n) => n.type === 'Button' && (n.rect?.y ?? 999) < 120 && (n.rect?.x ?? 999) < 120,
    );
    if (button?.rect)
      await drive([
        'press',
        String(Math.round(button.rect.x + 20)),
        String(Math.round(button.rect.y + button.rect.height / 2)),
      ]);
    await Bun.sleep(900);
    return button?.label ?? 'none';
  };
  const tabs = (all: Array<Node>) =>
    all
      .filter(
        (n) =>
          ['Sections', 'Lists', 'Topics', 'Metres', 'Scripture'].includes(n.label ?? '') &&
          n.type === 'Button',
      )
      .map((n) => `${n.label}${n.selected ? '*' : ''}@${Math.round(n.rect?.y ?? 0)}`);
  const listTop = (all: Array<Node>) => (find(all, 'Sections')?.rect?.y ?? 195) - 8;
  const rows = (all: Array<Node>) =>
    all.filter(
      (n) => n.type === 'Link' && /^\d+, /.test(n.label ?? '') && (n.rect?.height ?? 0) > 0,
    );
  const firstRow = (all: Array<Node>, below: number) =>
    rows(all).find((n) => (n.rect?.y ?? 0) >= below - 1);
  const pan = (x: number, y: number, dy: number, ms = 300) =>
    drive(['gesture', 'pan', String(x), String(y), '0', String(dy), String(ms)]);
  return {
    udid,
    drive,
    report,
    sections,
    topicOf,
    raw,
    shot,
    read,
    find,
    tap,
    close,
    store,
    open,
    recorded,
    back,
    tabs,
    listTop,
    rows,
    firstRow,
    pan,
  };
}

type Kit = Awaited<ReturnType<typeof kitOf>>;

async function emptyLists(kit: Kit) {
  const { report, raw, find, tap, store, open, tabs } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  let all = await raw();
  report(
    'lists: the tabs under the title, Sections in use',
    tabs(all).join(' ').startsWith('Sections*') && tabs(all).length === 5,
    tabs(all).join(' '),
  );
  report(
    'lists: no Recent shelf while Recent keeps nothing',
    find(all, 'Recent, see all') === undefined && find(all, 'Adoration and Praise') !== undefined,
    `shelf=${find(all, 'Recent, see all') ? 'shown' : 'none'} first topic=${find(all, 'Adoration and Praise')?.label ?? 'none'}`,
  );
  await tap('Lists');
  await Bun.sleep(900);
  all = await raw();
  report(
    "lists: the Lists tab with no list says v2's empty text",
    tabs(all).some((t) => t.startsWith('Lists*')) &&
      all.some((n) => (n.label ?? '').includes('No hymns here yet.')),
    `${tabs(all).join(' ')} | ${
      all
        .filter((n) => (n.label ?? '').startsWith('No hymns'))
        .map((n) => n.label)
        .join(',') || 'no empty text'
    }`,
  );
  await tap('Sections');
  await Bun.sleep(600);
}

async function favouritesAndShelf(kit: Kit) {
  const { report, raw, shot, read, find, tap, store, open, back, rows } = kit;
  let all: Array<Node> = [];
  await store({ 'lists.favourites': '[5,100]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  all = await raw();
  const five = find(all, '5, All My Hope On God Is Founded, favourite');
  const starShot = await shot('star');
  const starLine = five?.rect
    ? await read(starShot, five.rect.y, five.rect.y + five.rect.height)
    : [];
  report(
    "lists: a favourite's row is named favourite and ends with a star after its title",
    five !== undefined &&
      starLine.some((l) => /Founded\s*[★*☆](\s|$)/.test(l.text)) &&
      find(all, '4, Praise My Soul the King of Heaven') !== undefined,
    `row=${five?.label ?? 'none'} read=${starLine.map((l) => l.text).join(' | ')}`,
  );

  let pushedFromHome = '';
  for (const label of [
    '1, Praise to the Lord',
    '2, All Creatures of Our God and King',
    '3, God Himself Is With Us',
    '5, All My Hope On God Is Founded, favourite',
    '6, O Worship the Lord',
  ]) {
    await tap(label);
    await Bun.sleep(1100);
    pushedFromHome = await back();
  }
  all = await raw();
  const shelf = find(all, 'Recent, see all');
  const shelfRows = rows(all)
    .filter(
      (n) =>
        (n.rect?.y ?? 0) > (shelf?.rect?.y ?? 9999) &&
        (n.rect?.y ?? 0) < (find(all, 'Adoration and Praise')?.rect?.y ?? 0),
    )
    .map((n) => n.label?.split(',')[0]);
  report(
    'lists: a hymn opened goes first in Recent; the shelf shows its latest five under a See all header',
    shelf !== undefined && shelfRows.join(' ') === '6 5 3 2 1',
    `shelf=${shelf?.label ?? 'none'} rows=${shelfRows.join(' ')}`,
  );
  report(
    'lists: a hymn pushed from home shows the back label Hymns',
    pushedFromHome === 'Hymns',
    `back=${pushedFromHome}`,
  );

  await tap('Lists');
  await Bun.sleep(900);
  all = await raw();
}

async function listsTabAndTabs(kit: Kit) {
  const { drive, report, raw, shot, read, find, tap, listTop, firstRow } = kit;
  let all = await raw();
  const heads = all
    .filter((n) => n.label === 'Favourites' || n.label === 'Recent')
    .map((n) => `${n.label}@${Math.round(n.rect?.y ?? 0)}`);
  report(
    'lists: the Lists tab names Favourites then Recent',
    heads.length >= 2 &&
      heads[0]?.startsWith('Favourites') === true &&
      heads[1]?.startsWith('Recent') === true,
    heads.join(' '),
  );
  await tap('Favourites');
  await Bun.sleep(900);
  all = await raw();
  report(
    "lists: a group's heading opens All at once, a tile per group named with its count",
    find(all, 'Lists, all at once') !== undefined &&
      find(all, 'Favourites, 2 hymns') !== undefined &&
      find(all, 'Recent, 5 hymns') !== undefined,
    all
      .filter((n) => /all at once|hymns?$/.test(n.label ?? ''))
      .map((n) => n.label)
      .join(' | '),
  );
  await tap('Done');
  await Bun.sleep(900);
  await tap('Sections');
  await Bun.sleep(900);
  all = await raw();
  const listBox = all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect;
  await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((listBox?.y ?? 300) + 250))]);
  await Bun.sleep(900);
  const trinity = (await raw()).find((n) => /^Trinity, \d+ hymns$/.test(n.label ?? ''));
  await tap(trinity?.label ?? 'Trinity');
  await Bun.sleep(1200);
  all = await raw();
  const top = listTop(all);
  const pinnedRead = await read(await shot('tile-picked'), top, top + 36);
  report(
    "lists: a tile's pick closes All at once with its group's first row at the list's top under its pinned topic",
    trinity !== undefined &&
      find(all, 'Sections, all at once') === undefined &&
      firstRow(all, top + 30)?.label?.startsWith('70,') === true &&
      pinnedRead.some((l) => l.text === 'Trinity'),
    `tile=${trinity?.label ?? 'none'} first row=${firstRow(all, top + 30)?.label ?? 'none'} top band=${pinnedRead.map((l) => l.text).join(' | ')}`,
  );
  await tap('Sections');
  await Bun.sleep(900);

  await tap('Sections');
  await Bun.sleep(900);
}

async function otherTabs(kit: Kit) {
  const { report, raw, find, tap, tabs, store, open } = kit;
  await store({
    'lists.favourites': '[5,100]',
    'lists.recent': '[6,5,3,2,1]',
    'home.tab': '"Sections"',
  });
  await open();
  let all: Array<Node> = [];
  for (const [name, heading, first] of [
    ['Topics', 'ADORATION AND PRAISE', '2, All Creatures of Our God and King'],
    ['Metres', 'S. M.', '15, My Maker and My King'],
    ['Scripture', 'Genesis', '17, Lord of All Being, Throned Afar'],
  ] as const) {
    await tap(name);
    await Bun.sleep(900);
    all = await raw();
    const head = find(all, heading);
    const row = find(all, first);
    report(
      `lists: the ${name} tab groups the hymns, its first group ${heading} first`,
      tabs(all).some((t) => t.startsWith(`${name}*`)) &&
        head?.rect !== undefined &&
        row?.rect !== undefined &&
        row.rect.y > head.rect.y,
      `${tabs(all).join(' ')} | heading=${head?.label ?? 'none'} first row=${row?.label ?? 'none'}`,
    );
  }
  await tap('Sections');
  await Bun.sleep(900);
}

async function recentScreen(kit: Kit) {
  const { report, raw, read, find, tap, open, recorded, back, tabs, rows } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  report(
    'lists: the tab in use is kept across launches',
    tabs(all).some((t) => t.startsWith('Sections*')),
    tabs(all).join(' '),
  );
  await tap('Recent, see all');
  await Bun.sleep(1200);
  all = await raw();
  const bar = all
    .filter((n) => (n.rect?.y ?? 999) < 120 && n.type === 'StaticText')
    .map((n) => n.label);
  const recentRows = rows(all).map((n) => n.label?.split(',')[0]);
  report(
    'lists: See all opens Recent, titled Recent, every hymn it keeps, the latest first, a favourite starred',
    bar.includes('Recent') &&
      recentRows.join(' ') === '6 5 3 2 1' &&
      find(all, '5, All My Hope On God Is Founded, favourite') !== undefined,
    `title=${bar.join(',')} rows=${recentRows.join(' ')}`,
  );
  const row3 = find(all, '3, God Himself Is With Us');
  const frames = await recorded('push', async () => {
    if (row3?.rect) await tap(row3.label ?? '');
    await Bun.sleep(1500);
  });
  const headerOf = async (png: string) => (await read(png, 50, 140)).map((l) => l.text).join(' | ');
  const resting = frames[0] ? await headerOf(frames[0]) : 'no frames';
  const rest = new Set(resting.split(' | '));
  /** The first frame whose header reads a line of three letters or more the resting header lacks: the push's first frame (a stray letter Vision reads is no line). */
  let firstPushed = 'none';
  for (const frame of frames) {
    const header = await headerOf(frame);
    if (!header.split(' | ').some((line) => line.length >= 3 && !rest.has(line))) continue;
    firstPushed = header;
    break;
  }
  const fromRecent = await back();
  report(
    "lists: the hymn's title is in the header on the push's first frame",
    firstPushed.includes('God Himself'),
    `${frames.length} frames, header at rest=${resting} first pushed=${firstPushed}`,
  );
  report(
    'lists: a hymn pushed from Recent shows the back label Recent',
    fromRecent === 'Recent',
    `back=${fromRecent}`,
  );
  await back();
}

async function deepList(kit: Kit) {
  const { report, sections, topicOf, raw, shot, read, open, tabs, listTop, rows, pan } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  const start = listTop(all);
  await pan(200, 700, -500, 250);
  await pan(200, 700, -500, 250);
  await pan(200, 700, -500, 250);
  await Bun.sleep(1200);
  /** The row under the middle of the pinned topic's band, if a row, not a heading, is there. */
  const beneath = (nodes: Array<Node>) =>
    rows(nodes).find(
      (n) =>
        (n.rect?.y ?? 0) <= start + 18 && (n.rect?.y ?? 0) + (n.rect?.height ?? 0) > start + 18,
    );
  all = await raw();
  const topics = new Set(sections.map((h) => h.topic));
  /** A band mid-push (the next topic's heading taking the pinned one's place) reads no whole topic: the list moves on a little. */
  const settled = async () => {
    const band = await read(await shot('deep'), start, start + 36);
    return beneath(all) !== undefined && band.length === 1 && topics.has(band[0]?.text ?? '');
  };
  for (let tries = 0; tries < 3 && !(await settled()); tries++) {
    await pan(200, 700, -150, 250);
    await Bun.sleep(900);
    all = await raw();
  }
  const deep = await shot('deep');
  const under = beneath(all);
  const band = await read(deep, start, start + 36);
  report(
    "lists: the topic of the hymns under the list's top is pinned there",
    under !== undefined && band.some((l) => l.text === topicOf(Number(under.label?.split(',')[0]))),
    `row beneath=${under?.label ?? 'none'} topic=${topicOf(Number(under?.label?.split(',')[0]))} band=${band.map((l) => l.text).join(' | ')}`,
  );
  report(
    'lists: deep in the list the tab row is hidden while scrolling down',
    tabs(all).length === 0,
    tabs(all).join(' ') || 'no tabs in reach',
  );
  await pan(200, 500, 60, 400);
  await Bun.sleep(900);
  all = await raw();
  const up = await read(await shot('pinned-tabs'), start, start + 48);
  report(
    'lists: an upward scroll deep in the list pins the tab row over its top',
    tabs(all).length === 5 && up.some((l) => l.text.includes('Sections')),
    `${tabs(all).join(' ')} | band=${up.map((l) => l.text).join(' | ')}`,
  );
  await pan(200, 500, -60, 400);
  await Bun.sleep(900);
  all = await raw();
  report(
    'lists: a downward scroll sends the pinned tab row away',
    tabs(all).length === 0,
    tabs(all).join(' ') || 'no tabs in reach',
  );

  return start;
}

async function keptPlace(kit: Kit, start: number) {
  const { drive, report, raw, tap, back, firstRow } = kit;
  let all = await raw();
  const kept = firstRow(all, start + 36);
  if (kept?.rect) await tap(kept.label ?? '');
  await Bun.sleep(1200);
  await back();
  all = await raw();
  const after = firstRow(all, start + 36);
  report(
    "lists: the list keeps its place across a hymn's push and back while the hymn joins Recent",
    kept !== undefined && after?.label === kept.label,
    `before=${kept?.label ?? 'none'} after=${after?.label ?? 'none'}`,
  );
  const field = all.find((n) => n.type === 'TextField');
  if (field?.rect)
    await drive([
      'press',
      String(Math.round(field.rect.x + 40)),
      String(Math.round(field.rect.y + field.rect.height / 2)),
    ]);
  await drive(['type', 'zz']);
  await Bun.sleep(900);
  const searching = await raw();
  await drive([
    'fill',
    '@' + ((await drive(['snapshot', '-i'])).match(/@(e\d+) \[text-field\]/)?.[1] ?? 'e7'),
    '',
  ]);
  await drive(['keyboard', 'dismiss']);
  await Bun.sleep(900);
  all = await raw();
  report(
    'lists: a search shows over the list, and clearing it shows the list where it was',
    searching.some((n) => (n.label ?? '').startsWith('No hymn matches')) &&
      firstRow(all, start + 36)?.label === kept?.label,
    `search=${
      searching
        .filter((n) => (n.label ?? '').startsWith('No hymn'))
        .map((n) => n.label)
        .join(',') || 'none'
    } after=${firstRow(all, start + 36)?.label ?? 'none'}`,
  );
}

async function railAndEnd(kit: Kit) {
  const { drive, report, raw, open, listTop, rows, firstRow } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  const rail = all.find((n) => n.identifier === 'rail')?.rect;
  report(
    'lists: the Sections list has the number rail at its right edge, its rows ending before it',
    rail !== undefined &&
      Math.round(rail.width) === 44 &&
      Math.round(rail.x + rail.width) === 402 &&
      rows(all).every((n) => Math.round((n.rect?.x ?? 0) + (n.rect?.width ?? 0)) <= 358),
    `rail=${JSON.stringify(rail)} row ends=${[...new Set(rows(all).map((n) => Math.round((n.rect?.x ?? 0) + (n.rect?.width ?? 0))))].join(',')}`,
  );
  if (rail) {
    await drive([
      'gesture',
      'pan',
      '380',
      String(Math.round(rail.y + 10)),
      '0',
      String(Math.round(rail.height - 30)),
      '1500',
    ]);
    await Bun.sleep(900);
  }
  all = await raw();
  const end = firstRow(all, listTop(all) + 36);
  report(
    'lists: a drag down the rail takes the list to the hymns near the end',
    Number(end?.label?.split(',')[0] ?? 0) > 600,
    `first row=${end?.label ?? 'none'}`,
  );
  for (
    let flings = 0;
    flings < 8 &&
    !rows(all).some(
      (n) => n.label?.startsWith('695,') && (n.rect?.y ?? 9999) + (n.rect?.height ?? 0) < 874,
    );
    flings++
  ) {
    await drive(['gesture', 'fling', 'up', '200', '600', '500']);
    await Bun.sleep(1500);
    all = await raw();
  }
  await Bun.sleep(1500);
  all = await raw();
  const last = rows(all).find((n) => n.label?.startsWith('695,'));
  report(
    "lists: at the list's end the last row keeps 32 points over the home indicator's inset",
    last?.rect !== undefined && Math.abs(last.rect.y + last.rect.height - (874 - 34 - 32)) <= 2,
    `last=${last?.label ?? 'none'} bottom=${last?.rect ? Math.round(last.rect.y + last.rect.height) : 'none'}`,
  );
}

async function zoom(kit: Kit) {
  const { udid, drive, report, raw, find, tap, open } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  const list = all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect;
  await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((list?.y ?? 300) + 250))]);
  await Bun.sleep(900);
  all = await raw();
  const zoomed =
    find(all, 'Sections, all at once') !== undefined &&
    all.some((n) => /^Adoration and Praise, \d+ hymns$/.test(n.label ?? ''));
  await drive(['gesture', 'pinch', '2', '200', '500']);
  await Bun.sleep(900);
  const unzoomed = find(await raw(), 'Sections, all at once') === undefined;
  report(
    'lists: a pinch in opens All at once, a pinch out closes it',
    zoomed && unzoomed,
    `in=${zoomed} out=${unzoomed}`,
  );
  await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((list?.y ?? 300) + 250))]);
  await Bun.sleep(900);
  await tap('Done');
  await Bun.sleep(900);
  report(
    'lists: Done closes All at once',
    find(await raw(), 'Sections, all at once') === undefined,
    'tapped Done',
  );

  await $`xcrun simctl ui ${udid} content_size accessibility-extra-extra-extra-large`.quiet();
}

async function textSize(kit: Kit) {
  const { udid, report, raw, find, store, open } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  const bigRow = find(all, '1, Praise to the Lord')?.rect;
  const bigTabs = find(all, 'Sections')?.rect;
  report(
    'lists: rows and tabs grow with the text size',
    (bigRow?.height ?? 0) > 80 && (bigTabs?.height ?? 0) > 50,
    `row=${Math.round(bigRow?.height ?? 0)} tab=${Math.round(bigTabs?.height ?? 0)}`,
  );
  await $`xcrun simctl ui ${udid} content_size large`.quiet();
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
}

export async function iosListsSteps(sim: ListsSim) {
  const kit = await kitOf(sim);
  await $`xcrun simctl ui ${sim.udid} content_size large`.quiet();
  await $`xcrun simctl ui ${sim.udid} appearance light`.quiet();
  await emptyLists(kit);
  await favouritesAndShelf(kit);
  await listsTabAndTabs(kit);
  await otherTabs(kit);
  await recentScreen(kit);
  const start = await deepList(kit);
  await keptPlace(kit, start);
  await railAndEnd(kit);
  await zoom(kit);
  await textSize(kit);
}
