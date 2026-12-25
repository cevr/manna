/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a simulator drive, a host boundary: it drives the pilot on its simulator through simctl and agent-device one press after another, as tools/ios-pilot.ts does. */

/**
 * The press checks of the One 3 unit one3-hy-row-press, run by
 * `tools/ios-pilot.ts`: each kind of control that presses inside a scroll
 * view (a hymn's row on the home list and on its Recent shelf, the shelf's
 * `See all`, a section's heading, a home tab, a tile of All at once, a
 * row of the Recent screen, a find result, an Appearance choice and the
 * Gemma terms in Settings, a hymn's row in About this hymn, and a chord on
 * a hymn's page) pressed as a finger presses it (`press.ts`), on its
 * title's text and at its edge, still and drifting 2, 4 and 8 points: it
 * opens, three times of three, as v2's Pressable does up to about 10
 * points; and a drag of 30 points opens nothing, three times of three, and
 * scrolls its scroll view where the view's content is taller than the view
 * (else it names both heights: the content fits, nothing to scroll). Each press finds its control where the
 * last left it, what an opening press opened put back, else on the app
 * opened afresh. Each check prints `ok` or `FAIL` through `report`, named
 * `press: …`. The Gemma terms are then shown and hidden ten times at the
 * smallest and the largest text size, their last words read each time, the
 * app one process throughout (`termsChecks`). `IOS_PRESS_ONLY` (comma-separated kind names) runs only those
 * kinds.
 */

import { pressBeside } from '../ios-beside';
import { describeAll } from '../ios-describe';
import { atRest } from '../ios-rest';
import { inHymnal } from '../ios-front';
import { openLink, appearance, contentSize, terminated } from '../ios-sim';
import { storeSet } from '../ios-store';
import { theme } from '../../src/theme';
import type { IosDrive } from './one3-hy-player';
import { DRIFT_MS, driftArgs, onTitle } from './press';

type Rect = { x: number; y: number; width: number; height: number };
type Node = {
  index?: number;
  parentIndex?: number;
  type?: string;
  label?: string;
  value?: string;
  selected?: boolean;
  enabled?: boolean;
  rect?: Rect;
};

const CHECKED = 'radio button, checked';
const STILL_AND_DRIFTS = [0, 2, 4, 8] as const;
const DRAG = 30;
const TRIES = 3;
const TERMS = 'the Gemma terms in Settings';
const TERMS_TIMES = 10;
const TERMS_SIZES = [
  ['smallest', 'extra-small'],
  ['largest', 'accessibility-extra-extra-extra-large'],
] as const;
/** The words the Terms end on. */
const TERMS_END = 'are archived here (https://ai.google.dev/gemma/terms-archive).';

/** A kind of control: how the app is brought to it, the control, how far in from its left its title's text stands, which way a drag scrolls its view, whether its press opened what it opens, and how that is put back. */
interface Kind {
  readonly name: string;
  readonly reach: () => Promise<Node | undefined>;
  readonly inset: number;
  /** What VoiceOver reads of the control (`reading`), as the base build without the press area reads it. */
  readonly reads: string;
  readonly drag: 1 | -1;
  readonly opened: (after: Array<Node>) => boolean;
  /** The button's own name when it stands beside links to pages outside the app: its presses go through `pressBeside`. */
  readonly beside?: string;
  /** Puts back what an opening press opened, so the control shows again where it stood; with none, the app is opened afresh. */
  readonly undo?: () => Promise<void>;
}

