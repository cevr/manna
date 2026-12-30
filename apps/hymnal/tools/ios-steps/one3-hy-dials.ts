/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive, a host boundary: it drives the pilot through agent-device one step after another and reads its tree and screenshots, as tools/ios-pilot.ts does. */

/**
 * The dials' iOS checks (unit one3-hy-dials), run by `tools/ios-pilot.ts`
 * on hymn 100 (Db, chords on the beat): the key button's tap opening the key
 * and capo dials over the bar and closing them, read expanded while open; a
 * page press closing them; a drag turning the key and the capo a stop, the
 * reset chip and a double tap turning the key home; the KEY wheel held out
 * of the key button (the page dimmed, the button ringed, the wheel hidden
 * from VoiceOver) and Key ♯ picked by sliding to it, a semitone up with the
 * dials shut; the dials' panel casting its shadow in light and dark; in the
 * sheet, the tempo dial (its read-out, `Tap`, a turn, `Reset tempo`), the
 * chip's 44-point box, and the placement dial (its level-2 heading, a turn
 * to each choice shown on a line of the hymn with its sentence, the switch
 * `Use global` on while followed, each part in place at every text size). Each
 * check prints one line, `ok` or `FAIL`, named `dials: …`.
 */

import { openLink, contentSize, appearance, reduceMotion } from '../ios-sim';
import { everyTake } from '../ios-takes';
import { describePoint, describeAll } from '../ios-describe';
import { type Bitmap, bitmap } from '../ios-bitmap';
import { filmed } from '../ios-film';
import { Option } from 'effect';

import { ITEM, itemsOf, ORIGIN_X, overOf, slotOf } from '../../src/player/wheel';
import { theme } from '../../src/theme';
import { midFade, readFilm, seenOf, solidOf } from '../../app-one3/dials/film';
import type { IosDrive } from './one3-hy-player';

/** The dials' stop, in points: `src/player/dial.ts`'s `DETENT`, which the tools' typecheck cannot import (its `~` paths are the app's). A drift shows as a drag that lands off its stop. */
const DETENT = 52;

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  type?: string;
  label?: string;
  identifier?: string;
  value?: string;
  ref?: string;
  rect?: Rect;
  selected?: boolean;
};

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const sum = (c: Rgb) => c[0] + c[1] + c[2];
const centre = (r: Rect) =>
  [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] as const;

/**
 * The screen filmed while `act` runs and `ms` after it, as frames at 60 a
 * second cut to `crop` (points; the video is at device pixels, `scale` to a
 * point): `simctl io recordVideo`, then `ffmpeg`. The frames are sorted by
 * name: Bun's `ls` gives them in no order.
 */
const film = async (
  udid: string,
  name: string,
  scale: number,
  crop: Rect,
  act: () => Promise<unknown>,
  ms: number,
): Promise<Bitmap[]> => {
  const px = (n: number) => Math.round(n * scale);
  const filter = `fps=60,crop=${px(crop.width)}:${px(crop.height)}:${px(crop.x)}:${px(crop.y)}`;
  return filmed({ udid, name, filter }, act, ms, bitmap);
};

/** The pilot's tree, its reads, and the hymn page each check starts from. */
const reader = ({ udid, drive, open }: IosDrive) => {
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const find = (ns: Node[], label: string, type?: string) =>
    ns.find((n) => n.label === label && (type === undefined || n.type === type));
  const until = async (label: string, type: string | undefined, ms: number) => {
    for (let t = 0; t < ms; t += 400) {
      const hit = find(await all(), label, type);
      if (hit) return hit;
      await Bun.sleep(400);
    }
    return undefined;
  };
  const gone = async (label: string, type: string | undefined, ms: number) => {
    for (let t = 0; t < ms; t += 400) {
      if (!find(await all(), label, type)) return true;
      await Bun.sleep(400);
    }
    return false;
  };
  /** Hymn 100's page by its link, sent once the list is up. */
  const hymn = async () => {
    await open();
    await until('Hymns', undefined, 8000);
    await openLink(udid, 'hymnal://hymns/100');
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await until('Play hymn 100', 'Button', 8000);
    await Bun.sleep(600);
  };
  const key = async () => find(await all(), 'Key', 'Button');
  const press = async (rect: Rect | undefined) => {
    const [x, y] = centre(rect ?? { x: 0, y: 0, width: 0, height: 0 });
    return drive(['press', String(x), String(y)]);
  };
  /** Chords on with the dials shut: a tap turns chords on while they are off, and the dials open on the next. */
  const chordsOn = async () => {
    await press((await key())?.rect);
    if (await until('Capo', 'Slider', 2000)) {
      await press((await key())?.rect);
      await gone('Capo', 'Slider', 3000);
    }
  };
  /** The open sheet raised to its full height by its grabber, above its title, where iOS draws it at its own size (a lower sheet floats drawn at 0.96). */
  const raise = async () => {
    const title = (await all()).find((n) => /^100, Great Is Thy Faithfulness/.test(n.label ?? ''));
    const y = (title?.rect?.y ?? 560) - 24;
    await drive(['gesture', 'pan', '201', String(y), '0', String(-y + 80), '500']);
    await Bun.sleep(1200);
  };
  const openDials = async () => {
    await press((await key())?.rect);
    return until('Key', 'Slider', 3000);
  };
  /** A drag across a dial's row by `stops` stops (to the left turns it up), from its centre. */
  const turn = async (row: Node | undefined, stops: number) => {
    const [x, y] = centre(row?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    await drive(['gesture', 'pan', String(x), String(y), String(-stops * DETENT), '0', '600']);
    await Bun.sleep(900);
  };
  /** An element's hint (`help`) and custom actions as idb reads the whole screen, found by its label: agent-device reads neither. */
  const told = async (label: string) => {
    let out = await describeAll(udid);
    for (let tries = 0; tries < 3 && out.exitCode !== 0; tries++) {
      await Bun.sleep(1000);
      out = await describeAll(udid);
    }
    try {
      const read: { help?: string | null; custom_actions?: string[]; AXLabel?: string | null }[] =
        JSON.parse(out.stdout.toString());
      const one = read.find((n) => n.AXLabel === label);
      return { hint: one?.help ?? '', actions: one?.custom_actions ?? [] };
    } catch {
      return { hint: `unread: ${out.stderr.toString().slice(0, 200)}`, actions: [] };
    }
  };
  /** The element at a node's centre as idb reads it: its hint (`help`) and its custom actions, which agent-device does not read. */
  const described = async (n: Node | undefined) => {
    const [x, y] = centre(n?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
    let out = await describePoint(udid, x, y);
    for (let tries = 0; tries < 3 && out.exitCode !== 0; tries++) {
      await Bun.sleep(1000);
      out = await describePoint(udid, x, y);
    }
    try {
      const read: { help?: string | null; custom_actions?: string[]; AXLabel?: string | null } =
        JSON.parse(out.stdout.toString());
      return {
        hint: read.help ?? '',
        actions: read.custom_actions ?? [],
        label: read.AXLabel ?? '',
      };
    } catch {
      return { hint: `unread: ${out.stderr.toString().slice(0, 200)}`, actions: [], label: '' };
    }
  };
  return {
    all,
    find,
    until,
    gone,
    hymn,
    key,
    press,
    told,
    raise,
    chordsOn,
    openDials,
    turn,
    described,
  };
};

/** A node's value, '' when it has none or is missing. */
const val = (n: Node | undefined) => n?.value ?? '';
/** A node's top, past any screen's when it is missing. */
const topOf = (n: Node | undefined) => n?.rect?.y ?? 9999;

/** The key button's tap opening and closing the dials over the bar, on hymn 100. */
async function barDials(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report } = d;
  await r.hymn();
  await r.chordsOn();
  const shut = await r.key();
  const shutHint = (await r.described(shut)).hint;
  const keyRow = await r.openDials();
  const ns = await r.all();
  const capo = r.find(ns, 'Capo', 'Slider');
  const open = r.find(ns, 'Key', 'Button');
  const hints = [shutHint, (await r.described(open)).hint];
  report(
    "dials: the key button's hint says what a tap does: open the dials, then close them",
    hints[0] === 'Opens the key and capo dials' && hints[1] === 'Closes the key and capo dials',
    `hint shut "${hints[0]}" open "${hints[1]}"`,
  );
  report(
    'dials: a tap on Key opens the key and capo dials over the bar, the key read expanded',
    val(keyRow) === 'Db' &&
      val(capo) === 'No capo' &&
      topOf(keyRow) < topOf(shut) &&
      topOf(capo) < topOf(keyRow) &&
      val(open) === 'expanded' &&
      val(shut) === '',
    `shut value="${val(shut)}" open value="${val(open)}" key="${val(keyRow)}" capo="${val(capo)}" rows y=${topOf(capo)},${topOf(keyRow)} bar key y=${topOf(shut)}`,
  );
  await r.press((await r.key())?.rect);
  const closed = await r.gone('Key', 'Slider', 3000);
  const after = val(await r.key());
  report(
    'dials: a second tap on Key closes them, the key no longer expanded',
    closed && after === '',
    `dials gone=${closed} value="${after}"`,
  );
}

/** A press on the page over the bar closes the dials. */
async function pagePress(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive } = d;
  await r.openDials();
  await drive(['press', '200', '300']);
  const paged = await r.gone('Key', 'Slider', 3000);
  report('dials: a press on the page over the bar closes them', paged, `dials gone=${paged}`);
}

