/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive's steps, a host boundary: they serve the recordings from this Mac and drive the simulator through simctl, idb and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The chord rows' iOS checks (unit one3-hy-chord-rows, ledger rows F7 to
 * F19), run by `tools/ios-pilot.ts` as `chord-rows`, against v2's
 * `src/reader/Chords.tsx`, `ChordSheet.tsx`, `ChordBox.tsx`,
 * `GuitarHead.tsx` and `SyllableWords.tsx`. Each press lands off its
 * element's centre with a finger's drift (`press.ts`). Each check prints
 * one line, named by its row:
 * - F9: with chords off, the key button's guitar head is no element of its
 *   own (VoiceOver's hit test at it reads the `Key` button) and a tap on
 *   it turns chords on for every hymn (hymn 100, then hymn 3).
 * - F7, F13: hymn 100 turned up a step to D, its first chord a button named
 *   `D` with the hint `Shows how to play it`; a drifting press in its
 *   target above the name opens the chord sheet at half height with its
 *   grabber, the box of D (the played key) centred across the sheet.
 * - F12: `Done` pressed in its slop, off its word, closes the sheet; a
 *   chord link naming no chord says `No chord`.
 * - F8, F17, F12: three chords by link, the sheet raised: each box an image
 *   named by its chord's words; nothing of its drawing, nor the chord's
 *   name or `Played as` line, an element of its own; on the screen the
 *   first fret's `<n>fr` inked left of the neck, an `x` (inked at its
 *   middle) over each muted string and an `o` (hollow) over each open one.
 * - F19: hymn 181 with chords on says `No chords for this hymn yet.` under
 *   its heading and shows no chord.
 * - F15: with chords off and hymn 100 moved to D, both set in the app's
 *   store (not by the Settings switch), the recording the player streams
 *   and plays is the printed key's; with chords on again by the key
 *   button's tap it is D's, with no fallback notice (silent recordings
 *   served over HTTPS from this Mac through the app's test seam,
 *   `app-one3/offline/origin.ios.ts`, so nothing sounds).
 * - F7: a chord held 1.8 s on the playing hymn takes no seek, the hymn
 *   playing on: its press marks it touched.
 * `CHORD_ROWS_ONLY` (comma-separated check names) runs only those checks.
 * - F18: at the largest text size each boxed line's chord row grows with
 *   the words (a row with no chord as tall as one with), and the room
 *   between words grows with them, as v2's `5 * fontScale`.
 */

import { $ } from 'bun';
import * as Chord from '@manna/hymnal/chord';
import { Option } from 'effect';

import { describe as told, fingeringOf } from '../../src/hymns/shapes';
import { audioKey } from '../../src/remote';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';
import { drifted } from './press';

type Rgb = readonly [number, number, number];
type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  index?: number;
  parentIndex?: number;
  type?: string;
  label?: string;
  value?: string;
  identifier?: string;
  rect?: Rect;
};

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;
const scratch = `${Bun.env['TMPDIR'] ?? '/tmp'}/one3-hy-chord-rows`;
const NOTICE = 'No chords for this hymn yet.';
const HINT = 'Shows how to play it';
const MIDDLE = 201;
/** Hymn 100's move at rest, as the store keeps it. */
const STILL = '{"transpose":0,"capo":0}';
/** Where a press on Done lands from its middle: past its word (about 40 by 19 points) and inside v2's 12-point slop. */
const SLOP_AT = { x: 28, y: 14 };

const hex = (c: string): Rgb => [
  Number.parseInt(c.slice(1, 3), 16),
  Number.parseInt(c.slice(3, 5), 16),
  Number.parseInt(c.slice(5, 7), 16),
];
const far = (a: Rgb, b: Rgb, by = 60) => a.some((v, i) => Math.abs(v - (b[i] ?? 0)) > by);
const centre = (r: Rect) => [r.x + r.width / 2, r.y + r.height / 2] as const;
const inside = (r: Rect, n: Node) => {
  const [x, y] = centre(n.rect ?? { x: -1, y: -1, width: 0, height: 0 });
  return x > r.x && x < r.x + r.width && y > r.y && y < r.y + r.height;
};
const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));
const chordButtons = (ns: Node[]) =>
  ns.filter(
    (n) =>
      n.type === 'Button' &&
      /^[A-G][#b]?(m|7|maj7|6|m6|dim|dim7|m7|m7b5|aug|sus4|sus2|7sus4)?(\/[A-G][#b]?)?$/.test(
        n.label ?? '',
      ) &&
      (n.rect?.y ?? 0) > 100,
  );
