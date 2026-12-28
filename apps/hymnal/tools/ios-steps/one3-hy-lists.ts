/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive, a host boundary: it drives the pilot on its simulator through simctl and agent-device one step after another and reads its screenshots, as tools/ios-pilot.ts does. */

/**
 * The simulator checks of the One 3 unit one3-hy-lists, run by
 * `tools/ios-pilot.ts` on its simulator: what a v2 phone reader sees of the
 * home list (`src/home/Home.native.tsx`, `src/reader/HymnList.native.tsx`).
 * The tabs and the one kept, the Lists tab's empty state and its groups, the
 * Recent shelf and the Recent screen with their stack titles and back
 * labels, Recent written as a hymn opens, a favourite's star, the pinned
 * topic and the pinned tab row read from the screen (Vision's text
 * recognition, `tools/ios-words.ts`), a group's heading, the pinch and
 * `Done` in and out of `All at once` and a tile's pick, the number rail's
 * drag and bubble, the list's place kept across a push and a search, the
 * hymn's title in the header as the push starts, the list's end clear
 * of the home indicator, all five tabs back at a touch after a tile's pick,
 * Recent's place kept, and, filmed, a scroll of the whole list on time, a
 * hymn's page in soon after its row is let go, and the zoom in v2's times. The reader's lists are set in the app's own store
 * (`one-kv-hymnal.sqlite`, the simulator's copy) while the app is closed.
 * Each check prints `ok` or `FAIL` through `report`.
 */

import { contentSize, appearance, reduceMotion, terminated } from '../ios-sim';
import { app } from '../ios-touch';
import { storeSet, stored as storeValue } from '../ios-store';
import { shotTo, asBitmap, partOf } from '../ios-pictures';
import { type Bitmap, bitmap } from '../ios-bitmap';
import { describePoint } from '../ios-describe';
import { filmed } from '../ios-film';
import { removed } from '../ios-files';
import { shareOf } from '../../app-one3/dials/film';
import { tileTimes } from '../../src/home/tile-times';
import { theme } from '../../src/theme';
import { wordReader } from '../ios-words';
import { everyTake } from '../ios-takes';
import { DRIFT_MS, drifted, onTitle } from './press';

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

const hymnal = new URL('../..', import.meta.url).pathname;

type Line = { x: number; y: number; w: number; h: number; text: string };

/** The generated hymnal's hymns, each with its number, title and topic, read as the data the file exports. */
const loadHymnal = async (): Promise<Array<{ number: number; title: string; topic: string }>> => {
  const file = await Bun.file(`${hymnal}.one-hymnal/hymnal.js`).text();
  return JSON.parse(file.replace(/^export default /, '').replace(/;\s*$/, ''));
};

/** The drive's helpers over one simulator: its screen read through snapshots and Vision, its store, its gestures. */
async function kitOf({ udid, drive, report, shots }: ListsSim) {
  const sections = await loadHymnal();
  const topicOf = (n: number) => sections.find((h) => h.number === n)?.topic ?? '';
  const words = await wordReader();

  const raw = async (): Promise<Array<Node>> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const shot = async (name: string) => {
    const png = `${shots}/lists-${name}.png`;
    await shotTo(udid, png);
    return png;
  };
  /** The lines Vision reads between `top` and `bottom` points down the screen (3 pixels a point). */
  const read = async (png: string, top: number, bottom: number): Promise<Array<Line>> =>
    (await words(png))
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
  /** Presses the node named `label` as a finger does (`press.ts`), the one on the screen where the list holds another scrolled off it, a hymn's row on its title's text and anything else at its middle, and once more if the screen has not changed (a press lost while the app settles). */
  const tap = async (label: string) => {
    const before = await steady();
    const node =
      before.find((n) => n.label === label && (n.rect?.y ?? -1) >= 0) ?? find(before, label);
    if (!node?.rect) return `no ${label}`;
    const r = node.rect;
    const [x, y] = /^\d+, /.test(label) ? onTitle(r) : onTitle(r, r.width);
    await drifted(drive, x, y);
    if (face(await steady()) !== face(before)) return 'pressed';
    return drifted(drive, x, y);
  };
  const close = async () => {
    await drive(['close']);
    await terminated(udid);
  };
  /** Sets the app's store to `values` alone, every other key back to its default, while the app is closed. */
  const store = async (values: Record<string, string>) => {
    await close();
    await storeSet(udid, values, true);
  };
  const open = async () => {
    await drive(['open', app, '--relaunch']);
    await drive(['wait', 'text', 'Praise to the Lord', '20000']);
    await Bun.sleep(900);
  };
  /** The screen recorded while `act` runs, as one PNG a frame at 30 frames a second. */
  const recorded = async (name: string, act: () => Promise<void>) =>
    filmed(
      { udid, name: `lists-${name}`, filter: 'fps=30', lead: 2000, type: 'png', kept: true },
      act,
      0,
      async (path) => path,
    );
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
          (n.type === 'Button' || n.type === 'Other'),
      )
      .map((n) => `${n.label}${n.selected ? '*' : ''}@${Math.round(n.rect?.y ?? 0)}`);
  /** The list's own top on screen: its scroll's, under the search field. */
  const listTop = (all: Array<Node>) =>
    all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect?.y ?? 122.67;
  /** A screenshot's colour at a point, through sips' BMP (3 pixels a point). */
  const pixel = async (png: string, x: number, y: number) => {
    const bmp = png.replace(/\.png$/, '.bmp');
    await asBitmap(png, bmp);
    const b = Buffer.from(await Bun.file(bmp).arrayBuffer());
    const offset = b.readUInt32LE(10);
    const width = b.readInt32LE(18);
    const rawHeight = b.readInt32LE(22);
    const height = Math.abs(rawHeight);
    const bpp = b.readUInt16LE(28) / 8;
    const stride = Math.ceil((width * bpp) / 4) * 4;
    const px = Math.round(x * 3);
    const py = Math.round(y * 3);
    const row = (rawHeight > 0 && height - 1 - py) || py;
    const i = offset + row * stride + px * bpp;
    return [b[i + 2] ?? 0, b[i + 1] ?? 0, b[i] ?? 0] as const;
  };
  /** The heading nodes One reports, each with its level as its value. */
  const headings = (all: Array<Node>, level: string) =>
    all.filter((n) => n.value === level && n.type === 'Other' && (n.label ?? '') !== '');
  /** The app's store value for `key`, read from the simulator's copy. */
  const stored = async (key: string) => storeValue(udid, key);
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
    pixel,
    headings,
    stored,
    rows,
    firstRow,
    pan,
  };
}

type Kit = Awaited<ReturnType<typeof kitOf>>;

const hex = (c: string): readonly [number, number, number] => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: ReadonlyArray<number>, b: ReadonlyArray<number>) =>
  a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 6);

/** The title scrolls with the list, the tabs under it, read while the tab row still stands below the status bar. */
async function titleScrolls(kit: Kit) {
  const { report, raw, find, store, open, pan } = kit;
  const none = { x: 0, y: 0, width: 0, height: 0 };
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  const actions = await kit.drive(['snapshot', '--actions']);
  report(
    "lists: VoiceOver's actions on the title Hymns hold All at once",
    /"Hymns" actions: \["All at once"\]/.test(actions),
    actions
      .split('\n')
      .find((l) => l.includes('"Hymns"'))
      ?.trim() ?? 'no title',
  );
  let all = await raw();
  const title = find(all, 'Hymns')?.rect ?? none;
  const sections = find(all, 'Sections')?.rect ?? none;
  await pan(200, 650, -100, 600);
  await Bun.sleep(1200);
  all = await raw();
  const titleAfter = find(all, 'Hymns')?.rect ?? none;
  const moved = title.y - titleAfter.y;
  const tabsMoved = sections.y - (find(all, 'Sections')?.rect ?? none).y;
  report(
    "lists: the title Hymns stands over the tabs in the list's top and scrolls with its rows",
    title.height > 0 &&
      title.y < sections.y &&
      Math.abs(title.x - 16) <= 1 &&
      moved > 60 &&
      Math.abs(moved - tabsMoved) <= 2,
    `title y ${Math.round(title.y)} -> ${Math.round(titleAfter.y)} x ${Math.round(title.x)} tabs moved ${Math.round(tabsMoved)}`,
  );
  await pan(200, 400, 300, 400);
  await Bun.sleep(1200);
}