/** A drag and a double tap on the key row. */
async function keyTurn(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive } = d;

  await r.openDials();
  await r.turn(r.find(await r.all(), 'Key', 'Slider'), 1);
  const up = r.find(await r.all(), 'Key', 'Slider');
  const reset = await r.until('Reset', 'Button', 2000);
  const told = await r.told('Reset');
  report(
    'dials: a drag one stop on the key row turns the key to D, read as its value, and Reset stands with its hint',
    up?.value === 'D' && reset !== undefined && told.hint === 'Back to Db, with no capo',
    `key="${up?.value}" reset=${reset ? 'shown' : 'none'} its hint "${told.hint}"`,
  );
  const [kx, ky] = centre(up?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  await drive(['press', String(kx), String(ky), '--double-tap']);
  const shut = await r.gone('Key', 'Slider', 3000);
  await r.openDials();
  const homed = r.find(await r.all(), 'Key', 'Slider');
  report(
    "dials: a double tap on the key row turns it home to the hymn's key, and the dials close once it is shown",
    shut && homed?.value === 'Db' && r.find(await r.all(), 'Reset', 'Button') === undefined,
    `closed after the double tap ${shut}; key on reopening="${homed?.value}"`,
  );
}

/** A drag on the capo row, then Reset: the rows turn home and the dials close once it is shown. */
async function capoReset(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report } = d;
  await r.turn(r.find(await r.all(), 'Capo', 'Slider'), 2);
  const capoed = r.find(await r.all(), 'Capo', 'Slider');
  await r.press((await r.until('Reset', 'Button', 2000))?.rect);
  const shut = await r.gone('Key', 'Slider', 3000);
  await r.openDials();
  const after = await r.all();
  report(
    'dials: a drag on the capo row sets the capo, and Reset brings key and capo back and closes the dials',
    capoed?.value !== undefined &&
      capoed.value !== 'No capo' &&
      shut &&
      r.find(after, 'Capo', 'Slider')?.value === 'No capo' &&
      r.find(after, 'Key', 'Slider')?.value === 'Db',
    `capo after the drag="${capoed?.value}" closed after Reset ${shut}; on reopening capo="${r.find(after, 'Capo', 'Slider')?.value}" key="${r.find(after, 'Key', 'Slider')?.value}"`,
  );
  await r.press((await r.key())?.rect);
  await r.gone('Key', 'Slider', 3000);
}