const kit = (d: IosDrive) => {
  const { udid, drive, open } = d;
  const all = async (): Promise<Array<Node>> =>
    (await drive(['snapshot', '--raw', '--force-full']))
      .split('\n')
      .filter((l) => l.startsWith('{"index"'))
      .map((l) => JSON.parse(l));
  const named = (ns: Array<Node>, label: string, type?: string) =>
    ns.find((n) => n.label === label && (type === undefined || n.type === type));
  const until = async (seen: (ns: Array<Node>) => boolean, ms: number) => {
    let ns = await all();
    for (let t = 0; t < ms && !seen(ns); t += 400) {
      await Bun.sleep(400);
      ns = await all();
    }
    return ns;
  };
  /** A still press at a node's middle, for the way to a control (never the control's own press). */
  const still = async (n: Node | undefined) => {
    const r = n?.rect;
    if (r)
      await drive([
        'press',
        String(Math.round(r.x + r.width / 2)),
        String(Math.round(r.y + r.height / 2)),
      ]);
    await Bun.sleep(900);
  };
  const link = async (url: string) => {
    await openLink(udid, url);
    await Bun.sleep(1200);
    await drive(['alert', 'accept']);
    await Bun.sleep(1200);
  };
  /** The home list on its Sections tab, the app opened afresh. */
  const home = async () => {
    await open();
    let ns = await until((all) => named(all, 'Sections') !== undefined, 8000);
    if (named(ns, 'Sections')?.selected !== true) {
      await still(named(ns, 'Sections'));
      ns = await all();
    }
    return ns;
  };
  const back = async () => {
    await drive(['back']);
    await Bun.sleep(1200);
  };
  /** A sheet raised to its full height by a drag up its rows (a short drag of a half sheet's rows moves the sheet, which springs back), so its rows scroll under a drag. */
  const raise = async () => {
    const grabber = named(await all(), 'Sheet Grabber')?.rect;
    if (grabber)
      await drive([
        'gesture',
        'pan',
        '200',
        String(Math.round(grabber.y + 80)),
        '0',
        '-200',
        '400',
      ]);
    await Bun.sleep(1200);
  };
  /** The app's store set, while it is closed, to the 50 hymns 1 to 50 in Recent, no favourite and the Sections tab, so the Recent screen scrolls. */
  const recentFifty = async () => {
    await drive(['close']);
    await terminated(udid);
    const recent = JSON.stringify(Array.from({ length: 50 }, (_, i) => i + 1));
    await storeSet(
      udid,
      { 'lists.recent': recent, 'lists.favourites': '[]', 'home.tab': '"Sections"' },
      true,
    );
  };
  const stillOn = async (label: string, type?: string) => still(named(await all(), label, type));
  const beside = (label: string, args: Array<string>, leaves = false) =>
    pressBeside({ all, drive, inHymnal: () => inHymnal(udid) }, label, args, leaves);
  /** A still press at the middle of the button `label`, which stands beside links out of the app. */
  const stillBeside = async (label: string) => {
    const r = named(await all(), label, 'Button')?.rect;
    if (r)
      await beside(label, [
        'press',
        String(Math.round(r.x + r.width / 2)),
        String(Math.round(r.y + r.height / 2)),
      ]);
    await Bun.sleep(900);
  };
  return {
    drive,
    all,
    named,
    until,
    still,
    stillOn,
    beside,
    stillBeside,
    link,
    home,
    back,
    raise,
    recentFifty,
  };
};
type Kit = ReturnType<typeof kit>;

const hymnPage = (n: number) => (ns: Array<Node>) =>
  ns.some((x) => x.label === `Play hymn ${n}` && x.type === 'Button');
const anyPage = (ns: Array<Node>) => ns.some((x) => x.type === 'NavigationBar');
const row = (ns: Array<Node>, n: number, below = 0) =>
  ns.find(
    (x) => x.type === 'Link' && (x.label ?? '').startsWith(`${n}, `) && (x.rect?.y ?? 0) >= below,
  );

