/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive's steps, a host boundary: they drive the simulator through simctl and agent-device one step after another, as tools/ios-pilot.ts does. */

/**
 * The now-playing mark's iOS check (unit one3-hy-now-mark, C27), run by
 * `tools/ios-pilot.ts`: as v2's `src/home/AllAtOnce.tsx` reads
 * `playingNumber`, the home list's `All at once` outlines in the accent the
 * tile holding the hymn the player has, and VoiceOver names it `playing`.
 * With no track no tile is marked; with hymn 100 playing one tile is, in the
 * accent; with hymn 5 playing the mark moves to another tile.
 */

import { $ } from 'bun';

import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';

type Rect = { x: number; y: number; width: number; height: number };
type Node = { type?: string; label?: string; rect?: Rect };

const tileLabel = /, \d+ hymns?(, playing)?$/;

export async function nowMarkChecks({ udid, drive, screenshot, report, open }: IosDrive) {
  const all = async (): Promise<Node[]> =>
    (await drive(['snapshot', '--raw']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const until = async (label: string, ms: number) => {
    for (let t = 0; t < ms; t += 500) {
      if ((await all()).some((n) => n.label === label)) return true;
      await Bun.sleep(500);
    }
    return false;
  };
  /** The home list's tiles in `All at once`, the marked tile's border read off a screenshot, then `Done`. */
  const tiles = async (name: string) => {
    await drive(['press', 'label="Sections"']);
    await Bun.sleep(900);
    const list = (await all()).find(
      (n) => n.type === 'ScrollView' && (n.rect?.height ?? 0) > 400,
    )?.rect;
    await drive(['gesture', 'pinch', '0.5', '200', String(Math.round((list?.y ?? 300) + 250))]);
    await Bun.sleep(1200);
    const shown = (await all()).filter((n) => tileLabel.test(n.label ?? ''));
    const marked = shown.filter((n) => n.label?.endsWith(', playing'));
    const shot = await screenshot(`now-mark-${name}`, 402);
    const edge = (n: Node | undefined) =>
      n?.rect
        ? shot.at(
            Math.round((n.rect.x + 1) * shot.scale),
            Math.round((n.rect.y + n.rect.height / 2) * shot.scale),
          )
        : [0, 0, 0];
    const accent = theme.light.accent;
    const near = (c: readonly number[]) =>
      [1, 3, 5].every(
        (i, k) => Math.abs((c[k] ?? 0) - Number.parseInt(accent.slice(i, i + 2), 16)) <= 12,
      );
    const unmarked = shown.find(
      (n) => !n.label?.endsWith(', playing') && n.rect && n.rect.y > 0 && n.rect.y < 800,
    );
    await drive(['press', 'label="Done"']);
    await Bun.sleep(900);
    return {
      marked: marked.map((n) => n.label ?? ''),
      outlined: marked.length === 1 && near(edge(marked[0])),
      plain: unmarked !== undefined && !near(edge(unmarked)),
      count: shown.length,
    };
  };
  const play = async (n: number) => {
    await $`xcrun simctl openurl ${udid} hymnal://hymns/${n}`.nothrow().quiet();
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await until(`Play hymn ${n}`, 10000);
    await drive(['press', `label="Play hymn ${n}"`]);
    const playing = await until(`Pause hymn ${n}`, 10000);
    await drive(['back', '--settle']);
    await Bun.sleep(900);
    return playing;
  };

  await $`xcrun simctl ui ${udid} appearance light`.nothrow().quiet();
  await open();
  const idle = await tiles('idle');
  report(
    'now mark: with no track no tile of All at once is marked',
    idle.count >= 4 && idle.marked.length === 0 && idle.plain,
    `tiles=${idle.count} marked=${idle.marked.join(' | ') || 'none'}`,
  );
  const first = await play(100);
  const hundred = await tiles('100');
  report(
    'now mark: with hymn 100 playing the tile holding it is outlined in the accent and named playing',
    first && hundred.marked.length === 1 && hundred.outlined && hundred.plain,
    `playing=${first} marked=${hundred.marked.join(' | ') || 'none'} outlined=${hundred.outlined}`,
  );
  const second = await play(5);
  const five = await tiles('5');
  report(
    'now mark: with hymn 5 playing the mark moves to the tile holding it',
    second && five.marked.length === 1 && five.outlined && five.marked[0] !== hundred.marked[0],
    `playing=${second} marked=${five.marked.join(' | ') || 'none'} was=${hundred.marked.join(' | ') || 'none'} outlined=${five.outlined}`,
  );
  await $`xcrun simctl openurl ${udid} hymnal://hymns/5`.nothrow().quiet();
  await Bun.sleep(1200);
  await drive(['alert', 'accept']);
  await drive(['press', 'label="Pause hymn 5"']);
}
