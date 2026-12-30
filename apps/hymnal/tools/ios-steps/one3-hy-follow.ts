/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The follow's iOS checks (unit one3-hy-follow), run by `tools/ios-pilot.ts`:
 * with Sound off (the score clock) hymn 695's lines are each one element
 * named by its words, and one more, `Sung words`, carries the held seek's
 * actions (`Seek by line or word` while playing); Play counts one bar in, a
 * progress element `Count-in` valued `Beat <k> of <n>`; then the sung line
 * is told selected (named `<words>, selected`) and no other line is. Hymn 100 follows its
 * sung line down the page; a drag holds the follow and shows `Resume
 * follow`, whose press scrolls back to the sung line. With Sound on its
 * intro is a progress element `Introduction` before the first line, and a
 * press on `Resume follow` during it brings the first line back and follows
 * from there; the pill is a 44-point target clear of the find bar. The
 * count-in's newly lit mark pulses (grows to 1.6 times and back in 150 ms),
 * filmed; under Reduce Motion it lights with no pulse. With chords on, a
 * chord pressed on playing hymn 100 opens its sheet over the page, which
 * takes no hold and plays on; a chord link sent over hymn 181 (no chords)
 * opens the chord sheet over it. Each check prints one
 * line, `ok` or `FAIL`. The pilot is installed afresh first, so each check
 * starts from the reader's default settings (chords off, Sound on).
 */

import { openLink, appearance, reduceMotion, installed, uninstalled } from '../ios-sim';
import { everyTake } from '../ios-takes';
import { type Bitmap, bitmap } from '../ios-bitmap';
import { filmed } from '../ios-film';
import type { IosDrive } from './one3-hy-player';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; identifier?: string; rect?: Rect };

const near = (a: Rgb, b: Rgb, by: number) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= by);

/** The screen's width in points. */
const WIDE = 402;

/** The part `crop` (in points) of the screen filmed while `act` runs and `ms` after it, as frames at 60 a second in the screen's own pixels; the frames' folder and video removed after reading. */
const film = async (
  udid: string,
  name: string,
  crop: Rect,
  act: () => Promise<unknown>,
  ms: number,
) => {
  const part = [crop.width, crop.height, crop.x, crop.y].map((v) => `iw*${v}/${WIDE}`).join(':');
  return filmed({ udid, name, filter: `fps=60,crop=${part}` }, act, ms, bitmap);
};

/** The count-in's row over `line`: its marks, 8 points wide at rest, each 6 apart. */
const marksOver = (line: Rect): Rect => ({
  x: Math.round(line.x - 6),
  y: Math.round(line.y - 22),
  width: 76,
  height: 16,
});

/** The widest run of ink-dark pixels in a frame of the count-in's row, in points: read at the screen's own pixels, since at one a point a mark's edges blur and an 11-point mark reads 10. */
const markWidth = (frame: Bitmap, row: Rect, ink: Rgb) => {
  let widest = 0;
  for (let y = 0; y < frame.height; y++) {
    let run = 0;
    for (let x = 0; x < frame.width; x++) {
      run = near(frame.at(x, y), ink, 40) ? run + 1 : 0;
      widest = Math.max(widest, run);
    }
  }
  return (widest * row.width) / frame.width;
};

const words695 = [
  'Praise God from whom all blessings flow;',
  'Praise Him all creatures here below;',
  'Praise Him above, ye heavenly host;',
  'Praise Father, Son, and Holy Ghost.',
];
const first100 = 'Great is Thy faithfulness, O God my Father,';
const ink: Rgb = [0x2c, 0x45, 0x42];

/** The drive's reads of the tree and the hymn pages each check starts from. */
const kitOf = ({ udid, drive, report, open }: IosDrive) => {
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (done: (ns: Node[]) => boolean, ms: number) => {
    let ns = await all();
    for (let t = 0; t < ms && !done(ns); t += 400) {
      await Bun.sleep(400);
      ns = await all();
    }
    return ns;
  };
  /** Hymn `n` opened from a fresh home, Sound set to `sound`. */
  const hymn = async (n: number, sound: boolean) => {
    await open();
    await openLink(udid, `hymnal://hymns/${n}`);
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    const ns = await until(has(`Play hymn ${n}`), 10000);
    const on = /(^|, )checked$/.test(ns.find((x) => x.label === 'Sound')?.value ?? '');
    if (on !== sound) await drive(['press', 'label="Sound"']);
    await Bun.sleep(500);
    return ns;
  };
  const play = (n: number) => drive(['press', `label="Play hymn ${n}"`]);
  const pause = (n: number) => drive(['press', `label="Pause hymn ${n}"`]);
  return { udid, drive, report, all, until, hymn, play, pause };
};
type Kit = ReturnType<typeof kitOf>;