const kinds = (k: Kit): Array<Kind> => [
  {
    name: "a hymn's row on the home list",
    reads: 'Link "1, Praise to the Lord"',
    reach: async () => row(await k.home(), 1),
    inset: 72,
    drag: -1,
    opened: (a) => hymnPage(1)(a),
    undo: k.back,
  },
  {
    name: "a hymn's row on the Recent shelf",
    reads: 'Link "1, Praise to the Lord"',
    reach: async () => {
      const ns = await k.home();
      const shelf = k.named(ns, 'Recent, see all', 'Button');
      return ns.find(
        (x) =>
          x.type === 'Link' &&
          /^\d+, /.test(x.label ?? '') &&
          (x.rect?.y ?? 0) > (shelf?.rect?.y ?? 9999) &&
          (x.rect?.y ?? 0) < (shelf?.rect?.y ?? 0) + 80,
      );
    },
    inset: 72,
    drag: -1,
    opened: (a) => anyPage(a),
    undo: k.back,
  },
  {
    name: "the Recent shelf's See all",
    reads: 'Button "Recent, see all"',
    reach: async () => k.named(await k.home(), 'Recent, see all', 'Button'),
    inset: 24,
    drag: -1,
    opened: (a) => anyPage(a) && a.some((x) => x.type === 'StaticText' && x.label === 'Recent'),
    undo: k.back,
  },
  {
    name: "a section's heading",
    reads: 'Other "Adoration and Praise" value="2"',
    reach: async () =>
      (await k.home()).find((x) => x.label === 'Adoration and Praise' && x.value === '2'),
    inset: 24,
    drag: -1,
    opened: (a) =>
      k.named(a, 'Sections, all at once') !== undefined ||
      a.some((x) => /^Trinity, \d+ hymns$/.test(x.label ?? '')),
    undo: () => k.stillOn('Done', 'Button'),
  },
  {
    name: 'a home tab',
    reads: 'Button "Lists"',
    reach: async () => k.named(await k.home(), 'Lists'),
    inset: 99,
    drag: -1,
    opened: (a) => k.named(a, 'Lists')?.selected === true,
    undo: () => k.stillOn('Sections'),
  },
  {
    name: 'a tile of All at once',
    reads: 'Button "Trinity, 4 hymns"',
    reach: async () => {
      const ns = await k.home();
      await k.still(ns.find((x) => x.label === 'Adoration and Praise' && x.value === '2'));
      return (
        await k.until((all) => all.some((x) => /^Trinity, \d+ hymns$/.test(x.label ?? '')), 4000)
      ).find((x) => /^Trinity, \d+ hymns$/.test(x.label ?? ''));
    },
    inset: 24,
    drag: -1,
    opened: (a) => !a.some((x) => /^Trinity, \d+ hymns$/.test(x.label ?? '')),
  },
  {
    name: 'a row of the Recent screen',
    reads: 'Link "1, Praise to the Lord"',
    reach: async () => {
      await k.still(k.named(await k.home(), 'Recent, see all', 'Button'));
      const ns = await k.until(anyPage, 4000);
      return ns.find(
        (x) => x.type === 'Link' && /^\d+, /.test(x.label ?? '') && (x.rect?.y ?? 0) > 100,
      );
    },
    inset: 72,
    drag: -1,
    opened: (a) => a.some((x) => /^Play hymn \d+$/.test(x.label ?? '')),
    undo: k.back,
  },
  {
    name: 'a find result',
    reads: 'Link "132, O Come, All Ye Faithful"',
    reach: async () => {
      await k.still(k.named(await k.home(), 'Search', 'Button'));
      await k.drive(['type', 'faith']);
      await Bun.sleep(1500);
      return (await k.all()).find(
        (x) => x.type === 'Link' && /^\d+, /.test(x.label ?? '') && (x.rect?.y ?? 0) > 100,
      );
    },
    inset: 72,
    drag: -1,
    opened: (a) => a.some((x) => /^Play hymn \d+$/.test(x.label ?? '')),
    undo: k.back,
  },
  {
    name: 'an Appearance choice in Settings',
    reads: 'Other "Dark" value="radio button, unchecked"',
    reach: async () => {
      await k.home();
      await k.link('hymnal://settings');
      await k.raise();
      return k.named(await k.until((all) => k.named(all, 'Dark') !== undefined, 5000), 'Dark');
    },
    inset: 24,
    drag: -1,
    opened: (a) => k.named(a, 'Dark')?.value === CHECKED,
    undo: () => k.stillOn('System'),
  },
  {
    name: TERMS,
    reads: 'Button "Gemma Terms of Use"',
    reach: async () => {
      await k.home();
      await k.link('hymnal://settings');
      await k.until((all) => k.named(all, 'Dark') !== undefined, 5000);
      await k.drive(['scroll', 'down', '--until', 'label="Gemma Terms of Use"']);
      await Bun.sleep(800);
      return k.named(await k.all(), 'Gemma Terms of Use', 'Button');
    },
    inset: 24,
    drag: 1,
    opened: (a) => a.some((x) => (x.label ?? '').length > 2000),
    undo: () => k.stillBeside('Gemma Terms of Use'),
    beside: 'Gemma Terms of Use',
  },
  {
    name: "a hymn's row in About this hymn",
    reads: 'Link "535, I Am Trusting Thee, Lord Jesus"',
    reach: async () => {
      await k.home();
      await k.link('hymnal://hymns/100');
      await k.still(
        k.named(
          await k.until((all) => k.named(all, 'About this hymn', 'Button') !== undefined, 8000),
          'About this hymn',
          'Button',
        ),
      );
      await k.raise();
      return k.named(
        await k.until(
          (all) => k.named(all, '535, I Am Trusting Thee, Lord Jesus', 'Link') !== undefined,
          5000,
        ),
        '535, I Am Trusting Thee, Lord Jesus',
        'Link',
      );
    },
    inset: 72,
    drag: -1,
    opened: (a) => hymnPage(535)(a),
  },
  {
    name: 'a chord on a hymn page',
    reads: 'Button "Db"',
    reach: async () => {
      await k.home();
      await k.link('hymnal://hymns/100');
      const db = (ns: Array<Node>) =>
        ns
          .filter((x) => x.label === 'Db' && x.type === 'Button' && (x.rect?.y ?? 0) > 100)
          .toSorted((a, b) => (a.rect?.y ?? 0) - (b.rect?.y ?? 0))[0];
      let ns = await k.until((all) => k.named(all, 'Key', 'Button') !== undefined, 8000);
      if (!db(ns)) {
        await k.still(k.named(ns, 'Key', 'Button'));
        if (
          k.named(
            await k.until((all) => k.named(all, 'Capo', 'Slider') !== undefined, 2000),
            'Capo',
            'Slider',
          )
        ) {
          await k.still(k.named(await k.all(), 'Key', 'Button'));
          await Bun.sleep(600);
        }
        ns = await k.all();
      }
      return db(ns);
    },
    inset: 12,
    drag: -1,
    opened: (a) => k.named(a, 'Sheet Grabber') !== undefined,
    undo: () => k.stillOn('Done', 'Button'),
  },
];

