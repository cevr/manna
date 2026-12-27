/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The cues' iOS checks (unit one3-cue-log), run by `tools/ios-pilot.ts` on a
 * fresh install of the pilot (`IOS_PILOT_STEPS=cues`). A simulator build
 * whose documents hold `hymnal-cue-log` writes each cue the Feel is told
 * there, with the haptic and the sound it gave it (`app-one3/feel/cueLog.ts`,
 * `seam/CueSeam.swift`), and each check reads the lines its own move added: a
 * tab, a topic taking the pin as the list scrolls, a find drum turned by a
 * finger and by VoiceOver's step up and down, the capo dial's wall and the
 * dials' Reset, a held seek's grab, ticks and release, and the Downloads'
 * two rows. A plain row tap tells nothing. A cue told once `Sounds and
 * haptics` goes off, in the same run of the app, has no haptic and no
 * sound, and a drum turned with the player's Sound off is felt and not
 * heard. VoiceOver's step is the call VoiceOver itself makes on the
 * element, asked for by `hymnal-voiceover-step`. No hymn plays aloud: Sound
 * is off before one plays. `IOS_CUES_ONLY` (comma-separated step names) runs
 * only those steps.
 */

import { container, openLink } from '../ios-sim';
import { folder } from '../ios-files';
import type { IosDrive } from './one3-hy-player';
import { drifted, onTitle } from './press';

type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  type?: string;
  label?: string;
  value?: string;
  identifier?: string;
  selected?: boolean;
  rect?: Rect;
};

/** The dials' and the drums' stop, in points (`src/player/dial.ts`'s `DETENT`, which the tools' typecheck cannot import). */
const DETENT = 52;
const none: Rect = { x: 0, y: 0, width: 0, height: 0 };
const centre = (r: Rect) =>
  [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] as const;
const find = (ns: Node[], label: string, type?: string) =>
  ns.find((n) => n.label === label && (type === undefined || n.type === type));
const told = (lines: ReadonlyArray<string>) => lines.join(' | ') || 'no cue';

const kitOf = (d: IosDrive, docs: string) => {
  const { drive, open, udid } = d;
  const log = `${docs}/hymnal-cue-log`;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (seen: (ns: Node[]) => boolean, ms: number) => {
    let ns = await all();
    for (let t = 0; t < ms && !seen(ns); t += 400) {
      await Bun.sleep(400);
      ns = await all();
    }
    return ns;
  };
  const press = async (rect: Rect | undefined) => {
    const [x, y] = centre(rect ?? none);
    return drive(['press', String(x), String(y)]);
  };
  const lines = async () => (await Bun.file(log).text()).split('\n').filter((l) => l !== '');
  /** The lines `act` added to the log, read once `rest` ms have passed after it. */
  const during = async (act: () => Promise<unknown>, rest = 1200) => {
    const before = (await lines()).length;
    await act();
    await Bun.sleep(rest);
    return (await lines()).slice(before);
  };
  const home = async () => {
    await open();
    return until((ns) => ns.some((n) => n.identifier === 'find-number'), 8000);
  };
  const link = async (url: string, shown: (ns: Node[]) => boolean) => {
    await openLink(udid, url);
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    const ns = await until(shown, 10000);
    await Bun.sleep(800);
    return ns;
  };
  const hymn = async () => {
    await home();
    return link('hymnal://hymns/100', (ns) => find(ns, 'Play hymn 100', 'Button') !== undefined);
  };
  const settings = () =>
    link('hymnal://settings', (ns) => find(ns, 'Sounds and haptics', 'Switch') !== undefined);
  /** The find drums, opened from the home list. */
  const drums = async () => {
    const ns = await home();
    await press(ns.find((n) => n.identifier === 'find-number')?.rect);
    await until((all) => find(all, 'Ones', 'Slider') !== undefined, 4000);
    await Bun.sleep(600);
  };
  const digits = (ns: Node[]) =>
    ['Hundreds', 'Tens', 'Ones'].map((l) => find(ns, l, 'Slider')?.value?.[0] ?? '-').join('');
  /** A drag up the drum `label` by `stops` stops, slow enough to land where it is let go. */
  const turn = async (label: string, stops: number) => {
    const [x, y] = centre(find(await all(), label, 'Slider')?.rect ?? none);
    await drive(['gesture', 'pan', String(x), String(y), '0', String(-stops * DETENT), '1500']);
  };
  /** VoiceOver's step `way` on the adjustable element `label`. */
  const spoken = (label: string, way: 'up' | 'down') =>
    during(() => Bun.write(`${docs}/hymnal-voiceover-step`, `${label} ${way}`), 1500);
  return {
    ...d,
    docs,
    all,
    until,
    press,
    during,
    home,
    link,
    hymn,
    settings,
    drums,
    digits,
    turn,
    spoken,
  };
};
type Kit = ReturnType<typeof kitOf>;