/** A tab is a button named by its tab, the chosen one selected on the selected fill. */
async function tabFills(kit: Kit) {
  const { report, raw, find, tabs, shot, pixel } = kit;
  const all = await raw();
  const png = await shot('tabs');
  const ground = hex(theme.light.ground);
  const selected = hex(theme.light.selected);
  const chosen = find(all, 'Sections')?.rect;
  const other = find(all, 'Topics')?.rect;
  const chosenFill = chosen
    ? await pixel(png, chosen.x + 6, chosen.y + chosen.height / 2)
    : [0, 0, 0];
  const otherFill = other ? await pixel(png, other.x + 4, other.y + other.height / 2) : [0, 0, 0];
  report(
    'lists: each tab is a button named by its tab, the one in use selected on the selected fill, the others on the ground',
    tabs(all).join(' ').startsWith('Sections*@') &&
      all.filter((n) => n.type === 'Button' && tabs([n]).length === 1).length === 5 &&
      tabs(all).filter((t) => t.includes('*')).length === 1 &&
      near(chosenFill, selected) &&
      near(otherFill, ground),
    `${tabs(all).join(' ')} chosen fill ${chosenFill.join(',')} other ${otherFill.join(',')}`,
  );
}

/** The Lists tab empty zooms out to an empty All at once; Recent with nothing says so. */
async function emptyZoom(kit: Kit) {
  const { drive, report, raw, find, tap, headings } = kit;
  let all: Array<Node> = [];
  await tap('Lists');
  await Bun.sleep(900);
  all = await raw();
  const list = all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect;
  await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((list?.y ?? 300) + 300))]);
  await Bun.sleep(1200);
  all = await raw();
  const done = find(all, 'Done');
  report(
    "lists: All at once over an empty tab: its heading, a Done button, and v2's empty text",
    headings(all, '2').some((n) => n.label === 'Lists, all at once') &&
      done?.type === 'Button' &&
      all.some((n) => n.label === 'No hymns here yet.'),
    `headings=${headings(all, '2')
      .map((n) => n.label)
      .join(
        ',',
      )} done=${done?.type ?? 'none'} empty=${all.some((n) => n.label === 'No hymns here yet.')}`,
  );
  await tap('Done');
  await Bun.sleep(900);
  await tap('Sections');
  await Bun.sleep(600);
  await drive(['open', 'hymnal://recent']);
  await Bun.sleep(2000);
  all = await raw();
  report(
    "lists: Recent keeping nothing says v2's empty text under its title",
    all.some((n) => n.label === 'The hymns you open show here.') &&
      all.some((n) => n.label === 'Recent' && (n.rect?.y ?? 999) < 120),
    all
      .filter((n) => n.label === 'Recent' || (n.label ?? '').startsWith('The hymns'))
      .map((n) => `${n.label}@${Math.round(n.rect?.y ?? 0)}`)
      .join(' '),
  );
}

/** The hymn page's Favourite button: selected while the hymn is a favourite, a press keeps it in `lists.favourites`, a second lets it go. */
async function favouriteButton(kit: Kit) {
  const { drive, report, raw, stored, store, shot, pixel } = kit;
  /** One press at the button's middle: `tap` presses again when no label changes, and a press here changes only the button's state. */
  const button = async () => (await raw()).find((n) => n.label?.startsWith('Favourite') === true);
  const press = async () => {
    const r = (await button())?.rect;
    if (r)
      await drive([
        'press',
        String(Math.round(r.x + r.width / 2)),
        String(Math.round(r.y + r.height / 2)),
      ]);
  };
  /** The star's middle: the accent while it is filled, the button's own fill (read inside its round, off the star) while it is an outline. */
  const star = async (name: string) => {
    const r = (await button())?.rect;
    if (!r) return 'none';
    const s = await shot(name);
    const at = await pixel(s, r.x + r.width / 2, r.y + r.height / 2);
    const fill = await pixel(s, r.x + r.width * 0.25, r.y + r.height * 0.75);
    if (near(at, hex(theme.light.accent))) return 'filled';
    if (near(at, fill) && !near(fill, hex(theme.light.accent))) return 'outline';
    return `${at.join(',')} on ${fill.join(',')}`;
  };
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await drive(['open', 'im.cvr.hymnal.one3', '--relaunch']);
  await drive(['wait', 'text', 'Praise to the Lord', '20000']);
  await drive(['open', 'hymnal://hymns/100']);
  await drive(['wait', 'text', 'Great Is Thy Faithfulness', '10000']);
  await Bun.sleep(900);
  const before = await button();
  const outline = await star('star-off');
  await press();
  await Bun.sleep(900);
  const on = await button();
  const filled = await star('star-on');
  const kept = await stored('lists.favourites');
  await press();
  await Bun.sleep(900);
  const again = await star('star-off-again');
  const off = await button();
  const left = await stored('lists.favourites');
  report(
    "lists: the page's Favourite button keeps the hymn among the favourites, its star filled, and a second press lets it go",
    before?.type === 'Button' &&
      outline === 'outline' &&
      filled === 'filled' &&
      kept === '[100]' &&
      again === 'outline' &&
      left === '[]',
    `${before?.type ?? 'no button'} star ${outline} -> ${filled} kept=${kept} -> ${again} kept=${left}`,
  );
  favouriteHeard(kit, [before, on, off]);
}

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
    for (let tries = 0; tries < 2; tries++) {
      await tap(label);
      await Bun.sleep(1100);
      pushedFromHome = await back();
      if (pushedFromHome !== 'none') break;
    }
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
  await pinnedAfterPick(kit);
  await kit.pan(200, 400, 80, 400);
  await Bun.sleep(900);
  await tap('Sections');
  await Bun.sleep(900);

  await tap('Sections');
  await Bun.sleep(900);
}

/** After a tile's pick, a short scroll on: the picked group's own heading goes up and away, its pinned copy stays. */
async function pinnedAfterPick(kit: Kit) {
  const { report, raw, read, shot, listTop } = kit;
  await kit.pan(200, 520, -120, 800);
  await Bun.sleep(1200);
  const all = await raw();
  const pinnedTop = listTop(all);
  const afterPan = await read(await shot('tile-picked-scrolled'), pinnedTop, pinnedTop + 36);
  const trinityRow = all.find((n) => n.label === 'Trinity');
  report(
    "lists: after a tile's pick the picked group's topic stays pinned over its hymns as the list scrolls on",
    afterPan.some((l) => l.text === 'Trinity') &&
      (trinityRow?.rect === undefined || trinityRow.rect.y < pinnedTop - 1),
    `top band=${afterPan.map((l) => l.text).join(' | ')} own row=${trinityRow?.rect ? Math.round(trinityRow.rect.y) : 'gone'} list top=${Math.round(pinnedTop)}`,
  );
}

/** The screen once tab `name` shows chosen: a new tab view takes the chosen one's place, and a snapshot taken between the two misses it. */
async function chosen(kit: Kit, name: string) {
  await Bun.sleep(900);
  let all = await kit.raw();
  for (let tries = 0; tries < 3 && !kit.tabs(all).some((t) => t.startsWith(`${name}*`)); tries++) {
    await Bun.sleep(500);
    all = await kit.raw();
  }
  return all;
}

