/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl, agent-device and idb one step after another, as tools/ios-pilot.ts does. */

/**
 * The pager's and the held seek's iOS checks (unit one3-hy-pager), run by
 * `tools/ios-pilot.ts`, as v2's (`src/reader/HymnScreen.native.tsx`,
 * `src/reader/WordSeek.native.tsx`, `src/player/PlayerBar.tsx`): a hymn
 * opened from the home list swipes to the list's next hymn, the header and
 * Back following the page it settles on; one opened from the home's Recent
 * shelf pages in number order, one opened from the Recent screen through
 * Recent's own order. A pan from the screen's left edge goes back to the
 * list, not to the hymn before; a pan from the bar's left edge strip goes
 * back, one begun past the strip does not. On a playing page a still hold
 * on the words takes a seek (the accent marker at the page's middle, the
 * player paused, the status read by idb while the finger holds); a hold
 * dragged up moves the choice to later lines and the lift plays from the
 * chosen line. A hold on a page that is not playing takes nothing, and a
 * held drag there scrolls the page. Under Reduce Motion the held
 * seek's end stands back at the sung line in one frame; with motion it
 * scrolls there over several. The hymn's title is a heading; a hyphenated
 * word is read whole; About for a number with no hymn says `No hymn`; and
 * the `Sung words` element VoiceOver finds draws nothing on the page.
 */

import { $ } from 'bun';

import type { IosDrive } from './one3-hy-player';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  type?: string;
  label?: string;
  value?: string;
  identifier?: string;
  ref?: string;
  rect?: Rect;
};

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;
const ground: Rgb = [0xf1, 0xf0, 0xe6];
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

/** The screen filmed while `act` runs and `ms` after it, as frames at 60 a second, 402 points wide; the frames' folder and video removed after reading. */
const film = async (udid: string, name: string, act: () => Promise<unknown>, ms: number) => {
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
  await $`ffmpeg -loglevel error -y -i ${video} -vf fps=60,scale=402:-1 ${dir}/%04d.bmp`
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

/** Which rows of a frame, from `top` to `bottom` points, hold dark ink across the words' column. */
const inkRows = (frame: Bitmap, top: number, bottom: number) => {
  const rows: boolean[] = [];
  for (let y = top; y < bottom; y++) {
    let ink = false;
    for (let x = 24; x < 360 && !ink; x += 2) {
      const [r, g, b] = frame.at(x, y);
      ink = r + g + b < 360;
    }
    rows.push(ink);
  }
  return rows;
};

/** How far the page moved between two frames' ink rows, in points (down is positive): the shift that best lines them up, within 200. */
const shiftOf = (a: boolean[], b: boolean[]) => {
  let best = 0;
  let bestScore = -1;
  for (let s = -200; s <= 200; s++) {
    let score = 0;
    for (let i = 0; i < a.length; i++) if (a[i] && b[i + s] === true) score++;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best;
};

type IdbRow = { AXUniqueId?: string; AXLabel?: string; type?: string; frame?: { y: number } };

/** The screen's accessibility rows as idb reads them, read while agent-device holds a gesture; none when idb's answer is not JSON. */
const screenRows = async (udid: string): Promise<ReadonlyArray<IdbRow>> =>
  new Response(
    (await $`idb ui describe-all --udid ${udid} --json`.nothrow().quiet()).stdout.toString(),
  )
    .json()
    .catch(() => []);

/** The hymn's lines in the order the page draws them (a snapshot lists the sung line apart), on the page in view only. */
const linesOf = (ns: Node[]) =>
  ns
    .filter((n) => n.identifier === 'line' && (n.rect?.x ?? -1) >= 0 && (n.rect?.x ?? 999) < 402)
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0));

const has = (label: string, type?: string) => (ns: Node[]) =>
  ns.some((n) => n.label === label && (type === undefined || n.type === type));