/** The KEY wheel: held open out of the key button, Key ♯ picked by sliding to it. */
async function wheel(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive, screenshot } = d;
  const button = await r.key();
  const [, oy] = centre(button?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  const ground = hex(theme.light.ground);
  const before = await screenshot('dials-wheel-before', 402);
  const target = (await r.all()).find((n) => {
    if (!n.ref || !n.rect || n.rect.width > 200) return false;
    const [x, y] = centre(n.rect);
    const at = { x: x - ORIGIN_X, y: y - oy };
    return at.y < -120 && Option.contains(overOf(itemsOf(false), at), 'keyUp');
  });
  const held = drive([
    'gesture',
    'drag',
    `@${button?.ref}`,
    `@${target?.ref}`,
    '900',
    '700',
    '400',
  ]);
  await Bun.sleep(1250);
  const shot = await screenshot('dials-wheel-open', 402);
  const tree = await r.all();
  await held;
  await Bun.sleep(900);
  const page = (s: typeof shot) => s.at(200 * s.scale, 300 * s.scale);
  const ring = shot.at((ORIGIN_X - 40) * shot.scale, oy * shot.scale);
  const pageLit = sum(page(before));
  const pageDim = sum(page(shot));
  report(
    'dials: a hold on Key opens the KEY wheel: the page dimmed, the key ringed, the wheel hidden from VoiceOver',
    pageDim < pageLit - 40 &&
      sum(ring) < sum(ground) - 120 &&
      !tree.some((n) => /^(Key ♭|Key ♯|Reset|Chords off)$/.test(n.label ?? '')),
    `page ${page(before).join(',')} → ${page(shot).join(',')}; ring pixel ${ring.join(',')}; wheel words in tree=${tree.filter((n) => /^Key [♭♯]$/.test(n.label ?? '')).length}; slid to "${target?.label ?? target?.type}"`,
  );
  const shown = await r.until('Key', 'Slider', 0);
  const row = await r.openDials();
  report(
    'dials: sliding to Key ♯ and letting go steps the key a semitone up with the dials shut',
    shown === undefined && row?.value === 'D',
    `dials during the pick=${shown ? 'open' : 'shut'}; key after="${row?.value}"`,
  );
  await r.press((await r.until('Reset', 'Button', 2000))?.rect);
  await Bun.sleep(600);
  await r.press((await r.key())?.rect);
  await r.gone('Key', 'Slider', 3000);
}

/** The dials' panel's shadow under its foot, darker than the page there, in `scheme`. */
async function shadow(d: IosDrive, r: ReturnType<typeof reader>, scheme: 'light' | 'dark') {
  const { report, screenshot } = d;
  await r.hymn();
  await r.chordsOn();
  const row = await r.openDials();
  await Bun.sleep(800);
  const shot = await screenshot(`dials-shadow-${scheme}`, 402);
  const panelFoot = (row?.rect?.y ?? 0) + (row?.rect?.height ?? 0) + 22;
  const x = 380;
  let foot = panelFoot;
  const panel = hex(theme[scheme].panel);
  for (let y = panelFoot - 30; y < panelFoot + 30; y += 0.5) {
    const c = shot.at(x * shot.scale, y * shot.scale);
    if (c.every((v, i) => Math.abs(v - (panel[i] ?? 0)) <= 6)) foot = y;
  }
  const under = shot.at(x * shot.scale, (foot + 3) * shot.scale);
  const far = shot.at(x * shot.scale, (foot - 140) * shot.scale);
  const ground = hex(theme[scheme].ground);
  report(
    `dials: the dials' panel casts its shadow on the page, ${scheme}`,
    sum(under) < sum(ground) - 3 && sum(under) > sum(ground) - 90,
    `panel foot y=${foot.toFixed(1)} pixel under it ${under.join(',')} ground ${ground.join(',')} (page over the panel ${far.join(',')})`,
  );
  await r.press((await r.key())?.rect);
  await r.gone('Key', 'Slider', 3000);
}

/** The sheet's tempo and placement dials, and the chip's box. */
async function sheet(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report } = d;
  await r.hymn();
  await r.chordsOn();
  await r.press(r.find(await r.all(), 'Open player', 'Button')?.rect);
  const tempo = await r.until('Tempo', 'Slider', 6000);
  await Bun.sleep(1200);
  await r.raise();
  let ns = await r.all();
  const tap = r.find(ns, 'Tap', 'Button');
  report(
    'dials: the tempo dial at 100% with the beat and bpm as one element and Tap',
    r.find(ns, 'Tempo', 'Slider')?.value === '100%' &&
      ns.some((n) => n.label === 'quarter note = 90') &&
      !ns.some((n) => n.label === '♩' || n.label === ' = 90') &&
      tap !== undefined &&
      !r.find(ns, 'Reset tempo', 'Button'),
    `tempo="${tempo?.value}" read-out=${ns.some((n) => n.label === 'quarter note = 90')} tap=${tap ? 'shown' : 'none'}`,
  );
  report(
    "dials: a chip's button is 44 points high and at least 44 wide round its pill",
    Math.round(tap?.rect?.height ?? 0) === 44 && (tap?.rect?.width ?? 0) >= 44,
    `Tap box ${tap?.rect?.width}x${tap?.rect?.height}`,
  );
}

/** A turn of the tempo dial and Reset tempo. */
async function tempoTurn(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report } = d;
  let ns = await r.all();
  await r.turn(r.find(ns, 'Tempo', 'Slider'), 1);
  ns = await r.all();
  const away = r.find(ns, 'Tempo', 'Slider')?.value;
  const resetChip = r.find(ns, 'Reset tempo', 'Button');
  await r.press(resetChip?.rect);
  await Bun.sleep(900);
  ns = await r.all();
  report(
    'dials: a drag on the tempo row sets 105%, Reset tempo stands, and its press sets 100%',
    away === '105%' &&
      resetChip !== undefined &&
      r.find(ns, 'Tempo', 'Slider')?.value === '100%' &&
      !r.find(ns, 'Reset tempo', 'Button'),
    `after the drag="${away}" reset=${resetChip ? 'shown' : 'none'} after its press="${r.find(ns, 'Tempo', 'Slider')?.value}"`,
  );
}

/** The placement section's parts as VoiceOver reads them: the dial, the picture of its line, the sentence under it, and Use global with what it stands on. */
const placed = (ns: Node[]) => {
  const at = (is: (label: string, n: Node) => boolean) => ns.find((n) => is(n.label ?? '', n));
  return {
    dial: at((l, n) => l === 'Chord placement' && n.type === 'Slider'),
    picture: at((l) => l.startsWith('Example: ')),
    says: at((l) => /^(Chords change|Fewer changes)/.test(l)),
    global: at((l, n) => l === 'Use global chord placement' && n.type === 'Switch'),
    stands: at((l) => /All hymns: /.test(l)),
  };
};