const tab = async (k: Kit, name: string) => {
  const to = (await k.all()).find((n) => n.label === name && (n.rect?.height ?? 0) < 60);
  return k.during(() => k.press(to?.rect));
};
const chosen = async (k: Kit, name: string) =>
  (await k.all()).some((n) => n.label === name && (n.selected === true || n.value === '1'));

/** The home list: another tab, the same tab again, the list scrolled under its topics, and a row tapped. */
async function lists(k: Kit) {
  await k.home();
  const other = await tab(k, 'Topics');
  const again = await tab(k, 'Topics');
  k.report(
    'cues: another tab pressed tells one tab cue, felt; the tab in use tells none',
    told(other) === 'tab haptic=selection sound=none' && again.length === 0,
    `Topics: ${told(other)}; Topics again: ${told(again)}; chosen ${await chosen(k, 'Topics')}`,
  );
  await tab(k, 'Sections');
  const passed = await k.during(async () => {
    for (let i = 0; i < 4; i++)
      await k.drive(['gesture', 'pan', '200', '700', '0', '-500', '1200']);
  }, 2000);
  const places = passed.map((l) =>
    Number(/^section (\d+) haptic=impact-light sound=none$/.exec(l)?.[1] ?? NaN),
  );
  k.report(
    'cues: the list scrolled down tells one section cue for each topic taking the pin, in order, felt',
    places.length >= 2 && places.every((p, i) => p === i),
    told(passed),
  );
  const row = (await k.all()).find(
    (n) =>
      n.type === 'Link' &&
      /^\d+, /.test(n.label ?? '') &&
      (n.rect?.y ?? 0) > 300 &&
      (n.rect?.y ?? 999) < 600,
  );
  const opening = await k.during(async () => {
    await drifted(k.drive, ...onTitle(row?.rect ?? none));
    await k.until((ns) => ns.some((n) => n.type === 'NavigationBar'), 6000);
  });
  const opened = (await k.all()).some((n) => n.type === 'NavigationBar');
  k.report(
    'cues: a plain tap on a row opens its hymn and tells no cue',
    row !== undefined && opened && opening.length === 0,
    `${row?.label ?? 'no row'} ${opened ? 'opened' : 'not opened'}: ${told(opening)}`,
  );
}

/** `Sounds and haptics` turned off and on while the app runs, a tab pressed after each. */
async function switched(k: Kit) {
  await k.home();
  const turned = async () => {
    const ns = await k.settings();
    const cues = await k.during(() => k.press(find(ns, 'Sounds and haptics', 'Switch')?.rect));
    const value = find(await k.all(), 'Sounds and haptics', 'Switch')?.value ?? 'none';
    const [x, y] = centre(find(await k.all(), 'Sheet Grabber')?.rect ?? none);
    await k.drive([
      'gesture',
      'pan',
      String(x),
      String(y),
      '0',
      String(Math.min(700, 830 - y)),
      '300',
    ]);
    await k.until((all) => find(all, 'Sheet Grabber') === undefined, 4000);
    await Bun.sleep(800);
    return `${value} (${told(cues)})`;
  };
  const off = await turned();
  const silent = await tab(k, 'Topics');
  const on = await turned();
  const back = await tab(k, 'Sections');
  k.report(
    'cues: Sounds and haptics turned off while the app runs silences the next cue, and turned on gives it back',
    off === '0 (no cue)' &&
      told(silent) === 'tab haptic=none sound=none' &&
      on === '1 (switch-on haptic=impact-light sound=none)' &&
      told(back) === 'tab haptic=selection sound=none',
    `off ${off}, then a tab: ${told(silent)}; on ${on}, then a tab: ${told(back)}`,
  );
}