const firstChord = (ns: Node[], label: string) =>
  ns
    .filter(
      (n) =>
        n.label === label &&
        n.type === 'Button' &&
        (n.rect?.y ?? 0) > 100 &&
        (n.rect?.y ?? 900) < 700,
    )
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];

const inC: Chord.Key = { tonic: 'C', minor: false };
const three: ReadonlyArray<Chord.Chord> = [
  { root: 5, quality: '' },
  { root: 9, quality: '', bass: 2 },
  { root: 9, quality: '', bass: 3 },
];
const threeLink = `hymnal://chord?${String(
  new URLSearchParams({ chords: JSON.stringify(three), played: JSON.stringify(inC) }),
)}`;
const expected = three.map((chord) => {
  const name = Chord.format(chord, inC);
  const fingering = Option.getOrThrow(fingeringOf(chord, inC));
  const playedAs = Option.map(fingering.playedAs, (as) => Chord.format(as, inC));
  return { name, fingering, playedAs, label: told(fingering, name, playedAs) };
});

/** A box's geometry, as `app-one3/chords/ChordBox.tsx` draws it. */
const LABEL = 30;
const DOT = 18;
const STRING_GAP = 22;
const MARKS = 20;
const xOf = (s: number) => LABEL + DOT / 2 + s * STRING_GAP;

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
  /** A finger's press at `fx`, `fy` of a node's frame (fractions of its width and height), drifting. */
  const press = async (rect: Rect | undefined, fx = 0.3, fy = 0.4) => {
    const r = rect ?? { x: 0, y: 0, width: 0, height: 0 };
    await drifted(drive, r.x + r.width * fx, r.y + r.height * fy);
    await Bun.sleep(1000);
  };
  const link = async (url: string) => {
    await $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1200);
  };
  /** The element VoiceOver's hit test finds at `x`, `y` (idb), its label, type and hint. */
  const at = async (x: number, y: number) => {
    let out = await $`idb ui describe-point --udid ${udid} --json ${Math.round(x)} ${Math.round(y)}`
      .nothrow()
      .quiet();
    for (let tries = 0; tries < 4 && out.exitCode !== 0; tries++) {
      await Bun.sleep(1000);
      out = await $`idb ui describe-point --udid ${udid} --json ${Math.round(x)} ${Math.round(y)}`
        .nothrow()
        .quiet();
    }
    try {
      const read: { AXLabel?: string | null; type?: string; help?: string | null } = JSON.parse(
        out.stdout.toString(),
      );
      return { label: read.AXLabel ?? '', type: read.type ?? '', help: read.help ?? '' };
    } catch {
      return {
        label: 'unread',
        type: 'unread',
        help: `unread: ${out.stderr.toString().slice(0, 80)}`,
      };
    }
  };
  /** The held seek's status as VoiceOver reads it, `none` when it is not shown. */
  const status = async () => {
    const rows: Array<{ AXUniqueId?: string; AXLabel?: string }> = await new Response(
      (await $`idb ui describe-all --udid ${udid} --json`.nothrow().quiet()).stdout.toString(),
    )
      .json()
      .catch(() => []);
    return rows.find((e) => e.AXUniqueId === 'reader-seek-status')?.AXLabel ?? 'none';
  };
  const grabber = () => until((n) => n.label === 'Sheet Grabber', 5000);
  /** The open sheet pulled down by its grabber. */
  const close = async () => {
    const grab = find(await all(), 'Sheet Grabber')?.rect;
    if (grab) {
      const [x, y] = centre(grab);
      await drive([
        'gesture',
        'pan',
        String(Math.round(x)),
        String(Math.round(y)),
        '0',
        String(Math.round(Math.min(700, 830 - y))),
        '300',
      ]);
    }
    await Bun.sleep(1200);
  };
  /** The app shut, `values` (keys to JSON) written into its store (One's key-value SQLite, as the Settings screens would keep them), and the app opened again. */
  const stored = async (values: Record<string, string>) => {
    await drive(['close']);
    await $`xcrun simctl terminate ${udid} ${app}`.nothrow().quiet();
    const db = `${(await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout.toString().trim()}/Library/one-kv-hymnal.sqlite`;
    const sql = [
      'CREATE TABLE IF NOT EXISTS one_kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);',
      ...Object.entries(values).map(
        ([key, value]) =>
          `INSERT OR REPLACE INTO one_kv (key, value) VALUES ('${key}', '${value}');`,
      ),
    ].join(' ');
    await $`sqlite3 ${db} ${sql}`.quiet();
    await d.open();
  };
  const hymn = async (n: number) => {
    await link(`hymnal://hymns/${n}`);
    await until((x) => x.label === 'Key' && x.type === 'Button', 8000);
    await Bun.sleep(800);
  };
  return {
    d,
    udid,
    drive,
    all,
    until,
    press,
    link,
    at,
    status,
    grabber,
    close,
    stored,
    hymn,
  };
};
type Kit = ReturnType<typeof kit>;