const has = (label: string, type?: string) => (ns: Node[]) =>
  ns.some((n) => n.label === label && (type === undefined || n.type === type));

/** Which of the lines named `words` are told selected now: named `<words>, selected` (One 3.26.4 hands iOS no selected trait from a host view, `follow/current.ios.ts`). */
const selectedOf = (ns: Node[], words: ReadonlyArray<string>) =>
  words.map((w) => ns.some((n) => n.label === `${w}, selected`));
/** The lines on the screen told selected. */
const sungShown = (ns: Node[]) =>
  ns.filter(
    (n) =>
      n.identifier === 'line' &&
      n.label?.endsWith(', selected') &&
      (n.rect?.y ?? -1) > 0 &&
      (n.rect?.y ?? 900) < 800,
  ).length;

/** Hymn 695 with Sound off: its lines, the count-in, the sung line selected, the seek's action. */
const counted = async (k: Kit) => {
  const before = await k.hymn(695, false);
  const named = words695.filter((w) => before.some((n) => n.label === w));
  const area = before.some((n) => n.label === 'Sung words');
  const early = selectedOf(before, words695).filter(Boolean).length;
  k.report(
    'follow: each line of the words is one element named by its words, none selected before Play, beside the Sung words element',
    named.length === 4 && area && early === 0,
    `named ${named.length} of 4, Sung words ${area ? 'shown' : 'none'}, selected ${early}`,
  );
  await k.play(695);
  const bar = (await k.until(has('Count-in'), 5000)).find((n) => n.label === 'Count-in');
  k.report(
    "follow: Play counts one bar in, a progress element Count-in valued Beat k of the meter's beats",
    /^Beat [1-4] of 4$/.test(bar?.value ?? ''),
    `Count-in ${bar ? `${bar.type} value=${bar.value}` : 'none'}`,
  );
  await k.until((ns) => !has('Count-in')(ns), 8000);
  await Bun.sleep(400);
  const sel = selectedOf(await k.all(), words695);
  k.report(
    'follow: after the count the sung line is told selected, no other line is',
    sel[0] === true && sel.filter(Boolean).length === 1,
    `selected ${sel.map((s, i) => (s ? i : '-')).join(' ')}`,
  );
  const rows = (await k.drive(['snapshot', '--actions']))
    .split('\n')
    .filter((l) => l.includes('Sung words'));
  k.report(
    'follow: while it plays the Sung words element offers the held seek, Seek by line or word',
    rows.some((l) => l.includes('Seek by line or word')),
    rows.join(' | ').slice(0, 300) || 'no Sung words row',
  );
  await k.pause(695);
};

/** Hymn 100 with Sound off: the follow down the page, a drag's hold and Resume follow. */
const followed = async (k: Kit) => {
  const top = await k.hymn(100, false);
  const from = top.find((n) => n.label === first100)?.rect?.y ?? 0;
  await k.play(100);
  const gone = (ns: Node[]) => ns.find((n) => n.label === first100)?.rect?.y ?? -1000;
  const deep = await k.until((ns) => gone(ns) < from - 200 && sungShown(ns) === 1, 60000);
  const to = gone(deep);
  k.report(
    'follow: the page follows the sung line down',
    from > 0 && to < from - 200 && sungShown(deep) === 1,
    `first line from y=${Math.round(from)} to y=${Math.round(to)} (-1000: off the tree), sung lines on screen ${sungShown(deep)}`,
  );
  const sungNow = (ns: Node[]) =>
    ns.find((n) => n.identifier === 'line' && n.label?.endsWith(', selected'))?.label;
  const was = sungNow(deep);
  await k.until((ns) => sungNow(ns) !== was, 8000);
  await Bun.sleep(800);
  await k.drive(['gesture', 'pan', '200', '400', '0', '300', '400']);
  const held = has('Resume follow', 'Button')(await k.until(has('Resume follow', 'Button'), 3000));
  k.report(
    'follow: a drag, begun once the follow scroll rests, holds the follow and shows Resume follow',
    held,
    `Resume follow ${held ? 'shown' : 'none'}`,
  );
  await k.drive(['press', 'label="Resume follow"']);
  await Bun.sleep(1500);
  const back = await k.all();
  const sung = sungShown(back);
  const pill = has('Resume follow', 'Button')(back);
  k.report(
    'follow: Resume follow scrolls back to the sung line and hides',
    !pill && sung >= 1,
    `Resume follow ${pill ? 'shown' : 'none'}, sung lines on screen ${sung}`,
  );
  await k.pause(100);
};

