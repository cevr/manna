/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary, effect/noTryCatch -- a simulator drive's steps, a host boundary: they serve the recordings from this Mac and drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The downloads' iOS checks (unit one3-hy-offline), run by
 * `tools/ios-pilot.ts` on a fresh install of the pilot, which they leave
 * fresh again. The recordings come from a server on this Mac that the app
 * reads through its test seam (`app-one3/offline/origin.ios.ts`): hymn 100's
 * real recording, every other hymn a small file with an MP3 header. Stopping
 * the server takes the network away. Hymn 100 opened in the pager queues a
 * save of 100 alone, not its neighbours; its saved recording's folder is
 * excluded from backup; with the network gone the saved recording plays and
 * an unsaved one does not; Settings shows the `Downloads` heading, the size
 * line and a progressbar whose value is its text; `Download all
 * recordings` saves with progress and `Cancel download` stops it; a failed
 * save is told as an alert; and `Delete downloads` asks first, `Keep
 * downloads` keeping them and `Confirm delete downloads` deleting them.
 * Every press of a Settings row drifts and lands off its centre
 * (`press.ts`). Each check prints one line. Play sounds, so the drive runs
 * under `sim-mute run --`.
 */

import { $ } from 'bun';

import { audioUrl } from '../../src/remote';
import type { IosDrive } from './one3-hy-player';
import { drifted, onTitle } from './press';

type Rect = { x: number; y: number; width: number; height: number };
type Described = { traits?: ReadonlyArray<string> | null; AXLabel?: string | null };
type Node = {
  index?: number;
  parentIndex?: number;
  type?: string;
  label?: string;
  value?: string;
  traits?: ReadonlyArray<string>;
  rect?: Rect;
};

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;
const scratch = `${Bun.env['TMPDIR'] ?? '/tmp'}/one3-hy-offline`;
const PROGRESS = 'Downloaded printed-key recordings';
const FAILURE =
  'Some recordings could not be saved. Check the connection, then choose Download all recordings to retry.';
const EXCLUDED = 'com.apple.metadata:com_apple_backup_excludeItem';