/** The points a kind is pressed at: on its title's text, and at its edge, 6 points in from its right. */
const spots = {
  title: (r: Rect, inset: number) => onTitle(r, inset),
  edge: (r: Rect, inset: number): readonly [number, number] => [
    Math.round(r.x + r.width - 6),
    onTitle(r, inset)[1],
  ],
} as const;

/** Whether a node stands on the screen, clear of its bars. */
const shown = (n: Node | undefined): n is Node & { rect: Rect } =>
  n?.rect !== undefined && n.rect.y > 100 && n.rect.y + n.rect.height < 800;

/** What a press did: the control as it stood, whether it opened what it opens, the screen after, and where it landed. */
interface Pressed {
  readonly target: Node | undefined;
  readonly opened: boolean;
  readonly after: Array<Node>;
  readonly at: string;
}

/** A kind's presser: each press finds the control again where the last left it, else reaches it afresh, and puts back what an opening press opened. */
const presser = (d: IosDrive, k: Kit, kind: Kind) => {
  let left: Node | undefined;
  const control = async () => {
    const again =
      left && (await k.all()).find((n) => n.label === left?.label && n.type === left?.type);
    return shown(again) ? again : ((await kind.reach()) ?? kind.reach());
  };
  return async (at: (r: Rect) => readonly [number, number], by: number): Promise<Pressed> => {
    const target = await control();
    if (!target?.rect) return { target, opened: false, after: [], at: 'not found' };
    const began = kind.opened(await k.all());
    const rest = await atRest(d);
    const [x, y] = at(target.rect);
    const args = driftArgs(x, y, by, DRIFT_MS);
    if (kind.beside === undefined) await d.drive(args);
    else await k.beside(kind.beside, args, Math.abs(by) === DRAG);
    const after = await k.until(kind.opened, 2500);
    const opened = kind.opened(after);
    left = target;
    if (opened && kind.undo) await kind.undo();
    else if (opened) left = undefined;
    return {
      target,
      opened,
      after,
      at: `at ${x},${y}${began ? ', began open' : ''} (${rest.said})`,
    };
  };
};