/** Hymn 100 with Sound on: its intro's progress element. */
const introduced = async (k: Kit) => {
  await k.hymn(100, true);
  await k.play(100);
  const fill = (await k.until(has('Introduction'), 10000)).find((n) => n.label === 'Introduction');
  k.report(
    'follow: with Sound on the intro before the first line is a progress element Introduction',
    /seconds? to the first line$/.test(fill?.value ?? ''),
    `Introduction ${fill ? `${fill.type} value=${fill.value}` : 'none'}`,
  );
  await k.pause(100);
};

/** The first two lines of hymn 2, which sounds an introduction of over ten seconds. */
const lines2 = ['All creatures of our God and King,', 'Lift up your voice with us and sing:'];

/** Hymn 2 with Sound on, scrolled by hand while its introduction plays: `Resume follow` is a pill clear of the find bar, its press brings the first line back where the page opened with it while the introduction still plays, and the page follows on from there. */
const resumedInIntro = async (k: Kit, d: IosDrive) => {
  for (const scheme of ['dark', 'light'] as const) {
    await appearance(k.udid, scheme);
    const top = (await k.hymn(2, true)).find((n) => n.label === lines2[0])?.rect?.y ?? 0;
    const lineAt = (ns: Node[]) =>
      ns.find((n) => n.label === lines2[0] || n.label === `${lines2[0]}, selected`)?.rect?.y ??
      -1000;
    await k.play(2);
    await k.until(has('Introduction'), 10000);
    await k.drive(['gesture', 'pan', '200', '560', '0', '-320', '400']);
    const held = await k.until(has('Resume follow', 'Button'), 3000);
    const pill = held.find((n) => n.label === 'Resume follow')?.rect;
    const find = held.find((n) => n.identifier === 'find-capsule')?.rect;
    const away = lineAt(held);
    await d.screenshot(`follow-resume-${scheme}`, 402);
    k.report(
      `follow: Resume follow is a pill at least 44 points tall, clear of the find bar, ${scheme}`,
      pill !== undefined &&
        find !== undefined &&
        pill.height >= 44 &&
        pill.width >= 130 &&
        (pill.x + pill.width <= find.x - 8 || pill.y + pill.height <= find.y),
      `pill ${JSON.stringify(pill)} find ${JSON.stringify(find)}`,
    );
    await k.drive(['press', 'label="Resume follow"']);
    await Bun.sleep(900);
    const back = await k.all();
    const intro = has('Introduction')(back);
    const shown = has('Resume follow', 'Button')(back);
    k.report(
      `follow: Resume follow pressed while the introduction plays brings the first line back, ${scheme}`,
      top > 0 && away < top - 100 && intro && !shown && Math.abs(lineAt(back) - top) < 2,
      `first line at ${Math.round(top)}, scrolled by hand to ${Math.round(away)}, after the press ${Math.round(lineAt(back))}; introduction ${intro ? 'playing' : 'over'}, Resume follow ${shown ? 'shown' : 'none'}`,
    );
    const on = await k.until((ns) => lineAt(ns) < top - 60 && sungShown(ns) === 1, 60000);
    k.report(
      `follow: the page follows the sung line on after that press, ${scheme}`,
      lineAt(on) < top - 60 && sungShown(on) === 1,
      `first line at ${Math.round(lineAt(on))}, sung lines on screen ${sungShown(on)}`,
    );
    await k.pause(2);
  }
  await appearance(k.udid, 'light');
};

/** The count-in filmed with Reduce Motion `reduced`, each film judged by its marks' resting and widest widths. */
const pulse = async (k: Kit, reduced: boolean) => {
  await reduceMotion(k.udid, reduced);
  const { ok, seen } = await everyTake(async (n) => {
    const line = (await k.hymn(100, false)).find((node) => node.label === first100)?.rect;
    if (!line) return { frames: 1, ok: false, seen: 'no first line on the page' };
    const row = marksOver(line);
    const frames = await film(
      k.udid,
      `follow-countin-${reduced}-${n}`,
      row,
      () => k.play(100),
      3500,
    );
    await k.pause(100);
    const widths = frames.map((frame) => markWidth(frame, row, ink));
    const rest = widths.filter((w) => w >= 6).toSorted((a, b) => a - b)[0] ?? 0;
    const widest = Math.max(0, ...widths);
    const ok = rest >= 6 && (reduced ? widest <= rest + 1 : widest >= rest * 1.3);
    return {
      frames: frames.length,
      ok,
      seen: `${frames.length} frames, mark at rest ${rest.toFixed(1)} widest ${widest.toFixed(1)} points`,
    };
  });
  k.report(
    reduced
      ? 'follow: under Reduce Motion the count-in marks light with no pulse'
      : 'follow: each count-in mark pulses as it lights, growing past its rest and back',
    ok,
    seen,
  );
};