const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));
const seconds = (value: string | undefined) => {
  const m = /(\d+):(\d\d)/.exec(value ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
};
const printed = (n: Node | undefined) => Number(/^(\d+) of 695/.exec(n?.value ?? '')?.[1] ?? -1);

/** Hymn 100's real recording, fetched once into the scratch folder and read back through a handle of its own: a `Bun.file` asked for before its file is written reads empty after. */
const recording = async () => {
  const path = `${scratch}/100.mp3`;
  if (!(await Bun.file(path).exists())) await Bun.write(path, await fetch(audioUrl(100)));
  return new Uint8Array(await Bun.file(path).arrayBuffer());
};

/** A small file every hymn but 100 is served: an ID3 header and silence. */
const small = new Uint8Array(6000);
small.set([73, 68, 51, 4, 0, 0, 0, 0, 0, 0]);

/**
 * The recordings' server: ranged answers (206, `content-range`, an etag) as
 * the recordings' host gives them, after `delay` ms, or a 500 to every
 * request while `failing`; each request's hymn kept in `asked`.
 */
const serve = async () => {
  const real = await recording();
  const asked: number[] = [];
  const state = { delay: 0, failing: false, asked };
  const answer = async (request: Request) => {
    const hymn = Number(/(\d+)\.mp3$/.exec(new URL(request.url).pathname)?.[1] ?? 0);
    state.asked.push(hymn);
    if (state.delay > 0) await Bun.sleep(state.delay);
    if (state.failing) return new Response('down', { status: 500 });
    const body = hymn === 100 ? real : small;
    const range = /bytes=(\d+)-(\d+)/.exec(request.headers.get('range') ?? '');
    const at = Number(range?.[1] ?? 0);
    const last = Math.min(Number(range?.[2] ?? body.length - 1), body.length - 1);
    return new Response(body.slice(at, last + 1), {
      status: 206,
      headers: {
        'content-type': 'audio/mpeg',
        'content-range': `bytes ${at}-${last}/${body.length}`,
        etag: `"${hymn}-v1"`,
      },
    });
  };
  let server = Bun.serve({ hostname: '127.0.0.1', port: 0, fetch: answer });
  const port = server.port;
  let up = true;
  return {
    state,
    origin: `http://127.0.0.1:${port}`,
    stop: async () => {
      if (up) await server.stop(true);
      up = false;
    },
    start: () => {
      if (!up) server = Bun.serve({ hostname: '127.0.0.1', port, fetch: answer });
      up = true;
    },
  };
};

/** The drive's reads and moves, shared by the checks. */
const kit = (d: IosDrive) => {
  const { udid, drive } = d;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (ok: (ns: Node[]) => boolean, ms: number) => {
    let ns = await all();
    for (let t = 0; t < ms && !ok(ns); t += 500) {
      await Bun.sleep(500);
      ns = await all();
    }
    return ns;
  };
  const container = async () =>
    (await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout.toString().trim();
  const storage = async () =>
    `${await container()}/Library/Application Support/hymnal-recordings-warm-1-v1`;
  const savedEntry = async (hymn: number) => {
    const file = Bun.file(`${await storage()}/${hymn}_0.json`);
    if (!(await file.exists())) return 'none';
    return (await file.text()).includes('"complete":true') ? 'complete' : 'partial';
  };
  const mp3s = async () =>
    (await $`ls ${await storage()}`.nothrow().quiet()).stdout
      .toString()
      .split('\n')
      .filter((f) => f.endsWith('.mp3')).length;
  const fresh = async () => {
    await drive(['close']);
    await $`xcrun simctl uninstall ${udid} ${app}`.nothrow().quiet();
    await $`xcrun simctl install ${udid} ${built}`.quiet();
  };
  const link = async (url: string) => {
    await $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(800);
  };
  const hymn = async (n: number) => {
    await link(`hymnal://hymns/${n}`);
    return until((ns) => find(ns, `Play hymn ${n}`) !== undefined, 10000);
  };
  /** Presses a Settings row named `label` as a finger does: off its centre, drifting (`press.ts`). */
  const row = async (label: string) => {
    await drive(['scroll', 'down', '--until', `label="${label}"`]);
    await Bun.sleep(400);
    const n = find(await all(), label, 'Button');
    if (n?.rect) await drifted(drive, ...onTitle(n.rect, 40));
    await Bun.sleep(800);
  };
  const settings = async () => {
    await link('hymnal://settings');
    await until((ns) => find(ns, 'Sheet Grabber') !== undefined, 5000);
    await drive(['scroll', 'down', '--until', `label="${PROGRESS}"`]);
    await Bun.sleep(600);
  };
  /** The accessibility label and traits idb reads at a node's centre, read again while it answers none (idb misses a read under load). */
  const traitsAt = async (n: Node | undefined) => {
    const r = n?.rect ?? { x: 0, y: 0, width: 0, height: 0 };
    const x = Math.round(r.x + r.width / 2);
    const y = Math.round(r.y + r.height / 2);
    let read: Described = JSON.parse('{}');
    for (let tries = 0; tries < 4 && !read.AXLabel; tries++) {
      if (tries > 0) await Bun.sleep(800);
      const out = await $`idb ui describe-point --udid ${udid} --json ${x} ${y}`.nothrow().quiet();
      read = JSON.parse(out.stdout.toString() || '{}');
    }
    return { label: read.AXLabel ?? '', traits: read.traits ?? [] };
  };
  /** Plays hymn `n` and reads, 3 s on, whether it plays: Pause shown and the seeker past 0. */
  const plays = async (n: number) => {
    const opened = find(await hymn(n), `Play hymn ${n}`) !== undefined;
    await drive(['press', `label="Play hymn ${n}"`]);
    await Bun.sleep(3500);
    const ns = await all();
    const seek = find(ns, 'Seek');
    const pause = find(ns, `Pause hymn ${n}`) !== undefined;
    if (pause) await drive(['press', `label="Pause hymn ${n}"`]);
    return {
      opened,
      ok: pause && seconds(seek?.value) > 0,
      seen: `opened=${opened} pause=${pause} seek="${seek?.value ?? 'none'}"`,
    };
  };
  return {
    all,
    until,
    container,
    storage,
    savedEntry,
    mp3s,
    fresh,
    hymn,
    row,
    settings,
    traitsAt,
    plays,
  };
};
type Kit = ReturnType<typeof kit>;
type Server = Awaited<ReturnType<typeof serve>>;

/** Hymn 100 opened from home, in the pager between its neighbours: the server is asked for hymn 100 alone, and its save completes. */
async function queueCheck(d: IosDrive, k: Kit, server: Server) {
  await k.hymn(100);
  let entry = await k.savedEntry(100);
  for (let t = 0; t < 20000 && entry !== 'complete'; t += 500) {
    await Bun.sleep(500);
    entry = await k.savedEntry(100);
  }
  await Bun.sleep(1500);
  const asked = [...new Set(server.state.asked)];
  d.report(
    'offline: hymn 100 opened in the pager queues a save of hymn 100 only, not its neighbours',
    entry === 'complete' && asked.length === 1 && asked[0] === 100,
    `saved 100: ${entry}; hymns asked of the server: ${asked.join(',') || 'none'}`,
  );
  return entry === 'complete';
}

/** The saved recordings' folder carries the backup-exclusion attribute. */
async function backupCheck(d: IosDrive, k: Kit, saved: boolean) {
  const attribute = (await $`xattr -p ${EXCLUDED} ${await k.storage()}`.nothrow().quiet()).exitCode;
  d.report(
    "offline: the saved recordings' folder is excluded from backup",
    saved && attribute === 0,
    `${EXCLUDED} on hymnal-recordings-warm-1-v1: ${attribute === 0 ? 'set' : 'absent'}`,
  );
}

/** The server stopped and the app opened again: the saved hymn 100 plays, the unsaved hymn 101 does not. */
async function offlinePlayCheck(d: IosDrive, k: Kit, server: Server) {
  await server.stop();
  await d.drive(['open', app, '--relaunch']);
  await Bun.sleep(1500);
  const unsaved = await k.plays(101);
  const saved = await k.plays(100);
  d.report(
    'offline: with the network gone the saved recording plays and an unsaved one does not',
    saved.ok && unsaved.opened && !unsaved.ok,
    `hymn 100 (saved): ${saved.seen}; hymn 101 (not saved): ${unsaved.seen}`,
  );
}

/** Settings' Downloads: its heading, the size line, and the progressbar with its value. */
async function sectionChecks(d: IosDrive, k: Kit) {
  await k.settings();
  const ns = await k.all();
  const headingNode = ns.find((n) => n.label === 'Downloads' && n.value === '2');
  const size = ns.find((n) => /^\d+ saved · [\d,]+ bytes · \d+\.\d\d MB$/.test(n.label ?? ''));
  d.report(
    'offline: Settings shows the Downloads heading (level 2) and the size line named by its spoken form',
    headingNode !== undefined && size !== undefined && /^1 saved/.test(size.label ?? ''),
    `heading=${headingNode ? `${headingNode.label} level ${headingNode.value}` : 'none'} size="${size?.label ?? 'none'}"`,
  );
  const bar = find(ns, PROGRESS);
  const shown = ns.filter((n) => n.label === '1 of 695 recordings').length;
  const read = await k.traitsAt(bar);
  d.report(
    'offline: the saved count is one progressbar element whose value is its text, the text hidden, updating frequently as v2 tells iOS',
    bar !== undefined &&
      bar.value === '1 of 695 recordings' &&
      shown === 0 &&
      read.traits.includes('UpdatesFrequently'),
    `progressbar=${bar ? `${bar.type} value "${bar.value ?? ''}"` : 'none'} text elements=${shown} idb: "${read.label}" traits=${read.traits.join('|') || 'none'}`,
  );
}

/** Download all with the server slowed: progress, the line of saves under way and Cancel; Cancel stops every request. */
async function downloadAllCheck(d: IosDrive, k: Kit, server: Server) {
  server.start();
  server.state.delay = 400;
  server.state.asked.length = 0;
  await k.row('Download all recordings');
  let ns = await k.until(
    (n) => find(n, 'Cancel download', 'Button') !== undefined && printed(find(n, PROGRESS)) > 2,
    20000,
  );
  const active = ns.find((n) => /^\d+ downloading · \d+ queued/.test(n.label ?? ''));
  const during = printed(find(ns, PROGRESS));
  const cancelShown = find(ns, 'Cancel download', 'Button') !== undefined;
  await k.row('Cancel download');
  await k.until((n) => find(n, 'Cancel download', 'Button') === undefined, 8000);
  await Bun.sleep(1500);
  const askedAfter = server.state.asked.length;
  await Bun.sleep(2000);
  ns = await k.all();
  const paused = ns.some((n) => (n.label ?? '').startsWith('Download paused.'));
  const cancelLeft = find(ns, 'Cancel download', 'Button') !== undefined;
  const later = server.state.asked.length - askedAfter;
  d.report(
    'offline: Download all recordings saves with progress and Cancel download stops it',
    cancelShown && active !== undefined && during > 1 && !cancelLeft && paused && later === 0,
    `while saving: cancel=${cancelShown} active="${active?.label ?? 'none'}" progress=${during}; after Cancel: cancel=${cancelLeft} paused=${paused} requests after=${later}`,
  );
  server.state.delay = 0;
}

/** Every request failing: the failure is told, and once every save has been tried `Cancel download` goes by itself (there is nothing left to cancel). */
async function failureCheck(d: IosDrive, k: Kit, server: Server) {
  server.state.failing = true;
  await k.row('Download all recordings');
  const ns = await k.until((n) => find(n, FAILURE) !== undefined, 15000);
  const alert = find(ns, FAILURE);
  const drained = !(
    await k.until((n) => find(n, 'Cancel download', 'Button') === undefined, 20000)
  ).some((n) => n.label === 'Cancel download' && n.type === 'Button');
  d.report(
    'offline: a failed save is told as an alert',
    alert !== undefined && drained,
    `failure=${alert ? `${alert.type} "${alert.label}"` : 'none'}; every save tried and Cancel download gone=${drained}`,
  );
  server.state.failing = false;
}

const asking = (ns: Node[]) =>
  ns.some((n) => (n.label ?? '').startsWith('Delete all downloaded recordings'));

/** Delete downloads: the question; Keep closes it and keeps the files; Confirm deletes them. */
async function deleteCheck(d: IosDrive, k: Kit) {
  await k.row('Delete downloads');
  let ns = await k.all();
  const question = asking(ns);
  const both =
    find(ns, 'Confirm delete downloads', 'Button') !== undefined &&
    find(ns, 'Keep downloads', 'Button') !== undefined;
  await k.row('Keep downloads');
  const kept = !asking(await k.all());
  const filesKept = await k.mp3s();
  await k.row('Delete downloads');
  await k.row('Confirm delete downloads');
  ns = await k.until((n) => n.some((x) => /^0 saved/.test(x.label ?? '')), 8000);
  const closed = !asking(ns);
  const zero = ns.find((n) => /^0 saved/.test(n.label ?? ''));
  const filesLeft = await k.mp3s();
  d.report(
    'offline: Delete downloads asks first; Keep downloads keeps them, Confirm delete downloads deletes them',
    question && both && kept && filesKept > 0 && closed && zero !== undefined && filesLeft === 0,
    `question=${question} buttons=${both} after Keep: closed=${kept} files=${filesKept}; after Confirm: closed=${closed} size="${zero?.label ?? 'none'}" files=${filesLeft}`,
  );
}

export async function offlineChecks(d: IosDrive) {
  await $`mkdir -p ${scratch}`.quiet();
  const k = kit(d);
  const server = await serve();
  try {
    await k.fresh();
    const docs = `${await k.container()}/Documents`;
    await $`mkdir -p ${docs}`.quiet();
    await Bun.write(`${docs}/hymnal-recordings-origin`, server.origin);
    await d.open();
    const saved = await queueCheck(d, k, server);
    await backupCheck(d, k, saved);
    await offlinePlayCheck(d, k, server);
    await sectionChecks(d, k);
    await downloadAllCheck(d, k, server);
    await failureCheck(d, k, server);
    await deleteCheck(d, k);
  } finally {
    await server.stop();
    await k.fresh();
  }
}