const kitOf = ({ udid, drive, report, open, screenshot }: IosDrive) => {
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
  const tap = async (rect: Rect | undefined) =>
    rect === undefined
      ? 'no target'
      : drive([
          'press',
          String(Math.round(rect.x + rect.width / 2)),
          String(Math.round(rect.y + rect.height / 2)),
        ]);
  /** The number of the hymn whose page shows, read from its page's number beside the title, and whether the home list shows. */
  const shown = async () => {
    const ns = await all();
    const number = ns.find(
      (n) =>
        n.type === 'StaticText' &&
        /^\d+$/.test(n.label ?? '') &&
        (n.rect?.x ?? -1) >= 0 &&
        (n.rect?.x ?? 999) < 60 &&
        (n.rect?.y ?? 0) > 120 &&
        (n.rect?.y ?? 999) < 200,
    )?.label;
    const header = ns.find(
      (n) => n.type === 'StaticText' && Math.round(n.rect?.y ?? 0) === 74,
    )?.label;
    return {
      number: number ?? 'none',
      header: header ?? 'none',
      home: has('Sections', 'Button')(ns),
    };
  };
  /** Hymn `n` opened by its link from a fresh home, Sound off. */
  const hymn = async (n: number) => {
    await open();
    await $`xcrun simctl openurl ${udid} hymnal://hymns/${n}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    const ns = await until(has(`Play hymn ${n}`), 10000);
    if (/(^|, )checked$/.test(ns.find((x) => x.label === 'Sound')?.value ?? ''))
      await drive(['press', 'label="Sound"']);
    await Bun.sleep(500);
    return ns;
  };
  /** Hymn `n` playing past its count-in, Sound off. */
  const playing = async (n: number) => {
    await hymn(n);
    await drive(['press', `label="Play hymn ${n}"`]);
    return until(
      (ns) => !has('Count-in')(ns) && ns.some((x) => x.label?.endsWith(', selected')),
      12000,
    );
  };
  const swipe = async (dx: number) => {
    await drive(['gesture', 'pan', dx < 0 ? '300' : '100', '500', String(dx), '0', '300']);
    await Bun.sleep(2200);
  };
  /** The place of the line told selected among the page's lines; -1 for none. */
  const sungAt = (ns: Node[]) => linesOf(ns).findIndex((n) => n.label?.endsWith(', selected'));
  /** A drag up the page from a line low in view to one `by` lines above it, both read fresh, each label standing once on the page and neither the sung line. */
  const upDrag = async (by: number, hold: number, move: number, rest: number) => {
    const shown = linesOf(await all());
    const once = (n: Node) =>
      !(n.label ?? '').endsWith(', selected') &&
      shown.filter((m) => m.label === n.label).length === 1;
    const fromAt = shown.findLastIndex(
      (n) => once(n) && (n.rect?.y ?? 0) < 700 && (n.rect?.y ?? 0) > 200 + by * 24,
    );
    const to = shown
      .slice(0, Math.max(0, fromAt - by + 1))
      .findLast((n) => once(n) && (n.rect?.y ?? 0) > 150);
    const from = shown[fromAt];
    return from === undefined || to === undefined
      ? ['gesture', 'drag', 'label="none"', 'label="none"']
      : [
          'gesture',
          'drag',
          `label="${from.label}"`,
          `label="${to.label}"`,
          String(hold),
          String(move),
          String(rest),
        ];
  };
  /** The seek's status as idb reads it now (agent-device waits on its own gesture). */
  const status = async () =>
    (await screenRows(udid)).find((e) => e.AXUniqueId === 'reader-seek-status')?.AXLabel ?? 'none';
  /** Runs agent-device `args` in the background, and `during` once `after` ms have passed while it runs. */
  const whileHeld = async <A>(args: string[], after: number, during: () => Promise<A>) => {
    const pin = ['--session', 'ios-pilot', '--udid', udid, '--platform', 'ios'];
    const held = Bun.spawn([Bun.env['AGENT_DEVICE'] ?? 'agent-device', ...args, ...pin], {
      stdout: 'pipe',
      stderr: 'pipe',
    });
    await Bun.sleep(after);
    const seen = await during();
    await held.exited;
    return seen;
  };
  return {
    udid,
    drive,
    report,
    all,
    until,
    tap,
    shown,
    hymn,
    playing,
    swipe,
    sungAt,
    upDrag,
    status,
    whileHeld,
    screenshot,
  };
};
type Kit = ReturnType<typeof kitOf>;

/** Hymn 3 opened from the home list's Sections: a swipe left turns to hymn 4, the header following; a swipe right comes back; Back returns to the list. */
const fromList = async (k: Kit) => {
  await k.drive(['open', app, '--relaunch']);
  const ns = await k.until(has('3, God Himself Is With Us'), 10000);
  const rows = ns.filter((n) => n.label === '3, God Himself Is With Us');
  await k.tap(rows.at(-1)?.rect);
  await k.until(has('God Himself Is With Us'), 5000);
  await Bun.sleep(800);
  await k.swipe(-250);
  const next = await k.shown();
  await k.swipe(250);
  const back = await k.shown();
  await k.drive(['press', 'label="Hymns"']);
  await Bun.sleep(1200);
  const list = await k.shown();
  k.report(
    "pager: a hymn opened from the home list swipes to the list's next hymn and back, the header following, and Back returns to the list",
    next.number === '4' &&
      next.header === 'Praise My Soul the King of Heaven' &&
      back.number === '3' &&
      back.header === 'God Himself Is With Us' &&
      list.home,
    `after a swipe left ${next.number} (${next.header}), right ${back.number} (${back.header}), Back ${list.home ? 'the list' : 'not the list'}`,
  );
};

/** Hymns 181, 100 and 695 opened in turn (Recent reads 695, 100, 181): from the Recent screen 100 pages on to 181; from the home's Recent shelf, to 101. */
const fromRecent = async (k: Kit) => {
  for (const n of [181, 100, 695]) await k.hymn(n);
  await k.drive(['open', app, '--relaunch']);
  await k.until(has('Recent, see all'), 10000);
  await k.drive(['press', 'label="Recent, see all"']);
  const screen = await k.until(has('100, Great Is Thy Faithfulness'), 5000);
  await k.tap(screen.filter((n) => n.label === '100, Great Is Thy Faithfulness').at(-1)?.rect);
  await k.until(has('Great Is Thy Faithfulness'), 5000);
  await Bun.sleep(800);
  const opened = await k.shown();
  await k.swipe(-250);
  const recent = await k.shown();
  k.report(
    "pager: a hymn opened from the Recent screen pages through Recent's own order",
    opened.number === '100' && recent.number === '181',
    `opened ${opened.number}, swiped left shows ${recent.number}`,
  );
  await k.drive(['open', app, '--relaunch']);
  const home = await k.until(has('100, Great Is Thy Faithfulness'), 10000);
  const shelf = home
    .filter((n) => n.label === '100, Great Is Thy Faithfulness')
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];
  await k.tap(shelf?.rect);
  await k.until(has('Great Is Thy Faithfulness'), 5000);
  await Bun.sleep(800);
  await k.swipe(-250);
  const row = await k.shown();
  k.report(
    "pager: a hymn opened from the home's Recent shelf pages in number order",
    row.number === '101',
    `100 from the shelf swiped left shows ${row.number}`,
  );
};

/** A pan from the screen's left edge on hymn 100 goes back to the list, never to hymn 99. */
const edge = async (k: Kit) => {
  await k.hymn(100);
  await k.drive(['gesture', 'pan', '3', '500', '220', '0', '400']);
  await Bun.sleep(1500);
  const after = await k.shown();
  k.report(
    "pager: a pan from the screen's left edge goes back to the list, not to the hymn before",
    after.home && after.number === 'none',
    `after the edge pan: ${after.home ? 'the list' : `hymn ${after.number}`}`,
  );
};

/** A pan begun on the bar's left edge strip goes back; one begun 40 points in does not. */
const barEdge = async (k: Kit) => {
  const ns = await k.hymn(100);
  const bar = ns.find((n) => n.label === 'Player')?.rect ?? {
    x: 0,
    y: 784,
    width: 402,
    height: 90,
  };
  const y = String(Math.round(bar.y + 26));
  await k.drive(['gesture', 'pan', '40', y, '120', '0', '300']);
  await Bun.sleep(1500);
  const inside = await k.shown();
  await k.drive(['gesture', 'pan', '5', y, '120', '0', '300']);
  await Bun.sleep(1500);
  const strip = await k.shown();
  k.report(
    "pager: a pan from the bar's left edge strip goes back; one begun past the strip does not",
    inside.number === '100' && strip.home,
    `from 40 points in: ${inside.home ? 'the list' : `hymn ${inside.number}`}; from the strip: ${strip.home ? 'the list' : `hymn ${strip.number}`}`,
  );
};

/** The accent marker's column (4 to 7 points in, left of the words), read from a screenshot: how many of its pixels down the page are not the ground, and the middle of those. */
const markerInk = async (k: Kit, name: string) => {
  const shot = await k.screenshot(name, 402);
  let ink = 0;
  let sum = 0;
  for (let y = 130; y <= 760; y += 2)
    for (let x = 4; x <= 7; x++)
      if (!near(shot.at(x * shot.scale, y * shot.scale), ground, 24)) {
        ink++;
        sum += y;
      }
  return { ink, at: Math.round(sum / Math.max(ink, 1)) };
};

/** Hymn 100 playing: a still hold takes the seek (marker, status, paused); a drag up moves the choice later; the lift plays from it. */
const held = async (k: Kit) => {
  const ns = await k.playing(100);
  const before = await markerInk(k, 'pager-hold-before');
  const during = await k.whileHeld(['longpress', '200', '420', '6000'], 1500, async () => {
    let said = await k.status();
    for (const start = Date.now(); said === 'none' && Date.now() - start < 2500;)
      said = await k.status();
    return { ...(await markerInk(k, 'pager-hold-during')), said };
  });
  await Bun.sleep(800);
  const after = await k.all();
  k.report(
    "pager: a still hold on the playing words takes a seek: the accent marker at the page's middle and the status read as the finger holds",
    before.ink === 0 &&
      during.ink >= 20 &&
      during.at > 300 &&
      during.at < 560 &&
      /^Line \d+ of 24, sung line \d+/.test(during.said),
    `marker pixels before ${before.ink}, holding ${during.ink} about y ${during.at}; status ${during.said}; sung line ${k.sungAt(ns)}`,
  );
  k.report(
    'pager: the lift of a still hold plays on',
    has('Pause hymn 100', 'Button')(after) &&
      !after.some((n) => n.identifier === 'reader-seek-status'),
    `${has('Pause hymn 100', 'Button')(after) ? 'playing' : 'not playing'}, status ${after.some((n) => n.identifier === 'reader-seek-status') ? 'still shown' : 'gone'}`,
  );
  const from = k.sungAt(await k.all());
  const moved = await k.whileHeld(await k.upDrag(6, 1200, 1500, 2500), 0, async () => {
    const said: string[] = [];
    for (const start = Date.now(); Date.now() - start < 6000;) said.push(await k.status());
    const read = said.filter((s) => s !== 'none');
    return { first: read[0] ?? 'none', last: read.at(-1) ?? 'none' };
  });
  await Bun.sleep(900);
  const landed = await k.all();
  const lineOf = (said: string) => Number(/^Line (\d+)/.exec(said)?.[1] ?? -1);
  k.report(
    'pager: a hold dragged up moves the choice to later lines, the status following, and the lift plays from the chosen line',
    lineOf(moved.last) >= lineOf(moved.first) + 3 &&
      Math.abs(k.sungAt(landed) - (lineOf(moved.last) - 1)) <= 1 &&
      has('Pause hymn 100', 'Button')(landed),
    `status ${moved.first} then ${moved.last}; sung line ${from} before, ${k.sungAt(landed)} after`,
  );
  await k.drive(['press', 'label="Pause hymn 100"']);
};

/** Hymn 100 not playing: a still hold takes nothing. */
const unoffered = async (k: Kit) => {
  await k.hymn(100);
  const during = await k.whileHeld(['longpress', '200', '420', '3000'], 1800, async () => ({
    ink: await markerInk(k, 'pager-unoffered'),
    said: await k.status(),
  }));
  await Bun.sleep(600);
  const after = await k.all();
  k.report(
    'pager: a hold on a page that is not playing takes no seek (Begin would not take it)',
    during.ink.ink === 0 && during.said === 'none' && has('Play hymn 100', 'Button')(after),
    `marker pixels ${during.ink.ink}, status ${during.said}, ${has('Play hymn 100', 'Button')(after) ? 'still not playing' : 'playing'}`,
  );
  const top = (ns: Node[]) => linesOf(ns)[0]?.rect?.y ?? 0;
  const before = top(after);
  await k.drive(await k.upDrag(6, 1000, 800, 300));
  await Bun.sleep(800);
  const moved = top(await k.all());
  k.report(
    'pager: a held drag on a page that is not playing scrolls the page, the touch left to it',
    Math.abs(moved - before) > 100,
    `the first line at y ${Math.round(before)} before, ${Math.round(moved)} after`,
  );
};

/** A hold dragged up six lines and released on playing hymn 100, filmed: the frames the page takes to stand back at the sung line, read as the last run of motion of 15 points or more (the follow's own steps after it are smaller; the hold's start jumps before it). */
const endFrames = async (k: Kit) => {
  await k.playing(100);
  const frames = await film(
    k.udid,
    'pager-end',
    async () => k.drive(await k.upDrag(6, 1000, 1000, 400)),
    1500,
  );
  const rows = frames.map((f) => inkRows(f, 130, 760));
  const shifts = rows.slice(1).map((r, i) => shiftOf(rows[i] ?? [], r));
  await k.drive(['press', 'label="Pause hymn 100"']);
  return runsOf(shifts).findLast((run) => Math.abs(run.total) >= 15) ?? { frames: 0, total: 0 };
};

/** The page's runs of motion between still frames: each run's frames and the points it moved, so the end's own scroll is told from the follow's small steps around it. */
const runsOf = (shifts: number[]) => {
  const runs: { frames: number; total: number }[] = [];
  let run = { frames: 0, total: 0 };
  for (const s of [...shifts, 0]) {
    if (s !== 0) run = { frames: run.frames + 1, total: run.total + s };
    else if (run.frames > 0) {
      runs.push(run);
      run = { frames: 0, total: 0 };
    }
  }
  return runs;
};

/** The held seek's end with motion and under Reduce Motion. */
const ends = async (k: Kit) => {
  const moving = await endFrames(k);
  await $`xcrun simctl spawn ${k.udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool true`.quiet();
  const calm = await endFrames(k);
  await $`xcrun simctl spawn ${k.udid} defaults write com.apple.Accessibility ReduceMotionEnabled -bool false`.quiet();
  k.report(
    "pager: a held seek's end scrolls back to the sung line in motion",
    moving.frames >= 3 && Math.abs(moving.total) >= 30,
    `${moving.frames} frames moving, ${moving.total} points`,
  );
  k.report(
    "pager: under Reduce Motion a held seek's end stands back at the sung line at once",
    calm.frames >= 1 && calm.frames <= 2 && Math.abs(calm.total) >= 30,
    `${calm.frames} frames moving, ${calm.total} points`,
  );
};

/** Hymn 695: its title a heading, a hyphenated line read whole, the Sung words element present and drawing nothing on the page. */
const page695 = async (k: Kit) => {
  const ns = await k.hymn(695);
  const title = ns.find(
    (n) => n.label === 'Praise God, From Whom All Blessings' && (n.rect?.y ?? 0) > 120,
  );
  const titled = (await screenRows(k.udid)).some(
    (e) =>
      e.AXLabel === 'Praise God, From Whom All Blessings' &&
      e.type === 'Heading' &&
      (e.frame?.y ?? 0) > 120,
  );
  k.report(
    "pager: the hymn's title is a heading",
    title !== undefined && titled,
    `title ${title ? 'shown' : 'none'}, heading ${titled}`,
  );
  const whole = ns.some((n) => n.label === 'Praise Him all creatures here below;');
  const split = ns.some((n) => /crea-tures|crea - tures/.test(n.label ?? ''));
  k.report(
    'pager: a word drawn with hyphens between its syllables is read whole',
    whole && !split,
    `line read ${whole ? 'whole' : 'not whole'}${split ? ', hyphens read' : ''}`,
  );
  const area = ns.find((n) => n.label === 'Sung words')?.rect;
  const shot = await k.screenshot('pager-sung-words', 402);
  let off = 0;
  let worst = 0;
  if (area !== undefined)
    for (let y = area.y + 1; y < area.y + area.height - 1; y += 0.5)
      for (let x = area.x + 2; x < area.x + area.width - 2; x += 0.5) {
        const c = shot.at(x * shot.scale, y * shot.scale);
        const d = Math.max(...c.map((v, i) => Math.abs(v - (ground[i] ?? 0))));
        worst = Math.max(worst, d);
        if (d > 2) off++;
      }
  k.report(
    'pager: the Sung words element VoiceOver finds draws nothing on the page',
    area !== undefined && off === 0,
    area === undefined
      ? 'no Sung words element'
      : `at ${Math.round(area.x)},${Math.round(area.y)} ${Math.round(area.width)}x${Math.round(area.height)}: ${off} pixels off the ground, the farthest ${worst}/255`,
  );
};

/** About for hymn 9999, a number with no hymn: `No hymn` under Done. */
const aboutNone = async (k: Kit) => {
  await k.hymn(100);
  await $`xcrun simctl openurl ${k.udid} hymnal://about?hymn=9999`.nothrow().quiet();
  const ns = await k.until(has('No hymn'), 6000);
  const done = ns.find((n) => n.label === 'Done')?.rect;
  const none = ns.find((n) => n.label === 'No hymn')?.rect;
  k.report(
    'pager: About for a number with no hymn says No hymn under Done',
    done !== undefined && none !== undefined && none.y > done.y,
    `Done ${done ? 'shown' : 'none'}, No hymn ${none ? `at ${Math.round(none.y)}` : 'none'}`,
  );
  if (done !== undefined) await k.drive(['press', 'label="Done"']);
};

/** A word element in view between y 130 and 650. */
const aWord = (n: Node) =>
  n.type === 'Other' &&
  n.ref !== undefined &&
  /^[A-Za-z]/.test(n.label ?? '') &&
  (n.rect?.y ?? 0) > 130 &&
  (n.rect?.y ?? 999) < 650 &&
  (n.rect?.x ?? -1) >= 0 &&
  (n.rect?.x ?? 999) < 402;

/** The words of one row of hymn 100's page, read at the row whose first and last words stand farthest apart (at least 250 points) between y 130 and 650. */
const wideRow = (ns: Node[]) => {
  const rows = new Map<number, Node[]>();
  for (const n of ns.filter(aWord)) {
    const y = Math.round(n.rect?.y ?? 0);
    rows.set(y, [...(rows.get(y) ?? []), n]);
  }
  const span = (r: Node[]) => {
    const xs = r.map((n) => n.rect?.x ?? 0);
    return Math.max(...xs) - Math.min(...xs);
  };
  const row = [...rows.values()]
    .filter((r) => r.length >= 2 && span(r) >= 250)
    .toSorted((a, b) => span(b) - span(a))[0];
  const sorted = (row ?? []).toSorted((a, b) => (a.rect?.x ?? 0) - (b.rect?.x ?? 0));
  return { first: sorted[0], last: sorted.at(-1) };
};

/** The seek's status read again and again for up to 1.2 s while a gesture holds, until one shows. */
const readHeld = async (k: Kit) => {
  let s = await k.status();
  for (const start = Date.now(); s === 'none' && Date.now() - start < 1200;) s = await k.status();
  return s;
};

/** Hymn 100 playing with its chords on (each word its own element then): a hold of a second dragged right to left across a row's words (250 points or more in 250 ms) takes the seek and turns no page; the same drag held 1 ms turns to hymn 101. */
const stillUnderHold = async (k: Kit) => {
  const across = async (hold: number) => {
    let row = wideRow(await k.all());
    for (let i = 0; i < 8 && (row.first === undefined || row.last === undefined); i++) {
      await Bun.sleep(700);
      row = wideRow(await k.all());
    }
    const { first, last } = row;
    if (first === undefined || last === undefined)
      return { said: 'no row', header: (await k.shown()).header, span: 0 };
    const span = Math.round((last.rect?.x ?? 0) - (first.rect?.x ?? 0));
    const said = await k.whileHeld(
      ['gesture', 'drag', `@${last.ref}`, `@${first.ref}`, String(hold), '250', '0'],
      hold > 100 ? 500 : 0,
      async () => (hold > 100 ? readHeld(k) : 'none'),
    );
    await Bun.sleep(2200);
    return { said, header: (await k.shown()).header, span };
  };
  const held = await across(1000);
  const quick = await across(1);
  k.report(
    'pager: the pager stands still while a hold lasts: a held drag across a row takes the seek and turns no page, the same drag unheld turns it',
    /^Line \d+ of 24/.test(held.said) &&
      held.header === 'Great Is Thy Faithfulness' &&
      quick.header === 'Children of the Heavenly Father',
    `held ${held.span} pt: status ${held.said}, page ${held.header}; unheld ${quick.span} pt: page ${quick.header}`,
  );
  await k.drive(['press', 'label="Pause hymn 100"']);
  await chordsKey(k);
};

/** The key button's tap, which turns the chords on or off; the dials it may open shut again. */
const chordsKey = async (k: Kit) => {
  const key = async () =>
    k.tap((await k.all()).find((n) => n.label === 'Key' && n.type === 'Button')?.rect);
  await key();
  if (has('Capo')(await k.until(has('Capo'), 2000))) {
    await key();
    await Bun.sleep(1200);
  }
};

/** The page's highest Db chord button in view. */
const firstDb = (ns: Node[]) =>
  ns
    .filter(
      (n) =>
        n.label === 'Db' &&
        n.type === 'Button' &&
        (n.rect?.y ?? 0) > 100 &&
        (n.rect?.y ?? 900) < 700,
    )
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0]?.rect;

/** Hymn 100 playing with chords on (the key button's tap, the dials shut again), its follow held so the page stands still: its first Db chord held 1.8 s opens the chord's sheet on the lift and takes no seek, the hymn playing on. It is left playing with its chords on, for `stillUnderHold`. */
const chordHeld = async (k: Kit) => {
  await k.hymn(100);
  await chordsKey(k);
  await k.drive(['press', 'label="Play hymn 100"']);
  await k.until(
    (ns) => !has('Count-in')(ns) && ns.some((x) => x.label?.endsWith(', selected')),
    12000,
  );
  await k.drive(['gesture', 'pan', '200', '500', '0', '60', '400']);
  await k.until(has('Resume follow', 'Button'), 3000);
  await Bun.sleep(600);
  const db = firstDb(await k.all());
  const at =
    db === undefined
      ? ['0', '0']
      : [db.x + db.width / 2, db.y + db.height / 2].map((v) => String(Math.round(v)));
  const said = await k.whileHeld(['longpress', ...at, '1800'], 1000, async () => {
    let s = await k.status();
    for (const start = Date.now(); s === 'none' && Date.now() - start < 600;) s = await k.status();
    return s;
  });
  const ns = await k.until(has('Done', 'Button'), 4000);
  const sheet = has('Done', 'Button')(ns);
  k.report(
    'pager: a chord held 1.8 s on a playing hymn opens its sheet on the lift and takes no seek, the hymn playing on',
    db !== undefined && said === 'none' && sheet && has('Pause hymn 100', 'Button')(ns),
    `Db ${db === undefined ? 'none' : `at ${at.join(',')}`}; status while held ${said}; sheet ${sheet ? 'open' : 'none'}; ${has('Pause hymn 100', 'Button')(ns) ? 'playing' : 'not playing'}`,
  );
  if (sheet) await k.drive(['press', 'label="Done"']);
  await Bun.sleep(800);
};

export async function pagerChecks(d: IosDrive) {
  const k = kitOf(d);
  await d.drive(['close']);
  await $`xcrun simctl uninstall ${d.udid} ${app}`.nothrow().quiet();
  await $`xcrun simctl install ${d.udid} ${built}`.quiet();
  await $`xcrun simctl ui ${d.udid} appearance light`.nothrow().quiet();
  await fromList(k);
  await fromRecent(k);
  await edge(k);
  await barEdge(k);
  await held(k);
  await unoffered(k);
  await ends(k);
  await page695(k);
  await aboutNone(k);
  await chordHeld(k);
  await stillUnderHold(k);
}
