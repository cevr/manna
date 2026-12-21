/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The chord sheet's iOS checks (unit one3-hy-chords, A8), run by
 * `tools/ios-pilot.ts`, as v2's `src/reader/Chords.tsx` and
 * `src/reader/ChordSheet.tsx`: with chords on, hymn 100's first chord a
 * button named `Db` with the hint `Shows how to play it`, its target 44
 * points tall over its row without moving the words under it; its tap
 * opening the chord sheet as a half-height form sheet with its grabber,
 * `Done` and the chord's box named by its words; `Done` closing it onto
 * the page; three chords by link (an open F, A over D up the neck, A over
 * E-flat played as A), each box named as `describe` reads it, the
 * `2fr`-style first frets drawn (their ink on the screen, the drawing no
 * element of its own), each held string's dot drawn in the
 * accent where the box puts it, the sheet raised to its full height (a
 * lower sheet floats drawn smaller than its tree's frames); and a drag down
 * the grabber closing it.
 * Each check prints one line.
 */

import * as Chord from '@manna/hymnal/chord';
import { $ } from 'bun';
import { Option } from 'effect';

import { describe as told, fingeringOf } from '../../src/hymns/shapes';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = { index?: number; type?: string; label?: string; value?: string; rect?: Rect };

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const near = (a: Rgb, b: Rgb) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= 12);
const centre = (r: Rect) => [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)];
/** Whether a node's middle lies in `r`. */
const inBox = (r: Rect, n: Node) => {
  const [x = -1, y = -1] = centre(n.rect ?? { x: -1, y: -1, width: 0, height: 0 });
  return x > r.x && x < r.x + r.width && y > r.y && y < r.y + r.height;
};
const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));

const inC: Chord.Key = { tonic: 'C', minor: false };
const three: ReadonlyArray<Chord.Chord> = [
  { root: 5, quality: '' },
  { root: 9, quality: '', bass: 2 },
  { root: 9, quality: '', bass: 3 },
];
const threeLink = `hymnal://chord?${String(
  new URLSearchParams({ chords: JSON.stringify(three), played: JSON.stringify(inC) }),
)}`;

/** A box's geometry, as `app-one3/chords/ChordBox.tsx` draws it. */
const LABEL = 30;
const DOT = 18;
const STRING_GAP = 22;
const FRET_GAP = 28;
const MARKS = 20;
const xOf = (s: number) => LABEL + DOT / 2 + s * STRING_GAP;
const yOf = (fret: number) => MARKS + (fret - 0.5) * FRET_GAP;

type Kit = ReturnType<typeof kit>;

/** The drive's reads and moves, shared by the checks. */
const kit = (d: IosDrive) => {
  const { udid, drive } = d;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (test: (n: Node) => boolean, ms: number) => {
    for (let t = 0; t < ms; t += 500) {
      const hit = (await all()).find(test);
      if (hit) return hit;
      await Bun.sleep(500);
    }
    return undefined;
  };
  const press = async (rect: Rect | undefined) => {
    const [x, y] = centre(rect ?? { x: 0, y: 0, width: 0, height: 0 });
    await drive(['press', String(x), String(y)]);
    await Bun.sleep(900);
  };
  /** A vertical drag from a node's centre by `by` points. */
  const pan = async (rect: Rect, by: number, ms: number) => {
    const [x, y] = centre(rect);
    await drive(['gesture', 'pan', String(x), String(y), '0', String(by), String(ms)]);
    await Bun.sleep(1200);
  };
  const link = async (url: string) => {
    await $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1200);
  };
  /** The element at a node's centre as idb reads it: its hint (`help`), which agent-device does not read. */
  const hintOf = async (n: Node | undefined) => {
    const [x, y] = centre(n?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    let out = await $`idb ui describe-point --udid ${udid} --json ${x} ${y}`.nothrow().quiet();
    for (let tries = 0; tries < 3 && out.exitCode !== 0; tries++) {
      await Bun.sleep(1000);
      out = await $`idb ui describe-point --udid ${udid} --json ${x} ${y}`.nothrow().quiet();
    }
    try {
      const read: { help?: string | null } = JSON.parse(out.stdout.toString());
      return read.help ?? '';
    } catch {
      return `unread: ${out.stderr.toString().slice(0, 120)}`;
    }
  };
  const grabber = () => until((n) => n.label === 'Sheet Grabber', 5000);
  /** The sheet's grabber once the sheet rests at half height: `Half screen` and in the same place on two reads half a second apart. */
  const settled = async () => {
    let before = await until((n) => n.label === 'Sheet Grabber' && n.value === 'Half screen', 5000);
    for (let t = 0; t < 4000 && before?.rect; t += 500) {
      await Bun.sleep(500);
      const now = find(await all(), 'Sheet Grabber');
      if (now?.rect && now.value === 'Half screen' && now.rect.y === before.rect.y) return now;
      before = now;
    }
    return before;
  };
  return { d, all, until, press, pan, link, hintOf, grabber, settled };
};