/** A kind pressed still and drifting on its title and its edge: each opens three times of three. */
async function pressChecks(d: IosDrive, kind: Kind, press: ReturnType<typeof presser>) {
  for (const drift of STILL_AND_DRIFTS)
    for (const spot of ['title', 'edge'] as const) {
      const presses: Array<Pressed> = [];
      for (let t = 0; t < TRIES; t++)
        presses.push(await press((r) => spots[spot](r, kind.inset), drift));
      const opens = presses.filter((p) => p.opened).length;
      d.report(
        `press: ${kind.name}, pressed on its ${spot} ${drift === 0 ? 'still' : `drifting ${drift} pt`}, opens`,
        opens === TRIES,
        `${opens}/${TRIES} ${presses.at(-1)?.at ?? ''}${presses
          .filter((p) => !p.opened)
          .map((p) => `; missed ${p.at}`)
          .join('')}`,
      );
    }
}

/** Whether a press's control moved: its scroll view scrolled under the drag. */
const scrolled = ({ target, after }: Pressed) => {
  const moved = after.find((n) => n.label === target?.label && n.type === target?.type)?.rect;
  return (
    moved !== undefined && target?.rect !== undefined && Math.abs(moved.y - target.rect.y) >= 1
  );
};

/** The vertical scroll view a control stands in, from a snapshot: its nearest scroll view ancestor whose children are no wider than it; its height (the viewport) and its content's, from its children's highest top to their lowest bottom. */
const room = (ns: Array<Node>, target: Node | undefined) => {
  const at = new Map(ns.map((n) => [n.index, n]));
  const children = (v: Node) => ns.filter((n) => n.parentIndex === v.index && n.rect !== undefined);
  const vertical = (v: Node) =>
    v.type === 'ScrollView' &&
    v.rect !== undefined &&
    children(v).length > 0 &&
    children(v).every((c) => (c.rect?.width ?? 0) <= (v.rect?.width ?? 0) + 1);
  let n = ns.find((m) => m.label === target?.label && m.type === target?.type);
  while (n && !vertical(n)) n = n.parentIndex === undefined ? undefined : at.get(n.parentIndex);
  if (!n?.rect) return undefined;
  const rects = children(n).flatMap((c) => (c.rect ? [c.rect] : []));
  const top = Math.min(...rects.map((c) => c.y));
  const bottom = Math.max(...rects.map((c) => c.y + c.height));
  return { viewport: Math.round(n.rect.height), content: Math.round(bottom - top) };
};

