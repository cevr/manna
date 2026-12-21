/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The switches' iOS checks (unit one3-hy-chords-switch), run by
 * `tools/ios-pilot.ts` on a fresh install of the pilot, which they leave
 * fresh again: a switch in Settings pressed off and on again and again, as a
 * finger does (off its middle, drifting) and still (off its middle and at
 * it), Settings opened in turn by a link over hymn 100's page and by home's
 * Settings button. After each press the switch's value, the setting the app
 * stored and what the setting shows agree, and the next opening of Settings
 * reads the switch the same. Chords shows on Chord style's rows and on hymn
 * 100's page (its key button's face and its chord buttons); Sounds and
 * haptics shows on the switch alone. Every touch goes through the pilot's
 * drive, which throws on a touch the driver did not make, so a press counted
 * here reached the app. Each check prints one line.
 */

import { $ } from 'bun';

import type { IosDrive } from './one3-hy-player';
import { driftArgs } from './press';

type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; value?: string; rect?: Rect };

const app = 'im.cvr.hymnal.one3';
const built = new URL('../../app-one3/.one/native/ios-simulator/Hymnal.app', import.meta.url)
  .pathname;

/** How many times each switch is pressed in one run. */
export const PRESSES = 10;

/** The ways a press lands, in turn: off the switch's middle drifting as a finger does, off its middle still, and at its middle still. */
const styles = ['drift', 'still', 'middle'] as const;
type Style = (typeof styles)[number];

/** The ways Settings opens, in turn: a link over hymn 100's page, and home's Settings button. */
const opens = ['link over hymn 100', 'home button'] as const;
type Open = (typeof opens)[number];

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
  ).length;
const bit = (on: boolean) => (on ? '1' : '0');
const centre = (r: Rect): readonly [number, number] => [
  Math.round(r.x + r.width / 2),
  Math.round(r.y + r.height / 2),
];