export async function chordsChecks(d: IosDrive) {
  const k = kit(d);
  await $`xcrun simctl ui ${d.udid} appearance light`.nothrow().quiet();
  await d.open();
  const db = await pageChord(k);
  await sheetChecks(k, db);
  await threeChecks(k);
  await dragClose(k);
}

/** Hymn 100 with chords on (the key button's tap, the dials shut again); its first chord as a button, its hint, its target over the words. */
async function pageChord(k: Kit) {
  await k.link('hymnal://hymns/100');
  await k.until((n) => n.label === 'Key' && n.type === 'Button', 8000);
  await k.press(find(await k.all(), 'Key', 'Button')?.rect);
  if (await k.until((n) => n.label === 'Capo' && n.type === 'Slider', 2000)) {
    await k.press(find(await k.all(), 'Key', 'Button')?.rect);
    await Bun.sleep(1200);
  }
  const ns = await k.all();
  const db = ns
    .filter((n) => n.label === 'Db' && n.type === 'Button' && (n.rect?.y ?? 0) > 100)
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];
  const hint = await k.hintOf(db);
  const under = ns
    .filter((n) => n.label === 'Great' && n.type !== 'Button')
    .find((n) => Math.abs((n.rect?.x ?? 0) - (db?.rect?.x ?? 0) - 6) < 4);
  const height = db?.rect?.height ?? 0;
  const lap = db?.rect && under?.rect ? db.rect.y + db.rect.height - under.rect.y : -1;
  k.d.report(
    'chords: a chord on the page is a button named by it with its hint, 44 points tall over its row, the words where they were',
    db !== undefined && hint === 'Shows how to play it' && height >= 44 && lap >= 6,
    `Db ${db ? 'Button' : 'none'} hint "${hint}" height ${Math.round(height)} into the word under it ${Math.round(lap)} pt`,
  );
  return db;
}

/** The chord's tap opening the sheet at half height with Done and its box; Done closing it. */
async function sheetChecks(k: Kit, db: Node | undefined) {
  await k.press(db?.rect);
  const sheet = await k.grabber();
  let ns = await k.all();
  const image = ns.find((n) => n.type === 'Image' && /^Db\. low E/.test(n.label ?? ''));
  const done = find(ns, 'Done', 'Button');
  k.d.report(
    "chords: a chord's tap opens the chord sheet at half height with Done and the chord's box",
    sheet?.value === 'Half screen' && done !== undefined && image !== undefined,
    `sheet ${sheet?.value ?? 'none'} Done ${done ? 'shown' : 'none'} box "${image?.label ?? 'none'}"`,
  );
  await k.press(done?.rect);
  await Bun.sleep(600);
  ns = await k.all();
  const page = ns.some((n) => n.label === 'Great Is Thy Faithfulness');
  const left = find(ns, 'Sheet Grabber') !== undefined;
  k.d.report(
    'chords: Done closes the sheet onto the hymn page',
    !left && page,
    `grabber ${left ? 'still shown' : 'gone'}, page ${page ? 'shown' : 'none'}`,
  );
}

/** The three chords as the sheet must show them. */
const expected = three.map((chord) => {
  const name = Chord.format(chord, inC);
  const fingering = Option.getOrThrow(fingeringOf(chord, inC));
  const playedAs = Option.map(fingering.playedAs, (as) => Chord.format(as, inC));
  return { name, fingering, playedAs, label: told(fingering, name, playedAs) };
});

/**
 * The sheet raised by a drag of its grabber to the top, once it rests at
 * half height and 2.5 s more: on the simulator a drag as soon as it comes
 * to rest moves nothing, and one 2.5 s later raises it. One more drag at
 * most, each counted with where it left the grabber, so a sheet that needs
 * two shows in the line.
 */