/** A kind dragged `DRAG` points from its title, three times of three: nothing opens, and where its scroll view's content is taller than the view, the view scrolls; where it is not, there is nothing to scroll. */
async function dragChecks(d: IosDrive, kind: Kind, press: ReturnType<typeof presser>) {
  const drags: Array<Pressed> = [];
  for (let t = 0; t < TRIES; t++)
    drags.push(await press((r) => spots.title(r, kind.inset), kind.drag * DRAG));
  const opens = drags.filter((p) => p.opened).length;
  const moved = drags.filter(scrolled).length;
  const last = drags.at(-1);
  const heights = last ? room(last.after, last.target) : undefined;
  const fits = heights !== undefined && heights.content <= heights.viewport;
  const sizes = heights
    ? `content ${heights.content} pt, viewport ${heights.viewport} pt`
    : 'no scroll view found';
  d.report(
    `press: ${kind.name}, dragged ${DRAG} pt, opens nothing and ${fits ? 'its content fits, nothing to scroll' : 'scrolls'}`,
    opens === 0 && (moved === TRIES || fits),
    `opened ${opens}/${TRIES}, scrolled ${moved}/${TRIES}, ${sizes}`,
  );
}

/** What VoiceOver reads of a control, from its snapshot: its role, name, value, selected state and whether it is enabled. */
const reading = (n: Node | undefined) =>
  n === undefined
    ? 'not found'
    : [
        n.type,
        JSON.stringify(n.label ?? ''),
        n.value === undefined ? '' : `value=${JSON.stringify(n.value)}`,
        n.selected === true ? 'selected' : '',
        n.enabled === false ? 'disabled' : '',
      ]
        .filter((s) => s !== '')
        .join(' ');

/** The light scheme's `soft`, a pressed row's fill. */
const SOFT = [1, 3, 5].map((i) => Number.parseInt(theme.light.soft.slice(i, i + 2), 16));

/** How many points of the home list's rows, sampled every 4 by 2, show the pressed fill. */
const softPoints = async (d: IosDrive, name: string) => {
  const shot = await d.screenshot(name, 402);
  let n = 0;
  for (let y = 200; y < 800; y += 2)
    for (let x = 4; x < 354; x += 4)
      if (
        shot.at(x * shot.scale, y * shot.scale).every((v, i) => Math.abs(v - (SOFT[i] ?? 0)) <= 6)
      )
        n++;
  return n;
};

/** A row on the home list shows its pressed fill while a finger rests on it (the most of its looks every half second as it rests 3 s, the gesture's start being late at times), and loses it once a drag takes the touch (its last look as it drags 120 points over 3 s), as v2's Pressable. */
async function pressedLook(d: IosDrive, k: Kit) {
  const row = (await k.home()).find((n) => n.type === 'Link' && (n.rect?.y ?? 0) > 400);
  const r = row?.rect;
  if (!r) {
    d.report('press: a row shows its pressed look while held', false, 'no row on the home list');
    return;
  }
  const [x, y] = [String(Math.round(r.x + r.width - 40)), String(Math.round(r.y + r.height / 2))];
  const idle = await softPoints(d, 'press-look-idle');
  const during = async (args: Array<string>, name: string) => {
    const state = { done: false };
    const gesture = d.drive(['gesture', 'pan', x, y, ...args]).finally(() => {
      state.done = true;
    });
    const seen: Array<number> = [];
    for (let t = 0; !state.done && t < 20; t++) {
      await Bun.sleep(500);
      const n = await softPoints(d, `${name}-${t}`).catch(() => undefined);
      if (n !== undefined && !state.done) seen.push(n);
    }
    await gesture;
    await Bun.sleep(1200);
    return seen;
  };
  const held = Math.max(0, ...(await during(['0', '0', '3000'], 'press-look-held')));
  await k.home();
  const dragged =
    (await during(['0', '-120', '3000'], 'press-look-dragged')).at(-1) ?? Number.POSITIVE_INFINITY;
  d.report(
    'press: a row shows its pressed look while held, and loses it when the scroll takes the touch',
    held > idle + 500 && dragged < idle + 100,
    `soft points idle=${idle} held=${held} dragging=${dragged}`,
  );
}