/** The placement dial, the line that shows its choice, and Use global, further down the sheet. */
async function placement(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive } = d;
  await drive(['scroll', 'down']);
  await Bun.sleep(1000);
  const heading = r.find(await r.all(), 'Chord placement', 'Other');
  const read = async () => {
    const seen = placed(await r.all());
    return {
      dial: seen.dial?.value,
      picture: seen.picture?.label,
      says: seen.says?.label,
      state: `${seen.global?.value} ${seen.stands?.label}`,
    };
  };
  const press = async () => {
    await r.press(placed(await r.all()).global?.rect);
    await Bun.sleep(900);
  };
  const first = await read();
  await r.turn(placed(await r.all()).dial, 1);
  const simpler = await read();
  await r.turn(placed(await r.all()).dial, 1);
  const file = await read();
  await press();
  const back = await read();
  await press();
  const kept = await read();
  await press();
  const again = await read();
  report(
    'dials: under its level-2 heading the placement dial shows a line of the hymn with its chords as each choice lays them, and one sentence for it',
    heading?.value === '2' &&
      first.dial === 'On the beat' &&
      simpler.dial === 'Simpler' &&
      file.dial === 'As the tune plays' &&
      first.picture !== undefined &&
      simpler.picture !== undefined &&
      simpler.picture !== first.picture &&
      new Set([first.says, simpler.says, file.says]).size === 3 &&
      back.picture === first.picture,
    [first, simpler, file].map((s) => `${s.dial}: ${s.says} [${s.picture}]`).join(' | '),
  );
  report(
    'dials: Use global is on until the hymn has a placement of its own, says what all hymns use and what this one does, and turns both ways',
    first.state === '1 All hymns: On the beat' &&
      simpler.state === '0 This hymn: Simpler. All hymns: On the beat' &&
      file.state === '0 This hymn: As the tune plays. All hymns: On the beat' &&
      back.state === first.state &&
      back.dial === 'On the beat' &&
      kept.state === '0 This hymn: On the beat. All hymns: On the beat' &&
      again.state === first.state,
    [first, simpler, file, back, kept, again].map((s) => s.state).join(' | '),
  );
  await placementSizes(d, r);
}

/** The dark points of a light shot in the card's right margin, 4 to 11 points in from its edge at 377, beside the line: a word run out of the card. */
const inkedMargin = (
  shot: Awaited<ReturnType<IosDrive['screenshot']>>,
  line: Rect | undefined,
): number => {
  let inked = 0;
  for (let y = line?.y ?? 0; y < (line?.y ?? 0) + (line?.height ?? 0); y += 1)
    for (let x = 366; x <= 373; x += 1)
      if (sum(shot.at(x * shot.scale, y * shot.scale)) < 600) inked += 1;
  return inked;
};

/** The gaps between the placement dial's three names in a shot, in points: the two widest runs of columns with no ink between the first name and the last, over the band the names stand in, under their ticks. */
const nameGaps = (
  shot: Awaited<ReturnType<IosDrive['screenshot']>>,
  dial: Rect | undefined,
): readonly number[] => {
  if (!dial) return [];
  const { scale } = shot;
  const left = Math.round((dial.x + 4) * scale);
  const right = Math.round((dial.x + dial.width - 4) * scale);
  const middle = dial.y + dial.height / 2;
  const [top, bottom] = [Math.round((middle - 9) * scale), Math.round((middle + 13) * scale)];
  const ground = shot.at(left, Math.round(middle * scale));
  const inked: number[] = [];
  for (let x = left; x <= right; x += 1)
    for (let y = top; y <= bottom; y += 1)
      if (!close(shot.at(x, y), ground, 40)) {
        inked.push(x);
        break;
      }
  return inked
    .slice(1)
    .map((x, k) => (x - (inked[k] ?? x) - 1) / scale)
    .toSorted((a, b) => b - a)
    .slice(0, 2);
};

/** The least gap between two of the placement dial's names, in points: near the default size's own, so they never read as one phrase. */
const NAME_GAP = 12;

/** The placement section at the least, the default and the largest text size, light and dark, the app opened anew at each since it reads the size as it comes to the front: the dial, its line and its sentence on the screen at once with Use global under them, none over the next, and no word of the line in the card's right margin. */
async function placementSizes(d: IosDrive, r: ReturnType<typeof reader>) {
  const sizes = ['extra-small', 'large', 'accessibility-extra-extra-extra-large'] as const;
  const seen: string[] = [];
  const gaps: string[] = [];
  let whole = true;
  let apart = true;
  for (const size of sizes) {
    await contentSize(d.udid, size);
    await sheetSizes(r);
    for (let tries = 0; tries < 10; tries++) {
      const top = placed(await r.all()).dial?.rect?.y ?? 9999;
      if (Math.abs(top - 120) < 30) break;
      const by = Math.max(-300, Math.min(300, 120 - top));
      await d.drive(['gesture', 'pan', '12', String(450 - by / 2), '0', String(by), '900']);
      await Bun.sleep(900);
    }
    const now = placed(await r.all());
    const rects = [now.dial, now.picture, now.says, now.stands].map((n) => n?.rect);
    const fits = rects.every(
      (rect, k) =>
        rect !== undefined &&
        rect.x >= 0 &&
        rect.x + rect.width <= 402 &&
        (k === 3 || (rect.y >= 62 && rect.y + rect.height <= 874)) &&
        rect.y >= (rects[k - 1]?.y ?? 0) + (rects[k - 1]?.height ?? 0) - 1,
    );
    whole &&= fits;
    seen.push(
      `${size}: ${rects.map((rect) => (rect ? `${Math.round(rect.y)}+${Math.round(rect.height)}` : 'none')).join(' ')}`,
    );
    for (const scheme of ['light', 'dark'] as const) {
      await appearance(d.udid, scheme);
      await Bun.sleep(700);
      const shot = await d.screenshot(`placement-${size}-${scheme}`, 402);
      const between = nameGaps(shot, now.dial?.rect);
      apart &&= between.length === 2 && between.every((gap) => gap >= NAME_GAP);
      gaps.push(`${size} ${scheme}: ${between.map((gap) => gap.toFixed(1)).join(' ')}`);
      if (scheme === 'light') {
        const inked = inkedMargin(shot, now.picture?.rect);
        whole &&= inked === 0;
        seen.push(`ink in the card's right margin: ${inked}`);
      }
    }
    await appearance(d.udid, 'light');
  }
  await contentSize(d.udid, 'large');
  await Bun.sleep(900);
  d.report(
    'dials: the placement dial, its line, its sentence and Use global stand one under another at every text size, the line inside its card',
    whole,
    seen.join(' | '),
  );
  d.report(
    "dials: the placement dial's names stand 12 points apart or more at every text size",
    apart,
    gaps.join(' | '),
  );
}

/** The share of the way from `from` to `to` a value stands, in 0..1. */
const share = (v: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (v - from) / (to - from || 1)));