async function raised(k: Kit) {
  const half = await k.settled();
  await Bun.sleep(2500);
  let drags = 0;
  const moves: string[] = [];
  for (let grab = half; drags < 2 && grab?.rect && grab.value !== 'Expanded'; drags++) {
    const from = `${grab.value} at ${Math.round(grab.rect.y)}`;
    await k.pan(grab.rect, 80 - grab.rect.y - grab.rect.height / 2, 500);
    grab = find(await k.all(), 'Sheet Grabber');
    moves.push(`${from} to ${grab?.value ?? 'none'} at ${Math.round(grab?.rect?.y ?? -1)}`);
  }
  return { drags, moves };
}

/** Three chords by link, the sheet raised to full height: each box named, the first frets shown, each dot in the accent where the box puts it. */
async function threeChecks(k: Kit) {
  await k.link(threeLink);
  const { drags, moves } = await raised(k);
  const ns = await k.all();
  const full = find(ns, 'Sheet Grabber')?.value ?? 'none';
  const images = expected.map((e) => ns.find((n) => n.type === 'Image' && n.label === e.label));
  const shot = await k.d.screenshot('chords-three', 402);
  const ground = hex(theme.light.ground);
  const fretInk = (rect: Rect) => {
    let ink = 0;
    for (let x = rect.x + 2; x < rect.x + 26; x += 0.5)
      for (let y = rect.y + MARKS + 5; y < rect.y + MARKS + 23; y += 0.5)
        if (!near(shot.at(x * shot.scale, y * shot.scale), ground)) ink++;
    return ink;
  };
  const words = expected.flatMap((e, b) => {
    const rect = images[b]?.rect;
    if (e.fingering.first < 2) return [];
    return [{ word: `${e.fingering.first}fr`, ink: rect ? fretInk(rect) : 0 }];
  });
  const sheetFrom = find(ns, 'Sheet Grabber')?.index ?? Number.POSITIVE_INFINITY;
  const parts = ns.filter(
    (n) =>
      (n.index ?? 0) > sheetFrom &&
      /^(\d+fr|x|o|[1-4])$/.test(n.label ?? '') &&
      images.some((image) => image?.rect && inBox(image.rect, n)),
  );
  k.d.report(
    'chords: three chords by link, each box named by its words (played as told), the first fret drawn and its drawing no element, the sheet raised to full height',
    images.every((n) => n !== undefined) &&
      expected.some((e) => Option.isSome(e.playedAs)) &&
      words.length >= 1 &&
      words.every((w) => w.ink >= 8) &&
      parts.length === 0 &&
      full === 'Expanded',
    `boxes ${images.map((n) => (n ? 'named' : 'none')).join(' ')} first frets ${words.map((w) => `${w.word} ink ${w.ink}`).join(', ')}; drawing told ${parts.map((n) => n.label).join(' ') || 'none'} sheet ${full} after ${drags} drag${drags === 1 ? '' : 's'} (${moves.join('; ')})`,
  );
  const accent = hex(theme.light.accent);
  const dots = expected.flatMap((e, b) => {
    const rect = images[b]?.rect;
    if (!rect) return [{ at: `${e.name} none`, ok: false }];
    return e.fingering.strings.flatMap((play, s) => {
      if (play._tag !== 'Fretted') return [];
      const x = rect.x + xOf(s) - DOT / 2 + 3;
      const y = rect.y + yOf(play.fret - e.fingering.first + 1);
      const seen = shot.at(Math.round(x * shot.scale), Math.round(y * shot.scale));
      return [
        {
          at: `${e.name}:${s}=${seen.join(',')}@${Math.round(x)},${Math.round(y)}`,
          ok: near(seen, accent),
        },
      ];
    });
  });
  k.d.report(
    "chords: each held string's dot is drawn in the accent where the box puts it",
    dots.length >= 6 && dots.every((dot) => dot.ok),
    `${dots.filter((dot) => dot.ok).length} of ${dots.length} dots in the accent; off ${
      dots
        .filter((dot) => !dot.ok)
        .map((dot) => dot.at)
        .join(' ') || 'none'
    }`,
  );
}

/** A drag down the grabber closing the sheet. */
async function dragClose(k: Kit) {
  const grab = find(await k.all(), 'Sheet Grabber')?.rect;
  if (grab) await k.pan(grab, Math.min(700, 830 - grab.y), 300);
  const left = find(await k.all(), 'Sheet Grabber') !== undefined;
  k.d.report(
    'chords: a drag down the grabber closes the sheet',
    grab !== undefined && !left,
    `grabber ${grab ? 'dragged' : 'none'}, after ${left ? 'still shown' : 'gone'}`,
  );
}