async function otherTabs(kit: Kit) {
  const { report, find, tap, tabs, store, open, headings } = kit;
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
    all = await chosen(kit, name);
    const head = find(all, heading);
    const row = find(all, first);
    report(
      `lists: the ${name} tab groups the hymns, its first group ${heading} first`,
      tabs(all).some((t) => t.startsWith(`${name}*`)) &&
        head?.rect !== undefined &&
        row?.rect !== undefined &&
        row.rect.y > head.rect.y,
      `${tabs(all).join(' ')} | heading=${head?.label ?? 'none'} first row=${row?.label ?? 'none'} | tab band: ${all
        .filter((n) => Math.abs((n.rect?.y ?? 0) - 180) < 12)
        .map((n) => `${n.type}:${n.label ?? ''}`)
        .join(',')}`,
    );
    if (name === 'Topics') {
      const same = all.filter((n) => n.label === heading);
      report(
        "lists: a topic's row is one heading element, framed as the row, named by the topic",
        same.length === 1 &&
          headings(all, '2').some((n) => n.label === heading) &&
          Math.round(head?.rect?.width ?? 0) === 402 &&
          Math.round(head?.rect?.height ?? 0) === 36,
        `${same.length} element(s) ${same.map((n) => `${n.type} value=${n.value ?? 'none'} ${Math.round(n.rect?.width ?? 0)}x${Math.round(n.rect?.height ?? 0)}`).join(', ')}`,
      );
    }
  }
  await tap('Sections');
  await Bun.sleep(900);
}