/** F9: chords off, the guitar head no element of its own; its tap turns chords on for every hymn. */
async function guitarHead(k: Kit) {
  await k.stored({ chords: 'false', 'move.100': STILL });
  await k.hymn(100);
  let ns = await k.all();
  const before = chordButtons(ns).length;
  const head = ns.find((n) => n.identifier === 'guitar-head')?.rect;
  const [hx, hy] = centre(head ?? { x: 0, y: 0, width: 0, height: 0 });
  const hit = await k.at(hx, hy);
  const keyRect = find(ns, 'Key', 'Button')?.rect;
  const told = ns.filter(
    (n) =>
      (n.label ?? '') !== '' && n.label !== 'Key' && keyRect !== undefined && inside(keyRect, n),
  );
  await k.press(keyRect, 0.3, 0.6);
  if (await k.until((n) => n.label === 'Capo' && n.type === 'Slider', 1500)) {
    await k.press(find(await k.all(), 'Key', 'Button')?.rect, 0.3, 0.6);
    await Bun.sleep(1200);
  }
  await Bun.sleep(800);
  const on100 = chordButtons(await k.all()).length;
  await k.hymn(3);
  ns = await k.all();
  const on3 = chordButtons(ns).length;
  k.d.report(
    'chord-rows F9: with chords off the guitar head is no element of its own (VoiceOver reads the Key button there), and its tap turns chords on for every hymn',
    before === 0 &&
      head !== undefined &&
      hit.label === 'Key' &&
      hit.type === 'Button' &&
      told.length === 0 &&
      on100 > 10 &&
      on3 > 5,
    `chords set off in the store; chords before ${before}; hit test at the head ${hit.type} "${hit.label}", elements in the key button ${told.map((n) => `${n.type} "${n.label}"`).join(', ') || 'none'}; after the tap hymn 100 ${on100} chords, hymn 3 ${on3}`,
  );
}