/** Taps the middle of `rect`. */
const tap = (k: Kit, rect: Rect | undefined) =>
  k.drive([
    'press',
    String(Math.round((rect?.x ?? 0) + (rect?.width ?? 0) / 2)),
    String(Math.round((rect?.y ?? 0) + (rect?.height ?? 0) / 2)),
  ]);

/** Hymn 100 playing with chords on (the key button's tap, the dials shut again), its follow held by a short drag so the page stands still: its first Db chord pressed opens the chord's sheet over the playing page, which takes no hold. */
const chordPressed = async (k: Kit) => {
  await k.hymn(100, false);
  const key = (ns: Node[]) => ns.find((n) => n.label === 'Key' && n.type === 'Button')?.rect;
  await tap(k, key(await k.all()));
  if (has('Capo')(await k.until(has('Capo'), 2000))) {
    await tap(k, key(await k.all()));
    await Bun.sleep(1200);
  }
  await k.play(100);
  await k.until((ns) => sungShown(ns) >= 1, 15000);
  await k.drive(['gesture', 'pan', '200', '500', '0', '60', '400']);
  await k.until(has('Resume follow', 'Button'), 3000);
  await Bun.sleep(600);
  const db = (await k.all())
    .filter(
      (n) =>
        n.label === 'Db' &&
        n.type === 'Button' &&
        (n.rect?.y ?? 0) > 100 &&
        (n.rect?.y ?? 900) < 700,
    )
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];
  await tap(k, db?.rect);
  const ns = await k.until(has('Sheet Grabber'), 5000);
  const sheet = has('Sheet Grabber')(ns) && has('Done', 'Button')(ns);
  const held = ns.some((n) => n.identifier === 'reader-seek-marker');
  const playing = has('Pause hymn 100', 'Button')(ns);
  k.report(
    'follow: a chord pressed on a playing hymn opens its sheet over the page, which takes no hold and plays on',
    db !== undefined && sheet && !held && playing,
    `Db ${db ? 'Button' : 'none'}, sheet ${sheet ? 'shown' : 'none'}, seek marker ${held ? 'shown' : 'none'}, ${playing ? 'playing' : 'not playing'}`,
  );
  await tap(k, ns.find((n) => n.label === 'Done' && n.type === 'Button')?.rect);
  await Bun.sleep(800);
  await k.pause(100);
};

/** The chords' three-chord link (`tools/ios-steps/one3-hy-chords.ts`), in C. */
const chordLink = `hymnal://chord?${String(
  new URLSearchParams({
    chords: JSON.stringify([
      { root: 5, quality: '' },
      { root: 9, quality: '', bass: 2 },
      { root: 9, quality: '', bass: 3 },
    ]),
    played: JSON.stringify({ tonic: 'C', minor: false }),
  }),
)}`;

/** A chord link sent while hymn 181 (no chords) is open opens the chord sheet over it, as v2's does. No `alert accept` follows the link: with no system prompt up, agent-device accepts the open sheet, closing it. */
const chordLinked = async (k: Kit) => {
  await k.hymn(181, false);
  await openLink(k.udid, chordLink);
  const ns = await k.until((all) => has('Sheet Grabber')(all) && has('Done', 'Button')(all), 6000);
  const sheet = has('Sheet Grabber')(ns) && has('Done', 'Button')(ns);
  const over = has('Does Jesus Care?')(ns);
  k.report(
    'follow: a chord link sent over hymn 181, which has no chords, opens the chord sheet over it',
    sheet && over,
    `sheet ${sheet ? 'shown' : 'none'}, hymn 181 ${over ? 'under it' : 'gone'}`,
  );
  await k.drive(['press', 'label="Done"']);
  await Bun.sleep(800);
};

export async function followChecks(d: IosDrive) {
  const k = kitOf(d);
  await d.drive(['close']);
  await uninstalled(d.udid);
  await installed(d.udid);
  await appearance(d.udid, 'light');
  await counted(k);
  await followed(k);
  await introduced(k);
  await resumedInIntro(k, d);
  await chordLinked(k);
  await pulse(k, false);
  await pulse(k, true);
  await chordPressed(k);
  await reduceMotion(d.udid, false);
  await k.drive(['press', 'label="Sound"']);
}