/** How a row's name (`KEY`, `CAPO`) is read through an open: in each frame, 0 to 1. */
type NameReading = (
  frames: Bitmap[],
  scale: number,
  middle: number,
  colour: Rgb,
) => ReadonlyArray<number>;

/** A name's own ink: the pixels the open frame draws in the name's colour in its column, 20 points either side of the row's middle. */
const nameInk = (open: Bitmap, scale: number, middle: number, colour: Rgb) => {
  const ink: Array<readonly [number, number]> = [];
  for (let y = (middle - 20) * scale; y < (middle + 20) * scale; y++)
    for (let x = 10 * scale; x < 100 * scale; x++)
      if (close(open.at(x, y), colour, 20)) ink.push([x, y]);
  return ink;
};

/** A name on the panel fading where it stands: how solid its own ink is (`solidOf`), the same for two names that fade together whatever page lies under each. */
const nameSolid: NameReading = (frames, scale, middle, colour) => {
  const [shut, open] = [frames[0], frames.at(-1)];
  if (!shut || !open) return [];
  const ink = nameInk(open, scale, middle, colour);
  return frames.map((f) => solidOf(f, shut, open, ink));
};

/**
 * A name on the springing panel: of its own ink, the pixels drawn in its
 * colour, past those the closed frame has there, as a share of the open
 * frame's. The page's words seen through the fading panel lie outside the
 * name's ink, so they are not counted.
 */
const nameShares: NameReading = (frames, scale, middle, colour) => {
  const open = frames.at(-1);
  const ink = (open && nameInk(open, scale, middle, colour)) ?? [];
  const count = (f: Bitmap) => ink.filter(([x, y]) => close(f.at(x, y), colour, 20)).length;
  const counts = frames.map(count);
  const before = counts[0] ?? 0;
  const after = counts.at(-1) ?? 0;
  return counts.map((n) => share(n, before, after));
};

/** A frame with the page's find capsule read as it stands shut: the capsule goes at once as the panel comes, over ground the panel barely changes, so its going reads as a panel most of the way solid. */
const withoutCapsule = (
  frame: Bitmap,
  shut: Bitmap,
  capsule: Rect | undefined,
  top: number,
  scale: number,
): Bitmap => {
  if (capsule === undefined) return frame;
  const [left, right] = [(capsule.x - 3) * scale, (capsule.x + capsule.width + 3) * scale];
  const [above, below] = [
    (capsule.y - top - 3) * scale,
    (capsule.y - top + capsule.height + 3) * scale,
  ];
  return {
    ...frame,
    at: (x, y) => (x >= left && x <= right && y >= above && y <= below ? shut : frame).at(x, y),
  };
};

/** How far a channel sum must differ from the shut frame to be a change, as `film.ts` counts one. */
const CHANGED = 30;

/** A frame whose changes from the shut one narrower than a point read as the shut frame: the recorder draws single pixels otherwise than in its first frame, before any panel, and one of them beyond a springing panel's edge reads as a panel that wide. The panel draws nothing narrower than a point. */
const withoutSpecks = (frame: Bitmap, shut: Bitmap, scale: number): Bitmap => {
  const changed = (x: number, y: number) =>
    x >= 0 &&
    x < frame.width &&
    frame.at(x, y).reduce((far, v, i) => far + Math.abs(v - (shut.at(x, y)[i] ?? 0)), 0) > CHANGED;
  const wide = (x: number, y: number) => {
    let run = 1;
    for (let left = x - 1; run < scale && changed(left, y); left--) run++;
    for (let right = x + 1; run < scale && changed(right, y); right++) run++;
    return run >= scale;
  };
  return {
    ...frame,
    at: (x, y) => (changed(x, y) && !wide(x, y) ? shut : frame).at(x, y),
  };
};

/** The panel's open and close, filmed with Reduce Motion as it stands, read by `app-one3/dials/film.ts`: its width on the frames it is seen in (half solid where drawn), its fade (the frames between 5 and 95 % solid), its rows' stagger (the frames between each row's name a quarter seen). */
async function filmPanel(
  d: IosDrive,
  r: ReturnType<typeof reader>,
  name: string,
  names: NameReading,
) {
  const ns = await r.all();
  const capo = r.find(ns, 'Capo', 'Slider')?.rect ?? { x: 0, y: 600, width: 0, height: 31 };
  const key = r.find(ns, 'Key', 'Slider')?.rect ?? { x: 0, y: 660, width: 0, height: 31 };
  const button = (await r.key())?.rect;
  await r.press(button);
  await r.gone('Key', 'Slider', 3000);
  const capsule = (await r.all()).find((n) => n.identifier === 'find-capsule')?.rect;
  const top = capo.y - 50;
  const crop = { x: 0, y: top, width: 402, height: key.y + key.height + 40 - top };
  const scale = 3;
  const line = (capo.y + capo.height + key.y) / 2 - top;
  const openFrames = await film(d.udid, `${name}-open`, scale, crop, () => r.press(button), 700);
  const closeFrames = await film(d.udid, `${name}-close`, scale, crop, () => r.press(button), 700);
  const shut = openFrames[0] ?? closeFrames.at(-1);
  const shown = openFrames.at(-1) ?? closeFrames[0];
  const read = (frames: Bitmap[]) => {
    if (!shut || !shown) return [];
    const clear = (f: Bitmap) =>
      withoutSpecks(withoutCapsule(f, shut, capsule, top, scale), shut, scale);
    return readFilm(frames.map(clear), shut, clear(shown), line * scale);
  };
  const opening = read(openFrames);
  const closing = read(closeFrames);
  const seen = seenOf(opening);
  const widths = seen.map((f) => f.width);
  const muted = hex(theme.light.muted);
  const lit = (shares: ReadonlyArray<number>) => shares.findIndex((s) => s >= 0.25);
  const keyRow = lit(names(openFrames, scale, key.y + key.height / 2 - top, muted));
  const capoRow = lit(names(openFrames, scale, capo.y + capo.height / 2 - top, muted));
  return {
    least: Math.min(...widths),
    most: Math.max(...widths),
    openFade: midFade(opening),
    closeFade: midFade(closing),
    first: seen.slice(0, 3),
    stagger: capoRow - keyRow,
    frames: opening.length,
    filmed: Math.min(opening.length, closing.length),
  };
}

type Panel = Awaited<ReturnType<typeof filmPanel>>;