/** A drum's own cues among `lines`: the list follows the number dialled, as v2's, and tells its `section` as a topic takes its pin. */
const drumCues = (lines: ReadonlyArray<string>) => lines.filter((l) => !l.startsWith('section '));

/** The drums with Sound on: a finger's turn tells each detent, VoiceOver's step one, each felt and heard. */
async function drumsLoud(k: Kit) {
  await k.drums();
  const turned = drumCues(await k.during(() => k.turn('Hundreds', 3)));
  const at = k.digits(await k.all());
  k.report(
    'cues: a drum turned by a finger tells each detent it passes, in order, felt and heard',
    turned.length === 3 &&
      turned.every((l, i) => l.startsWith(`detent hundreds ${i + 1} haptic=selection sound=`)) &&
      turned.some((l) => l.endsWith('sound=thock')) &&
      at === '300',
    `${told(turned)}; the drums read ${at}`,
  );
  const up = drumCues(await k.spoken('Ones', 'up'));
  const raised = k.digits(await k.all());
  const down = drumCues(await k.spoken('Ones', 'down'));
  const lowered = k.digits(await k.all());
  k.report(
    "cues: VoiceOver's step up and down on a drum turns it a digit each way, each a detent felt and heard",
    told(up) === 'voiceover Ones up | detent ones 1 haptic=selection sound=thock' &&
      raised === '301' &&
      told(down) === 'voiceover Ones down | detent ones 0 haptic=selection sound=thock' &&
      lowered === '300',
    `up: ${told(up)}, reads ${raised}; down: ${told(down)}, reads ${lowered}`,
  );
}

/** The drums with the player's Sound off: felt, not heard, by a finger and by VoiceOver. */
async function drumsQuiet(k: Kit) {
  await k.drums();
  const before = k.digits(await k.all());
  const turned = drumCues(await k.during(() => k.turn('Hundreds', 2)));
  const up = drumCues(await k.spoken('Tens', 'up'));
  const after = k.digits(await k.all());
  k.report(
    'cues: with Sound off a drum turned by a finger or by VoiceOver is felt and not heard',
    before !== after &&
      told(turned) === Array(2).fill('rail-tick haptic=selection sound=none').join(' | ') &&
      told(up) === 'voiceover Tens up | rail-tick haptic=selection sound=none',
    `drums ${before} -> ${after}; turned: ${told(turned)}; VoiceOver: ${told(up)}`,
  );
}

/** The capo dial dragged past its end, a wall for the finger's stop and, as v2's, one for a glide that ends there, then the dials' Reset. */
async function dials(k: Kit) {
  await k.hymn();
  const key = async () => k.press(find(await k.all(), 'Key', 'Button')?.rect);
  const open = (ns: Node[]) => find(ns, 'Capo', 'Slider') !== undefined;
  await key();
  if (!open(await k.until(open, 2000))) await key();
  const ns = await k.until(open, 4000);
  await Bun.sleep(600);
  const [x, y] = centre(find(ns, 'Capo', 'Slider')?.rect ?? none);
  const walled = await k.during(() =>
    k.drive(['gesture', 'pan', String(x), String(y), String(2 * DETENT), '0', '800']),
  );
  k.report(
    'cues: a dial dragged past its end tells the wall cue alone, felt',
    walled.length > 0 && walled.every((l) => l === 'wall haptic=impact-rigid sound=none'),
    told(walled),
  );
  await k.drive(['gesture', 'pan', String(x), String(y), String(-2 * DETENT), '0', '800']);
  const chip = (await k.until((all) => find(all, 'Reset', 'Button') !== undefined, 3000)).find(
    (n) => n.label === 'Reset' && n.type === 'Button',
  );
  await Bun.sleep(800);
  const reset = await k.during(() => k.press(chip?.rect));
  k.report(
    "cues: the dials' Reset tells one reset cue, felt",
    told(reset) === 'reset haptic=impact-medium sound=none',
    told(reset),
  );
}