async function recentScreen(kit: Kit) {
  const { report, raw, read, find, tap, open, recorded, back, rows } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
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
  const headerOf = async (png: string) => (await read(png, 50, 112)).map((l) => l.text).join(' | ');
  const resting = frames[0] ? await headerOf(frames[0]) : 'no frames';
  const rest = new Set(resting.split(' | '));
  /** A line the resting bar reads, or a partial read of one as it slides away: its first three letters, or any piece of it cut at the screen's edge. */
  const restLike = (line: string) =>
    [...rest].some((r) => r.slice(0, 3) === line.slice(0, 3) || r.includes(line));
  /** The first frame whose header reads a line of three letters or more unlike the resting header's: the push's first frame (a stray letter Vision reads is no line). */
  let firstPushed = 'none';
  for (const frame of frames) {
    const header = await headerOf(frame);
    if (!header.split(' | ').some((line) => line.length >= 3 && !restLike(line))) continue;
    firstPushed = header;
    break;
  }
  /** Hymn 3's title, or the part of it the screen's edge has not cut yet: three marks or more, all but the last starting the title (Vision reads the cut letter as any mark: "Goc", "God Himself Is \\"). */
  const titleLike = (line: string) =>
    line.length >= 3 && 'God Himself Is With Us'.startsWith(line.slice(0, -1));
  const fromRecent = await back();
  report(
    "lists: the hymn's title is in the header on the push's first frame",
    firstPushed.split(' | ').some(titleLike),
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
  /** The row at the list's very top running on under the middle of the pinned topic's band, if a row, not a heading, is there: its topic is the one pinned. */
  const beneath = (nodes: Array<Node>) =>
    rows(nodes).find(
      (n) => (n.rect?.y ?? 0) <= start + 1 && (n.rect?.y ?? 0) + (n.rect?.height ?? 0) > start + 18,
    );
  /** The tree once the list has coasted to rest, its hymns where they stood in the tree before: a tree read while it coasts is of another place than the picture after it. Empty when it never rests in 10 s, which fails the check. */
  const atRest = async () => {
    const places = (nodes: Array<Node>) =>
      rows(nodes)
        .map((n) => `${n.label}@${n.rect?.y}`)
        .join();
    const until = Date.now() + 10_000;
    let before = await raw();
    while (Date.now() < until) {
      await Bun.sleep(300);
      const now = await raw();
      if (places(now) === places(before)) return now;
      before = now;
    }
    return [];
  };
  all = await atRest();
  const topics = new Set(sections.map((h) => h.topic));
  /** A band mid-push (the next topic's heading taking the pinned one's place) reads no whole topic: the list moves on a little. */
  const settled = async () => {
    const band = await read(await shot('deep'), start, start + 36);
    /** A topic's own heading just below the top pushes the pinned copy away: no topic is pinned whole until it passes. */
    const pushing = all.some(
      (node) =>
        topics.has(node.label ?? '') &&
        (node.rect?.y ?? 0) > start + 1 &&
        (node.rect?.y ?? 0) < start + 44,
    );
    return (
      beneath(all) !== undefined && !pushing && band.length === 1 && topics.has(band[0]?.text ?? '')
    );
  };
  for (let tries = 0; tries < 3 && !(await settled()); tries++) {
    await pan(200, 700, -150, 250);
    all = await atRest();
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

/** A row's hymn number, from its name. */
const numberOf = (row: Node | undefined) => row?.label?.split(',')[0] ?? 'none';

async function keptPlace(kit: Kit, start: number) {
  const { drive, report, raw, tap, back, firstRow, stored } = kit;
  let all = await raw();
  const kept = firstRow(all, start + 36);
  if (kept?.rect) await tap(kept.label ?? '');
  await Bun.sleep(1200);
  await back();
  all = await raw();
  const after = firstRow(all, start + 36);
  const recent = await stored('lists.recent');
  const joined = recent.startsWith(`[${numberOf(kept)}`);
  report(
    "lists: the list keeps its place across a hymn's push and back while the hymn joins Recent",
    kept !== undefined && after?.label === kept.label && joined,
    `before=${kept?.label ?? 'none'} after=${after?.label ?? 'none'} recent=${recent}`,
  );
  const pressId = async (id: string) => {
    const r = all.find((n) => n.identifier === id)?.rect;
    if (r)
      await drive([
        'press',
        String(Math.round(r.x + r.width / 2)),
        String(Math.round(r.y + r.height / 2)),
      ]);
  };
  await pressId('find-search');
  await Bun.sleep(900);
  await drive(['type', 'zz']);
  await Bun.sleep(900);
  const searching = await raw();
  all = searching;
  await pressId('find-cancel');
  await Bun.sleep(900);
  all = await raw();
  report(
    'lists: a search shows over the list, and Cancel shows the list where it was',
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

/** The rail's strip of a screenshot, from 344 points to the screen's right edge, so Vision reads its labels alone: over the whole screen it widens some labels' boxes with the rows beside them. */
const railStrip = async (png: string) => {
  const strip = png.replace(/\.png$/, '-rail.png');
  await partOf(png, { x: 344 * 3, y: 0, width: (402 - 344) * 3, height: 874 * 3 }, strip);
  return strip;
};

/** How wide a label's ink runs in a strip's BMP, in points: the columns within 2 points of Vision's box holding a pixel off the ground beside the box. */
const inkWidth = (bmp: Buffer, label: Line) => {
  const offset = bmp.readUInt32LE(10);
  const width = bmp.readInt32LE(18);
  const rawHeight = bmp.readInt32LE(22);
  const height = Math.abs(rawHeight);
  const bpp = bmp.readUInt16LE(28) / 8;
  const stride = Math.ceil((width * bpp) / 4) * 4;
  const at = (x: number, y: number): [number, number, number] => {
    const i = offset + ((rawHeight > 0 && height - 1 - y) || y) * stride + x * bpp;
    return [bmp[i + 2] ?? 0, bmp[i + 1] ?? 0, bmp[i] ?? 0];
  };
  const x0 = Math.round(label.x * 3);
  const y0 = Math.round(label.y * 3);
  const w = Math.round(label.w * 3);
  const h = Math.round(label.h * 3);
  const ground = at(Math.max(0, x0 - 10), y0);
  const off = (x: number) =>
    Array.from({ length: h }, (_, dy) => at(x, y0 + dy)).some(
      ([r, g, b]) =>
        Math.abs(r - ground[0]) + Math.abs(g - ground[1]) + Math.abs(b - ground[2]) > 90,
    );
  const columns = Array.from({ length: w + 12 }, (_, dx) => x0 - 6 + dx).filter(
    (x) => x >= 0 && x < width && off(x),
  );
  const [first, last] = [columns[0], columns.at(-1)];
  return first === undefined || last === undefined ? 0 : (last - first + 1) / 3;
};

/** The ink width of the rail's three-digit labels, their middle one, found by Vision in the rail's strip and measured in its pixels (a width follows the type's size, a box's height does not, and Vision pads its boxes): at the usual text size, kept for the largest. */
const railGlyphs = async (kit: Kit, rail: Node['rect'], name: string) => {
  if (!rail) return 0;
  const strip = await railStrip(await kit.shot(name));
  const labels = await kit.read(strip, rail.y, rail.y + rail.height);
  const bmpPath = strip.replace(/\.png$/, '.bmp');
  await asBitmap(strip, bmpPath);
  const bmp = Buffer.from(await Bun.file(bmpPath).arrayBuffer());
  const widths = labels
    .filter((l) => /^\d{3}$/.test(l.text))
    .map((l) => inkWidth(bmp, l))
    .toSorted((a, b) => a - b);
  return widths[Math.floor(widths.length / 2)] ?? 0;
};
let railGlyphsUsual = 0;

/** Where the list's end space begins, in points down the screen: 32 points over the bottom inset, or over the find bar's `#` where it stands higher (`listEndSpace`). */
const endAt = (all: ReadonlyArray<Node>) =>
  Math.min(874 - 34, all.find((n) => n.identifier === 'find-number')?.rect?.y ?? 874) - 32;

/** The rail and its last label end over the list's end space. */
async function railEnd(kit: Kit, rail: Node['rect']) {
  railGlyphsUsual = await railGlyphs(kit, rail, 'rail-usual');
  const railShot = await kit.shot('rail-end');
  const railLabels = rail ? await kit.read(railShot, rail.y, rail.y + rail.height + 80) : [];
  const railEndAt = endAt(await kit.raw());
  const lastLabel = railLabels.filter((l) => l.x >= 350 && /^\d+$/.test(l.text)).at(-1);
  kit.report(
    "lists: the rail ends where the list's end space begins, its last label centred on its last band and whole over the home indicator",
    rail !== undefined &&
      Math.abs(rail.y + rail.height - railEndAt) <= 1 &&
      lastLabel?.text === '695' &&
      Math.abs(lastLabel.y + lastLabel.h / 2 - (rail.y + rail.height)) <= 4 &&
      lastLabel.y + lastLabel.h <= 874 - 34,
    `rail bottom=${(rail && Math.round(rail.y + rail.height)) || 'none'} last label=${lastLabel?.text ?? 'none'} middle@${Math.round((lastLabel?.y ?? 0) + (lastLabel?.h ?? 0) / 2)} bottom@${Math.round((lastLabel?.y ?? 0) + (lastLabel?.h ?? 0))}`,
  );
}

/** The numbers of the first and last rows a snapshot holds, as `first..last`. */
const span = (shown: ReadonlyArray<Node>) =>
  `${shown.at(0)?.label?.split(',')[0] ?? 'none'}..${shown.at(-1)?.label?.split(',')[0] ?? 'none'}`;

async function railAndEnd(kit: Kit) {
  const { drive, report, raw, open, listTop, rows, firstRow } = kit;
  let all: Array<Node> = [];
  await open();
  all = await raw();
  const rail = all.find((n) => n.identifier === 'rail')?.rect;
  await railEnd(kit, rail);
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
    last?.rect !== undefined && Math.abs(last.rect.y + last.rect.height - endAt(all)) <= 2,
    `last=${last?.label ?? 'none'} bottom=${last?.rect ? Math.round(last.rect.y + last.rect.height) : 'none'} rows=${span(rows(all))}`,
  );
}

/** A late topic's tile opens the list no further than its end; All at once then opens at the topic pinned at the list's top. */
async function lateTopic(kit: Kit) {
  const { drive, report, raw, store, open, rows, udid } = kit;
  await contentSize(udid, 'large');
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Topics"' });
  await open();
  let all = await raw();
  const list = all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect;
  const pinchAt = String(Math.round((list?.y ?? 300) + 300));
  await drive(['gesture', 'pinch', '0.5', '200', pinchAt]);
  await Bun.sleep(1200);
  /** The tiles whole on screen, top to bottom. */
  const tilesOf = (nodes: Array<Node>) =>
    nodes
      .filter((n) => /, \d+ hymns?$/.test(n.label ?? '') && (n.rect?.y ?? 0) > 100)
      .filter((n) => (n.rect?.y ?? 0) + (n.rect?.height ?? 0) <= 874 - 34)
      .toSorted(
        (a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0) || (a.rect?.x ?? 0) - (b.rect?.x ?? 0),
      );
  all = await raw();
  for (let scrolls = 0; scrolls < 3; scrolls++) {
    await drive(['scroll', 'bottom']);
    await Bun.sleep(900);
  }
  all = await raw();
  const last = tilesOf(all).at(-1);
  const lastName = last?.label ?? '';
  if (last?.rect)
    await drive([
      'press',
      String(Math.round(last.rect.x + last.rect.width / 2)),
      String(Math.round(last.rect.y + last.rect.height / 2)),
    ]);
  await Bun.sleep(1500);
  all = await raw();
  const bottom = Math.max(0, ...rows(all).map((n) => (n.rect?.y ?? 0) + (n.rect?.height ?? 0)));
  report(
    "lists: a late topic's tile opens the list no further than its end, its last row over the end space",
    lastName !== '' && Math.abs(bottom - endAt(all)) <= 2,
    `tile=${lastName || 'none'} last row bottom=${Math.round(bottom)}`,
  );
  await drive(['gesture', 'pinch', '0.5', '200', pinchAt]);
  await Bun.sleep(1200);
  all = await raw();
  const shown = all.find((n) => n.label === lastName)?.rect;
  report(
    "lists: All at once opens at the group pinned at the list's top",
    shown !== undefined && shown.y > 100 && shown.y + shown.height < 874,
    `tile ${lastName} at ${(shown && Math.round(shown.y)) || 'none'}`,
  );
  await kit.tap('Done');
  await Bun.sleep(900);
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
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
  const tiles = all.filter((n) => /, \d+ hymns?$/.test(n.label ?? ''));
  report(
    "lists: All at once's heading is a level-2 heading and each tile a button named by its group and count",
    kit.headings(all, '2').some((n) => n.label === 'Sections, all at once') &&
      tiles.length >= 4 &&
      tiles.every((n) => n.type === 'Button'),
    `headings=${kit
      .headings(all, '2')
      .map((n) => n.label)
      .join(',')} tiles=${tiles
      .slice(0, 3)
      .map((n) => `${n.type}:${n.label}`)
      .join(' | ')}`,
  );
  const firstTile = tiles[0]?.rect;
  const within = firstTile
    ? all.filter(
        (n) =>
          n !== tiles[0] &&
          (n.label ?? '') !== '' &&
          n.rect !== undefined &&
          n.rect.width > 0 &&
          n.rect.x >= firstTile.x - 0.5 &&
          n.rect.y >= firstTile.y - 0.5 &&
          n.rect.x + n.rect.width <= firstTile.x + firstTile.width + 0.5 &&
          n.rect.y + n.rect.height <= firstTile.y + firstTile.height + 0.5,
      )
    : [];
  report(
    'lists: a tile is one element to VoiceOver: nothing within it, its name, count and strip, is reached apart from it',
    firstTile !== undefined && within.length === 0,
    `tile=${tiles[0]?.label ?? 'none'} within=${within.map((n) => `${n.type}:${n.label ?? n.identifier ?? ''}`).join(' | ') || 'none'}`,
  );
  report(
    'lists: beneath All at once the list, its tabs and its title are out of reach',
    kit.rows(all).length === 0 && kit.tabs(all).length === 0 && find(all, 'Hymns') === undefined,
    `rows=${kit.rows(all).length} tabs=${kit.tabs(all).length} title=${find(all, 'Hymns') ? 'reached' : 'none'}`,
  );
  await drive(['press', '6', '700']);
  await Bun.sleep(900);
  all = await raw();
  report(
    'lists: a tap between the tiles reaches nothing behind them',
    find(all, 'Sections, all at once') !== undefined &&
      !all.some((n) => n.type === 'NavigationBar'),
    `still shown=${find(all, 'Sections, all at once') !== undefined} pushed=${all.some((n) => n.type === 'NavigationBar')}`,
  );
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

  await contentSize(udid, 'accessibility-extra-extra-extra-large');
}

/** VoiceOver's name for the Favourite button off, on and off again: the state in the name. */
const favouriteHeard = (kit: Kit, [before, on, off]: ReadonlyArray<Node | undefined>) =>
  kit.report(
    "lists: VoiceOver hears the page's Favourite button's state in its name: Favourite, then Favourite, selected, then Favourite",
    before?.label === 'Favourite' &&
      on?.label === 'Favourite, selected' &&
      on.type === 'Button' &&
      off?.label === 'Favourite',
    `${before?.label ?? 'none'} -> ${on?.label ?? 'none'} (${on?.type ?? ''}) -> ${off?.label ?? 'none'}`,
  );

/**
 * Whether `lines` show `full` word by word: each line its next words
 * whole, a line ended by an ellipsis (UIKit's truncating tail) its last
 * word whole or its start, and no line a word cut short with no ellipsis;
 * case aside, as Vision now and then capitalises a short word.
 */
const shownWhole = (lines: ReadonlyArray<string>, full: string) => {
  const words = full.split(/\s+/);
  let at = 0;
  for (const line of lines) {
    const cut = /(…|\.\.\.)$/.test(line);
    const seen = line
      .replace(/(…|\.\.\.)$/, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    for (const [k, word] of seen.entries()) {
      const due = (words[at] ?? '').toLowerCase();
      const whole = due === word.toLowerCase();
      const start = cut && k === seen.length - 1 && due.startsWith(word.toLowerCase());
      if (!whole && !start) return false;
      at += 1;
    }
    if (!cut && line.trim() === '') return false;
  }
  return at > 0 && (at === words.length || /(…|\.\.\.)$/.test(lines.at(-1) ?? ''));
};

/** A tile's text in a screenshot, cut above its strip (`tilePadding` 12 and `stripHeight` 4 points from its foot), so Vision reads its name and count alone: the strip's marks under a count read as part of it. */
const tileText = async (png: string, r: NonNullable<Node['rect']>, k: number) => {
  const cut = png.replace(/\.png$/, `-tile${k}.png`);
  const [x = 0, y = 0, w = 0, h = 0] = [r.x, r.y, r.width, r.height - 16].map((v) =>
    Math.round(v * 3),
  );
  await partOf(png, { x, y, width: w, height: h }, cut);
  return cut;
};

/** The title and All at once's tiles at the largest text size. */
async function bigTitleAndTiles(kit: Kit, all: Array<Node>) {
  const { report, raw, find } = kit;
  const none = { x: 0, y: 0, width: 0, height: 0 };
  const bigTitle = find(all, 'Hymns')?.rect ?? none;
  report(
    'lists: the title grows with the text size, whole on one line',
    bigTitle.height > 100 && bigTitle.width > 250 && bigTitle.x + bigTitle.width <= 402,
    `title=${Math.round(bigTitle.width)}x${Math.round(bigTitle.height)}`,
  );
  const list =
    all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect ?? none;
  await kit.drive(['gesture', 'pinch', '0.5', '200', String(Math.round(list.y + 300))]);
  await Bun.sleep(1200);
  const zoomed = await raw();
  const shown = zoomed.filter(
    (n) =>
      /, \d+ hymns?$/.test(n.label ?? '') &&
      (n.rect?.y ?? -1) >= 0 &&
      (n.rect?.y ?? 0) + (n.rect?.height ?? 0) <= 874,
  );
  const tile = shown[0]?.rect ?? none;
  const big = await kit.shot('big-tile');
  const reads: Array<{ ok: boolean; text: string }> = [];
  for (const [k, n] of shown.slice(0, 4).entries()) {
    const r = n.rect ?? none;
    const inside = (await kit.read(await tileText(big, r, k), 0, r.height))
      .filter((l) => /[\p{L}\p{N}]/u.test(l.text))
      .toSorted((a, b) => a.y - b.y);
    const label = n.label ?? '';
    const name = label.replace(/, \d+ hymns?$/, '');
    const count = label.slice(name.length + 2);
    const nameLines = inside.slice(0, -1).map((l) => l.text);
    const countLine = inside.at(-1)?.text ?? '';
    reads.push({
      ok:
        nameLines.length >= 1 &&
        nameLines.length <= 2 &&
        shownWhole(nameLines, name) &&
        shownWhole([countLine], count),
      text: `${nameLines.join('/')}+${countLine} for ${label}`,
    });
  }
  report(
    "lists: All at once's tiles grow with the text size, each name in two lines at most and each count in one, whole or ended by an ellipsis, never cut mid-letter",
    tile.height > 2 * 94 && reads.length >= 2 && reads.every((r) => r.ok),
    `tile=${Math.round(tile.width)}x${Math.round(tile.height)} read=${reads.map((r) => `${(r.ok && 'ok') || 'CUT'} ${r.text}`).join(' | ')}`,
  );
  await kit.tap('Done');
  await Bun.sleep(900);
}

/** The home list's part the tiles come over, `from` to `to` points down the screen, of the frame at `path`. */
const partAt = async (path: string, from: number, to: number) => {
  const bmp = path.replace(/\.png$/, '.bmp');
  await asBitmap(path, bmp);
  const whole = await bitmap(bmp);
  await removed(bmp);
  const at = (x: number, y: number) => whole.at(x, y + from * 3);
  return { width: whole.width, height: (to - from) * 3, at };
};

/** How solid All at once stands in each frame of a film of it opened, rested (at frame `rest`) and closed: a fade has frames between shut and shown, a cut has none. */
const fadeShares = async (paths: ReadonlyArray<string>, rest: number) => {
  const part = (path = '') => partAt(path, 100, 300);
  const shut = await part(paths[0]);
  const shown = await part(paths[rest]);
  const shares: Array<number> = [];
  for (const path of paths) shares.push(shareOf(await part(path), shut, shown));
  return shares.filter((s) => s > 0.05 && s < 0.95);
};

/** With Reduce Motion on, the pinned tab row fades in where it rests and All at once fades in at its size: no frame shows either anywhere else. */
async function reducedMotion(kit: Kit) {
  const { udid, drive, report, raw, store, open, read, recorded, pan } = kit;
  const motion = (on: boolean) => reduceMotion(udid, on);
  await motion(true);
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  for (let flings = 0; flings < 3; flings++) {
    await drive(['gesture', 'fling', 'up', '200', '650', '500']);
    await Bun.sleep(1200);
  }
  const rowFrames = await recorded('reduced-tabs', async () => {
    await pan(200, 400, 120, 300);
    await Bun.sleep(1200);
  });
  let all = await raw();
  const rest = all.find((n) => n.label === 'Sections' && n.type === 'Button')?.rect;
  const seen: Array<Line | undefined> = [];
  for (const f of rowFrames)
    seen.push((await read(f, 60, 240)).find((l) => l.text.startsWith('Sections')));
  const at = seen.filter((l) => l !== undefined).map((l) => Math.round(l.y));
  report(
    'lists: with Reduce Motion the pinned tab row fades in where it rests, never sliding',
    rest !== undefined && at.length > 0 && Math.max(...at) - Math.min(...at) <= 16,
    `rest=${Math.round(rest?.y ?? 0)} ${rowFrames.length} frames, label y across them=${[...new Set(at)].join(',')}`,
  );
  for (let flings = 0; flings < 3; flings++) {
    await drive(['gesture', 'fling', 'down', '200', '250', '500']);
    await Bun.sleep(1200);
  }
  all = await raw();
  const list = all.find((n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400)?.rect;
  /** All at once opened, rested, and closed by `Done` in one film: the recorder writes a frame only as the screen changes, so a film that ended with the open would hold no frame at rest. */
  const tileFrames = await recorded('reduced-tiles', async () => {
    await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((list?.y ?? 300) + 300))]);
    await Bun.sleep(1200);
    await kit.tap('Done');
    await Bun.sleep(900);
  });
  /** A tile's name in each frame, read where the home list under it is bare, so no word behind it joins it as it fades: a zoom moves its start and grows it, a fade does neither. */
  const tile: Array<Line & { frame: number }> = [];
  for (const [frame, f] of tileFrames.entries())
    for (const l of await read(f, 100, 300))
      if (l.text === 'Morning Worship') tile.push({ ...l, frame });
  const named = tile[Math.floor(tile.length / 2)]?.frame;
  const fading = named === undefined ? [] : await fadeShares(tileFrames, named);
  const spread = (v: Array<number>) => Math.max(...v) - Math.min(...v);
  report(
    'lists: with Reduce Motion All at once fades in at its size, never zooming',
    tile.length > 0 &&
      fading.length >= 4 &&
      spread(tile.map((l) => l.x)) <= 2 &&
      spread(tile.map((l) => l.y)) <= 2 &&
      spread(tile.map((l) => l.h)) <= 3,
    `${tileFrames.length} frames, ${fading.length} mid-fade (${fading.map((s) => s.toFixed(2)).join(' ')}), Morning Worship in ${tile.length}, x:y:height across them=${[...new Set(tile.map((l) => [l.x, l.y, l.h].map(Math.round).join(':')))].join(',')}`,
  );
  await motion(false);
}

async function textSize(kit: Kit) {
  const { udid, report, raw, find, store, open } = kit;
  let all: Array<Node> = [];
  await contentSize(udid, 'accessibility-extra-extra-extra-large');
  await open();
  all = await raw();
  const bigRow = find(all, '1, Praise to the Lord')?.rect;
  const bigTabs = find(all, 'Sections')?.rect;
  const bigGlyphs = await railGlyphs(
    kit,
    all.find((n) => n.identifier === 'rail')?.rect,
    'rail-largest',
  );
  report(
    "lists: the rail's labels grow with the text size, capped at twice the usual",
    railGlyphsUsual > 0 &&
      bigGlyphs / railGlyphsUsual >= 1.7 &&
      bigGlyphs / railGlyphsUsual <= 2.05,
    `usual=${railGlyphsUsual.toFixed(1)} largest=${bigGlyphs.toFixed(1)} ratio=${(bigGlyphs / (railGlyphsUsual || 1)).toFixed(2)}`,
  );
  await bigTitleAndTiles(kit, all);
  all = await raw();
  report(
    'lists: rows and tabs grow with the text size',
    (bigRow?.height ?? 0) > 80 && (bigTabs?.height ?? 0) > 50,
    `row=${Math.round(bigRow?.height ?? 0)} tab=${Math.round(bigTabs?.height ?? 0)}`,
  );
  await contentSize(udid, 'large');
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
}

/** The tab chosen is the tab the next launch opens on: Topics chosen, the app closed and opened again. */
async function tabKept(kit: Kit) {
  const { report, raw, tap, open, tabs } = kit;
  await open();
  await tap('Topics');
  await chosen(kit, 'Topics');
  await open();
  const all = await chosen(kit, 'Topics');
  report(
    'lists: the tab in use is kept across launches',
    tabs(all).some((t) => t.startsWith('Topics*')),
    tabs(all).join(' '),
  );
  await tap('Sections');
  await chosen(kit, 'Sections');
  await raw();
}

/** In Sections a topic's heading, and its pinned copy, open All at once, as in every tab (v2's `onGroup`). */
async function sectionsHeadings(kit: Kit) {
  const { drive, report, raw, find, tap, store, open, listTop, read, shot, back } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  let all = await raw();
  const heading = find(all, 'Adoration and Praise')?.rect;
  if (heading)
    await drive([
      'press',
      String(Math.round(heading.x + 60)),
      String(Math.round(heading.y + heading.height / 2)),
    ]);
  await Bun.sleep(1200);
  all = await raw();
  const fromRow = find(all, 'Sections, all at once') !== undefined;
  report(
    "lists: in Sections a topic's heading opens All at once",
    heading !== undefined && fromRow,
    `heading=${heading ? Math.round(heading.y) : 'none'} all at once=${fromRow}`,
  );
  if (fromRow) await tap('Done');
  await Bun.sleep(900);
  await kit.pan(200, 700, -420, 800);
  await Bun.sleep(1500);
  all = await raw();
  const top = listTop(all);
  const band = await read(await shot('sections-pinned'), top, top + 36);
  await drive(['press', '100', String(Math.round(top + 18))]);
  await Bun.sleep(1200);
  all = await raw();
  const fromPin = find(all, 'Sections, all at once') !== undefined;
  const pushed = all.some((n) => n.type === 'NavigationBar');
  report(
    "lists: in Sections the pinned copy of a topic's heading opens All at once",
    band.length > 0 && fromPin,
    `pinned=${band.map((l) => l.text).join(' | ') || 'none'} all at once=${fromPin} pushed=${pushed}`,
  );
  if (fromPin) await tap('Done');
  if (pushed) await back();
  await Bun.sleep(900);
}

/** A drag past the rail's bottom, the thumb's last place below the rail, as a quick reader's: the list stands at its end. */
async function railBottom(kit: Kit) {
  const { drive, report, raw, store, open, rows, listTop } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  let all = await raw();
  const rail = all.find((n) => n.identifier === 'rail')?.rect;
  if (rail)
    await drive([
      'gesture',
      'pan',
      '385',
      String(Math.round(rail.y + 10)),
      '0',
      String(Math.round(860 - rail.y - 10)),
      '900',
    ]);
  await Bun.sleep(2000);
  all = await raw();
  const end = all.find((n) => n.identifier === 'list-end')?.rect;
  const top = listTop(all);
  const seen = rows(all).filter(
    (n) => (n.rect?.y ?? 0) >= top - 1 && (n.rect?.y ?? 0) + (n.rect?.height ?? 0) <= 874,
  );
  report(
    "lists: a drag past the rail's bottom stands the list at its end, its end space at the screen's foot under a screen of rows",
    end !== undefined && Math.abs(end.y + end.height - 874) <= 1 && seen.length >= 8,
    `list end=${end ? `${Math.round(end.y)}+${Math.round(end.height)}` : 'none'} rows=${seen.length} first=${seen[0]?.label ?? 'none'}`,
  );
}

/** The list's own place kept across a push, from deep in the list. */
async function deepAndKept(kit: Kit) {
  await keptPlace(kit, await deepList(kit));
}

/** The home's tabs, each a button on the tab row. */
const TABS = ['Sections', 'Lists', 'Topics', 'Metres', 'Scripture'] as const;

/** A tile picked holds the tab row away until the reader's finger meets the list. A little scroll up is that touch: the pinned row comes back with all five tabs, and each, pressed there, chooses its own list. */
async function tabsAfterPick(kit: Kit) {
  const { drive, report, raw, tap, store, open, tabs, listTop } = kit;
  await store({ 'lists.favourites': '[5]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  const top = listTop(await raw());
  await drive(['gesture', 'pinch', '0.5', '200', String(Math.round(top + 250))]);
  await Bun.sleep(900);
  const trinity = (await raw()).find((n) => /^Trinity, \d+ hymns$/.test(n.label ?? ''));
  await tap(trinity?.label ?? 'Trinity');
  await Bun.sleep(1200);
  const picked = tabs(await raw());
  await kit.pan(200, 400, 60, 400);
  await Bun.sleep(900);
  const pinned = (await raw()).filter(
    (n) =>
      n.type === 'Button' &&
      TABS.some((t) => t === n.label) &&
      (n.rect?.y ?? -1) >= top - 1 &&
      (n.rect?.y ?? 999) < top + 40,
  );
  const chose: Array<string> = [];
  for (const name of ['Topics', 'Metres', 'Scripture', 'Sections', 'Lists'] as const) {
    const at = pinned.find((n) => n.label === name)?.rect;
    if (at === undefined) continue;
    await tap(name);
    if (tabs(await chosen(kit, name)).some((t) => t.startsWith(`${name}*`))) chose.push(name);
  }
  report(
    "lists: after a tile's pick a little scroll up brings all five tabs back over the list, and each chooses its list",
    trinity !== undefined &&
      picked.length === 0 &&
      TABS.every((t) => pinned.some((n) => n.label === t)) &&
      chose.length === TABS.length,
    `tabs after the pick=${picked.join(' ') || 'none'} after the scroll up=${pinned.map((n) => `${n.label}@${Math.round(n.rect?.y ?? 0)}`).join(' ') || 'none'} chose=${chose.join(' ') || 'none'}`,
  );
}

/** The element at a rect's middle as idb reads it: its label and its hint (`help`), which agent-device does not read. */
const describedAt = async (udid: string, at: NonNullable<Node['rect']>) => {
  const read = () => describePoint(udid, at.x + at.width / 2, at.y + at.height / 2);
  let out = await read();
  for (let tries = 0; tries < 3 && out.exitCode !== 0; tries++) {
    await Bun.sleep(1000);
    out = await read();
  }
  if (out.exitCode !== 0) return { label: 'unread', hint: out.stderr.toString().slice(0, 200) };
  const one: { help?: string | null; AXLabel?: string | null } = JSON.parse(out.stdout.toString());
  return { label: one.AXLabel ?? 'none', hint: one.help ?? 'none' };
};

/** A group's heading tells VoiceOver what its press does. */
async function groupHintRead(kit: Kit) {
  const { udid, report, raw, store, open } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  const heading = (await raw()).find(
    (n) => n.label === 'Adoration and Praise' && n.rect !== undefined,
  )?.rect;
  const told =
    heading === undefined ? { label: 'none', hint: 'none' } : await describedAt(udid, heading);
  report(
    "lists: a group's heading is hinted Shows every group at once",
    told.label === 'Adoration and Praise' && told.hint === 'Shows every group at once',
    `${told.label}: hint=${told.hint}`,
  );
}

/** Recent scrolled down, a hymn opened from it and Back: the same hymn stands at the same height, though the opened one is now Recent's first; and again when Recent is left for home and opened anew. */
async function recentPlace(kit: Kit) {
  const { report, raw, tap, store, open, back, rows } = kit;
  const kept = Array.from({ length: 50 }, (_, i) => 101 + i);
  await store({
    'lists.favourites': '[]',
    'lists.recent': JSON.stringify(kept),
    'home.tab': '"Sections"',
  });
  await open();
  await tap('Recent, see all');
  await Bun.sleep(1200);
  await kit.pan(200, 700, -430, 1500);
  await Bun.sleep(1500);
  /** The first row whole under the bar, and its height on the screen. */
  const first = async () => {
    const row = rows(await raw()).find((n) => (n.rect?.y ?? 0) >= 116);
    return { number: Number(row?.label?.split(',')[0]), y: Math.round(row?.rect?.y ?? -1) };
  };
  const left = await first();
  const pressed = left.number + 5;
  const row = rows(await raw()).find((n) => n.label?.startsWith(`${pressed}, `));
  await tap(row?.label ?? 'none');
  await Bun.sleep(1200);
  const opened = (await raw()).some((n) => n.label === `Play hymn ${pressed}`);
  await back();
  await Bun.sleep(600);
  const again = await first();
  await back();
  await tap('Recent, see all');
  await Bun.sleep(1500);
  const anew = await first();
  const said = (at: typeof left) => `${at.number} at ${at.y}`;
  report(
    'lists: Recent stands where the reader left it after Back from a hymn, and again when it is left and opened anew',
    opened &&
      left.number > 103 &&
      [again, anew].every((at) => at.number === left.number && Math.abs(at.y - left.y) <= 1),
    `left ${said(left)}; hymn ${pressed} opened=${opened}; after Back ${said(again)}; opened anew ${said(anew)}`,
  );
  await back();
}

/** The frames a second the timed films are read at. */
const FPS = 60;
const msOf = (frames: number) => Math.round((frames * 1000) / FPS);
/** The screen filmed while `act` runs and `ms` after it, each frame read by `read`, 402 points wide or cut by `filter`. */
const timed = <A>(
  kit: Kit,
  name: string,
  act: () => Promise<unknown>,
  ms: number,
  read: (frame: Bitmap) => A,
  filter = 'scale=402:-1',
) =>
  filmed(
    { udid: kit.udid, name: `lists-${name}`, filter: `fps=${FPS},${filter}` },
    act,
    ms,
    async (path) => read(await bitmap(path)),
  );

/** How dark each point's row of a frame is: its words, which a scroll moves whole. */
const profileOf = (frame: Bitmap) =>
  Array.from({ length: frame.height }, (_, y) => {
    let dark = 0;
    for (let x = 0; x < frame.width; x += 2) dark += 255 - frame.at(x, y)[1];
    return dark;
  });
type Profile = ReadonlyArray<number>;
/** How many points up the words of `before` stand in `after`: the shift under which the two agree best. */
const movedBy = (before: Profile, after: Profile) => {
  let best = 0;
  let least = Number.POSITIVE_INFINITY;
  for (let shift = 0; shift < before.length * 0.75; shift++) {
    const over = before.length - shift;
    let apart = 0;
    for (let i = 0; i < over; i++) apart += Math.abs((before[i + shift] ?? 0) - (after[i] ?? 0));
    if (apart / over >= least - 1e-6) continue;
    least = apart / over;
    best = shift;
  }
  return best;
};
/** The most points in a row with no words on them: a row's line and the next stand closer than `BARE` everywhere in a list drawn whole. */
const bareOf = (profile: Profile) => {
  const paper = Math.min(...profile);
  let run = 0;
  let most = 0;
  for (const dark of profile) {
    run = dark - paper > 60 ? 0 : run + 1;
    most = Math.max(most, run);
  }
  return most;
};
const BARE = 80;

/** The late frames of a scroll: those the list stood still in while it ran on, by the leap after them (what the frames missed, together). A finger laid on a coasting list stands it still too, and the list sets off again no faster than the finger, so no leap follows. */
const lateIn = (moves: ReadonlyArray<number>) => {
  let still = 0;
  let speed = 0;
  const stalls: Array<number> = [];
  for (const by of moves) {
    if (by === 0) {
      still++;
      continue;
    }
    if (still > 0 && speed >= 20 && by >= 0.75 * (still + 1) * speed) stalls.push(still);
    if (still === 0) speed = by;
    else speed = by / (still + 1);
    still = 0;
  }
  return { late: stalls.reduce((a, b) => a + b, 0), longest: Math.max(0, ...stalls) };
};

/** The list flung from its first row to its last, filmed: how many frames came late, the longest it stood still while it ran, and whether any frame showed a stretch with no rows drawn. */
async function smoothScroll(kit: Kit) {
  const { drive, report, raw, store, open } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  await open();
  const profiles = await timed(
    kit,
    'scroll',
    async () => {
      for (let flung = 0; flung < 14; flung++) {
        await drive(['gesture', 'fling', 'up', '200', '700', '600']);
        await Bun.sleep(300);
      }
    },
    1500,
    profileOf,
    'scale=201:874,crop=133:640:32:120',
  );
  const ended = (await raw()).some((n) => n.identifier === 'list-end' && (n.rect?.y ?? 9999) < 874);
  const moves = profiles.slice(1).map((p, i) => movedBy(profiles[i] ?? [], p));
  const ran = moves.filter((by) => by > 0).length;
  const { late, longest } = lateIn(moves);
  const bare = profiles.filter((p) => bareOf(p) > BARE).length;
  report(
    'lists: flung from its first row to its last the list runs on time, every row drawn',
    ended && ran > 200 && late / (ran + late) <= 0.2 && longest <= 4 && bare === 0,
    `at its end=${ended} ${ran} frames moved, ${late} late (${Math.round((100 * late) / (ran + late))}%), stood still at most ${msOf(longest)} ms, ${bare} with a stretch undrawn`,
  );
}

/** The longest a page may take to move in after the finger lifts, in milliseconds: the simulator's 250 to 283, and four frames. */
const PUSH_MS = 350;

/** A row pressed as a finger presses it (down, and up `DRIFT_MS` after), filmed: from the row's shade under the finger to the first frame its hymn's page moves in over the rows' lines at the list's right. */
async function quickPush(kit: Kit) {
  const { drive, report, raw, store, open, rows } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Topics"' });
  const judged = await everyTake(async (name) => {
    await open();
    const all = rows(await raw());
    const row = all.find((n) => (n.rect?.y ?? 0) > 300)?.rect;
    if (row === undefined) return { frames: 0, ok: false, seen: 'no row' };
    const [x, y] = onTitle(row);
    const frames = await timed(
      kit,
      `push-${name}`,
      () => drifted(drive, x, y),
      1500,
      (f) => ({
        shade: f.at(200, row.y + 4)[2],
        edge: Array.from({ length: 200 }, (_, i) => f.at(398, row.y + 100 + i)[2]),
      }),
    );
    const rest = frames[0];
    const down = frames.findIndex((f) => Math.abs(f.shade - (rest?.shade ?? 0)) > 6);
    const pushed = frames.findIndex(
      (f) => f.edge.filter((v, i) => Math.abs(v - (rest?.edge[i] ?? 0)) > 6).length > 3,
    );
    const took = msOf(pushed - down);
    return {
      frames: frames.length,
      ok: down > 0 && pushed > down && took <= DRIFT_MS + PUSH_MS,
      seen: `the finger down at frame ${down}, the page in from ${pushed}: ${took} ms, ${took - DRIFT_MS} after it lifts`,
    };
  });
  report(
    `lists: a hymn's page moves in within ${PUSH_MS} ms of the finger leaving its row, every open of three`,
    judged.ok,
    judged.seen,
  );
}

/** How a frame of All at once's zoom stands between the list (`shut`) and the tiles at rest (`shown`): the tiles' scale about the middle of their layer (from `top` points down to the screen's foot) and how solid they are, the pair that draws the frame best. */
const zoomedAt = (frame: Bitmap, shut: Bitmap, shown: Bitmap, top: number) => {
  const cx = frame.width / 2;
  const cy = (top + frame.height) / 2;
  let best = { scale: 1, share: 0, apart: Number.POSITIVE_INFINITY };
  for (let scale = 1; scale < 1.085; scale += 0.01) {
    let up = 0;
    let down = 0;
    const drawn: Array<readonly [number, number]> = [];
    for (let y = 130; y < 780; y += 3)
      for (let x = 8; x < 370; x += 3) {
        const under = shut.at(x, y)[1];
        const by = shown.at(cx + (x - cx) / scale, cy + (y - cy) / scale)[1] - under;
        const seen = frame.at(x, y)[1] - under;
        up += seen * by;
        down += by * by;
        drawn.push([seen, by]);
      }
    const share = down === 0 ? 0 : up / down;
    let apart = 0;
    for (const [seen, by] of drawn) apart += (seen - share * by) ** 2;
    if (apart < best.apart) best = { scale, share, apart };
  }
  return best;
};
/** The samples of a frame that may shift with no picture changing: the recorder draws a still screen's pixels anew as the status bar's minute turns, and one of the 825 comes back 6 off. A row's shade alone moves over 120. */
const REDRAWN = 8;
/** The frame a film rests longest on, other than its first. */
const longestRest = (frames: ReadonlyArray<Bitmap>) => {
  const looks = frames.map((f) => {
    const seen: Array<number> = [];
    for (let y = 130; y < 780; y += 26) for (let x = 8; x < 370; x += 11) seen.push(f.at(x, y)[1]);
    return seen;
  });
  const same = (a: Profile = [], b: Profile = []) =>
    a.filter((v, i) => Math.abs(v - (b[i] ?? 0)) >= 6).length <= REDRAWN;
  let best = { at: 0, length: 0 };
  let from = 0;
  for (let i = 1; i <= looks.length; i++) {
    if (i < looks.length && same(looks[i], looks[from])) continue;
    if (!same(looks[from], looks[0]) && i - from > best.length)
      best = { at: from, length: i - from };
    from = i;
  }
  return best;
};

type Zoomed = ReturnType<typeof zoomedAt>;
/** Whether tiles seen part solid, from faint to solid, are v2's zoom: on screen for `ms` less the ends too faint or solid to tell and give or take a frame, ever more solid, and shrinking onto their place from over their size. */
const inTime = (seen: ReadonlyArray<Zoomed>, ms: number) => {
  const took = msOf(seen.length);
  const first = seen[0]?.scale ?? 1;
  const last = seen.at(-1)?.scale ?? 1;
  return (
    took >= ms * 0.6 &&
    took <= ms + msOf(1) &&
    seen.every((z, i) => i === 0 || z.share >= (seen[i - 1]?.share ?? 0) - 0.02) &&
    first >= 1.03 &&
    last <= 1.02
  );
};

/** All at once zoomed out to and back in with Reduce Motion off, three films: the tiles grow in from over their size and leave toward it, each in v2's time (`src/home/tile-times.ts`). */
async function zoomTimes(kit: Kit) {
  const { drive, report, raw, store, open, tap, listTop } = kit;
  await store({ 'lists.favourites': '[]', 'lists.recent': '[]', 'home.tab': '"Sections"' });
  const judged = await everyTake(async (name) => {
    await open();
    const top = listTop(await raw());
    const frames = await timed(
      kit,
      `zoom-${name}`,
      async () => {
        await drive(['gesture', 'pinch', '0.5', '200', '450']);
        await Bun.sleep(1200);
        await tap('Done');
      },
      900,
      (f) => f,
    );
    const rest = longestRest(frames);
    const shut = frames[0];
    const shown = frames[rest.at];
    if (shut === undefined || shown === undefined || rest.length === 0)
      return { frames: frames.length, ok: false, seen: 'All at once never rested' };
    const way = (some: ReadonlyArray<Bitmap>) =>
      some
        .map((f) => zoomedAt(f, shut, shown, top))
        .filter((z) => z.share > 0.03 && z.share < 0.97);
    const came = way(frames.slice(Math.max(0, rest.at - 45), rest.at));
    const left = way(frames.slice(rest.at + rest.length, rest.at + rest.length + 45));
    const said = (z: typeof came) =>
      `${msOf(z.length)} ms (${z.map((at) => `${at.share.toFixed(2)}x${at.scale.toFixed(2)}`).join(' ')})`;
    return {
      frames: frames.length,
      ok: inTime(came, tileTimes.in) && inTime(left.toReversed(), tileTimes.out),
      seen: `in ${said(came)}, out ${said(left)}`,
    };
  });
  report(
    `lists: All at once grows in from over its size in ${tileTimes.in} ms and leaves toward it in ${tileTimes.out} ms, every zoom of three`,
    judged.ok,
    judged.seen,
  );
}

/** The lists' steps in the order they run, each by name; `IOS_LISTS_ONLY` (names, comma-separated) runs only those named. */
const listsSteps: ReadonlyArray<readonly [string, (kit: Kit) => Promise<void>]> = [
  ['titleScrolls', titleScrolls],
  ['tabFills', tabFills],
  ['emptyZoom', emptyZoom],
  ['favouriteButton', favouriteButton],
  ['emptyLists', emptyLists],
  ['favouritesAndShelf', favouritesAndShelf],
  ['listsTabAndTabs', listsTabAndTabs],
  ['sectionsHeadings', sectionsHeadings],
  ['otherTabs', otherTabs],
  ['tabKept', tabKept],
  ['recentScreen', recentScreen],
  ['deepAndKept', deepAndKept],
  ['railAndEnd', railAndEnd],
  ['railBottom', railBottom],
  ['zoom', zoom],
  ['lateTopic', lateTopic],
  ['reducedMotion', reducedMotion],
  ['textSize', textSize],
  ['tabsAfterPick', tabsAfterPick],
  ['groupHintRead', groupHintRead],
  ['recentPlace', recentPlace],
  ['smoothScroll', smoothScroll],
  ['quickPush', quickPush],
  ['zoomTimes', zoomTimes],
];

export async function iosListsSteps(sim: ListsSim) {
  const kit = await kitOf(sim);
  const only = (Bun.env['IOS_LISTS_ONLY'] ?? '').split(',').filter(Boolean);
  await contentSize(sim.udid, 'large');
  await appearance(sim.udid, 'light');
  for (const [name, step] of listsSteps)
    if (only.length === 0 || only.includes(name)) await step(kit);
}