/** Three films of the panel, each one's readings held to `right`. */
const filmsOfPanel = (
  d: IosDrive,
  r: ReturnType<typeof reader>,
  name: string,
  names: NameReading,
  right: (film: Panel) => boolean,
) =>
  everyTake(async (n) => {
    await r.openDials();
    const f = await filmPanel(d, r, `${name}-${n}`, names);
    const first = f.first.map((s) => `${s.width.toFixed(2)}@${s.share.toFixed(2)}`).join(' ');
    return {
      frames: f.filmed,
      ok: right(f),
      seen: `widths while seen ${f.least.toFixed(2)}..${f.most.toFixed(2)} of its rest, first ${first}, mid-fade open ${f.openFade} close ${f.closeFade}, capo row half-seen ${f.stagger} frames after the key row, ${f.frames} frames`,
    };
  });

/** The dials' popover's motion: a spring out of the key button and a fade over the whole close; with Reduce Motion, turned on while the app runs, a fade alone at an even pace; the rows from the bottom up, none with Reduce Motion. */
async function panelMotion(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, udid } = d;
  await r.hymn();
  await r.chordsOn();
  const moving = await filmsOfPanel(
    d,
    r,
    'dials-panel',
    nameShares,
    (f) => f.least < 0.8 && f.most < 1.06 && f.closeFade >= 6 && f.stagger >= 1,
  );
  report(
    "dials: the dials' panel springs out of the key button and fades over the whole close; its rows fade in from the bottom up",
    moving.ok,
    moving.seen,
  );
  await reduceMotion(udid, true);
  await Bun.sleep(1500);
  const still = await filmsOfPanel(
    d,
    r,
    'dials-panel-reduced',
    nameSolid,
    (f) =>
      f.least > 0.98 &&
      f.most < 1.02 &&
      f.openFade >= 2 &&
      f.openFade <= 12 &&
      Math.abs(f.stagger) <= 1,
  );
  await reduceMotion(udid, false);
  report(
    "dials: with Reduce Motion, turned on while the app runs, the dials' panel fades alone, at its size, in about 150 ms, its rows at once",
    still.ok,
    still.seen,
  );
}

/** The sheet's capped texts at the text size set now: the read-out's width, the Tap chip's box, the dials' rows. */
async function sheetSizes(r: ReturnType<typeof reader>) {
  await r.hymn();
  await r.chordsOn();
  await r.press(r.find(await r.all(), 'Open player', 'Button')?.rect);
  await r.until('Tempo', 'Slider', 6000);
  await Bun.sleep(1500);
  await r.raise();
  const ns = await r.all();
  const width = (label: string, type?: string) => r.find(ns, label, type)?.rect?.width ?? 0;
  const height = (label: string, type?: string) => r.find(ns, label, type)?.rect?.height ?? 0;
  return {
    readOut: width('quarter note = 90'),
    tap: width('Tap', 'Button'),
    tapHigh: height('Tap', 'Button'),
    row: height('Tempo', 'Slider'),
  };
}

/** The KEY wheel's words at the text size set now: each word's ink inside its pill (the light run across the pill's middle, the page under the dimmed backdrop being darker), against the pill's edges. */
async function wheelWords(d: IosDrive, r: ReturnType<typeof reader>) {
  await r.hymn();
  await r.chordsOn();
  const button = await r.key();
  const [, oy] = centre(button?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  const held = d.drive(['longpress', String(ORIGIN_X), String(oy), '2600']);
  await Bun.sleep(1500);
  const shot = await d.screenshot('dials-wheel-words', 402);
  await held;
  await Bun.sleep(800);
  const ink = hex(theme.light.ink);
  return (['keyDown', 'keyUp', 'reset', 'chords'] as const).map((item) => {
    const slot = slotOf(item);
    const cx = ORIGIN_X + slot.x;
    const cy = oy + slot.y;
    const light = (x: number, y: number) => sum(shot.at(x * shot.scale, y * shot.scale)) > 600;
    let pillLeft = cx;
    let pillRight = cx;
    for (let x = cx - 75; x < cx + 75; x += 0.5)
      if (light(x, cy)) {
        pillLeft = Math.min(pillLeft, x);
        pillRight = Math.max(pillRight, x);
      }
    let left = 9999;
    let right = -1;
    for (let x = pillLeft; x <= pillRight; x += 0.5)
      for (let y = cy - 8; y <= cy + 8; y += 2) {
        const c = shot.at(x * shot.scale, y * shot.scale);
        if (c.every((v, i) => Math.abs(v - (ink[i] ?? 0)) <= 40)) {
          left = Math.min(left, x);
          right = Math.max(right, x);
        }
      }
    return {
      item,
      inside:
        pillRight - pillLeft >= ITEM.width * 0.8 && left >= pillLeft + 4 && right <= pillRight - 4,
      span: right - left,
    };
  });
}

/** At the largest accessibility text size: the sheet's dial texts grown to v2's cap of 1.3 and no further, the KEY wheel's words to 1.15, each inside its pill. */
async function textSize(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, udid } = d;
  await contentSize(udid, 'large');
  const usual = await sheetSizes(r);
  const usualWords = await wheelWords(d, r);
  await contentSize(udid, 'accessibility-extra-extra-extra-large');
  const largest = await sheetSizes(r);
  const words = await wheelWords(d, r);
  await contentSize(udid, 'large');
  const grown = largest.readOut / (usual.readOut || 1);
  report(
    "dials: at the largest text size the sheet's dial texts grow to v2's cap of 1.3, the chip and the row held round them",
    grown > 1.15 &&
      grown <= 1.34 &&
      largest.tapHigh === 44 &&
      largest.tap / (usual.tap || 1) <= 1.34 &&
      largest.row / (usual.row || 1) <= 1.34,
    `read-out ${usual.readOut} → ${largest.readOut} (×${grown.toFixed(2)}); Tap ${usual.tap}x${usual.tapHigh} → ${largest.tap}x${largest.tapHigh}; tempo row ${usual.row} → ${largest.row}`,
  );
  const wordGrown = Math.max(...words.map((w, k) => w.span / (usualWords[k]?.span || 1)));
  report(
    "dials: at the largest text size the KEY wheel's words grow to 1.15 at most, each inside its pill",
    words.every((w) => w.inside) && wordGrown > 1.05 && wordGrown <= 1.2,
    words
      .map(
        (w, k) =>
          `${w.item} ${usualWords[k]?.span.toFixed(1)}→${w.span.toFixed(1)} inside=${w.inside}`,
      )
      .join(', '),
  );
}