/** Hymn 100's dials opened, its KEY wheel turned one stop up, the dials shut: the wheel's value. */
async function keyUp(k: Kit) {
  await k.hymn(100);
  const key = () => k.all().then((ns) => find(ns, 'Key', 'Button')?.rect);
  await k.press(await key(), 0.3, 0.6);
  const wheel = await k.until((n) => n.label === 'Key' && n.type === 'Slider', 3000);
  const [x, y] = centre(wheel?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  await k.drive([
    'gesture',
    'pan',
    String(Math.round(x)),
    String(Math.round(y)),
    '-52',
    '0',
    '600',
  ]);
  await Bun.sleep(1000);
  const value = find(await k.all(), 'Key', 'Slider')?.value ?? 'none';
  await k.press(await key(), 0.3, 0.6);
  await Bun.sleep(1200);
  return value;
}

/** F7, F13, F12: hymn 100 in D; its first chord's hint, its press opening the sheet of D centred; Done pressed in its slop closing it; a link naming no chord. */
async function playedSheet(k: Kit) {
  const turned = await keyUp(k);
  const ns = await k.all();
  const chord = firstChord(ns, 'D');
  const hint = chord
    ? (await k.at(...centre(chord.rect ?? { x: 0, y: 0, width: 0, height: 0 }))).help
    : 'none';
  k.d.report(
    'chord-rows F13: a chord on the page is a button named by its chord with the hint Shows how to play it',
    chord !== undefined && hint === HINT,
    `key ${turned}; first chord ${chord ? `D Button ${Math.round(chord.rect?.height ?? 0)} pt tall` : 'none'} hint "${hint}"`,
  );
  await k.press(chord?.rect, 0.4, 0.2);
  const sheet = await k.grabber();
  const open = await k.all();
  const box = open.find((n) => n.type === 'Image' && /^D\. /.test(n.label ?? ''));
  const mid = box?.rect ? box.rect.x + box.rect.width / 2 : -1;
  const done = find(open, 'Done', 'Button');
  k.d.report(
    "chord-rows F7: a drifting press in a chord's target above its name opens the chord sheet at half height with its grabber, the chord's box in the played key centred across the sheet",
    sheet?.value === 'Half screen' &&
      box !== undefined &&
      Math.abs(mid - MIDDLE) <= 3 &&
      done !== undefined,
    `sheet ${sheet?.value ?? 'none'}; box "${(box?.label ?? 'none').slice(0, 40)}" centred at ${Math.round(mid)} of ${MIDDLE}; Done ${done ? 'shown' : 'none'}`,
  );
  await doneChecks(k, done);
}

/** F12: Done pressed in its slop closing the sheet; a chord link naming no chord. */
async function doneChecks(k: Kit, done: Node | undefined) {
  const r = done?.rect ?? { x: 0, y: 0, width: 0, height: 0 };
  const [mx, my] = centre(r);
  await drifted(k.drive, mx - SLOP_AT.x, my - SLOP_AT.y);
  await Bun.sleep(1200);
  const after = await k.all();
  const left = find(after, 'Sheet Grabber') !== undefined;
  await k.link('hymnal://chord');
  const none = await k.until((n) => n.label === 'No chord', 4000);
  const noneDone = find(await k.all(), 'Done', 'Button');
  k.d.report(
    'chord-rows F12: Done pressed in its slop, off its word, closes the sheet onto the page; a chord link naming no chord says No chord over Done',
    done !== undefined &&
      !left &&
      find(after, 'Great Is Thy Faithfulness') !== undefined &&
      none !== undefined &&
      noneDone !== undefined,
    `pressed at ${Math.round(mx - SLOP_AT.x)},${Math.round(my - SLOP_AT.y)} of Done ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}: sheet ${left ? 'still up' : 'closed'}; no-chord sheet ${none ? 'says No chord' : 'none'}`,
  );
  if (noneDone) await k.press(noneDone.rect, 0.5, 0.5);
}

/** F8, F17, F12: three chords by link, the sheet raised: each box an image named by its words, its drawing and the names no element, the marks inked. */
async function drawn(k: Kit) {
  await k.link(threeLink);
  await k.grabber();
  await Bun.sleep(800);
  for (let tries = 0; tries < 3; tries++) {
    const grab = find(await k.all(), 'Sheet Grabber');
    if (grab?.value === 'Expanded' || !grab?.rect) break;
    const [x, y] = centre(grab.rect);
    await k.drive([
      'gesture',
      'pan',
      String(Math.round(x)),
      String(Math.round(y)),
      '0',
      String(Math.round(80 - y)),
      '500',
    ]);
    await Bun.sleep(1200);
  }
  const ns = await k.all();
  const images = expected.map((e) => ns.find((n) => n.type === 'Image' && n.label === e.label));
  const rects = images.flatMap((n) => (n?.rect ? [n.rect] : []));
  const sheetFrom = find(ns, 'Sheet Grabber')?.index ?? Number.POSITIVE_INFINITY;
  const drawing = ns.filter(
    (n) =>
      (n.index ?? 0) > sheetFrom &&
      n.type !== 'Image' &&
      (n.label ?? '') !== '' &&
      rects.some((r) => inside(r, n)),
  );
  k.d.report(
    'chord-rows F17: each chord box is an image named by its chord, its drawing (frets, x, o, fingers) no element of its own',
    images.every((n) => n !== undefined) && drawing.length === 0,
    `boxes ${images.map((n) => (n ? 'named' : 'none')).join(' ')}; elements in the boxes ${drawing.map((n) => `${n.type} "${n.label}"`).join(', ') || 'none'}`,
  );
  const names = expected.flatMap((e) => [
    e.name,
    ...Option.toArray(Option.map(e.playedAs, (as) => `Played as ${as}`)),
  ]);
  const told_ = ns.filter((n) => names.includes(n.label ?? '') && n.type !== 'Button');
  k.d.report(
    "chord-rows F12: the sheet's chord names and Played as line are no element of their own (the box names the chord)",
    images.every((n) => n !== undefined) &&
      expected.some((e) => Option.isSome(e.playedAs)) &&
      told_.length === 0,
    `hidden ${names.join(', ')}; told ${told_.map((n) => n.label).join(', ') || 'none'}`,
  );
  const shot = await k.d.screenshot('chord-rows-three', 402);
  const ground = hex(theme.light.ground);
  const inkIn = (x0: number, y0: number, w: number, h: number) => {
    let ink = 0;
    for (let x = x0; x < x0 + w; x += 0.5)
      for (let y = y0; y < y0 + h; y += 0.5)
        if (far(shot.at(x * shot.scale, y * shot.scale), ground)) ink++;
    return ink;
  };
  const marks = expected.flatMap((e, b) => {
    const r = rects[b];
    if (!r || !images[b]) return [{ ok: false, seen: `${e.name}: no box` }];
    const fr =
      e.fingering.first > 1
        ? [
            {
              ok: inkIn(r.x + 2, r.y + MARKS + 5, 24, 18) >= 8,
              seen: `${e.name} ${e.fingering.first}fr ink ${inkIn(r.x + 2, r.y + MARKS + 5, 24, 18)}`,
            },
          ]
        : [
            {
              ok: inkIn(r.x + 2, r.y + MARKS + 5, 24, 18) === 0,
              seen: `${e.name} no fr ink ${inkIn(r.x + 2, r.y + MARKS + 5, 24, 18)}`,
            },
          ];
    const strings = e.fingering.strings.flatMap((play, s) => {
      if (play._tag === 'Fretted') return [];
      const cx = r.x + xOf(s);
      const cy = r.y + 10.5;
      const heart = inkIn(cx - 1, cy - 1, 2, 2);
      const ring = inkIn(cx - 5, cy - 5, 10, 10);
      const muted = play._tag === 'Muted';
      return [
        {
          ok: muted ? heart >= 3 && ring >= 10 : heart === 0 && ring >= 10,
          seen: `${e.name}:${s} ${muted ? 'x' : 'o'} heart ${heart} ring ${ring}`,
        },
      ];
    });
    return [
      { ok: r.y + r.height < 870, seen: `${e.name} box at ${Math.round(r.x)},${Math.round(r.y)}` },
      ...fr,
      ...strings,
    ];
  });
  k.d.report(
    'chord-rows F8: each box draws its first fret as <n>fr left of the neck, an x over each muted string and an o over each open one',
    marks.length >= 6 && marks.every((m) => m.ok),
    marks.map((m) => `${m.ok ? '' : '!'}${m.seen}`).join('; '),
  );
  await k.close();
}

/** F19: hymn 181, with no chords, with chords on. */
async function notice(k: Kit) {
  await k.hymn(181);
  const ns = await k.all();
  const said = find(ns, NOTICE);
  const head = ns.find((n) => n.identifier === 'hymn-name')?.rect;
  const under = said?.rect && head ? said.rect.y - (head.y + head.height) : -1;
  const chords = chordButtons(ns).length;
  k.d.report(
    'chord-rows F19: with chords on, a hymn with no chords says No chords for this hymn yet. under its heading and shows no chord',
    said !== undefined && under >= 0 && under < 60 && chords === 0,
    `notice ${said ? `${Math.round(under)} pt under the heading` : 'none'}; chords ${chords}`,
  );
}

/** A silent recording as long as hymn 100's, made once in the scratch folder, so the drive plays nothing aloud. */
const recording = async () => {
  await $`mkdir -p ${scratch}`.quiet();
  const path = `${scratch}/silent.mp3`;
  if (!(await Bun.file(path).exists()))
    await $`ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t 200 -b:a 64k ${path}`.quiet();
  return new Uint8Array(await Bun.file(path).arrayBuffer());
};

/**
 * A self-signed certificate for 127.0.0.1, made once in the scratch folder
 * and trusted by the simulator's keychain: One's audio service streams only
 * from \`https://\` and \`file://\` URIs, so a plain-HTTP origin's
 * recording never loads and the player falls back to the printed key.
 */
const certificate = async (udid: string) => {
  const key = `${scratch}/origin-key.pem`;
  const cert = `${scratch}/origin-cert.pem`;
  if (!(await Bun.file(cert).exists()))
    await $`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${key} -out ${cert} -days 30 -subj /CN=127.0.0.1 -addext subjectAltName=IP:127.0.0.1,DNS:localhost -addext extendedKeyUsage=serverAuth -addext basicConstraints=critical,CA:TRUE`.quiet();
  await $`xcrun simctl keychain ${udid} add-root-cert ${cert}`.quiet();
  return { key: Bun.file(key), cert: Bun.file(cert) };
};

/** The recordings' server over HTTPS: the silent recording at every path, ranged; each path the player streams kept, and each the cache saves as `saved <path>`. */
const serve = async (udid: string) => {
  const real = await recording();
  const tls = await certificate(udid);
  const asked: string[] = [];
  const server = Bun.serve({
    hostname: '127.0.0.1',
    port: 0,
    tls,
    fetch: (request) => {
      const path = new URL(request.url).pathname;
      asked.push(
        request.headers.get('user-agent')?.startsWith('AppleCoreMedia') ? path : `saved ${path}`,
      );
      const range = /bytes=(\d+)-(\d+)?/.exec(request.headers.get('range') ?? '');
      const from = Number(range?.[1] ?? 0);
      const last = Math.min(Number(range?.[2] ?? real.length - 1), real.length - 1);
      return new Response(real.slice(from, last + 1), {
        status: 206,
        headers: {
          'content-type': 'audio/mpeg',
          'content-range': `bytes ${from}-${last}/${real.length}`,
          etag: `"${new URL(request.url).pathname}"`,
        },
      });
    },
  });
  return { asked, origin: `https://127.0.0.1:${server.port}`, stop: () => server.stop(true) };
};

/** The app's documents folder in the simulator. */
const documents = async (udid: string) =>
  `${(await $`xcrun simctl get_app_container ${udid} ${app} data`.nothrow().quiet()).stdout.toString().trim()}/Documents`;

/** Hymn 100 played: whether it plays, the key button's width as it was asked, and the fallback notice it shows. */
async function played(k: Kit) {
  await k.hymn(100);
  const shown = Math.round(find(await k.all(), 'Key', 'Button')?.rect?.width ?? 0);
  await k.press(find(await k.all(), 'Play hymn 100', 'Button')?.rect, 0.5, 0.5);
  const playing = await k.until((n) => n.label === 'Pause hymn 100', 15000);
  await Bun.sleep(3000);
  const notice = (await k.all()).find((n) =>
    (n.label ?? '').startsWith('Recording in printed key'),
  );
  return {
    playing: playing !== undefined,
    key: shown,
    notice: notice?.label ?? 'none',
  };
}

/** F15 and F7's touch: the recording's key with chords off and on, the move at D; a chord held on the playing hymn. */
async function recordingKey(k: Kit) {
  const server = await serve(k.udid);
  try {
    await k.drive(['close']);
    await $`xcrun simctl uninstall ${k.udid} ${app}`.nothrow().quiet();
    await $`xcrun simctl install ${k.udid} ${built}`.quiet();
    await Bun.write(`${await documents(k.udid)}/hymnal-recordings-origin`, server.origin);
    await k.d.open();
    await k.stored({ chords: 'false', 'move.100': '{"transpose":1,"capo":0}' });
    const printed = `/${audioKey(100, 0)}`;
    const moved = `/${audioKey(100, 1)}`;
    server.asked.push('[off]');
    const a = await played(k);
    const aChords = chordButtons(await k.all()).length;
    await k.press(find(await k.all(), 'Pause hymn 100', 'Button')?.rect, 0.5, 0.5);
    server.asked.push('[paused]');
    await k.press(find(await k.all(), 'Key', 'Button')?.rect, 0.3, 0.6);
    if (await k.until((n) => n.label === 'Capo' && n.type === 'Slider', 1500)) {
      await k.press(find(await k.all(), 'Key', 'Button')?.rect, 0.3, 0.6);
      await Bun.sleep(1200);
    }
    await Bun.sleep(800);
    const key =
      chordButtons(await k.all()).toSorted((x, y) => (x.rect?.y ?? 0) - (y.rect?.y ?? 0))[0]
        ?.label ?? 'none';
    server.asked.push('[on]');
    const b = await played(k);
    const bChords = chordButtons(await k.all()).length;
    const between = (from: string, to: string) => {
      const start = server.asked.indexOf(from);
      const end = server.asked.indexOf(to);
      return server.asked.slice(start + 1, end < 0 ? undefined : end);
    };
    const offAsked = between('[off]', '[paused]');
    const onAsked = between('[on]', '[end]');
    const offStreamed = offAsked.filter((p) => p.startsWith('/'));
    const onStreamed = onAsked.filter((p) => p.startsWith('/'));
    const held = [
      key === 'D',
      aChords === 0,
      bChords > 10,
      a.playing,
      b.playing,
      a.key === 44,
      b.key > 44,
      a.notice === 'none',
      b.notice === 'none',
      offStreamed.includes(printed),
      !offStreamed.includes(moved),
      onStreamed.includes(moved),
      !onStreamed.includes(printed),
    ];
    k.d.report(
      "chord-rows F15: with chords off (set in the store, not by the Settings switch) the recording the player streams and plays is the printed key's though the hymn is moved to D; with chords on again (the key button's tap) it is D's, with no fallback to the printed key",
      held.every(Boolean),
      `first chord with chords on ${key}; chords on the page off ${aChords}, on ${bChords}; off (key button ${a.key} wide): ${a.playing ? 'played' : 'silent'}, notice ${a.notice}, streamed ${offStreamed.join(',') || 'nothing'}; on (${b.key} wide): ${b.playing ? 'played' : 'silent'}, notice ${b.notice}, streamed ${onStreamed.join(',') || 'nothing'}; printed ${printed} moved ${moved}; all ${server.asked.join(' ')}`,
    );
    await chordHold(k);
    await k.press(find(await k.all(), 'Pause hymn 100', 'Button')?.rect, 0.5, 0.5);
  } finally {
    await Bun.file(`${await documents(k.udid)}/hymnal-recordings-origin`)
      .delete()
      .catch(() => undefined);
    await server.stop();
  }
  await k.stored({ 'move.100': STILL });
}

/** F7's touch: a chord held 1.8 s on the playing hymn, its follow held so the page stands still. */
async function chordHold(k: Kit) {
  await k.drive(['gesture', 'pan', '200', '500', '0', '60', '400']);
  await k.until((n) => n.label === 'Resume follow', 3000);
  await Bun.sleep(600);
  const chord = firstChord(await k.all(), 'D');
  const [cx, cy] = centre(chord?.rect ?? { x: 0, y: 0, width: 0, height: 0 });
  const hold = Bun.spawn(
    [
      Bun.env['AGENT_DEVICE'] ?? 'agent-device',
      'longpress',
      String(Math.round(cx + 3)),
      String(Math.round(cy - 4)),
      '1800',
      '--session',
      `ios-pilot-${Bun.env['IOS_PILOT_SIMULATOR'] ?? 'verify-hymnal-one3'}`,
      '--udid',
      k.udid,
      '--platform',
      'ios',
    ],
    { stdout: 'pipe', stderr: 'pipe' },
  );
  await Bun.sleep(1000);
  let said = await k.status();
  for (const start = Date.now(); said === 'none' && Date.now() - start < 600;)
    said = await k.status();
  await hold.exited;
  const held = (await new Response(hold.stdout).text()).trim().slice(0, 80);
  const sheet = await k.until((n) => n.label === 'Done' && n.type === 'Button', 2000);
  const still = find(await k.all(), 'Pause hymn 100', 'Button') !== undefined;
  k.d.report(
    "chord-rows F7: a chord's press marks it touched: held 1.8 s on the playing hymn it takes no seek, the hymn playing on",
    chord !== undefined && held.startsWith('Long pressed') && said === 'none' && still,
    `D ${chord ? `at ${Math.round(cx)},${Math.round(cy)}` : 'none'} (${held}); seek while held ${said}; sheet ${sheet ? 'open' : 'none'}; ${still ? 'playing' : 'not playing'}`,
  );
  if (sheet) await k.press(sheet.rect, 0.5, 0.5);
}

/** Each boxed line's rows of words: the first row's chord row over it, the spacing between rows, the least room between two boxes in a row. */
const rowsOf = (ns: Node[]) =>
  ns
    .filter((n) => n.identifier === 'line')
    .flatMap((line) => {
      const kids = ns.filter(
        (n) => n.parentIndex === line.index && (n.label ?? '') !== '' && n.rect,
      );
      const ys = [...new Set(kids.map((n) => Math.round(n.rect?.y ?? 0)))].toSorted(
        (a, b) => a - b,
      );
      const top = Math.round(line.rect?.y ?? 0);
      if (ys.length === 0 || (ys[0] ?? top) - top < 4) return [];
      const rooms = ys.flatMap((y) => {
        const row = kids
          .filter((n) => Math.round(n.rect?.y ?? 0) === y)
          .toSorted((a, b) => (a.rect?.x ?? 0) - (b.rect?.x ?? 0));
        return row
          .slice(1)
          .map((n, i) => (n.rect?.x ?? 0) - ((row[i]?.rect?.x ?? 0) + (row[i]?.rect?.width ?? 0)));
      });
      return [
        {
          chordRow: (ys[0] ?? top) - top,
          height: Math.round(kids[0]?.rect?.height ?? 0),
          spacing: ys.slice(1).map((y, i) => y - (ys[i] ?? 0)),
          room: Math.min(...rooms.filter((r) => r > 0)),
        },
      ];
    });

/** F18: hymn 100's boxed lines at the default and the largest text size. */
async function textSize(k: Kit) {
  const read = async (size: string) => {
    await $`xcrun simctl ui ${k.udid} content_size ${size}`.quiet();
    await k.d.open();
    await k.hymn(100);
    await Bun.sleep(1000);
    return rowsOf(await k.all());
  };
  const small = await read('large');
  const big = await read('accessibility-extra-extra-extra-large');
  await $`xcrun simctl ui ${k.udid} content_size large`.quiet();
  const s = small[0];
  const growth = (big[0]?.height ?? 0) / Math.max(1, s?.height ?? 1);
  const even = big.every((l) =>
    l.spacing.every((g) => Math.abs(g - (l.chordRow + l.height + 6)) <= 2),
  );
  const rowGrown = big.every((l) => l.chordRow >= (s?.chordRow ?? 99) * 2);
  const rooms = big.map((l) => l.room).filter((r) => Number.isFinite(r));
  const roomGrown =
    rooms.length > 0 && rooms.every((r) => r >= 5 * growth * 0.75 && r <= 5 * growth * 1.4);
  k.d.report(
    "chord-rows F18: at the largest text size each boxed line's chord row grows with the words, a row with no chord as tall as one with, and the room between words grows as v2's 5 x fontScale",
    small.length >= 3 &&
      big.length >= 3 &&
      Math.abs((s?.room ?? 0) - 5) <= 1 &&
      even &&
      rowGrown &&
      roomGrown,
    `large: chord row ${s?.chordRow} words ${s?.height} room ${s?.room}; largest (words x${growth.toFixed(2)}): ${big
      .slice(0, 4)
      .map((l) => `chord row ${l.chordRow} rows ${l.spacing.join('/')} room ${l.room}`)
      .join('; ')}`,
  );
}

/** The checks `CHORD_ROWS_ONLY` names (comma-separated), all when it is unset. */
const only = Bun.env['CHORD_ROWS_ONLY']?.split(',');
const checks: ReadonlyArray<readonly [string, (k: Kit) => Promise<void>]> = [
  ['guitarHead', guitarHead],
  ['playedSheet', playedSheet],
  ['drawn', drawn],
  ['notice', notice],
  ['recordingKey', recordingKey],
  ['textSize', textSize],
];

export async function chordRowsChecks(d: IosDrive) {
  const k = kit(d);
  await $`xcrun simctl ui ${d.udid} appearance light`.nothrow().quiet();
  await $`xcrun simctl ui ${d.udid} content_size large`.nothrow().quiet();
  await d.open();
  for (const [name, check] of checks) if (only === undefined || only.includes(name)) await check(k);
  await k.stored({ 'move.100': STILL });
}