const kit = (d: IosDrive) => {
  const { udid, drive } = d;
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (label: string, ms: number, type?: string) => {
    for (let t = 0; t < ms; t += 400) {
      const hit = find(await all(), label, type);
      if (hit) return hit;
      await Bun.sleep(400);
    }
    return undefined;
  };
  const link = async (url: string) => {
    await $`xcrun simctl openurl ${udid} ${url}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1000);
  };
  /** Closes every sheet open, dragging each down by its grabber. */
  const closeAll = async () => {
    for (let i = 0; i < 3; i++) {
      const grabber = find(await all(), 'Sheet Grabber')?.rect;
      if (grabber === undefined) return;
      const [x] = centre(grabber);
      const y = Math.round(grabber.y + 12);
      await drive([
        'gesture',
        'pan',
        String(x),
        String(y),
        '0',
        String(Math.round(Math.min(800 - y, 420))),
        '250',
      ]);
      await Bun.sleep(1500);
    }
  };
  /** Opens Settings as `open` says and draws its sheet to its full height, so every switch in it is on the screen; answers the switch `label` there. */
  const settings = async (open: Open, label: string) => {
    await closeAll();
    if (open === 'link over hymn 100') {
      await link('hymnal://hymns/100');
      await until('Key', 10000, 'Button');
      await link('hymnal://settings');
    } else {
      await link('hymnal://');
      const button = await until('Settings', 10000, 'Button');
      if (button?.rect) {
        const [x, y] = centre(button.rect);
        await drive(['press', String(x), String(y)]);
      }
    }
    const grabber = (await until('Sheet Grabber', 5000))?.rect;
    if (grabber !== undefined && grabber.y > 200) {
      const [x, y] = centre(grabber);
      await drive(['gesture', 'pan', String(x), String(y), '0', String(80 - y), '300']);
      await Bun.sleep(1200);
    }
    return until(label, 5000, 'Switch');
  };
  /** The value the app stored under `key`, read from its key-value store (`none` before the first write). */
  const stored = async (key: string) => {
    const data = (await $`xcrun simctl get_app_container ${udid} ${app} data`.quiet()).stdout
      .toString()
      .trim();
    const out =
      await $`sqlite3 -readonly ${data}/Library/one-kv-hymnal.sqlite ${`SELECT value FROM one_kv WHERE key='${key}';`}`
        .nothrow()
        .quiet();
    return out.stdout.toString().trim() || 'none';
  };
  /** Presses the switch at `rect` as `style` says. */
  const press = async (rect: Rect, style: Style) => {
    const x = Math.round(style === 'middle' ? rect.x + rect.width / 2 : rect.x + rect.width * 0.3);
    const y = Math.round(
      style === 'middle' ? rect.y + rect.height / 2 : rect.y + rect.height * 0.35,
    );
    await drive(style === 'drift' ? driftArgs(x, y) : ['press', String(x), String(y)]);
    await Bun.sleep(900);
  };
  const fresh = async () => {
    await drive(['close']);
    await $`xcrun simctl uninstall ${udid} ${app}`.nothrow().quiet();
    await $`xcrun simctl install ${udid} ${built}`.quiet();
  };
  return { d, all, until, link, closeAll, settings, stored, press, fresh };
};
type Kit = ReturnType<typeof kit>;

export async function switchChecks(d: IosDrive) {
  const k = kit(d);
  await k.fresh();
  await d.open();
  await chordsSwitch(k);
  await feelSwitch(k);
  await k.closeAll();
  await k.fresh();
}

/**
 * Presses the switch `label` `PRESSES` times, opening Settings before each in
 * turn's way; `agree` reads, after each press, whether everything that
 * tells the setting tells `on`. Settings opened before a press must read
 * the switch as the press before left it.
 */
async function presses(
  k: Kit,
  label: string,
  agree: (on: boolean) => Promise<{ ok: boolean; line: string }>,
) {
  const lines: string[] = [];
  let good = 0;
  let on: boolean | undefined;
  for (let i = 0; i < PRESSES; i++) {
    const style = styles[i % styles.length] ?? 'drift';
    const open = opens[i % opens.length] ?? 'home button';
    const before = await k.settings(open, label);
    const reopened = before?.value ?? 'none';
    const kept = on === undefined || reopened === bit(on);
    on = reopened === '1';
    if (before?.rect !== undefined) await k.press(before.rect, style);
    on = !on;
    const seen = await agree(on);
    const ok = before?.rect !== undefined && kept && seen.ok;
    if (ok) good++;
    lines.push(
      `${i + 1} ${open}, read ${reopened}${kept ? '' : ' (not as left)'}, ${style} to ${bit(on)}: ${before === undefined ? 'no switch' : seen.line}${ok ? '' : ' DISAGREE'}`,
    );
  }
  return {
    ok: good === PRESSES,
    line: `${good} of ${PRESSES} presses agree | ${lines.join(' | ')}`,
  };
}

/** The Chords switch: after each press the switch, the stored `chords`, Chord style's rows and hymn 100's key button and chord buttons all tell the same. */
async function chordsSwitch(k: Kit) {
  const result = await presses(k, 'Chords', async (on) => {
    const sheet = await k.all();
    const value = find(sheet, 'Chords', 'Switch')?.value ?? 'none';
    const style = find(sheet, 'Chord style') !== undefined;
    const store = await k.stored('chords');
    await k.closeAll();
    if (find(await k.all(), 'Key', 'Button') === undefined) {
      await k.link('hymnal://hymns/100');
      await k.until('Key', 10000, 'Button');
    }
    await Bun.sleep(600);
    const page = await k.all();
    const key = Math.round(find(page, 'Key', 'Button')?.rect?.width ?? 0);
    const chords = chordButtons(page);
    const ok =
      value === bit(on) &&
      style === on &&
      store === String(on) &&
      (on ? key > 60 && chords > 0 : key > 0 && key < 60 && chords === 0);
    return {
      ok,
      line: `switch ${value}, Chord style ${style ? 'shown' : 'gone'}, stored ${store}, hymn 100's key button ${key} wide, ${chords} chord buttons`,
    };
  });
  k.d.report(
    "switch L3: the Settings Chords switch pressed off and on (off its middle drifting, still, at its middle), Settings opened by a link over hymn 100 and by home's button in turn: the switch, the stored setting, Chord style, hymn 100's page and Settings opened anew agree after every press",
    result.ok,
    result.line,
  );
}

/** Sounds and haptics: after each press the switch and the stored `feel` tell the same. */
async function feelSwitch(k: Kit) {
  const result = await presses(k, 'Sounds and haptics', async (on) => {
    const value = find(await k.all(), 'Sounds and haptics', 'Switch')?.value ?? 'none';
    const store = await k.stored('feel');
    return {
      ok: value === bit(on) && store === String(on),
      line: `switch ${value}, stored ${store}`,
    };
  });
  k.d.report(
    "switch: Sounds and haptics pressed off and on, Settings opened by a link over hymn 100 and by home's button in turn: the switch, the stored setting and Settings opened anew agree after every press",
    result.ok,
    result.line,
  );
}
