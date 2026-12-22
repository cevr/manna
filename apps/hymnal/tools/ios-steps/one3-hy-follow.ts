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
 * intro is a progress element `Introduction` before the first line. The
 * count-in's newly lit mark pulses (grows to 1.6 times and back in 150 ms),
 * filmed; under Reduce Motion it lights with no pulse. With chords on, a
 * chord pressed on playing hymn 100 opens its sheet over the page, which
 * takes no hold and plays on; a chord link sent over hymn 181 (no chords)
 * opens the chord sheet over it. Each check prints one
 * line, `ok` or `FAIL`. The pilot is installed afresh first, so each check
 * starts from the reader's default settings (chords off, Sound on).
 */

import { $ } from 'bun';

import type { IosDrive } from './one3-hy-player';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; identifier?: string; rect?: Rect };

const near = (a: Rgb, b: Rgb, by: number) => a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= by);

/** A BMP's pixels (as `ffmpeg` writes them), read at its own pixels. */
const bitmap = async (path: string) => {
  const b = Buffer.from(await Bun.file(path).arrayBuffer());
  const offset = b.readUInt32LE(10);
  const width = b.readInt32LE(18);
  const rawHeight = b.readInt32LE(22);
  const height = Math.abs(rawHeight);
  const bpp = b.readUInt16LE(28) / 8;
  const stride = Math.ceil((width * bpp) / 4) * 4;
  const at = (px: number, py: number): Rgb => {
    const x = Math.min(width - 1, Math.max(0, Math.round(px)));
    const y = Math.min(height - 1, Math.max(0, Math.round(py)));
    const row = rawHeight > 0 ? height - 1 - y : y;
    const i = offset + row * stride + x * bpp;
    return [b[i + 2] ?? 0, b[i + 1] ?? 0, b[i] ?? 0];
  };
  return { width, height, at };
};
type Bitmap = Awaited<ReturnType<typeof bitmap>>;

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
  const dir = `${Bun.env['IOS_PILOT_SHOTS'] ?? `${Bun.env['TMPDIR'] ?? '/tmp'}/ios-pilot`}/${name}-${Date.now()}`;
  await $`mkdir -p ${dir}`.quiet();
  const video = `${dir}.mp4`;
  const recorder = Bun.spawn(
    ['xcrun', 'simctl', 'io', udid, 'recordVideo', '--codec=h264', '--force', video],
    { stdout: 'ignore', stderr: 'ignore' },
  );
  await Bun.sleep(1500);
  await act();
  await Bun.sleep(ms);
  recorder.kill('SIGINT');
  await recorder.exited;
  const part = [crop.width, crop.height, crop.x, crop.y].map((v) => `iw*${v}/${WIDE}`).join(':');
  await $`ffmpeg -loglevel error -y -i ${video} -vf fps=60,crop=${part} ${dir}/%04d.bmp`
    .nothrow()
    .quiet();
  const names = (await $`ls ${dir}`.quiet()).stdout
    .toString()
    .trim()
    .split('\n')
    .filter((f) => f.endsWith('.bmp'))
    .sort();
  const frames: Bitmap[] = [];
  for (const f of names) frames.push(await bitmap(`${dir}/${f}`));
  await $`rm -r ${dir} ${video}`.nothrow().quiet();
  return frames;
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

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;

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
    await $`xcrun simctl openurl ${udid} hymnal://hymns/${n}`.nothrow().quiet();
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

/** Which of the lines named `words` are told selected now: named `<words>, selected` (One 3.2.1 hands iOS no selected trait from a host view, `follow/current.ios.ts`). */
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

/** The count-in filmed three times, always three, with Reduce Motion `reduced`: its marks' widest in any film and their resting width. A pulse is widest as it starts, and the simulator's recorder drops frames on a busy Mac; a mark that does not pulse is wide in no film. */
const pulse = async (k: Kit, reduced: boolean) => {
  await $`xcrun simctl spawn ${k.udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool ${reduced}`.quiet();
  const films: Array<Array<number>> = [];
  for (const n of [1, 2, 3]) {
    const line = (await k.hymn(100, false)).find((node) => node.label === first100)?.rect;
    if (line) {
      const row = marksOver(line);
      const name = `follow-countin-${reduced}-${n}`;
      const frames = await film(k.udid, name, row, () => k.play(100), 3500);
      films.push(frames.map((frame) => markWidth(frame, row, ink)));
    }
    await k.pause(100);
  }
  const widths = films.flat();
  const rest = widths.filter((w) => w >= 6).toSorted((a, b) => a - b)[0] ?? 0;
  const widest = Math.max(0, ...widths);
  const each = films.map((film) => Math.max(0, ...film).toFixed(1)).join(', ');
  const seen = `${films.map((film) => film.length).join(' + ')} frames, mark at rest ${rest.toFixed(1)} widest ${widest.toFixed(1)} points, by film ${each}`;
  if (reduced)
    k.report(
      'follow: under Reduce Motion the count-in marks light with no pulse',
      rest >= 6 && widest <= rest + 1,
      seen,
    );
  else
    k.report(
      'follow: each count-in mark pulses as it lights, growing past its rest and back',
      rest >= 6 && widest >= rest * 1.3,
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
  await $`xcrun simctl openurl ${k.udid} ${chordLink}`.nothrow().quiet();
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
  await $`xcrun simctl uninstall ${d.udid} ${app}`.nothrow().quiet();
  await $`xcrun simctl install ${d.udid} ${built}`.quiet();
  await $`xcrun simctl ui ${d.udid} appearance light`.nothrow().quiet();
  await counted(k);
  await followed(k);
  await introduced(k);
  await chordLinked(k);
  await pulse(k, false);
  await pulse(k, true);
  await chordPressed(k);
  await $`xcrun simctl spawn ${d.udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool false`.quiet();
  await k.drive(['press', 'label="Sound"']);
}