/** Hymn 100 opened and played with Sound off, its count-in over. */
async function played(k: Kit) {
  const ns = await k.hymn();
  if (/(^|, )checked$/.test(find(ns, 'Sound')?.value ?? ''))
    await k.drive(['press', 'label="Sound"']);
  await k.press(find(await k.all(), 'Play hymn 100', 'Button')?.rect);
  await k.until(
    (all) =>
      find(all, 'Count-in') === undefined && all.some((n) => n.label?.endsWith(', selected')),
    15000,
  );
  await Bun.sleep(600);
}

/** Hymn 100 playing with Sound off: a hold on the words dragged up and let go. */
async function seek(k: Kit) {
  await played(k);
  const lines = (await k.all())
    .filter((n) => n.identifier === 'line' && (n.rect?.x ?? -1) >= 0 && (n.rect?.x ?? 999) < 402)
    .filter((n) => !n.label?.endsWith(', selected'))
    .filter((n, _, on) => on.filter((m) => m.label === n.label).length === 1)
    .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0));
  const from = lines.findLast((n) => (n.rect?.y ?? 0) > 400 && (n.rect?.y ?? 0) < 700);
  const to = lines.find((n) => (n.rect?.y ?? 0) > 150);
  const cues = await k.during(
    () =>
      k.drive([
        'gesture',
        'drag',
        `label="${from?.label ?? 'none'}"`,
        `label="${to?.label ?? 'none'}"`,
        '1200',
        '1500',
        '800',
      ]),
    2000,
  );
  const names = cues.map((l) => l.split(' ')[0]);
  k.report(
    'cues: a held seek tells its grab, a tick for each change of the choice, and its release, each felt',
    names.length >= 4 &&
      cues[0] === 'seek-grab haptic=selection sound=none' &&
      names.slice(1, -1).every((n) => n === 'seek-tick') &&
      cues[1] === 'seek-tick haptic=selection sound=none' &&
      cues.at(-1) === 'seek-release haptic=impact-soft sound=none',
    told(cues),
  );
  await k.press(find(await k.all(), 'Pause hymn 100', 'Button')?.rect);
}

/** The Downloads' `Download all recordings` and `Cancel download`, the recordings served slowly from this Mac so that the download is still under way as it is cancelled. */
async function downloads(k: Kit) {
  const server = Bun.serve({
    hostname: '127.0.0.1',
    port: 0,
    fetch: async () => {
      await Bun.sleep(4000);
      return new Response('slow', { status: 500 });
    },
  });
  await Bun.write(`${k.docs}/hymnal-recordings-origin`, `http://127.0.0.1:${server.port}`);
  await k.home();
  await k.settings();
  const pressed = async (label: string) => {
    await k.drive(['scroll', 'down', '--until', `label="${label}"`]);
    await Bun.sleep(600);
    const at = find(await k.all(), label, 'Button')?.rect;
    if (at === undefined) return ['no button'];
    return k.during(() => drifted(k.drive, ...onTitle(at, 40)));
  };
  const all = await pressed('Download all recordings');
  await k.until((ns) => find(ns, 'Cancel download', 'Button') !== undefined, 5000);
  const cancel = await pressed('Cancel download');
  await server.stop(true);
  const choose = 'choose haptic=selection sound=none';
  k.report(
    'cues: Download all recordings and Cancel download each tell one choose cue, felt',
    told(all) === choose && told(cancel) === choose,
    `Download all: ${told(all)}; Cancel: ${told(cancel)}`,
  );
}

