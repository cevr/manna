/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noTernary, effect/noNullish -- a simulator step, a host boundary: it reads the installed app off its home screen and a film. */

/**
 * The One 3 app's face on the phone: its name and its wheat icon, read off
 * the home screen, and its launch screen, off a film of a cold launch, each
 * held to v2's manifest (`vite/app.ts`) and colours (`src/icon-colours.ts`).
 * No frame of the launch, light or dark, from the home screen to the hymn
 * list, may show a ground other than the scheme's. The dark and tinted icons
 * are the config's to hold (`app-one3/config/options.test.ts`): only a hand
 * on the home screen sets its icon style.
 */

import { app as v2 } from '../../vite/app';
import { icon, launch } from '../../src/icon-colours';
import { bitmap, type Bitmap } from '../ios-bitmap';
import { filmed } from '../ios-film';
import { asBitmap, shotTo } from '../ios-pictures';
import { shots } from '../ios-shapes';
import { appearance, terminated } from '../ios-sim';
import { app, screen } from '../ios-touch';
import { wordReader } from '../ios-words';

interface Brand {
  readonly udid: string;
  readonly drive: (args: string[]) => Promise<string>;
  readonly report: (name: string, ok: boolean, seen: string) => void;
}

type Rgb = ReturnType<Bitmap['at']>;
const rgb = (hex: string): Rgb => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];
const within = (reach: number) => (a: Rgb, b: Rgb) =>
  a.every((v, i) => Math.abs(v - (b[i] ?? 0)) <= reach);
/** Whether two colours are one, within what the film's encoding moves a ground. */
const same = within(8);
/** The same for the wheat's, whose gold the film gives 34 less blue than it is. */
const sameMark = within(40);

/** Where v2's launch screen draws the wheat, in points: `splash.png`'s blade (58 to 142 across, 22 to 178 down of its 200) on a square in the middle of the screen. */
const wheat = {
  left: screen.width / 2 - 100 + 58.2,
  right: screen.width / 2 - 100 + 141.8,
  top: screen.height / 2 - 100 + 22.1,
  bottom: screen.height / 2 - 100 + 177.7,
};

/** One frame of the launch: whether its left margin and its foot are the ground from end to end, how much of it is plain white, and the box of the wheat's colour. */
const frameOf = async (path: string, ground: Rgb, mark: Rgb) => {
  const film = await bitmap(path);
  const scale = film.width / screen.width;
  const at = (x: number, y: number) => film.at(x * scale, y * scale);
  let covered = true;
  for (let y = 70; y < screen.height - 40; y += 4) covered &&= same(at(4, y), ground);
  let white = 0;
  let seen = 0;
  for (let y = 4; y < screen.height; y += 8)
    for (let x = 4; x < screen.width; x += 8) {
      seen++;
      if (at(x, y).every((v) => v >= 250)) white++;
    }
  const box = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  let other = 0;
  for (let y = 70; y < screen.height - 40; y += 1)
    for (let x = 4; x < screen.width - 4; x += 1) {
      const colour = at(x, y);
      if (sameMark(colour, mark)) {
        box.left = Math.min(box.left, x);
        box.right = Math.max(box.right, x);
        box.top = Math.min(box.top, y);
        box.bottom = Math.max(box.bottom, y);
      }
      const outside =
        x < wheat.left - 4 || x > wheat.right + 4 || y < wheat.top - 4 || y > wheat.bottom + 4;
      if (outside && !same(colour, ground)) other++;
    }
  return { covered, white: white / seen, box, alone: other === 0 };
};
type Frame = Awaited<ReturnType<typeof frameOf>>;

/** Whether a frame is v2's launch screen: the wheat in its place on the ground, and nothing else. */
const isLaunch = ({ alone, box }: Frame) =>
  alone &&
  Math.abs(box.left - wheat.left) <= 4 &&
  Math.abs(box.right - wheat.right) <= 4 &&
  Math.abs(box.top - wheat.top) <= 4 &&
  Math.abs(box.bottom - wheat.bottom) <= 4;

/** The icon and the name under it on the home screen: the name's line as the reader finds it, and the icon's square over it. */
const homeIcon = async ({ udid, report }: Brand) => {
  await Bun.sleep(3000);
  const png = `${shots}/brand-home.png`;
  await shotTo(udid, png);
  await asBitmap(png, `${shots}/brand-home.bmp`);
  const home = await bitmap(`${shots}/brand-home.bmp`);
  const lines = (await (await wordReader())(png)).trim().split('\n');
  const label = lines.find((line) => line.split('\t')[1]?.trim() === v2.name);
  report(
    "brand: the home screen names the app by v2's name",
    label !== undefined,
    label ?? `lines read: ${lines.map((line) => line.split('\t')[1]).join(', ')}`,
  );
  const [x = 0, y = 0, width = 0] = (label?.split('\t')[0] ?? '').split(' ').map(Number);
  const point = home.width / screen.width;
  const side = 60 * point;
  let ground = 0;
  let mark = 0;
  for (let down = 0; down < side; down++)
    for (let across = 0; across < side; across++) {
      const colour = home.at(x + width / 2 - side / 2 + across, y - 6 * point - down);
      if (same(colour, rgb(icon.light.ground))) ground++;
      else if (same(colour, rgb(icon.light.mark))) mark++;
    }
  const share = (n: number) => n / side ** 2;
  report(
    'brand: over the name stands the wheat icon, the gold blade on the garden ink',
    label !== undefined && share(ground) > 0.7 && share(mark) > 0.02,
    `ink=${Math.round(share(ground) * 100)}% gold=${(share(mark) * 100).toFixed(1)}% of the icon`,
  );
};

const coldLaunch = async ({ udid, drive, report }: Brand, scheme: 'light' | 'dark') => {
  await terminated(udid);
  await appearance(udid, scheme);
  await Bun.sleep(3000);
  const frames = await filmed(
    { udid, name: `brand-launch-${scheme}`, filter: 'fps=30' },
    () => drive(['open', app, '--relaunch']),
    3000,
    (path) => frameOf(path, rgb(launch[scheme].ground), rgb(launch[scheme].mark)),
  );
  const first = frames.findIndex(isLaunch);
  const last = frames.findLastIndex(isLaunch);
  report(
    `brand: a cold launch shows v2's launch screen, ${scheme}`,
    first >= 0,
    `${frames.filter(isLaunch).length} of ${frames.length} frames`,
  );
  const whitest = Math.max(0, ...frames.map((f) => f.white));
  const bare = first < 0 ? -1 : frames.slice(first).filter((f) => !f.covered).length;
  report(
    `brand: the launch goes to the hymn list on one ground, with no white flash, ${scheme}`,
    first >= 0 && last < frames.length - 1 && bare === 0 && whitest < 0.1,
    `frames off the ground after the launch screen=${bare < 0 ? 'no launch screen' : bare}, frames after its last=${frames.length - 1 - last}, whitest frame=${Math.round(whitest * 100)}% white`,
  );
};

export const brandChecks = async (d: Brand) => {
  await homeIcon(d);
  await coldLaunch(d, 'light');
  await coldLaunch(d, 'dark');
};