/** Seconds of a place told as `m:ss of m:ss`. */
const seconds = (value: string | undefined) => {
  const m = /(\d+):(\d\d)/.exec(value ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
};

/** Hymn 100's key brought home to Db before a check that turns it: the dials opened, Reset pressed if it stands (the dials close after it), else the dials shut again; the key it was at, and whether it had moved. */
async function homeKey(r: ReturnType<typeof reader>) {
  await r.openDials();
  const moved = await r.until('Reset', 'Button', 1500);
  const from = r.find(await r.all(), 'Key', 'Slider')?.value;
  await r.press(moved?.rect ?? (await r.key())?.rect);
  await Bun.sleep(2500);
  return { from, moved: moved !== undefined };
}

/** A key changed on the KEY wheel while hymn 100 plays: the player takes the recording for the key chosen, at the place it had reached. */
async function keyMidPlay(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive } = d;
  await r.hymn();
  await r.chordsOn();
  const { from, moved } = await homeKey(r);
  await r.press(r.find(await r.all(), 'Play hymn 100', 'Button')?.rect);
  const playing = await r.until('Pause hymn 100', 'Button', 15000);
  await Bun.sleep(6000);
  const button = await r.key();
  const [, oy] = centre(button?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  const target = (await r.all()).find((n) => {
    if (!n.ref || !n.rect || n.rect.width > 200) return false;
    const [x, y] = centre(n.rect);
    const at = { x: x - ORIGIN_X, y: y - oy };
    return at.y < -120 && Option.contains(overOf(itemsOf(false), at), 'keyUp');
  });
  await drive(['gesture', 'drag', `@${button?.ref}`, `@${target?.ref}`, '900', '700', '400']);
  await Bun.sleep(2500);
  await r.press(r.find(await r.all(), 'Open player', 'Button')?.rect);
  const position = await r.until('Position', 'Slider', 6000);
  const ns = await r.all();
  const notice = ns.find((n) => /Recording in printed key/.test(n.label ?? ''));
  const turned = r.find(ns, 'Key', 'Slider')?.value;
  const at = seconds(position?.value);
  report(
    "dials: a key changed on the wheel mid-play takes that key's recording (D, no notice of the printed key) at the place reached",
    playing !== undefined && at >= 7 && turned === 'D' && notice === undefined,
    `from ${from}${moved ? ' (reset to Db first)' : ''}, played=${playing ? 'yes' : 'no'} the sheet's key "${turned}"; position after the change "${position?.value}" (${at}s) notice=${notice ? 'shown' : 'none'}`,
  );
  await r.press(
    r.find(await r.all(), 'Pause', 'Button')?.rect ??
      r.find(await r.all(), 'Pause hymn 100', 'Button')?.rect,
  );
  await r.hymn();
  await r.openDials();
  await r.press((await r.until('Reset', 'Button', 2000))?.rect);
}

/** Whether a pixel is near `want`. */
const close = (c: Rgb, want: Rgb, by = 30) => c.every((v, i) => Math.abs(v - (want[i] ?? 0)) <= by);

/**
 * The key row through a drag of three stops, filmed over its whole width:
 * the notch (the chord-coloured column most inked above the row's names,
 * its unbroken run from its top) at its tallest and at rest, in pixels, and
 * before and after how far, in points, the name in the chord colour (the
 * current stop, by the middle of its ink) stands from the notch's column.
 */
async function filmNotch(d: IosDrive, r: ReturnType<typeof reader>, name: string) {
  const row = r.find(await r.all(), 'Key', 'Slider')?.rect ?? {
    x: 21,
    y: 724,
    width: 360,
    height: 31,
  };
  const crop = { x: row.x, y: row.y - 22, width: row.width, height: 22 + row.height };
  const scale = 3;
  const chord = hex(theme.light.chord);
  const [x, y] = centre(row);
  const frames = await film(
    d.udid,
    name,
    scale,
    crop,
    () => d.drive(['gesture', 'pan', String(x), String(y), String(-3 * DETENT), '0', '1500']),
    900,
  );
  const above = 22 * scale;
  const read = (f: Bitmap) => {
    let column = -1;
    let most = 0;
    for (let xx = 0; xx < f.width; xx++) {
      let n = 0;
      for (let yy = 0; yy < above; yy++) if (close(f.at(xx, yy), chord, 45)) n++;
      if (n > most) {
        most = n;
        column = xx;
      }
    }
    let top = 0;
    while (top < f.height && !close(f.at(column, top), chord, 45)) top++;
    let bottom = top;
    while (bottom < f.height && close(f.at(column, bottom), chord, 45)) bottom++;
    const xs: number[] = [];
    for (let yy = above; yy < f.height; yy += 2)
      for (let xx = 0; xx < f.width; xx++) if (close(f.at(xx, yy), chord, 45)) xs.push(xx);
    xs.sort((a, b) => a - b);
    const middle = xs[Math.floor(xs.length / 2)];
    return {
      height: column < 0 ? 0 : bottom - top,
      off: column < 0 || middle === undefined ? 999 : Math.abs(middle - column) / scale,
    };
  };
  const seen = frames.map(read);
  const rest = seen.at(-1) ?? { height: 0, off: 999 };
  return {
    most: Math.max(...seen.map((s) => s.height)),
    rest: rest.height,
    off: Math.max(rest.off, seen[0]?.off ?? 999),
  };
}

/** The key button's face through a hold: its widest and its resting width, along its middle, in the pill's fill. */
async function filmKey(d: IosDrive, r: ReturnType<typeof reader>, name: string) {
  const button = (await r.key())?.rect ?? { x: 12, y: 790, width: 70, height: 44 };
  const crop = { x: 0, y: button.y + button.height / 2 - 2, width: 140, height: 4 };
  const scale = 3;
  const pill = hex(theme.light.pill);
  const [x, y] = centre(button);
  const frames = await film(
    d.udid,
    name,
    scale,
    crop,
    () => d.drive(['longpress', String(x), String(y), '1400']),
    900,
  );
  const widths = frames.map((f) => {
    let left = -1;
    let right = -1;
    for (let xx = 0; xx < f.width; xx++)
      if (close(f.at(xx, 6), pill, 12)) {
        if (left < 0) left = xx;
        right = xx;
      }
    return left < 0 ? 0 : right - left + 1;
  });
  const rest = widths[0] ?? 1;
  return {
    most: Math.max(...widths) / rest,
    least: Math.min(...widths.filter((w) => w > 0)) / rest,
  };
}

/** The KEY wheel's Key ♭ through a hold: where its pill's light fill stands (the page under the dimmed backdrop is darker) across the frames it is at least half seen in, in points. */
async function filmWheel(d: IosDrive, r: ReturnType<typeof reader>, name: string) {
  const button = (await r.key())?.rect ?? { x: 12, y: 790, width: 70, height: 44 };
  const [x, y] = centre(button);
  const slot = slotOf('keyDown');
  const crop = { x: 0, y: y + slot.y - 40, width: 402, height: -slot.y + 40 };
  const scale = 3;
  const frames = await film(
    d.udid,
    name,
    scale,
    crop,
    () => d.drive(['longpress', String(x), String(y), '1600']),
    1200,
  );
  const spots = frames.map((f) => {
    let n = 0;
    let sx = 0;
    let sy = 0;
    for (let yy = 18 * scale; yy < 60 * scale; yy += 2)
      for (
        let xx = (ORIGIN_X + slot.x - 56) * scale;
        xx < (ORIGIN_X + slot.x + 56) * scale;
        xx += 2
      )
        if (sum(f.at(xx, yy)) > 600) {
          n++;
          sx += xx;
          sy += yy;
        }
    return { n, x: sx / (n || 1) / scale, y: sy / (n || 1) / scale };
  });
  const fullest = Math.max(...spots.map((s) => s.n));
  const seen = spots.filter((s) => s.n > 0.5 * fullest);
  const xs = seen.map((s) => s.x);
  const ys = seen.map((s) => s.y);
  return {
    seen: seen.length,
    moved: Math.max(0, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)),
  };
}