/** How far a step moves the seeker and the position bar, in seconds (`src/player/scrub-rules.ts`'s `NUDGE`). */
const NUDGE = 10;
/** The place in a bar's value, `0:12 of 1:49`, in seconds; none of a bar whose length is unknown. */
const placeOf = (value: string) => {
  const at = /^(\d+):(\d\d) of (\d+):(\d\d)$/.exec(value);
  const long = at ? Number(at[3]) * 60 + Number(at[4]) : 0;
  return at && long > 0 ? Number(at[1]) * 60 + Number(at[2]) : NaN;
};

/**
 * VoiceOver's step up, then down, on the player's other adjustable elements,
 * each read by the value VoiceOver is told: the bar's seeker as the hymn
 * plays (its place less the time gone by, since it shows only then), and,
 * the hymn paused, the key dial, the tempo dial and the position bar.
 */
async function others(k: Kit) {
  await played(k);
  const value = async (label: string) => find(await k.all(), label, 'Slider')?.value ?? 'none';
  const stepped = async (label: string) => {
    const read = async () => ({ value: await value(label), at: Date.now() });
    const was = await read();
    await k.spoken(label, 'up');
    const up = await read();
    await k.spoken(label, 'down');
    return [was, up, await read()] as const;
  };
  const values = (reads: Awaited<ReturnType<typeof stepped>>) => reads.map((r) => r.value);
  const seeker = await stepped('Seek');
  const moved = seeker.slice(1).map((r, i) => {
    const before = seeker[i] ?? r;
    return placeOf(r.value) - placeOf(before.value) - (r.at - before.at) / 1000;
  });
  k.report(
    "cues: VoiceOver's step up and down on the seeker moves it ten seconds each way as the hymn plays",
    Math.abs((moved[0] ?? NaN) - NUDGE) < 4 && Math.abs((moved[1] ?? NaN) + NUDGE) < 4,
    `${values(seeker).join(' → ')}; moved ${moved.map((m) => m.toFixed(1)).join(', ')} s beside the time gone by`,
  );
  await k.press(find(await k.all(), 'Pause hymn 100', 'Button')?.rect);
  await k.until((ns) => find(ns, 'Play hymn 100', 'Button') !== undefined, 4000);
  const shown = (label: string) => (ns: Node[]) => find(ns, label, 'Slider') !== undefined;
  const key = async () => k.press(find(await k.all(), 'Key', 'Button')?.rect);
  await key();
  if (!shown('Key')(await k.until(shown('Key'), 2000))) await key();
  await k.until(shown('Key'), 4000);
  await Bun.sleep(600);
  const keys = values(await stepped('Key'));
  await key();
  await Bun.sleep(1000);
  await k.press(find(await k.all(), 'Open player', 'Button')?.rect);
  await k.until(shown('Tempo'), 6000);
  await Bun.sleep(1000);
  const tempo = values(await stepped('Tempo'));
  const place = values(await stepped('Position'));
  const [from = NaN, to = NaN, back = NaN] = place.map(placeOf);
  k.report(
    "cues: VoiceOver's step up and down turns the key dial, the tempo dial and the position bar each one step the way it says",
    keys.join() === 'Db,D,Db' &&
      tempo.join() === '100%,105%,100%' &&
      to - from === NUDGE &&
      back === from,
    `key ${keys.join(' → ')}; tempo ${tempo.join(' → ')}; position ${place.join(' → ')}`,
  );
}

/** The checks in their order: `seek` leaves Sound off, which `quiet` needs, and `dials` leaves chords over the words, whose lines `seek` drags. */
const cuesSteps: ReadonlyArray<readonly [string, (k: Kit) => Promise<void>]> = [
  ['lists', lists],
  ['switch', switched],
  ['drums', drumsLoud],
  ['seek', seek],
  ['quiet', drumsQuiet],
  ['dials', dials],
  ['others', others],
  ['downloads', downloads],
];

export async function cuesChecks(d: IosDrive) {
  const docs = `${await container(d.udid)}/Documents`;
  await folder(docs);
  await Bun.write(`${docs}/hymnal-cue-log`, '');
  const k = kitOf(d, docs);
  const only = (Bun.env['IOS_CUES_ONLY'] ?? '').split(',').filter(Boolean);
  for (const [name, step] of cuesSteps) if (only.length === 0 || only.includes(name)) await step(k);
}