/** The hymnal's process, by the pid idb gives with the app in front; none once five seconds of reads name another app or none, as after a crash. */
const pidInFront = async (udid: string): Promise<number | undefined> => {
  for (let t = 0; t < 5000; t += 400) {
    const { exitCode, stdout } = await describeAll(udid);
    const seen: ReadonlyArray<{ type?: string; AXLabel?: string | null; pid?: number }> =
      exitCode === 0 ? JSON.parse(stdout) : [];
    const pid = seen.find((e) => e.type === 'Application' && e.AXLabel === 'Hymnal')?.pid;
    if (pid !== undefined) return pid;
    await Bun.sleep(400);
  }
  return undefined;
};

/** Whether the Gemma Terms are shown, read by their last words. */
const termsShown = (ns: Array<Node>) =>
  ns.some((n) => (n.label ?? '').trimEnd().endsWith(TERMS_END));

/** The Gemma Terms shown and hidden ten times, ended early once the app in front is another process or none, or a press is refused. */
const termsPressed = async (d: IosDrive, k: Kit) => {
  const first = await pidInFront(d.udid);
  const seen = { shown: 0, hidden: 0, first, pid: first, refused: '' };
  const press = async () => {
    await k.stillBeside('Gemma Terms of Use').catch((cause: unknown) => {
      seen.refused = String(cause).slice(0, 200);
    });
    seen.pid = await pidInFront(d.udid);
    return seen.refused === '' && seen.pid !== undefined && seen.pid === first;
  };
  for (let t = 0; t < TERMS_TIMES; t++) {
    if (!(await press())) break;
    if (termsShown(await k.until(termsShown, 5000))) seen.shown++;
    if (!(await press())) break;
    if (!termsShown(await k.until((ns) => !termsShown(ns), 5000))) seen.hidden++;
  }
  seen.pid = await pidInFront(d.udid);
  return seen;
};

/** The Gemma Terms at the smallest and the largest text size: each of ten showings ends on the Terms' last words, each hiding takes them away, and one process is the app from the first to the last. */
async function termsChecks(d: IosDrive, k: Kit, kind: Kind) {
  for (const [named, size] of TERMS_SIZES) {
    await contentSize(d.udid, size);
    if ((await kind.reach()) === undefined) await kind.reach();
    const { first, ...seen } = await termsPressed(d, k);
    d.report(
      `press: ${kind.name}, shown to their last words and hidden ${TERMS_TIMES} times at the ${named} text size, in one process`,
      first !== undefined &&
        seen.pid === first &&
        seen.refused === '' &&
        seen.shown === TERMS_TIMES &&
        seen.hidden === TERMS_TIMES,
      `shown ${seen.shown}/${TERMS_TIMES}, hidden ${seen.hidden}/${TERMS_TIMES}, pid ${first ?? 'none'} then ${seen.pid ?? 'none'}${seen.refused === '' ? '' : `; ${seen.refused}`}`,
    );
  }
  await contentSize(d.udid, 'large');
}

export async function rowPressChecks(d: IosDrive) {
  const k = kit(d);
  const only = Bun.env['IOS_PRESS_ONLY']?.split(',');
  await appearance(d.udid, 'light');
  await k.recentFifty();
  const readOnly = Bun.env['IOS_PRESS_READ_ONLY'] === '1';
  if (!readOnly && (!only || only.includes('pressed look'))) await pressedLook(d, k);
  for (const kind of kinds(k).filter((c) => !only || only.includes(c.name))) {
    const control = await kind.reach();
    d.report(
      `press: ${kind.name}, read by VoiceOver as it was`,
      reading(control) === kind.reads,
      reading(control),
    );
    if (readOnly) continue;
    if (kind.name === TERMS) await termsChecks(d, k, kind);
    const press = presser(d, k, kind);
    await pressChecks(d, kind, press);
    await dragChecks(d, kind, press);
  }
}