/** The notch's swell, the key button's spring-out and the wheel's spring, each with Reduce Motion off and then on. */
async function smallMotion(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, udid } = d;
  const rm = (on: boolean) => reduceMotion(udid, on);
  await r.hymn();
  await r.chordsOn();
  const wheelMoving = await filmWheel(d, r, 'dials-wheel');
  const keyMoving = await filmKey(d, r, 'dials-key');
  await r.openDials();
  const notchMoving = await filmNotch(d, r, 'dials-notch');
  await r.press((await r.key())?.rect);
  await r.gone('Key', 'Slider', 3000);
  await rm(true);
  await Bun.sleep(1500);
  const wheelStill = await filmWheel(d, r, 'dials-wheel-reduced');
  const keyStill = await filmKey(d, r, 'dials-key-reduced');
  await r.openDials();
  const notchStill = await filmNotch(d, r, 'dials-notch-reduced');
  await rm(false);
  await r.press((await r.key())?.rect);
  report(
    'dials: the notch swells to about 2.2 at each detent of a drag, and not with Reduce Motion; the current key stands under it',
    notchMoving.most >= 1.6 * notchMoving.rest &&
      notchStill.most <= 1.15 * notchStill.rest &&
      notchStill.rest > 0 &&
      notchMoving.off <= 3 &&
      notchStill.off <= 3,
    `notch tallest/rest ${notchMoving.most}/${notchMoving.rest} px; with Reduce Motion ${notchStill.most}/${notchStill.rest} px; the current key ${notchMoving.off.toFixed(1)} and ${notchStill.off.toFixed(1)} pt from the notch before and after`,
  );
  report(
    'dials: at the hold the key button springs back out past its size, and with Reduce Motion it lets go without the overshoot',
    keyMoving.most >= 1.012 &&
      keyMoving.least <= 0.95 &&
      keyStill.most <= 1.006 &&
      keyStill.least <= 0.95,
    `width of its rest: least ${keyMoving.least.toFixed(3)} most ${keyMoving.most.toFixed(3)}; with Reduce Motion least ${keyStill.least.toFixed(3)} most ${keyStill.most.toFixed(3)}`,
  );
  report(
    "dials: the wheel's items spring out along their rays, and with Reduce Motion stand at their slots and fade",
    wheelMoving.seen > 3 && wheelMoving.moved >= 8 && wheelStill.seen > 3 && wheelStill.moved <= 3,
    `Key ♭'s pill moved ${wheelMoving.moved.toFixed(1)} pt over ${wheelMoving.seen} frames; with Reduce Motion ${wheelStill.moved.toFixed(1)} pt over ${wheelStill.seen}`,
  );
}

/** With chords kept on, hymn pages open: by link after a relaunch, by a list row, and from one hymn's link to the next. */
async function chordsOnPages(d: IosDrive, r: ReturnType<typeof reader>) {
  const { report, drive, open, udid } = d;
  await r.hymn();
  await r.chordsOn();
  const link = async (n: number) => {
    await openLink(udid, `hymnal://hymns/${n}`);
    await Bun.sleep(800);
    await drive(['alert', 'accept']);
    return (await r.until(`Play hymn ${n}`, 'Button', 8000)) !== undefined;
  };
  await open();
  await r.until('Hymns', undefined, 8000);
  const relaunched = await link(100);
  const switched = [];
  for (const n of [2, 3, 100, 5]) switched.push(`${n}:${(await link(n)) ? 'open' : 'shut'}`);
  await open();
  await r.until('Hymns', undefined, 8000);
  const row = (await r.all()).find((n) => /^5, /.test(n.label ?? ''));
  await r.press(row?.rect);
  const pressed = (await r.until('Play hymn 5', 'Button', 8000)) !== undefined;
  report(
    'dials: with chords on, a hymn opens by its link after a relaunch, from hymn to hymn, and by its row in the list',
    relaunched && pressed && switched.every((s) => s.endsWith('open')),
    `link to 100 after a relaunch ${relaunched ? 'open' : 'shut'}; links in turn ${switched.join(' ')}; row 5 ${pressed ? 'open' : 'shut'}`,
  );
}

export async function dialsChecks(d: IosDrive) {
  const r = reader(d);
  await appearance(d.udid, 'light');
  await chordsOnPages(d, r);
  await barDials(d, r);
  await pagePress(d, r);
  await keyTurn(d, r);
  await capoReset(d, r);
  await wheel(d, r);
  await sheet(d, r);
  await tempoTurn(d, r);
  await placement(d, r);
  await panelMotion(d, r);
  await smallMotion(d, r);
  await textSize(d, r);
  for (const scheme of ['light', 'dark'] as const) {
    await appearance(d.udid, scheme);
    await shadow(d, r, scheme);
  }
  await keyMidPlay(d, r);
  await appearance(d.udid, 'light');
}
