/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noNewPromise, effect/noTernary, effect/noNullish, effect/noGlobals -- a browser harness, a host boundary: it serves the built page and drives Chromium one step after another through Playwright's promises, samples a screenshot's pixels with the browser's own decoder, one browser for the file and one page for each setting, as packages/ui's and the hymnal's browser tests do. */

/**
 * The built page in Chromium (Playwright), at a phone's width and a desk's, drawn with WebGPU,
 * WebGL2 and the 2D canvas, in all three views (scroll, plumb lines, the chart), light and dark,
 * with reduced motion on and off. Every setting draws as it was asked and puts ink on its canvas
 * (its pixels sampled), lists every record, opens a line (or a box on the chart) by keyboard and
 * by tap through every depth, turns to another view, throws no page error, and draws nothing past
 * 1844. A browser whose GPU hands out an adapter and draws nothing still gets ink. In four
 * settings every record is opened from the Index by keyboard and by tap; in two the journey is
 * travelled station by station to its stop at 1844 and on to the events to come. The page opens
 * on the story, scrolled chapter by chapter to the events to come, each chapter its own link, its
 * words never on the chart's names, its proofs a tap away, to the chart and back to the same
 * chapter; a link to a view opens the whole span with every line a target; the wheel and the keys travel time forward and back;
 * past the rule the events to come stand as an order with no years. A source's paragraph is fetched
 * with its work when first shown and once only; its quotation stands meanwhile, and one that does
 * not arrive says so and comes on another try. It needs `bun run build` first, and
 * Playwright's Chromium.
 */

import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'bun:test';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { Array as Arr, Option } from 'effect';

import { chartElements, story, toCome, works } from '@manna/reckonings';
import { layout } from '../src/chart/layout.ts';
import { quotesFrom } from '@manna/reckonings/words';
import {
  differencesOf,
  writerSaid,
  tour,
  entries,
  entryById,
  SOURCES,
  type Cited,
} from '@manna/reckonings/records';
import { entries as drawnEntries } from '../src/chart/records.ts';
import { placesOf, shareOut } from '../src/chart/sheet.ts';
import { GESTURE_REST, NAV, yearsOf } from '../src/chart/story.ts';
import { journey } from '../src/chart/journey.ts';
import { serveDist } from '../scripts/serve.ts';
import { paragraphsOf } from '@manna/reckonings/paragraphs';
import { launch, warm } from './chromium.ts';
import { quiet } from './collisions.ts';

const DRAWS = ['webgpu', 'webgl2', '2d'] as const;
const VIEWS = ['scroll', 'plumb', 'chart'] as const;
const WIDTHS = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
] as const;
const DEPTHS = ['line', 'paragraph', 'argument', 'source'] as const;
const OTHER = { scroll: 'plumb', plumb: 'chart', chart: 'scroll' } as const;
const SAFE = ['--use-mock-keychain', '--password-store=basic', '--enable-unsafe-webgpu'] as const;
const MOTION = ['no-preference', 'reduce'] as const;
const LAST = journey.stations.length - 1;
const END_STEP = journey.stations.findIndex((station) =>
  station.step.pipe((step) => step._tag === 'Some' && step.value.end),
);
const onAxis = journey.stations.slice(0, END_STEP + 1);

interface Setting {
  readonly width: number;
  readonly height: number;
  readonly draw: (typeof DRAWS)[number];
  readonly view: (typeof VIEWS)[number];
  readonly scheme: 'light' | 'dark';
  readonly reduced: boolean;
}

const every: ReadonlyArray<Setting> = WIDTHS.flatMap((size) =>
  DRAWS.flatMap((draw) =>
    VIEWS.flatMap((view) =>
      (['light', 'dark'] as const).flatMap((scheme) =>
        [false, true].map((reduced) => ({ ...size, draw, view, scheme, reduced })),
      ),
    ),
  ),
);

const thorough: ReadonlyArray<Setting> = [
  { ...WIDTHS[0], draw: 'webgpu', view: 'scroll', scheme: 'light', reduced: true },
  { ...WIDTHS[0], draw: '2d', view: 'plumb', scheme: 'dark', reduced: true },
  { ...WIDTHS[1], draw: 'webgl2', view: 'scroll', scheme: 'dark', reduced: true },
  { ...WIDTHS[1], draw: 'webgpu', view: 'plumb', scheme: 'light', reduced: true },
];

let browser: Browser;
let silent: Browser;
let server: ReturnType<typeof serveDist>;

beforeAll(async () => {
  server = serveDist();
  [browser, silent] = await Promise.all([
    launch([...SAFE, '--use-angle=swiftshader', '--enable-features=Vulkan']),
    launch([...SAFE]),
  ]);
});

for (const draw of DRAWS)
  beforeAll(() => warm(browser, `${server.url.href}chart?view=scroll&draw=${draw}`));

afterAll(async () => {
  await Promise.all([browser.close(), silent.close()]);
  await server.stop(true);
});

interface Chart {
  readonly kind: string;
  readonly ground?: () => {
    readonly placed: ReadonlyArray<{
      readonly kind: string;
      readonly box: { x0: number; y0: number; x1: number; y1: number };
    }>;
    readonly rhumbs: ReadonlyArray<{ x1: number; y1: number; x2: number; y2: number }>;
  };
  readonly at?: (t: number, id: string) => { readonly x: number; readonly y: number };
  readonly reach: () => { readonly farthest: number; readonly rule: number };
  readonly still: () => boolean;
  readonly plate: () => string;
}

/** Taps a control of the journey's card where it stands, as a finger does, without first scrolling it into view: the card stands sticky over the scroll, so scrolling to its place in the flow would travel time. */
const tapWhere = async (page: Page, target: ReturnType<Page['locator']>) => {
  const box = await target.boundingBox();
  expect(box).not.toBeNull();
  if (box !== null) await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
};

/** Waits until the stage has stopped moving. */
const settled = (page: Page) =>
  page.waitForFunction(
    () => (window as unknown as { __chart1844?: Chart }).__chart1844?.still() === true,
  );

const nothingPastTheRule = async (page: Page) => {
  const { farthest, rule } = await page.evaluate(() =>
    (window as unknown as { __chart1844: Chart }).__chart1844.reach(),
  );
  expect(rule).toBeGreaterThan(0);
  expect(farthest).toBeLessThanOrEqual(rule + 0.8);
};

/**
 * The share of the view's canvas that carries ink: every other element hidden, the canvas's
 * pixels sampled, and each compared with its top-left corner's (the paper, or the desk the plate
 * lies on), so a canvas filled with one colour, or with none, carries none.
 */
const ink = async (
  page: Page,
  view: Setting['view'],
  within?: { x: number; y: number; width: number; height: number },
) => {
  const canvas = view === 'chart' ? '.plate canvas' : '.stage-ink canvas';
  const probe = await page.addStyleTag({
    content: `body * { visibility: hidden !important; } ${canvas} { visibility: visible !important; }`,
  });
  const box = within ?? (await page.locator(canvas).first().boundingBox());
  const shot = await page.screenshot({ type: 'png', clip: box ?? undefined });
  await probe.evaluate((node) => node.parentNode?.removeChild(node));
  return page.evaluate(async (png) => {
    const bytes = Uint8Array.from(atob(png), (glyph) => glyph.charCodeAt(0));
    const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const board = new OffscreenCanvas(image.width, image.height).getContext('2d');
    if (board === null) return 0;
    board.drawImage(image, 0, 0);
    const pixels = board.getImageData(0, 0, image.width, image.height).data;
    const paper = [pixels[0] ?? 0, pixels[1] ?? 0, pixels[2] ?? 0];
    const step = Math.min(16, Math.max(4, Math.floor(pixels.length / 4 / 400) * 4));
    let inked = 0;
    for (let index = 0; index < pixels.length; index += step) {
      const off =
        Math.abs((pixels[index] ?? 0) - (paper[0] ?? 0)) +
        Math.abs((pixels[index + 1] ?? 0) - (paper[1] ?? 0)) +
        Math.abs((pixels[index + 2] ?? 0) - (paper[2] ?? 0));
      if (off > 60) inked += 1;
    }
    return inked / (pixels.length / step);
  }, shot.toString('base64'));
};

/** Messages a browser whose GPU process is gone prints, which the page answers by falling back. */
const LOST_GPU = /external Instance reference|GPU process|WebGPU/;

/** A page in one setting, arrived in free exploration, and the errors it throws. */
const opened = async (setting: Setting, from: Browser = browser) => {
  const context = await from.newContext({
    viewport: { width: setting.width, height: setting.height },
    hasTouch: true,
    colorScheme: setting.scheme,
    reducedMotion: MOTION[Number(setting.reduced)],
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(`${server.url.href}chart?view=${setting.view}&draw=${setting.draw}`);
  await page.waitForFunction(
    () => 'still' in ((window as unknown as { __chart1844?: object }).__chart1844 ?? {}),
  );
  await page.locator('.chart[data-mode="Exploring"]').waitFor();
  await settled(page);
  return { context, page, errors };
};

/** Every committed source paragraph, by its work and refcode, its spacing made one space. */
const COMMITTED = new Map(
  (
    await Promise.all(
      [...new Set(entries.flatMap((entry) => entry.cited.map((each) => each.work)))].map(
        async (work) =>
          paragraphsOf(await Bun.file(`${SOURCES}corpus/${work}.txt`).text()).map(
            (paragraph) =>
              [`${work} ${paragraph.ref}`, paragraph.text.replace(/\s+/g, ' ')] as const,
          ),
      ),
    )
  ).flat(),
);

/** The paragraph a cited refcode names in the committed source files. */
const committed = (each: Cited) =>
  Option.getOrThrow(Option.fromUndefinedOr(COMMITTED.get(`${each.work} ${each.ref}`)));

/** Waits for every source paragraph of the open record and holds each to the committed one, word for word. */
const readsItsSources = async (page: Page, id: string) => {
  const wanted = Option.getOrThrow(entryById(id)).cited;
  await page.waitForFunction(
    (count) =>
      document.querySelectorAll('.reader .source[data-state=loaded]').length === count &&
      document.querySelectorAll('.reader .source').length === count,
    wanted.length,
    { timeout: 3000 },
  );
  const shown = await page
    .locator('.reader .source')
    .evaluateAll((sources) =>
      sources.map((source) => [
        source.querySelector('.ref')?.textContent ?? '',
        (source.querySelector(':scope > p')?.textContent ?? '').replace(/\s+/g, ' '),
      ]),
    );
  expect(shown).toEqual(wanted.map((each) => [each.ref, committed(each)]));
};

/** Waits for the open record's panel to end its slide in, so a tap lands where the control stays. */
const slidIn = (page: Page) =>
  page.locator('.reader-panel').evaluate(async (panel) => {
    await Promise.all(panel.getAnimations().map((each) => each.finished.catch(() => each)));
  });

/** Turns the open record to `depth` by keyboard or by tap. */
const turnDepth = async (page: Page, depth: (typeof DEPTHS)[number], by: 'keyboard' | 'tap') => {
  const toggle = page.locator(`.reader .depth[data-depth=${depth}]`);
  if (by === 'keyboard') {
    await toggle.focus();
    await page.keyboard.press('Enter');
  } else {
    await toggle.tap();
  }
  await page.locator(`.reading[data-depth=${depth}]`).waitFor({ state: 'attached', timeout: 2000 });
};

/** Waits until the record `id` is the one open, its panel still. */
const isOpen = async (page: Page, id: string) => {
  await page.locator('.reader').waitFor({ state: 'attached', timeout: 2000 });
  expect(await page.evaluate(() => new URL(location.href).searchParams.get('at'))).toBe(id);
  await slidIn(page);
};

/** Closes the open record, by Escape or by its button. */
const closeRecord = async (page: Page, by: 'keyboard' | 'tap') => {
  if (by === 'keyboard') await page.keyboard.press('Escape');
  else await page.locator('.reader .close').tap();
  await page.locator('.reader').waitFor({ state: 'detached', timeout: 2000 });
};

/** Turns to `view` by its toggle and waits until it stands still. */
const turnTo = async (page: Page, view: Setting['view']) => {
  if ((await page.locator('.chart').getAttribute('data-view')) === view) return;
  await page.locator(`.view-btn[data-view=${view}]`).tap();
  await page.waitForFunction(
    (to) => document.querySelector('.chart')?.getAttribute('data-view') === to,
    view,
  );
  await settled(page);
};

/** Opens a record from the Index, by keyboard or by tap. */
const fromIndex = async (page: Page, id: string, by: 'keyboard' | 'tap') => {
  const opener = page.locator('.masthead .ctl', { hasText: 'Index' });
  const item = page.locator(`.index-item[data-id="${id}"]`);
  if (by === 'keyboard') {
    await opener.focus();
    await page.keyboard.press('Enter');
    await item.focus();
    await page.keyboard.press('Enter');
  } else {
    await opener.tap();
    await item.tap();
  }
};

describe.each(every)('$width wide, $draw, $view, $scheme, reduced motion $reduced', (setting) => {
  let context: BrowserContext;
  let page: Page;
  let errors: string[];

  beforeAll(async () => {
    ({ context, page, errors } = await opened(setting));
  });

  afterAll(async () => {
    await context.close();
  });

  test('draws as asked, in the view asked, with ink on its canvas', async () => {
    const kinds = await page.evaluate(() => {
      const chart = (window as unknown as { __chart1844: Chart }).__chart1844;
      return [chart.kind, chart.plate()];
    });
    expect(kinds).toEqual([setting.draw, setting.draw]);
    expect(await page.locator('.chart').getAttribute('data-view')).toBe(setting.view);
    expect(await ink(page, setting.view)).toBeGreaterThan(0.005);
  });

  test('lists every record, and nothing is drawn past 1844', async () => {
    await page.locator('.masthead .ctl', { hasText: 'Index' }).tap();
    const listed = await page
      .locator('.index-item')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-id')));
    expect(listed.toSorted()).toEqual(entries.map((entry) => entry.id).toSorted());
    await page.keyboard.press('Escape');
    await nothingPastTheRule(page);
  });

  describe.each(['keyboard', 'tap'] as const)(
    'a line on the chart (a box, on the chart view), by %s',
    (by) => {
      let id = '';

      test('opens its record', async () => {
        const target = page
          .locator(setting.view === 'chart' ? '.hotspot[data-chart="1843"]' : '.lbl-line')
          .first();
        id = (await target.getAttribute('data-id')) ?? '';
        if (by === 'keyboard') {
          await target.focus();
          await page.keyboard.press('Enter');
        } else {
          await target.tap();
        }
        await isOpen(page, id);
      });

      test.each(DEPTHS)('turns to its %s', async (depth) => {
        await turnDepth(page, depth, by);
      });

      test('shows its sources word for word, and closes', async () => {
        await readsItsSources(page, id);
        await closeRecord(page, by);
        await turnTo(page, setting.view);
      });
    },
  );

  test('turns to another view, inks it, and nothing is drawn past 1844', async () => {
    const other = OTHER[setting.view];
    await turnTo(page, other);
    expect(await ink(page, other)).toBeGreaterThan(0.005);
    await nothingPastTheRule(page);
  });

  test('throws no page error', () => {
    expect(errors).toEqual([]);
  });
});

describe.each(thorough)('every record at $width wide, $draw, $view, $scheme', (setting) => {
  let context: BrowserContext;
  let page: Page;
  let errors: string[];

  beforeAll(async () => {
    ({ context, page, errors } = await opened(setting));
  });

  afterAll(async () => {
    await context.close();
  });

  describe.each(entries.flatMap(({ id }) => [[id, 'keyboard'] as const, [id, 'tap'] as const]))(
    '%s, from the Index by %s',
    (id, by) => {
      test('opens', async () => {
        await fromIndex(page, id, by);
        await isOpen(page, id);
      });

      test.each(DEPTHS)('turns to its %s', async (depth) => {
        await turnDepth(page, depth, by);
      });

      test('shows its sources word for word, and closes', async () => {
        await readsItsSources(page, id);
        await closeRecord(page, by);
      });
    },
  );

  test('throws no page error, and nothing is drawn past 1844', async () => {
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
  });
});

test('a test that runs out of time leaves both browsers to the tests after it', async () => {
  const children = Bun.spawnSync(['pgrep', '-P', String(process.pid)])
    .stdout.toString()
    .split('\n')
    .filter((pid) => pid !== '')
    .map(Number);
  expect(children.length).toBeGreaterThan(0);
  for (const pid of children) process.kill(pid, 'SIGTERM');
  for (const each of [browser, silent]) {
    const page = await each.newPage();
    await page.goto(`${server.url.href}chart?view=scroll&draw=2d`);
    await page.locator('.chart').waitFor({ timeout: 3000 });
    await page.close();
  }
});

describe.each([
  { ...WIDTHS[1], draw: 'webgpu', view: 'scroll', scheme: 'light', reduced: true },
  { ...WIDTHS[0], draw: 'webgpu', view: 'chart', scheme: 'dark', reduced: true },
] as const)('a GPU that draws nothing: $width wide, $view', (setting) => {
  test('falls back and still inks its canvas', async () => {
    const { context, page, errors } = await opened(setting, silent);
    const kinds = await page.evaluate(() => {
      const chart = (window as unknown as { __chart1844: Chart }).__chart1844;
      return [chart.kind, chart.plate()];
    });
    expect(kinds.every((kind) => kind === 'webgl2' || kind === '2d')).toBe(true);
    expect(await ink(page, setting.view)).toBeGreaterThan(0.005);
    expect(errors.filter((error) => !LOST_GPU.test(error))).toEqual([]);
    await context.close();
  });
});

describe.each([
  { width: 1440, height: 900, view: 'scroll' },
  { width: 1280, height: 720, view: 'scroll' },
  { width: 1024, height: 768, view: 'scroll' },
  { width: 390, height: 844, view: 'scroll' },
] as const)('the opening at $width by $height, $view', (size) => {
  const placed = layout(drawnEntries, { view: size.view, width: size.width, height: size.height });
  const drawn = [...placed.lines.map((line) => line.id), ...placed.bands.map((band) => band.id)];

  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
    await page.goto(`${server.url.href}chart?view=${size.view}&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await settled(page);
  });

  afterAll(async () => {
    await context.close();
  });

  test('has lines and bands to open', () => {
    expect(drawn.length).toBeGreaterThan(0);
  });

  test.each(drawn)(
    '%s opens its record from where the arrival shows it, and closes',
    async (id) => {
      const label = page.locator(`.stage-labels button[data-id="${id}"]`).first();
      await label.waitFor({ state: 'visible', timeout: 3000 });
      await tapWhere(page, label);
      await page.waitForFunction(
        (want) => new URL(location.href).searchParams.get('at') === want,
        id,
        { timeout: 3000 },
      );
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => new URL(location.href).searchParams.get('at') === null);
      await page.locator('.reader').waitFor({ state: 'hidden', timeout: 3000 });
      await settled(page);
    },
  );
});

describe.each([
  { ...WIDTHS[1], draw: 'webgpu', view: 'scroll', scheme: 'light', reduced: true },
  { ...WIDTHS[0], draw: '2d', view: 'plumb', scheme: 'dark', reduced: true },
] as const)('the journey at $width wide, $view', (setting) => {
  let context: BrowserContext;
  let page: Page;
  let errors: string[];

  beforeAll(async () => {
    ({ context, page, errors } = await opened(setting));
    await page.locator('.masthead .ctl', { hasText: 'Travel' }).tap();
    await page.locator('.chart[data-mode="Opening"]').waitFor();
  });

  afterAll(async () => {
    await context.close();
  });

  test.each(onAxis.map((station, index) => [index, station.id, station] as const))(
    'station %i, %s, stands alone, its sums tied to the axis, and goes on by keyboard or tap',
    async (index, id, station) => {
      await page.locator(`.journey .scene[data-station="${id}"]`).waitFor({ timeout: 3000 });
      await page.locator(`.chart[data-at="${id}"]`).waitFor({ state: 'attached', timeout: 3000 });
      expect(await page.locator('.scene[data-active="yes"]').count()).toBe(1);
      expect(await page.evaluate(() => new URL(location.href).searchParams.get('step'))).toBe(
        index === 0 ? null : String(index),
      );
      const step = station.step.pipe((each) => (each._tag === 'Some' ? [each.value] : []));
      const blocks = tour.flatMap((each) =>
        step.some((here) => here.id === each.id) ? each.blocks : [],
      );
      if (blocks.some((block) => block.kind === 'calc'))
        await page
          .locator('.leaders .leader')
          .first()
          .waitFor({ state: 'attached', timeout: 2000 });
      if (index === END_STEP) return;
      const next = page.locator('.scene[data-active="yes"] .scene-actions .ctl', {
        hasText: 'Onward',
      });
      if (index % 2 === 0) {
        await next.evaluate((el) => (el as HTMLElement).focus({ preventScroll: true }));
        await page.keyboard.press('Enter');
      } else {
        await tapWhere(page, next);
      }
    },
  );

  test('stops at 1844: the epilogue in the margin, ink on the canvas, nothing past the rule', async () => {
    await page.locator('.end-margin').waitFor({ state: 'visible', timeout: 2000 });
    await settled(page);
    expect(await ink(page, setting.view)).toBeGreaterThan(0.005);
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
  });

  test('then the events to come, past the rule: an order with no years', async () => {
    await tapWhere(
      page,
      page.locator('.scene[data-active="yes"] .scene-actions .ctl', { hasText: 'What is to come' }),
    );
    await page.locator('.procession').waitFor({ state: 'visible', timeout: 3000 });
    await page.waitForFunction(
      (last) => new URL(location.href).searchParams.get('step') === String(last),
      LAST,
    );
    expect(await page.locator('.procession .station-btn').count()).toBe(toCome.length);
    const words = (await page.locator('.procession').textContent()) ?? '';
    expect(words.replaceAll('1844', '')).not.toMatch(/\d{3,4}|B\.C\.|A\.D\./);
    expect(await page.locator('.journey').count()).toBe(0);
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
  });
});

describe.each([
  { width: 1440, height: 900, view: 'scroll' },
  { width: 390, height: 844, view: 'scroll' },
] as const)('the journey by wheel and keys at $width wide, $view', (size) => {
  let context: BrowserContext;
  let page: Page;
  const errors: string[] = [];
  const step = () =>
    page.evaluate(() => Number(new URL(location.href).searchParams.get('step') ?? '0'));

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
    });
    page = await context.newPage();
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(`${server.url.href}chart?view=${size.view}&draw=webgl2`);
    await settled(page);
  });

  afterAll(async () => {
    await context.close();
  });

  test('opens on the whole span with no card or scan over it, and every line opens its record there', async () => {
    expect(await page.locator('.chart').getAttribute('data-view')).toBe(size.view);
    expect(await page.locator('.chart').getAttribute('data-mode')).toBe('Exploring');
    expect(await page.locator('.plate').getAttribute('data-shown')).toBe('no');
    expect(await page.locator('.opening').count()).toBe(0);
    for (const below of await page.locator('.procession').all())
      expect((await below.boundingBox())?.y ?? size.height).toBeGreaterThanOrEqual(size.height);
    expect(await page.locator('.journey').count()).toBe(0);
    for (const end of ['4000 B.C.', '1844'])
      expect(await page.locator('.stage-labels .lbl', { hasText: end }).count()).toBeGreaterThan(0);
    expect(await ink(page, size.view)).toBeGreaterThan(0.005);
    const chip = page.locator('.lbl-line:not([style*="opacity: 0"])').first();
    const id = (await chip.getAttribute('data-id')) ?? '';
    await chip.tap();
    await page.locator('.reader').waitFor({ state: 'visible', timeout: 2000 });
    expect(await page.evaluate(() => new URL(location.href).searchParams.get('at'))).toBe(id);
    expect(await page.locator('.chart').getAttribute('data-mode')).toBe('Exploring');
    await page.locator('.reader .close').tap();
  });

  const seen: number[] = [];

  test('Travel begins the journey', async () => {
    await page.locator('.masthead .ctl', { hasText: 'Travel' }).tap();
    await page.locator('.chart[data-mode="Opening"]').waitFor();
  });

  test.each([1, 2, 3, 4])('the wheel travels time forward, part %i of 4', async (part) => {
    const box = await page.locator('.stage').boundingBox();
    await page.mouse.move(
      (box?.x ?? 0) + (box?.width ?? 0) / 2,
      (box?.y ?? 0) + (box?.height ?? 0) - 40,
    );
    for (let turn = 0; turn < 3; turn += 1) {
      await page.mouse.wheel(0, 500);
      await page.evaluate(
        () =>
          new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(0)))),
      );
      seen.push(await step());
    }
    expect(seen.length).toBe(part * 3);
  });

  test('the year rose with the wheel, each start announced as it passed', () => {
    expect(seen.length).toBe(12);
    expect(seen.at(-1) ?? 0).toBeGreaterThan(2);
    expect(seen).toEqual(seen.toSorted((a, b) => a - b));
    const begins = journey.stations.findIndex((station) => station.kind === 'begins');
    expect(seen.some((each) => each >= begins)).toBe(true);
  });

  test('the keys step station by station, to the events to come and back to the whole', async () => {
    const from = await step();
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(
      (was) => new URL(location.href).searchParams.get('step') === String(was + 1),
      from,
    );
    await page.keyboard.press('End');
    await page.locator('.procession').waitFor({ state: 'visible', timeout: 3000 });
    expect(await step()).toBe(LAST);
    await page.keyboard.press('Home');
    await page.locator('.chart[data-mode="Opening"]').waitFor({ timeout: 3000 });
    await page.locator('.journey .scene[data-station="whole"]').waitFor({ timeout: 3000 });
    expect(errors).toEqual([]);
  });

  test('a station announces each start with its name, whose reckoning and its scripture', async () => {
    const at = journey.stations.findIndex(
      (station) => station.ids.includes('2300-miller') && station.kind === 'begins',
    );
    await page.goto(`${server.url.href}chart?step=${String(at)}&draw=webgl2`);
    await page
      .locator(`.journey .scene[data-station="${journey.stations[at]?.id ?? ''}"]`)
      .waitFor({ timeout: 5000 });
    const shown = page.locator('.journey .begins .begin');
    const ids = await shown.evaluateAll((els) => els.map((el) => el.getAttribute('data-id')));
    expect(ids).toEqual([...(journey.stations[at]?.ids ?? [])]);
    expect(
      await page.locator('.journey .begin[data-id="2300-miller"] .begin-who').textContent(),
    ).toContain('Daniel 8:14');
    expect(await page.locator('.journey .readout-year').textContent()).toBe('457 B.C.');
  });

  const pastTheRule = async (query = '') => {
    await page.goto(`${server.url.href}chart?step=${String(LAST)}&draw=webgl2${query}`);
    await page.locator('.procession').waitFor({ state: 'attached', timeout: 3000 });
  };
  const eventButton = (id: string) => page.locator(`.procession .station-btn[data-id="${id}"]`);
  const boxesOf = (selector: string) =>
    page.locator(selector).evaluateAll((els) =>
      els
        .map((el) => ({ el, r: el.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 0 && r.height > 0)
        .map(({ el, r }) => ({
          name: el.getAttribute('data-id') ?? el.className,
          kind: el.className,
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          cut: el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1,
        })),
    );

  test('past the rule, a braid: two knots, the sealing short of the first, the judgment a bar beside what is within it alone, and the order the data gives', async () => {
    await pastTheRule();
    const shownOrder = await page
      .locator('.procession .station-btn')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-id')));
    expect(shownOrder).toEqual(toCome.toSorted((x, y) => x.order - y.order).map((e) => e.id));
    const wide = size.width > 760;
    const boxes = await boxesOf(
      '.procession :is(.knot, .rail-knot, .station-btn[data-id="sealing"], .station-btn[data-id="close-of-probation"])',
    );
    const named = (id: string) => Option.getOrThrow(Arr.findFirst(boxes, (box) => box.name === id));
    const [sealing, close] = [named('sealing'), named('close-of-probation')];
    const knots = boxes
      .filter((box) => ![sealing, close].includes(box))
      .toSorted((a, b) => a.left - b.left || a.top - b.top);
    expect(knots.length).toBe(2);
    const [first] = knots;
    if (wide) {
      expect(await page.locator('.procession .knot-name').allTextContents()).toEqual([
        'Probation closes',
        'The coming of Christ',
      ]);
      expect(sealing.right).toBeLessThan(first?.left ?? 0);
      expect(await page.locator('.procession .strands .knot-thread').count()).toBe(2);
    } else {
      expect(sealing.bottom).toBeLessThan(first?.top ?? 0);
    }
    const judgment = 'investigative-judgment';
    const drawn = await boxesOf(
      `.procession :is(.station-btn, .station:has([data-id="${judgment}"]) .station-bar, .runs-on[data-id="${judgment}"])`,
    );
    const stations = drawn.filter(({ kind }) => kind === 'station-btn');
    const bars = drawn.filter(({ kind }) => kind !== 'station-btn');
    const beside = stations.filter(({ left, right, top, bottom }) =>
      bars.some((bar) => {
        if (wide) return left < bar.right - 1 && right > bar.left + 1;
        return top < bar.bottom - 1 && bottom > bar.top + 1;
      }),
    );
    expect(beside.map((box) => box.name)).toEqual([
      judgment,
      'image-to-the-beast',
      'sunday-law',
      'sealing',
      'loud-cry',
      'king-of-the-north',
    ]);
    if (wide)
      expect(
        Math.abs(
          (bars[0]?.right ?? 0) -
            (stations.find((box) => box.name === 'close-of-probation')?.left ?? 0),
        ),
      ).toBeLessThan(1.5);
    expect(await page.locator('.procession .strands .strand').count()).toBe(4);
    expect(errors).toEqual([]);
  });

  test('past the rule, a group says it has no one order, and each event says in red what the pioneers differ on', async () => {
    await pastTheRule();
    expect(await page.locator('.procession .abreast-words').first().textContent()).toStartWith(
      'Side by side, in no one stated order.',
    );
    const both = await boxesOf('.procession :is(.abreast, [data-id="sealing"])');
    const [frame, sealing] = ['abreast', 'sealing'].map((name) =>
      Option.getOrThrow(Arr.findFirst(both, (box) => box.name === name)),
    );
    expect(sealing?.top ?? 0).toBeGreaterThan(frame?.top ?? 0);
    expect(sealing?.bottom ?? 0).toBeLessThanOrEqual(frame?.bottom ?? 0);
    const differs = eventButton('sealing').locator('.station-differs');
    expect(await differs.textContent()).toStartWith('the pioneers differ: the close of probation');
    const [red, rule] = await differs.evaluate((el) => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--ink-rule)';
      el.append(probe);
      return [getComputedStyle(el).color, getComputedStyle(probe).color];
    });
    expect(red).toBe(rule ?? '');
    expect(
      await page.locator('.station[data-passes="true"] .station-note').textContent(),
    ).toContain('No order is stated to');
  });

  test('past the rule, no box lies on another and none cuts its words', async () => {
    await pastTheRule();
    await page.evaluate(() => document.fonts.ready);
    const boxes = await boxesOf(
      '.procession :is(.station-btn, .station-note, .asked, .abreast-words)',
    );
    expect(boxes.length).toBeGreaterThan(toCome.length);
    expect(boxes.filter((box) => box.cut).map((box) => box.name)).toEqual([]);
    const laid = boxes.flatMap((a, at) =>
      boxes
        .slice(at + 1)
        .filter(
          (b) =>
            a.left < b.right - 1 &&
            b.left < a.right - 1 &&
            a.top < b.bottom - 1 &&
            b.top < a.bottom - 1,
        )
        .map((b) => `${a.name} on ${b.name}`),
    );
    expect(laid).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });

  test('past the rule, an event opens by keyboard, and the small map names its place in a pioneer’s words', async () => {
    const asked: string[] = [];
    page.on('request', (request) => {
      asked.push(new URL(request.url()).pathname.split('/').at(-1) ?? '');
    });
    const maps = () => asked.filter((name) => name.startsWith('places-')).length;
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story').waitFor({ timeout: 3000 });
    expect(maps()).toBe(0);
    await pastTheRule();
    await eventButton('sixth-plague').focus();
    await page.keyboard.press('Enter');
    const reader = page.locator('.reader');
    await reader.waitFor({ state: 'visible', timeout: 2000 });
    expect(new URL(page.url()).searchParams.get('at')).toBe('sixth-plague');
    const map = page.locator('.place-map:visible');
    await map.locator('.map-says[data-event="sixth-plague"]').waitFor({ timeout: 3000 });
    expect(await map.count()).toBe(1);
    const says = (await map.locator('.map-says').textContent()) ?? '';
    const [place] = toCome.find((event) => event.id === 'sixth-plague')?.places ?? [];
    expect(says).toStartWith('The sixth plague: Armageddon.');
    expect(says).toContain(place?.note ?? 'no place');
    expect(await map.locator('.map-point text').textContent()).toBe(place?.at?.name ?? '');
    expect(maps()).toBe(1);
    await reader.locator('.close').tap();
    await reader.waitFor({ state: 'detached', timeout: 2000 });
    expect(errors).toEqual([]);
  });

  test.each(toCome.filter((event) => event.places))(
    'past the rule, every note of a place of $id stands on the small map under who says it',
    async ({ id, places = [] }) => {
      await pastTheRule();
      await eventButton(id).focus();
      await page.keyboard.press('Enter');
      await page.locator('.reader').waitFor({ state: 'visible', timeout: 2000 });
      const says = page.locator(`.place-map:visible .map-says[data-event="${id}"]`);
      await says.waitFor({ timeout: 3000 });
      const shown = await says
        .locator('.note')
        .evaluateAll((notes) =>
          notes.map((note) => [
            note.previousElementSibling?.className,
            note.previousElementSibling?.textContent,
            note.textContent,
          ]),
        );
      expect(shown).toEqual(places.map(({ by, note }) => ['by', by, note]));
      expect(await says.locator('.by').count()).toBe(shown.length);
    },
  );

  test('past the rule, the small map follows what is in view across a desk', async () => {
    await pastTheRule();
    const corner = page.locator('.corner-map');
    expect(await corner.isVisible()).toBe(size.width > 760);
    for (const [to, id] of [
      [0, 'image-to-the-beast'],
      [3240, 'holy-city-descends'],
    ] as const) {
      if (size.width < 760) break;
      await page.locator('.braid').evaluate((el, left) => {
        el.scrollLeft = left;
      }, to);
      await corner.locator(`.map-says[data-event="${id}"]`).waitFor({ timeout: 3000 });
    }
  });
});

describe.each(WIDTHS)('the questions past the rule at $width wide', (size) => {
  test.each([
    ['seven-last-plagues', 'plagues-length'],
    ['second-advent', 'tabernacles-antitype'],
    ['second-advent', 'day-reckoned'],
  ] as const)('under %s, %s opens with its findings and closes', async (at, id) => {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(`${server.url.href}chart?step=${String(LAST)}&draw=webgl2`);
    await page.locator(`.station:has([data-id="${at}"]) .asked-btn[data-id="${id}"]`).tap();
    await page.locator('.reader .findings').waitFor({ state: 'visible', timeout: 2000 });
    const verdicts = await page
      .locator('.reader .findings li')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-verdict')));
    expect(verdicts.length).toBeGreaterThan(0);
    expect(
      verdicts.every((each) => ['supported', 'contradicted', 'not found'].includes(each ?? '')),
    ).toBe(true);
    await page.locator('.reader .close').tap();
    await page.locator('.reader').waitFor({ state: 'detached', timeout: 2000 });
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
    await context.close();
  });
});

/**
 * The share of the one map in sight that is on the screen, clear of the masthead, and what it says,
 * once it has filled: its words are part of its height, and none runs out past its foot.
 */
const mapInSight = async (page: Page) => {
  const map = page.locator('.place-map:visible');
  await map.locator('.map-says').first().waitFor({ timeout: 3000 });
  await quiet(page);
  await map.locator('.map-says').first().waitFor({ timeout: 3000 });
  expect(await map.count()).toBe(1);
  return map.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const over = document.querySelector('.masthead')?.getBoundingClientRect().bottom ?? 0;
    const across = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
    const down = Math.min(r.bottom, innerHeight) - Math.max(r.top, over);
    const foot = el.querySelector('.map-words')?.getBoundingClientRect().bottom ?? r.bottom;
    return {
      spilled: Math.max(0, foot - r.bottom),
      share: (Math.max(0, across) * Math.max(0, down)) / (r.width * r.height),
      events: [...el.querySelectorAll('.map-says')].map((says) => says.getAttribute('data-event')),
      says: el.querySelector('.map-words')?.textContent ?? '',
    };
  });
};

describe.each([
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
] as const)('the small map in sight at $width by $height', (size) => {
  test.each(['satan-personates-christ', 'king-of-the-north', 'sunday-law'])(
    'the map stays on the screen with %s in view down the braid, and with it opened',
    async (id) => {
      const context = await browser.newContext({
        viewport: size,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(`${server.url.href}chart?step=${String(LAST)}&draw=2d`);
      await page.locator('.procession .braid').waitFor({ state: 'visible', timeout: 3000 });
      const station = page.locator(`.station-btn[data-id="${id}"]`);
      await station.scrollIntoViewIfNeeded();
      const beside = await mapInSight(page);
      expect(beside.share).toBeGreaterThanOrEqual(0.9);
      expect(beside.spilled).toBeLessThanOrEqual(1);
      await station.focus();
      await page.keyboard.press('Enter');
      await page.locator('.reader').waitFor({ state: 'visible', timeout: 2000 });
      const shown = await mapInSight(page);
      const [place] = toCome.find((event) => event.id === id)?.places ?? [];
      expect(shown.events).toEqual([id]);
      expect(shown.says).toContain(place?.note ?? 'no place');
      expect(shown.share).toBeGreaterThanOrEqual(0.9);
      await context.close();
    },
  );
});

describe.each([
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
] as const)('the small map in sight at $width by $height', (size) => {
  test('names every event with a place that stands whole in view, wherever the braid is scrolled to', async () => {
    const context = await browser.newContext({ viewport: size, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?step=${String(LAST)}&draw=2d`);
    await page.locator('.corner-map .map-says').first().waitFor({ timeout: 3000 });
    const placed = toCome.filter((event) => (event.places ?? []).length > 0).map(({ id }) => id);
    const seen = await page.locator('.braid').evaluate(async (el, ids) => {
      const found: Array<{ readonly id: string; readonly named: boolean; readonly cut: number }> =
        [];
      for (let left = 0; left <= el.scrollWidth - el.clientWidth; left += el.clientWidth / 5) {
        el.scrollLeft = left;
        for (const _ of [1, 2]) await new Promise((done) => requestAnimationFrame(done));
        const view = el.getBoundingClientRect();
        const map = document.querySelector('.corner-map')?.getBoundingClientRect();
        for (const id of ids) {
          const box = el.querySelector(`.station-btn[data-id="${id}"]`)?.getBoundingClientRect();
          if (!box || box.left < view.left || box.right > view.left + el.clientWidth) continue;
          const named =
            document.querySelector(`.corner-map .map-says[data-event="${id}"]`) !== null;
          found.push({ id, named, cut: Math.max(0, (map?.height ?? 0) - innerHeight) });
        }
      }
      return found;
    }, placed);
    expect([...new Set(seen.map(({ id }) => id))].toSorted()).toEqual(placed.toSorted());
    expect(seen.filter(({ named, cut }) => !named || cut > 0)).toEqual([]);
    await context.close();
  });
});

describe.each([
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
] as const)('the focus after the reader closes at $width by $height', (size) => {
  test('goes back to the event that opened it, so Enter opens it again', async () => {
    const context = await browser.newContext({ viewport: size, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?step=${String(LAST)}&draw=2d`);
    const event = page.locator('.station-btn[data-id="sunday-law"]');
    await event.focus();
    await page.keyboard.press('Enter');
    await page.locator('.reader').waitFor({ state: 'visible', timeout: 2000 });
    await page.waitForFunction(
      (narrow) => !narrow || document.activeElement === document.body,
      size.width < 760,
      { timeout: 2000 },
    );
    await page.locator('.reader .close').click();
    await page.waitForFunction(
      () => document.activeElement?.getAttribute('data-id') === 'sunday-law',
      undefined,
      { timeout: 2000 },
    );
    await page.keyboard.press('Enter');
    await page.locator('.reader').waitFor({ state: 'visible', timeout: 2000 });
    await context.close();
  });
});

/** Whatever of the active scene is hidden: a part that would scroll, or text outside the scene or the screen. */
const sceneHides = (page: Page) =>
  page.evaluate(() => {
    const body = document.querySelector('.scene[data-active="yes"] .scene-body');
    if (body === null) return ['no active scene'];
    const frame = body.getBoundingClientRect();
    const out: string[] = [];
    for (const el of [body, ...body.querySelectorAll('*')]) {
      const style = getComputedStyle(el);
      if (style.display === 'none') continue;
      if (style.overflowY !== 'visible' && el.scrollHeight > el.clientHeight + 1)
        out.push(`${el.className} ${String(el.scrollHeight)}/${String(el.clientHeight)}`);
    }
    const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    for (let node = walk.nextNode(); node !== null; node = walk.nextNode()) {
      const text = (node.textContent ?? '').trim();
      if (text === '') continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.bottom > frame.bottom + 1 || r.top < frame.top - 1 || r.bottom > innerHeight + 1)
        out.push(`"${text.slice(0, 32)}" at ${String(Math.round(r.bottom))}`);
    }
    return out;
  });

describe.each([
  { width: 1440, height: 900, view: 'scroll' },
  { width: 1280, height: 720, view: 'scroll' },
  { width: 390, height: 844, view: 'plumb' },
] as const)('every station shows all its words at $width by $height', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
  });

  afterAll(async () => {
    await context.close();
  });

  test.each(onAxis.map((station, index) => [index, station.id] as const))(
    'station %i, %s, hides nothing',
    async (step, id) => {
      await page.goto(`${server.url.href}chart?view=${size.view}&step=${String(step)}&draw=webgl2`);
      if (step === 0) await page.locator('.masthead .ctl', { hasText: 'Travel' }).tap();
      await page.waitForFunction((named) => {
        const body = document.querySelector(
          `.scene[data-active="yes"][data-station="${named}"] .scene-body`,
        );
        const top = body?.getBoundingClientRect().top ?? -1;
        return top >= 0 && top < innerHeight - 40;
      }, id);
      await page.evaluate(() => document.fonts.ready);
      expect(await sceneHides(page)).toEqual([]);
    },
  );
});

describe.each([
  { width: 1440, height: 900, from: 'scroll', to: 'plumb' },
  { width: 390, height: 844, from: 'plumb', to: 'scroll' },
] as const)('the epilogue at $width wide belongs to the last scene', (size) => {
  test('turned to another axis it lies clear of the drawing, and the chart leaves it behind', async () => {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?view=${size.from}&step=${String(END_STEP)}`);
    const margin = page.locator('.end-margin');
    await margin.waitFor({ state: 'visible', timeout: 3000 });
    await turnTo(page, size.to);
    await margin.waitFor({ state: 'visible', timeout: 2000 });
    const box = await margin.boundingBox();
    expect(box).not.toBeNull();
    if (box !== null) expect(await ink(page, size.to, box)).toBeLessThan(0.002);
    const covered = await page.evaluate(() => {
      const margin = document.querySelector('.end-margin')?.getBoundingClientRect();
      if (margin === undefined) return ['no margin'];
      return [...document.querySelectorAll('.lbl')]
        .filter(
          (node) =>
            getComputedStyle(node).visibility !== 'hidden' &&
            getComputedStyle(node).opacity !== '0',
        )
        .filter((node) => {
          const r = node.getBoundingClientRect();
          return (
            r.width > 0 &&
            r.left < margin.right &&
            margin.left < r.right &&
            r.top < margin.bottom &&
            margin.top < r.bottom
          );
        })
        .map((node) => node.textContent ?? '');
    });
    expect(covered).toEqual([]);
    await page.locator('.view-btn[data-view=chart]').tap();
    await page.waitForFunction(
      () => document.querySelector('.chart')?.getAttribute('data-view') === 'chart',
    );
    expect(await margin.count()).toBe(0);
    await context.close();
  });
});

/** Each shown line name whose box the drawing inks, read from one shot of the drawing alone. */
const inkUnderLabels = async (page: Page, view: Setting['view']) => {
  const boxes = await page.locator('.lbl-line').evaluateAll((nodes) =>
    nodes
      .filter(
        (node) =>
          getComputedStyle(node).opacity !== '0' && getComputedStyle(node).visibility !== 'hidden',
      )
      .map((node) => {
        const r = node.getBoundingClientRect();
        return {
          text: node.textContent ?? '',
          x: r.x + 1,
          y: r.y + 1,
          width: r.width - 2,
          height: r.height - 2,
        };
      })
      .filter(
        (r) =>
          r.width > 4 &&
          r.height > 4 &&
          r.x >= 0 &&
          r.y >= 0 &&
          r.x + r.width <= innerWidth &&
          r.y + r.height <= innerHeight,
      ),
  );
  const canvas = view === 'chart' ? '.plate canvas' : '.stage-ink canvas';
  const probe = await page.addStyleTag({
    content: `body * { visibility: hidden !important; } ${canvas} { visibility: visible !important; }`,
  });
  const frame = await page.locator(canvas).first().boundingBox();
  const shot = await page.screenshot({ type: 'png' });
  await probe.evaluate((node) => node.parentNode?.removeChild(node));
  return page.evaluate(
    async ({ png, boxes, frame }) => {
      const bytes = Uint8Array.from(atob(png), (glyph) => glyph.charCodeAt(0));
      const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const board = new OffscreenCanvas(image.width, image.height).getContext('2d');
      if (board === null) return ['no board'];
      board.drawImage(image, 0, 0);
      const scale = image.width / innerWidth;
      const corner = board.getImageData(
        Math.round((frame?.x ?? 0) * scale) + 1,
        Math.round((frame?.y ?? 0) * scale) + 1,
        1,
        1,
      ).data;
      const struck: string[] = [];
      for (const box of boxes) {
        const pixels = board.getImageData(
          Math.round(box.x * scale),
          Math.round(box.y * scale),
          Math.max(1, Math.round(box.width * scale)),
          Math.max(1, Math.round(box.height * scale)),
        ).data;
        let inked = 0;
        for (let index = 0; index < pixels.length; index += 4) {
          const off =
            Math.abs((pixels[index] ?? 0) - (corner[0] ?? 0)) +
            Math.abs((pixels[index + 1] ?? 0) - (corner[1] ?? 0)) +
            Math.abs((pixels[index + 2] ?? 0) - (corner[2] ?? 0));
          if (off > 60) inked += 1;
        }
        const share = inked / (pixels.length / 4);
        if (share > 0.04) struck.push(`${box.text} ${share.toFixed(2)}`);
      }
      return struck;
    },
    { png: shot.toString('base64'), boxes, frame },
  );
};

describe.each([
  { width: 1440, height: 900, view: 'scroll' },
  { width: 390, height: 844, view: 'plumb' },
] as const)('no curve strikes a name at $width wide', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
  });

  afterAll(async () => {
    await context.close();
  });

  test('in the last scene', async () => {
    await page.goto(`${server.url.href}chart?view=${size.view}&step=${String(END_STEP)}`);
    await page.locator('.end-margin').waitFor({ state: 'visible', timeout: 3000 });
    await settled(page);
    expect(await inkUnderLabels(page, size.view)).toEqual([]);
  });

  test('after a box on the chart is tapped', async () => {
    await page.goto(`${server.url.href}chart?view=chart`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await settled(page);
    await page.locator('.hotspot[data-id="ten-kingdoms"]').first().tap();
    await page.waitForFunction(
      () => document.querySelector('.chart')?.getAttribute('data-view') !== 'chart',
    );
    await settled(page);
    expect(await inkUnderLabels(page, size.view)).toEqual([]);
  });
});

/** The point of a box nearest its centre that the page hands a tap to that box, found by the browser's own hit test. */
const freePointOf = async (page: Page, index: number) => {
  const found = await page
    .waitForFunction(
      (at) => {
        const node = document.querySelectorAll('.hotspot[data-chart="1843"]')[at];
        const memory = window as unknown as { __lastFree?: string };
        if (node === undefined) return false;
        const pick = () => {
          const r = node.getBoundingClientRect();
          const points = Array.from({ length: 15 }, (_, i) => (i + 0.5) / 15).flatMap((u) =>
            Array.from({ length: 15 }, (_, j) => (j + 0.5) / 15).map((v) => ({
              x: r.x + r.width * u,
              y: r.y + r.height * v,
            })),
          );
          const cx = r.x + r.width / 2;
          const cy = r.y + r.height / 2;
          return points
            .filter((p) => document.elementFromPoint(p.x, p.y) === node)
            .toSorted((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy))[0];
        };
        const now = pick();
        const seen = `${String(at)} ${JSON.stringify(now)}`;
        const steady = memory.__lastFree === seen;
        memory.__lastFree = seen;
        return now !== undefined && steady && now;
      },
      index,
      { polling: 150, timeout: 3000 },
    )
    .catch(() => null);
  return found === null ? null : ((await found.jsonValue()) as { x: number; y: number });
};

const boxes1843 = shareOut(
  chartElements.flatMap((element) =>
    placesOf(element, '1843').map((place) => ({ id: element.id, rect: place.rect })),
  ),
);

describe.each([
  { width: 1440, height: 900, tap: true },
  { width: 390, height: 844, tap: false },
] as const)('every box on the 1843 chart at $width wide takes its own tap', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
    await page.goto(`${server.url.href}chart?view=chart&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await settled(page);
  });

  afterAll(async () => {
    await context.close();
  });

  test('every box is a button the keyboard reaches, in reading order', async () => {
    const order = await page
      .locator('.hotspot[data-chart="1843"]')
      .evaluateAll((nodes) =>
        nodes.map((node) => [node.getAttribute('data-id'), (node as HTMLButtonElement).tabIndex]),
      );
    expect(order.map(([id]) => id)).toEqual(boxes1843.map((box) => box.id));
    expect(order.every(([, tab]) => Number(tab) >= 0)).toBe(true);
  });

  test.each(boxes1843.map((box, index) => [box.id, index] as const))('%s', async (id, index) => {
    if ((await page.locator('.chart').getAttribute('data-view')) !== 'chart')
      await turnTo(page, 'chart');
    await page.locator('.table-tools .ctl', { hasText: 'Whole chart' }).tap();
    await settled(page);
    const point = await freePointOf(page, index);
    expect(point).not.toBeNull();
    if (point === null || !size.tap) return;
    await page.touchscreen.tap(point.x, point.y);
    await page.waitForFunction(
      (named) => new URL(location.href).searchParams.get('at') === named,
      id,
    );
    await page.locator('[aria-label="Close the reading"]').tap();
    await page.waitForFunction(
      () =>
        new URL(location.href).searchParams.get('at') === null ||
        new URL(location.href).searchParams.get('at') === '',
    );
  });
});

describe('a scan that cannot be had', () => {
  test('opens on the whole span drawn, and the chart is not offered', async () => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      hasTouch: true,
    });
    await context.route('**/*.jpg', (route) => route.abort());
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(`${server.url.href}chart?view=scroll&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor({ timeout: 3000 });
    await settled(page);
    expect(await page.locator('.plate').getAttribute('data-shown')).toBe('no');
    expect(await ink(page, 'scroll')).toBeGreaterThan(0.005);
    expect(await page.locator('.view-btn[data-view=chart]').getAttribute('aria-disabled')).toBe(
      'true',
    );
    expect(errors).toEqual([]);
    await context.close();
  });
});

/** Whether the epilogue's quote at `index` (the last when negative) stands whole in sight: on the screen, and not hidden by its box. */
const quoteInSight = (page: Page, index: number) =>
  page.evaluate((at) => {
    const quote = [...document.querySelectorAll('.end-margin .epilogue > li')].at(at);
    if (quote === undefined) return false;
    const r = quote.getBoundingClientRect();
    if (r.width < 4 || r.top < 0 || r.left < 0 || r.bottom > innerHeight || r.right > innerWidth)
      return false;
    return [
      [r.left + 3, r.top + 3],
      [r.right - 3, r.top + 3],
      [r.left + 3, r.bottom - 3],
      [r.right - 3, r.bottom - 3],
    ].every(([x, y]) => quote.contains(document.elementFromPoint(x ?? 0, y ?? 0)));
  }, index);

/** The places of the epilogue's quotes that stand whole in sight. */
const quotesInSight = async (page: Page) => {
  const count = await page.locator('.end-margin .epilogue > li').count();
  const shown = await Promise.all(
    Array.from({ length: count }, (_, index) => quoteInSight(page, index)),
  );
  return shown.flatMap((whole, index) => [index].filter(() => whole));
};

/** A finger drawn up across the epilogue, as a phone's touch screen sends it. */
const swipeUp = async (
  page: Page,
  box: { x: number; y: number; width: number; height: number },
) => {
  const session = await page.context().newCDPSession(page);
  const x = box.x + box.width / 2;
  const from = box.y + box.height * 0.8;
  const to = box.y + box.height * 0.2;
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y: from }],
  });
  for (const u of [0.25, 0.5, 0.75, 1])
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x, y: from + (to - from) * u }],
    });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await session.detach();
};

const nextFrame = (page: Page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done(true))));

/** Waits until the wheel has rested long enough that its next notch starts a new gesture. */
const wheelAtRest = (page: Page) =>
  page.waitForFunction(() => {
    const margin = document.querySelector('.end-margin');
    const rest = margin?.getAttribute('data-wheel-rest');
    if (rest !== null && rest !== undefined) return rest === 'yes';
    const at = Number(margin?.getAttribute('data-wheel-at'));
    return !Number.isFinite(at) || performance.now() - at > 260;
  });

/** Each width and moment after the arrival at 1844 a burst is sent, in milliseconds. */
const BURSTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
].flatMap((size) => [300, 600, 1000, 3500].map((after) => ({ ...size, after })));

describe.each(BURSTS)(
  'a wheel burst with motion on at $width wide, $after ms after arriving at 1844',
  (at) => {
    let context: BrowserContext;
    let page: Page;

    beforeAll(async () => {
      context = await browser.newContext({
        viewport: { width: at.width, height: at.height },
        reducedMotion: 'no-preference',
      });
      page = await context.newPage();
    });

    afterAll(async () => {
      await context.close();
    });

    let arrived = 0;

    beforeEach(async () => {
      await page.goto(`${server.url.href}chart?view=scroll&step=${String(END_STEP)}`);
      await page.locator('.end-margin').waitFor({ state: 'visible' });
      arrived = await page.evaluate(() => performance.now());
    });

    beforeEach(async () => {
      await page.waitForFunction(({ from, wait }) => performance.now() - from >= wait, {
        from: arrived,
        wait: at.after,
      });
    });

    test.each([1, 2, 3, 4, 5])('8 notches turn one leaf (round %d)', async () => {
      const box = await page.locator('.end-margin').boundingBox();
      expect(box).not.toBeNull();
      const b = box ?? { x: 0, y: 0, width: 0, height: 0 };
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      const before = await page.locator('.leaf-count').textContent();
      for (const _notch of Array.from({ length: 8 })) await page.mouse.wheel(0, 120);
      await wheelAtRest(page);
      expect(before?.startsWith('1 of')).toBe(true);
      expect(await page.locator('.leaf-count').textContent()).toStartWith('2 of');
    });
  },
);

const ENDINGS = [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
].flatMap((size) => (['scroll', 'plumb'] as const).map((view) => ({ ...size, view })));

describe.each(ENDINGS)('the epilogue in the $view view at $width by $height', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
  });

  afterAll(async () => {
    await context.close();
  });

  const atTheEnd = async () => {
    await page.goto(
      `${server.url.href}chart?view=${size.view}&step=${String(END_STEP)}&draw=webgl2`,
    );
    await page.locator('.end-margin').waitFor({ state: 'visible', timeout: 3000 });
    await page.evaluate(() => document.fonts.ready);
    const box = await page.locator('.end-margin').boundingBox();
    expect(box).not.toBeNull();
    return box ?? { x: 0, y: 0, width: 0, height: 0 };
  };

  test('the wheel brings every quote into sight, the last one last', async () => {
    const box = await atTheEnd();
    const seen = new Set<number>();
    for (const _turn of Array.from({ length: 16 })) {
      for (const index of await quotesInSight(page)) seen.add(index);
      if (await quoteInSight(page, -1)) break;
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.wheel(0, 240);
      await wheelAtRest(page);
    }
    for (const index of await quotesInSight(page)) seen.add(index);
    const count = await page.locator('.end-margin .epilogue > li').count();
    expect(await quoteInSight(page, -1)).toBe(true);
    expect([...seen].toSorted((a, b) => a - b)).toEqual(
      Array.from({ length: count }, (_, index) => index),
    );
  });

  test('a burst of wheel notches turns one leaf, never skipping one', async () => {
    const box = await atTheEnd();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const before = await quotesInSight(page);
    for (const _notch of Array.from({ length: 8 })) await page.mouse.wheel(0, 120);
    await wheelAtRest(page);
    const after = await quotesInSight(page);
    const first = Math.max(-1, ...before) + 1;
    expect(after[0]).toBe(first);
  });

  test('the keyboard reaches the last quote', async () => {
    await atTheEnd();
    await page.locator('.end-margin').focus();
    for (const _turn of Array.from({ length: 16 })) {
      if (await quoteInSight(page, -1)) break;
      await page.keyboard.press('PageDown');
      await nextFrame(page);
    }
    expect(await quoteInSight(page, -1)).toBe(true);
  });

  test('a finger reaches the last quote', async () => {
    const box = await atTheEnd();
    for (const _turn of Array.from({ length: 16 })) {
      if (await quoteInSight(page, -1)) break;
      await swipeUp(page, box);
      await nextFrame(page);
    }
    expect(await quoteInSight(page, -1)).toBe(true);
  });

  test("the scene's buttons cover no name on the drawing", async () => {
    await atTheEnd();
    await settled(page);
    const covered = await page.evaluate(() => {
      const shown = (node: Element) =>
        getComputedStyle(node).visibility !== 'hidden' && getComputedStyle(node).opacity !== '0';
      const labels = [...document.querySelectorAll('.lbl')]
        .filter(shown)
        .map((node) => ({ text: node.textContent ?? '', r: node.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 0);
      return [
        ...document.querySelectorAll('.scene[data-active="yes"] .scene-actions .ctl'),
      ].flatMap((button) => {
        const b = button.getBoundingClientRect();
        return labels
          .filter(
            ({ r }) => r.left < b.right && b.left < r.right && r.top < b.bottom && b.top < r.bottom,
          )
          .map(({ text }) => `${button.textContent ?? ''} on ${text}`);
      });
    });
    expect(covered).toEqual([]);
  });
});

describe.each([
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
] as const)('every point over a box on the chart at $width wide opens a record', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
    await page.goto(`${server.url.href}chart?view=chart&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await settled(page);
  });

  afterAll(async () => {
    await context.close();
  });

  test('a grid of points: each over a box hands the tap to the smallest box under it', async () => {
    const wrong = await page.evaluate(() => {
      const boxes = [...document.querySelectorAll('.hotspot')].map((node) => ({
        node,
        r: node.getBoundingClientRect(),
      }));
      const out: string[] = [];
      for (let x = 2; x < innerWidth; x += 9)
        for (let y = 2; y < innerHeight; y += 9) {
          const edge =
            boxes.some(
              ({ r }) =>
                (Math.abs(x - r.left) < 1.5 || Math.abs(x - r.right) < 1.5) &&
                y > r.top - 1.5 &&
                y < r.bottom + 1.5,
            ) ||
            boxes.some(
              ({ r }) =>
                (Math.abs(y - r.top) < 1.5 || Math.abs(y - r.bottom) < 1.5) &&
                x > r.left - 1.5 &&
                x < r.right + 1.5,
            );
          const under = boxes
            .filter(({ r }) => x > r.left && x < r.right && y > r.top && y < r.bottom)
            .toSorted((a, b) => a.r.width * a.r.height - b.r.width * b.r.height);
          const hit = document.elementFromPoint(x, y);
          const smallest = under[0];
          if (edge || smallest === undefined || hit === null || !hit.classList.contains('hotspot'))
            continue;
          const ids = under
            .filter(
              ({ r }) => Math.abs(r.width * r.height - smallest.r.width * smallest.r.height) < 1,
            )
            .map(({ node }) => node.getAttribute('data-id'));
          if (!ids.includes(hit.getAttribute('data-id')))
            out.push(
              `${String(x)},${String(y)}: ${hit.getAttribute('data-id') ?? ''} for ${smallest.node.getAttribute('data-id') ?? ''}`,
            );
        }
      return out;
    });
    expect(wrong).toEqual([]);
  });

  test('after the table is dragged, a tap on a box still opens it', async () => {
    const table = await page.locator('.plate').boundingBox();
    expect(table).not.toBeNull();
    const t = table ?? { x: 0, y: 0, width: 0, height: 0 };
    await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2);
    await page.mouse.down();
    await page.mouse.move(t.x + t.width / 2 + 40, t.y + t.height / 2 + 10, { steps: 4 });
    await page.mouse.up();
    await page.locator('.table-tools .ctl', { hasText: 'Whole chart' }).tap();
    const point = await page
      .locator('.hotspot[data-id="ten-kingdoms"]')
      .nth(1)
      .evaluate((node) => {
        const r = node.getBoundingClientRect();
        return { x: r.x + r.width * 0.75, y: r.y + r.height / 2 };
      });
    await page.touchscreen.tap(point.x, point.y);
    await page.waitForFunction(
      () => (new URL(location.href).searchParams.get('at') ?? '') !== '',
      undefined,
      {
        timeout: 3000,
      },
    );
  });
});

/** The story's station on screen, as its root names it. */
const storyAt = (page: Page) =>
  page.evaluate(() => document.querySelector('.story')?.getAttribute('data-station') ?? '');

/** Waits for two frames, then for the story's words to stop scrolling. */
const scrollSettled = (page: Page) =>
  page.evaluate(
    () =>
      new Promise((done) => {
        const el = document.querySelector('.story-text');
        let last = -1;
        let still = 0;
        const look = () => {
          const top = el?.scrollTop ?? 0;
          still = top === last ? still + 1 : 0;
          last = top;
          if (still >= 3) done(top);
          else requestAnimationFrame(look);
        };
        requestAnimationFrame(look);
      }),
  );

const STORY_ORDER = ['title', ...story.map((chapter) => chapter.id), 'to-come'];

describe.each([
  { width: 390, height: 844, scheme: 'light' as const },
  { width: 1440, height: 900, scheme: 'dark' as const },
])('the story at $width by $height', (size) => {
  let context: BrowserContext;
  let page: Page;
  const errors: string[] = [];
  const seen: string[] = [];

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      colorScheme: size.scheme,
      reducedMotion: 'reduce',
      hasTouch: true,
    });
    page = await context.newPage();
    await watchWheel(page);
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story[data-station="title"]').waitFor({ timeout: 3000 });
    await settled(page);
    seen.push(await storyAt(page));
  });

  afterAll(async () => {
    await context.close();
  });

  test('opens on the story at its title, the chart beside the words or a strip above them', async () => {
    expect(await page.locator('.chart').count()).toBe(0);
    expect(await page.locator('.story').getAttribute('data-layout')).toBe(
      size.width >= 1024 ? 'beside' : 'strip',
    );
    expect(await page.locator('.story').getAttribute('data-off-axis')).toBe('yes');
    expect(seen).toEqual(['title']);
  });

  for (const next of STORY_ORDER.slice(1))
    test(`scrolling down from where the reader is reaches ${next} next`, async () => {
      const box = await page.locator('.story-text').boundingBox();
      const b = box ?? { x: 0, y: 0, width: 0, height: 0 };
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      for (let turn = 0; turn < 12 && (await storyAt(page)) === seen.at(-1); turn += 1) {
        await wheelRested(page);
        await page.mouse.wheel(0, Math.round(b.height * 0.6));
        await scrollSettled(page);
      }
      seen.push(await storyAt(page));
      expect(seen.at(-1)).toBe(next);
      expect(
        await page.evaluate(() => new URL(location.href).searchParams.get('chapter') ?? ''),
      ).toBe(next);
      if (next === 'to-come')
        expect(await page.locator('.story-to-come .procession').isVisible()).toBe(true);
    });

  test('the stations came in the story order, every one, ending at the events to come', () => {
    expect(seen).toEqual(STORY_ORDER);
    expect(errors).toEqual([]);
  });

  test('a link opens its chapter, the year marked and only its lines lit; Back walks the chapters back', async () => {
    await page.goto(`${server.url.href}chart?chapter=decree-457&draw=webgl2`);
    await page.locator('.story[data-station="decree-457"]').waitFor({ timeout: 3000 });
    await settled(page);
    await page.locator('.story-mark[data-shown="yes"]').waitFor({ timeout: 2000 });
    expect(await page.locator('.story-mark-year').textContent()).toBe('457 B.C.');
    const window = await page.locator('.story-window').boundingBox();
    expect(await ink(page, 'scroll', window ?? undefined)).toBeGreaterThan(0.005);
    await page.keyboard.press('ArrowDown');
    await page.locator('.story[data-station="rome"]').waitFor({ timeout: 2000 });
    await page.goBack();
    await page.locator('.story[data-station="decree-457"]').waitFor({ timeout: 2000 });
    const top = await page.evaluate(() => {
      const section = document.querySelector('.chapter[data-station="decree-457"]');
      const text = document.querySelector('.story-text');
      if (section === null || text === null) return 99;
      return section.getBoundingClientRect().top - text.getBoundingClientRect().top;
    });
    expect(Math.abs(top)).toBeLessThan(4);
  });

  test('no word of a chapter lies on a name on the chart', async () => {
    for (const id of ['creation', 'decree-457', 'seventh-month-1844']) {
      await page.goto(`${server.url.href}chart?chapter=${id}&draw=webgl2`);
      await page.locator(`.story[data-station="${id}"]`).waitFor({ timeout: 3000 });
      await settled(page);
      const hits = await page.evaluate(() => {
        const words = document.querySelector('.story-words')?.getBoundingClientRect();
        const window = document.querySelector('.story-window')?.getBoundingClientRect();
        if (words === undefined || window === undefined) return ['no layout'];
        return [...document.querySelectorAll('.stage-labels .lbl')].flatMap((label) => {
          const r = label.getBoundingClientRect();
          const left = Math.max(r.left, window.left);
          const right = Math.min(r.right, window.right);
          const top = Math.max(r.top, window.top);
          const bottom = Math.min(r.bottom, window.bottom);
          if (right <= left || bottom <= top || getComputedStyle(label).opacity === '0') return [];
          const over =
            left < words.right && words.left < right && top < words.bottom && words.top < bottom;
          return over ? [label.textContent ?? ''] : [];
        });
      });
      expect(hits).toEqual([]);
      const turned = await page.evaluate(
        () =>
          [...document.querySelectorAll('.story-words *')].filter((el) => {
            const t = getComputedStyle(el).transform;
            return t !== 'none' && !/^matrix\(1, 0, 0, 1,/.test(t);
          }).length,
      );
      expect(turned).toBe(0);
    }
  });

  test('every sentence, quotation and Scripture is in its chapter, and nothing else but the page words', async () => {
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story').waitFor({ timeout: 3000 });
    const held = [
      ...story.flatMap((chapter) => [
        chapter.title,
        ...Option.toArray(yearsOf(chapter)),
        ...chapter.lines.flatMap((line) => [
          line.text,
          ...line.quotes.flatMap((quote) => [quote.text, quote.ref, quote.by]),
          ...line.scriptures.flatMap((scripture) => [scripture.text, scripture.ref]),
        ]),
      ]),
      ...works.flatMap((work) => Option.toArray(Option.fromUndefinedOr(work.year)).map(String)),
      ...Object.values(NAV),
    ];
    await page.evaluate(() => {
      for (const proof of document.querySelectorAll<HTMLDetailsElement>('.chapter details'))
        proof.open = true;
    });
    await page.waitForFunction(
      (proved) => document.querySelectorAll('.proofs[aria-busy="false"]').length === proved,
      story
        .flatMap((chapter) => chapter.lines)
        .filter((line) => line.quotes.length + line.scriptures.length > 0).length,
    );
    const shown = await page.evaluate(() => {
      const texts: string[] = [];
      for (const section of document.querySelectorAll('.chapter')) {
        const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node !== null; node = walk.nextNode()) {
          const text = (node.textContent ?? '').trim();
          if (text !== '') texts.push(text);
        }
      }
      return texts;
    });
    const allowed = new Set(held);
    expect(shown.filter((text) => !allowed.has(text))).toEqual([]);
    const present = new Set(shown);
    const wanted = story.flatMap((chapter) =>
      chapter.lines.flatMap((line) => [
        line.text,
        ...line.quotes.map((quote) => quote.text),
        ...line.scriptures.map((scripture) => scripture.text),
      ]),
    );
    expect(wanted.filter((text) => !present.has(text))).toEqual([]);
  });

  test('a proof opens with one tap and shows its words', async () => {
    await page.goto(`${server.url.href}chart?chapter=decree-457&draw=webgl2`);
    await page.locator('.story[data-station="decree-457"]').waitFor({ timeout: 3000 });
    const tap = page.locator('.chapter[data-station="decree-457"] .proof-tap').first();
    await tap.tap();
    const proof = page.locator('.chapter[data-station="decree-457"] details[open]').first();
    await proof.locator('blockquote').first().waitFor({ state: 'visible', timeout: 2000 });
    expect(await proof.locator('.proof-scripture .ref').first().textContent()).toBe('Daniel 8:14');
  });

  test('the reading measure is 45 to 75 letters a line, and nothing moves under reduced motion', async () => {
    await page.goto(`${server.url.href}chart?chapter=creation&draw=webgl2`);
    await page.locator('.story[data-station="creation"]').waitFor({ timeout: 3000 });
    await page.keyboard.press('ArrowDown');
    await page.locator('.story[data-station="fall-and-promise"]').waitFor({ timeout: 2000 });
    expect(
      await page.evaluate(() =>
        document.getAnimations().map((each) => {
          const target = each.effect instanceof KeyframeEffect ? each.effect.target : null;
          return `${target?.className ?? ''} ${each instanceof CSSAnimation ? each.animationName : ''}${each instanceof CSSTransition ? each.transitionProperty : ''}`;
        }),
      ),
    ).toEqual([]);
    const measures = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.said-text')].flatMap((p) => {
        const line = Number.parseFloat(getComputedStyle(p).lineHeight);
        const lines = Math.round(p.getBoundingClientRect().height / line);
        if (lines < 3) return [];
        return [(p.textContent ?? '').length / (lines - 0.5)];
      }),
    );
    expect(measures.length).toBeGreaterThan(0);
    const mean = measures.reduce((a, b) => a + b, 0) / measures.length;
    if (size.width >= 1024) {
      expect(mean).toBeGreaterThanOrEqual(45);
      expect(mean).toBeLessThanOrEqual(75);
    }
  });

  test('the contents list every chapter with its years, those before the earth marked, and go to one', async () => {
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story').waitFor({ timeout: 3000 });
    await page.locator('.story-head .ctl', { hasText: 'Contents' }).tap();
    const items = page.locator('.contents .index-item');
    expect(
      await items.evaluateAll((els) => els.map((el) => el.getAttribute('data-station'))),
    ).toEqual(STORY_ORDER.slice(1));
    const before = await page
      .locator('.contents .index-item[data-before="yes"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-station')));
    expect(before).toEqual(
      story.filter((chapter) => chapter.at === undefined).map((chapter) => chapter.id),
    );
    await page.locator('.contents .index-item[data-station="papacy-538"]').tap();
    await page.locator('.story[data-station="papacy-538"]').waitFor({ timeout: 2000 });
    expect(await page.locator('.contents').count()).toBe(0);
  });

  test('Explore the chart opens the free chart with the chapter lit, and Story returns to the same chapter', async () => {
    await page.goto(`${server.url.href}chart?chapter=seven-times&draw=webgl2`);
    await page.locator('.story[data-station="seven-times"]').waitFor({ timeout: 3000 });
    await page.locator('.story-explore').tap();
    await page.locator('.chart[data-mode="Exploring"]').waitFor({ timeout: 3000 });
    expect(await page.locator('.chart').getAttribute('data-view')).toBe('scroll');
    expect(await page.evaluate(() => new URL(location.href).searchParams.get('chapter'))).toBe(
      'seven-times',
    );
    await page.locator('.masthead .story-back').tap();
    await page.locator('.story[data-station="seven-times"]').waitFor({ timeout: 3000 });
    await page.locator('.story-explore').tap();
    await page.locator('.chart[data-mode="Exploring"]').waitFor({ timeout: 3000 });
    await page.goBack();
    await page.locator('.story[data-station="seven-times"]').waitFor({ timeout: 3000 });
    expect(errors).toEqual([]);
  });
});

/** Notes on the page when the wheel last turned, so a case can wait for the gesture to rest. */
const watchWheel = (page: Page) =>
  page.addInitScript(() => {
    addEventListener(
      'wheel',
      (event) => {
        (window as unknown as { __wheelAt: number }).__wheelAt = event.timeStamp;
      },
      { capture: true, passive: true },
    );
  });

/** Waits until the wheel has rested long enough that its next notch starts a new gesture. */
const wheelRested = (page: Page) =>
  page.waitForFunction(
    (rest) =>
      performance.now() - ((window as unknown as { __wheelAt?: number }).__wheelAt ?? -1e9) > rest,
    GESTURE_REST + 20,
  );

/** Where the story's words rest: the station on screen, and whether the scroll rests inside one chapter's reach. */
const storyRest = (page: Page) =>
  page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('.story-text');
    if (el === null) return { at: -1, rests: false, top: 0 };
    const sections = [...el.querySelectorAll<HTMLElement>('.story-station')];
    const name = document.querySelector('.story')?.getAttribute('data-station') ?? '';
    const top = el.scrollTop;
    const rests = sections.some(
      (section) =>
        top >= section.offsetTop - 1 &&
        top <=
          Math.max(section.offsetTop, section.offsetTop + section.offsetHeight - el.clientHeight) +
            1,
    );
    return {
      at: sections.findIndex((section) => section.getAttribute('data-station') === name),
      rests,
      top,
    };
  });

/** Whether the story's current chapter is taller than its window, and how far down it may still read. */
const roomBelow = (page: Page) =>
  page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('.story-text');
    const name = document.querySelector('.story')?.getAttribute('data-station') ?? '';
    const section = el?.querySelector<HTMLElement>(`.story-station[data-station="${name}"]`);
    if (el === null || el === undefined || section === null || section === undefined) return 0;
    return section.offsetTop + section.offsetHeight - el.clientHeight - el.scrollTop;
  });

describe.each([
  { distance: 150, speed: 3000 },
  { distance: 400, speed: 6000 },
  { distance: 700, speed: 9000 },
])('a flick of $distance px at $speed px/s on a phone', (flick) => {
  test('turns at most one chapter, from the words or the chart, and never leaves the words between two', async () => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story[data-station="title"]').waitFor({ timeout: 3000 });
    const cdp = await context.newCDPSession(page);
    const steps: string[] = [];
    let before = await storyRest(page);
    for (const y of [700, 200, 700, 200]) {
      const room = await roomBelow(page);
      await cdp.send('Input.synthesizeScrollGesture', {
        x: 195,
        y,
        yDistance: -flick.distance,
        speed: flick.speed,
        gestureSourceType: 'touch',
        preventFling: false,
      });
      await scrollSettled(page);
      const after = await storyRest(page);
      const turned = after.at - before.at;
      if (!after.rests || turned < 0 || turned > 1 || (turned === 0 && room < 2))
        steps.push(
          `${String(before.at)}→${String(after.at)} rests ${String(after.rests)} room ${String(Math.round(room))}`,
        );
      before = after;
    }
    expect(steps).toEqual([]);
    expect(before.at).toBeGreaterThanOrEqual(2);
    await context.close();
  });
});

describe.each([
  { over: 'words', x: 1100 },
  { over: 'chart', x: 360 },
])('one wheel notch at 1440 over the $over', (where) => {
  test('turns one chapter, or reads on through a chapter taller than the window', async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await watchWheel(page);
    await page.goto(`${server.url.href}chart?draw=webgl2`);
    await page.locator('.story[data-station="title"]').waitFor({ timeout: 3000 });
    await page.mouse.move(where.x, 500);
    const steps: string[] = [];
    let before = await storyRest(page);
    for (const _notch of Array.from({ length: 4 })) {
      const room = await roomBelow(page);
      await page.mouse.wheel(0, 100);
      await scrollSettled(page);
      await wheelRested(page);
      const after = await storyRest(page);
      const turned = after.at === before.at + 1;
      const read = after.at === before.at && room >= 2 && after.top > before.top;
      if (!after.rests || !(turned || read))
        steps.push(
          `${String(before.at)}@${String(before.top)}→${String(after.at)}@${String(after.top)} room ${String(Math.round(room))}`,
        );
      before = after;
    }
    expect(steps).toEqual([]);
    await context.close();
  });
});

test('a chapter taller than the phone reads through by the wheel before the next turns', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await watchWheel(page);
  await page.goto(`${server.url.href}chart?draw=webgl2`);
  await page.locator('.story[data-station="title"]').waitFor({ timeout: 3000 });
  const tall = await page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('.story-text');
    const section = [...(el?.querySelectorAll<HTMLElement>('.story-station.chapter') ?? [])].find(
      (each) => each.offsetHeight > (el?.clientHeight ?? 0) + 200,
    );
    return section?.getAttribute('data-station') ?? '';
  });
  expect(tall).not.toBe('');
  await page.goto(`${server.url.href}chart?chapter=${tall}&draw=webgl2`);
  await page.locator(`.story[data-station="${tall}"]`).waitFor({ timeout: 3000 });
  const box = await page.locator('.story-text').boundingBox();
  await page.mouse.move((box?.x ?? 0) + 100, (box?.y ?? 0) + 100);
  const start = await storyRest(page);
  await page.mouse.wheel(0, 100);
  await scrollSettled(page);
  const read = await storyRest(page);
  expect(read.at).toBe(start.at);
  expect(read.top).toBeGreaterThan(start.top);
  for (let turn = 0; turn < 40 && (await roomBelow(page)) > 1; turn += 1) {
    await page.mouse.wheel(0, 200);
    await scrollSettled(page);
    await wheelRested(page);
  }
  expect((await storyRest(page)).at).toBe(start.at);
  await wheelRested(page);
  await page.mouse.wheel(0, 100);
  await scrollSettled(page);
  expect((await storyRest(page)).at).toBe(start.at + 1);
  await context.close();
});

interface Edges {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

/** The masthead as drawn: its box, its title's frame, words and controls, each with the boxes of its shown letters. */
const mastheadOf = (page: Page) =>
  page.evaluate(() => {
    const edges = (r: DOMRect) => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
    const box = (selector: string) =>
      edges(document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect());
    const letters = (el: Element) => {
      const out: ReturnType<typeof edges>[] = [];
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node !== null; node = walk.nextNode()) {
        const shown =
          (node.textContent ?? '').trim() !== '' &&
          node.parentElement !== null &&
          getComputedStyle(node.parentElement).display !== 'none';
        const range = document.createRange();
        range.selectNodeContents(node);
        if (shown) out.push(...[...range.getClientRects()].filter((r) => r.width > 0).map(edges));
      }
      return out;
    };
    const parts = [
      ...document.querySelectorAll('.masthead .title-q, .masthead .controls button'),
    ].map((el) => ({
      name: (el.textContent ?? '').trim() || (el.getAttribute('aria-label') ?? ''),
      box: edges(el.getBoundingClientRect()),
      letters: letters(el),
    }));
    const q = document.querySelector('.masthead .title-q');
    return {
      head: box('.masthead'),
      title: box('.masthead .title'),
      nav: box('.masthead .controls'),
      parts,
      mark: q === null ? '' : getComputedStyle(q, '::before').content,
    };
  });

/** Every way a part of the masthead is not shown whole: its letters past its box, on two rows, or the part past the masthead. */
const cutsOf = (part: { name: string; box: Edges; letters: ReadonlyArray<Edges> }, head: Edges) => [
  ...part.letters
    .filter((r) => r.left < part.box.left - 1 || r.right > part.box.right + 1)
    .slice(0, 1)
    .map(() => `${part.name} spills its box`),
  ...[part.name]
    .filter(() => new Set(part.letters.map((r) => Math.round(r.top / 6))).size > 1)
    .map((name) => `${name} wraps`),
  ...[part.name]
    .filter(
      () =>
        part.box.left < head.left ||
        part.box.right > head.right ||
        part.box.top < head.top ||
        part.box.bottom > head.bottom,
    )
    .map((name) => `${name} stands outside the masthead`),
];

describe.each([360, 390, 768, 1024, 1440])('the masthead at %p wide', (width) => {
  test.each(['?view=scroll', '?view=scroll&step=2'])(
    'shows the way back to the story and every control whole, %p',
    async (query) => {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.goto(`${server.url.href}chart${query}&draw=2d`);
      await page.locator('.masthead .story-back').waitFor({ timeout: 3000 });
      await page.evaluate(() => document.fonts.ready);
      const mast = await mastheadOf(page);
      const words = mast.parts.find((part) => part.name.startsWith('How long'));
      const cut = [
        ...mast.parts.flatMap((part) => cutsOf(part, mast.head)),
        ...[words]
          .filter(
            (part) =>
              part === undefined ||
              part.box.right > mast.title.right ||
              part.box.left < mast.title.left,
          )
          .map(() => 'the title runs out of its frame'),
        ...['the title runs under the controls'].filter(() => mast.title.right > mast.nav.left),
        ...['the way back has lost its mark'].filter(() => !mast.mark.includes('\u2039')),
      ];
      expect(cut).toEqual([]);
      await page.close();
    },
  );
});

/** What the ground's ornaments stand on: ink the stage drew, or a name it shows. */
const groundClash = (page: Page) =>
  page.evaluate(() => {
    const chart = (window as unknown as { __chart1844: Chart }).__chart1844;
    const ground = chart.ground?.() ?? { placed: [], rhumbs: [] };
    const host = document.querySelector('.stage-ground')?.parentElement?.getBoundingClientRect();
    const canvas = document.querySelector<HTMLCanvasElement>('.stage-ink canvas');
    const context = canvas?.getContext('2d');
    if (host === undefined || canvas === null || context === null || context === undefined)
      return { placed: 0, clash: ['no stage'] };
    const k = canvas.width / Math.max(1, canvas.clientWidth);
    const inked = (x0: number, y0: number, x1: number, y1: number) => {
      const w = Math.max(1, Math.round((x1 - x0) * k));
      const h = Math.max(1, Math.round((y1 - y0) * k));
      const data = context.getImageData(Math.round(x0 * k), Math.round(y0 * k), w, h).data;
      for (let i = 3; i < data.length; i += 4) if ((data[i] ?? 0) > 24) return true;
      return false;
    };
    const names = [...document.querySelectorAll<HTMLElement>('.stage-labels .lbl')]
      .filter((node) => getComputedStyle(node).opacity !== '0')
      .map((node) => {
        const r = node.getBoundingClientRect();
        return {
          text: (node.textContent ?? '').slice(0, 24),
          x0: r.left - host.left,
          y0: r.top - host.top,
          x1: r.right - host.left,
          y1: r.bottom - host.top,
        };
      });
    const meets = (a: { x0: number; y0: number; x1: number; y1: number }, b: typeof a) =>
      a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
    const clash: string[] = [];
    for (const { kind, box } of ground.placed) {
      if (inked(box.x0, box.y0, box.x1, box.y1)) clash.push(`${kind} on ink`);
      for (const name of names.filter((each) => meets(each, box)))
        clash.push(`${kind} on "${name.text}"`);
    }
    for (const line of ground.rhumbs) {
      const length = Math.hypot(line.x2 - line.x1, line.y2 - line.y1);
      for (let d = 0; d <= length; d += 3) {
        const x = line.x1 + ((line.x2 - line.x1) * d) / length;
        const y = line.y1 + ((line.y2 - line.y1) * d) / length;
        const dot = { x0: x - 1, y0: y - 1, x1: x + 1, y1: y + 1 };
        if (inked(dot.x0, dot.y0, dot.x1, dot.y1) || names.some((name) => meets(name, dot))) {
          clash.push('a rhumb line on the drawing');
          break;
        }
      }
    }
    return { placed: ground.placed.length, clash };
  });

describe.each([
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
])('the ground at $width by $height', (size) => {
  test.each([
    ['scroll', 'light'],
    ['scroll', 'dark'],
    ['plumb', 'light'],
    ['plumb', 'dark'],
  ] as const)('yields to the drawing in the %p view, %p', async (view, scheme) => {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      colorScheme: scheme,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?view=${view}&draw=2d`);
    await page.locator('.chart').waitFor({ timeout: 3000 });
    await settled(page);
    const { placed, clash } = await groundClash(page);
    expect(clash).toEqual([]);
    if (size.width >= 768) expect(placed).toBeGreaterThan(0);
    await context.close();
  });
});

describe.each([
  { width: 390, height: 844, draw: '2d' },
  { width: 1440, height: 900, draw: 'webgpu' },
] as const)('a link to a step at $width wide, $draw', (size) => {
  test('the tour follows the scroll that stops it on its way', async () => {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      reducedMotion: 'no-preference',
    });
    const page = await context.newPage();
    await page.goto(`${server.url.href}chart?step=8&draw=${size.draw}`);
    await page.waitForFunction(() => (document.querySelector('.scroller')?.scrollTop ?? 0) > 0);
    const to = journey.stations[5];
    expect(to).toBeDefined();
    await page.evaluate(
      (at) => {
        const el = document.querySelector('.scroller');
        if (el !== null) el.scrollTop = at * el.clientHeight;
      },
      (to?.at ?? 0) + 0.001,
    );
    await page.locator(`.chart[data-at="${to?.id ?? ''}"]`).waitFor({ timeout: 3000 });
    await page.waitForFunction(() => new URL(location.href).searchParams.get('step') === '5');
    await context.close();
  });
});

describe('the ground on the tour at 390 by 844', () => {
  test.each(journey.stations.map((_station, step) => step).slice(1))(
    'yields to the drawing at step %p',
    async (step) => {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        colorScheme: 'dark',
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(`${server.url.href}chart?step=${String(step)}&draw=2d`);
      await page.locator('.chart').waitFor({ timeout: 3000 });
      await settled(page);
      expect((await groundClash(page)).clash).toEqual([]);
      await context.close();
    },
  );
});

interface Shown {
  readonly id: string;
  readonly text: string;
  readonly line: boolean;
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

/** The names the stage shows, in its own pixels, and where the chart draws the start of each line they name. */
const namesOf = (page: Page, starts: Record<string, number>) =>
  page.evaluate((starts) => {
    const chart = (window as unknown as { __chart1844: Chart }).__chart1844;
    const host =
      document.querySelector('.stage-ground')?.parentElement?.getBoundingClientRect() ??
      new DOMRect();
    const shown = [...document.querySelectorAll<HTMLElement>('.stage-labels .lbl')]
      .filter((node) => getComputedStyle(node).opacity !== '0')
      .map((node) => {
        const r = node.getBoundingClientRect();
        return {
          id: node.dataset['id'] ?? '',
          text: (node.textContent ?? '').slice(0, 20),
          line: node.classList.contains('lbl-line'),
          x0: r.left - host.left,
          y0: r.top - host.top,
          x1: r.right - host.left,
          y1: r.bottom - host.top,
        };
      });
    const at = Object.fromEntries(
      shown.flatMap((name) =>
        name.id in starts && chart.at !== undefined
          ? [[name.id, chart.at(starts[name.id] ?? 0, name.id)]]
          : [],
      ),
    );
    return { shown, at };
  }, starts);

/** Where a name stands from its line's start across: from it, or ending at it, else how far off. */
const offAcross = (name: Shown, start: { x: number }) => {
  const from = Math.abs(name.x0 - start.x) <= 10;
  const ending = name.x1 <= start.x + 1 && name.x1 >= start.x - 10;
  const off = Math.round(Math.min(Math.abs(name.x0 - start.x), Math.abs(name.x1 - start.x)));
  return [`"${name.text}" stands ${String(off)} px from its start`].filter(() => !from && !ending);
};

/** Whether a name stands over its line's start in the plumb lines, with no other name between. */
const offDown = (name: Shown, start: { x: number; y: number }, shown: ReadonlyArray<Shown>) => [
  ...[`"${name.text}" is not over its start`].filter(
    () => Math.abs(name.x0 - start.x) > 6 || name.y1 > start.y + 1,
  ),
  ...shown
    .filter(
      (other) =>
        other !== name &&
        other.x0 < name.x0 + 4 &&
        other.x1 > name.x0 &&
        other.y0 < start.y &&
        other.y1 > name.y1,
    )
    .map((other) => `"${other.text}" stands between "${name.text}" and its start`),
];

describe.each([
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
])('the names at $width by $height', (size) => {
  test.each(['scroll', 'plumb'] as const)(
    "each stands at its own line's start in the %p view, nothing between",
    async (view) => {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(`${server.url.href}chart?view=${view}&draw=2d`);
      await page.locator('.chart').waitFor({ timeout: 3000 });
      await settled(page);
      const starts = Object.fromEntries(
        entries.flatMap((entry) =>
          entry.kind === 'period' && entry.span._tag === 'Some'
            ? [[entry.id, entry.span.value.start]]
            : [],
        ),
      );
      const { shown, at } = await namesOf(page, starts);
      const astray = shown
        .filter((name) => name.line && name.id in at)
        .flatMap((name) => {
          const start = at[name.id] ?? { x: 0, y: 0 };
          if (view === 'scroll') return offAcross(name, start);
          return offDown(name, start, shown);
        });
      expect(shown.some((name) => name.line)).toBe(true);
      expect(astray).toEqual([]);
      await context.close();
    },
  );
});

/** A work two records cite, each with a paragraph of its own, and what the page should show of the first. */
const SHARED = { work: 'trmc', first: '2300-snow', second: '6000-snow' } as const;
const first = Option.getOrThrow(entryById(SHARED.first));
const cited = Option.getOrThrow(
  Option.fromUndefinedOr(
    first.cited.find((each) => each.work === SHARED.work && quotesFrom(first, each).length > 0),
  ),
);
const quoted = quotesFrom(first, cited).map((quote) => quote.text);

/** A record's source paragraph on the page, by its refcode. */
const sourceOn = (page: Page, ref: string) =>
  page.locator('.reader .source').filter({ has: page.locator(`.ref:text-is("${ref}")`) });

describe.each(WIDTHS)('a source paragraph at $width wide', (size) => {
  let context: BrowserContext;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: size,
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    await context.route('**/*.jpg', (route) => route.abort());
    const page = await context.newPage();
    await page.goto(address('argument'));
    await page.locator('.reader .argument').waitFor();
    await page.close();
  });

  afterAll(async () => {
    await context.close();
  });

  const arrive = async () => {
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    const asked: string[] = [];
    page.on('request', (request) => {
      const name = new URL(request.url()).pathname.split('/').at(-1) ?? '';
      if (name.endsWith('.txt')) asked.push(name);
    });
    return { page, asked, ofWork: () => asked.filter((n) => n.startsWith(`${SHARED.work}-`)) };
  };
  const address = (depth: string) =>
    `${server.url.href}chart?view=scroll&draw=2d&at=${SHARED.first}&depth=${depth}`;

  test('is fetched when first shown, its quotation standing meanwhile, and its work only once', async () => {
    const { page, asked, ofWork } = await arrive();
    const gate = Promise.withResolvers<void>();
    await page.route(`**/${SHARED.work}-*.txt`, async (route) => {
      await gate.promise;
      await route.continue();
    });
    await page.goto(address('argument'));
    await page.locator('.reader .argument').waitFor();
    expect(asked).toEqual([]);

    await page.locator('.reader .depth[data-depth=source]').tap();
    const source = sourceOn(page, cited.ref);
    await source.and(page.locator('[data-state=loading]')).waitFor();
    expect(await source.locator('blockquote').allTextContents()).toEqual(quoted);
    expect(await source.locator('.source-note').textContent()).toContain('Fetching');

    gate.resolve();
    await source.and(page.locator('[data-state=loaded]')).waitFor();
    expect((await source.locator('p').innerText()).replace(/\s+/g, ' ')).toBe(committed(cited));
    expect(ofWork().length).toBe(1);

    await page.locator('.reader .close').tap();
    await fromIndex(page, SHARED.second, 'tap');
    await page.locator('.reader .depth[data-depth=source]').tap();
    const others = Option.getOrThrow(entryById(SHARED.second)).cited.filter(
      (each) => each.work === SHARED.work && !first.cited.some((own) => own.ref === each.ref),
    );
    expect(others.length).toBeGreaterThan(0);
    for (const other of others) {
      const next = sourceOn(page, other.ref);
      await next.and(page.locator('[data-state=loaded]')).waitFor();
      expect((await next.locator('p').innerText()).replace(/\s+/g, ' ')).toBe(committed(other));
    }
    expect(ofWork().length).toBe(1);
    await page.close();
  });

  test('that does not arrive says so beside its quotation, and comes on another try', async () => {
    const { page, ofWork } = await arrive();
    await page.route(`**/${SHARED.work}-*.txt`, (route) => route.abort());
    await page.goto(address('source'));
    const source = sourceOn(page, cited.ref);
    await source.and(page.locator('[data-state=failed]')).waitFor();
    expect(await source.locator('blockquote').allTextContents()).toEqual(quoted);
    expect(await source.locator('.source-note').textContent()).toContain('did not load');
    expect(ofWork().length).toBe(1);

    await page.unroute(`**/${SHARED.work}-*.txt`);
    await source.getByRole('button', { name: 'Try again' }).tap();
    await source.and(page.locator('[data-state=loaded]')).waitFor();
    expect((await source.locator('p').innerText()).replace(/\s+/g, ' ')).toBe(committed(cited));
    expect(await source.evaluate((node) => document.activeElement === node)).toBe(true);
    expect(ofWork().length).toBe(2);
    await page.close();
  });

  test('is announced from one region that stands before the fetch: coming, arrived, not arrived', async () => {
    const { page } = await arrive();
    let gate = Promise.withResolvers<'continue' | 'abort'>();
    await page.route('**/*.txt', async (route) => route[await gate.promise]());
    await page.goto(address('argument'));
    await page.locator('.reader .argument').waitFor();
    await page.locator('.reader .close').tap();
    await page.locator('.reader').waitFor({ state: 'hidden' });
    await fromIndex(page, SHARED.first, 'tap');
    const region = page.locator('.reader [role=status]');
    await region.waitFor({ state: 'attached', timeout: 2000 });
    expect(await region.textContent()).toBe('');
    await region.evaluate((node) => {
      const said: string[] = [];
      Object.assign(window, { said, region: node });
      new MutationObserver(() => said.push(node.textContent ?? '')).observe(node, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });
    const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said);
    const says = (words: string) =>
      page.waitForFunction(
        (wanted) => document.querySelector('.reader [role=status]')?.textContent?.includes(wanted),
        words,
      );

    await page.locator('.reader .depth[data-depth=source]').tap();
    await says('Fetching');
    gate.resolve('abort');
    await says('did not load');
    expect(await said()).toEqual([
      'Fetching the source paragraphs.',
      `${String(first.cited.length)} of ${String(first.cited.length)} source paragraphs did not load.`,
    ]);

    gate = Promise.withResolvers();
    await page.locator('.reader .source-again').first().tap();
    await says('Fetching');
    gate.resolve('continue');
    await says('have loaded');
    expect((await said()).slice(2)).toEqual([
      'Fetching the source paragraphs.',
      'The source paragraphs have loaded.',
    ]);
    expect(await region.count()).toBe(1);
    expect(
      await region.evaluate((node) => (window as unknown as { region: Element }).region === node),
    ).toBe(true);
    await page.close();
  });

  test('blocked with every other, comes with them all on one press of Try again', async () => {
    const { page } = await arrive();
    await page.route('**/*.txt', (route) => route.abort());
    await page.goto(address('source'));
    const failed = page.locator('.reader .source[data-state=failed]');
    await failed.nth(first.cited.length - 1).waitFor();
    await page.unroute('**/*.txt');
    await failed.nth(2).getByRole('button', { name: 'Try again' }).tap();
    await readsItsSources(page, SHARED.first);
    await page.close();
  });

  test.each(
    [3, first.cited.length - 1].flatMap((place) => [
      { place, forced: 'none', anchoring: "with the browser's own scroll anchoring off" },
      { place, forced: 'auto', anchoring: "with the browser's own scroll anchoring" },
    ]),
  )(
    'arriving above source $place moves nothing being read, $anchoring',
    async ({ place, forced }) => {
      const { page } = await arrive();
      const reading = Option.getOrThrow(Option.fromUndefinedOr(first.cited[place]));
      const gates = new Map(first.cited.map((each) => [each.work, Promise.withResolvers<void>()]));
      await page.route('**/*.txt', async (route) => {
        const name = new URL(route.request().url()).pathname.split('/').at(-1) ?? '';
        const work = [...gates.keys()].find((each) => name.startsWith(`${each}-`)) ?? '';
        await gates.get(work)?.promise;
        await route.continue();
      });
      await page.goto(address('source'));
      if (forced === 'none')
        await page.addStyleTag({ content: '* { overflow-anchor: none !important; }' });
      const source = sourceOn(page, reading.ref);
      await source.and(page.locator('[data-state=loading]')).waitFor();
      const top = () => source.evaluate((node) => node.getBoundingClientRect().top);
      await source.evaluate((node) => {
        const panel = node.closest('.reader-panel');
        if (panel === null) return;
        panel.scrollTop +=
          node.getBoundingClientRect().top - panel.getBoundingClientRect().top - 60;
      });
      await source.evaluate((node) =>
        Promise.all(
          (node.closest('.sources')?.getAnimations() ?? []).map((entrance) => entrance.finished),
        ),
      );
      const before = await top();
      const drift: number[] = [];
      const above = new Set(first.cited.slice(0, place).map((each) => each.work));
      for (const [work, gate] of gates) {
        if (work === reading.work || !above.has(work)) continue;
        gate.resolve();
        const count = first.cited.filter((each) => each.work === work).length;
        await page.waitForFunction(
          ([refs, wanted]) =>
            [...document.querySelectorAll('.reader .source[data-state=loaded] .ref')].filter(
              (ref) => refs.includes(ref.textContent ?? ''),
            ).length === wanted,
          [
            first.cited.filter((each) => each.work === work).map((each) => each.ref),
            count,
          ] as const,
        );
        await page.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        );
        drift.push(Math.abs((await top()) - before));
      }
      expect(drift.length).toBeGreaterThan(1);
      expect(drift.filter((moved) => moved > 2)).toEqual([]);
      await page.close();
    },
  );
});

describe.each(WIDTHS)('the words of a record at $width wide', (size) => {
  let context: BrowserContext;

  beforeAll(async () => {
    context = await browser.newContext({ viewport: size, hasTouch: true, reducedMotion: 'reduce' });
  });

  afterAll(async () => {
    await context.close();
  });

  /** A page whose file of `name` waits for `sent`, and the names of the word files it asks for. */
  const holding = async (name: string) => {
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    const asked: string[] = [];
    page.on('request', (request) => {
      const file = new URL(request.url()).pathname.split('/').at(-1) ?? '';
      if (file.endsWith('.json')) asked.push(file.replace(/-.{8}\.json$/, ''));
    });
    const sent = Promise.withResolvers<void>();
    await page.route(`**/${name}-*.json`, async (route) => {
      await sent.promise;
      await route.continue();
    });
    return { page, asked, sent };
  };

  const at = (query: string) => `${server.url.href}chart?draw=2d&${query}`;

  /** Holds the open record to its name alone until its file is sent, then to its own line. */
  const waitsThenReads = async (page: Page, id: string, sent: PromiseWithResolvers<void>) => {
    const entry = Option.getOrThrow(entryById(id));
    const reader = page.locator('.reader');
    await reader.locator('.reading[aria-busy=true]').waitFor();
    expect(await reader.locator('h2').first().textContent()).toBe(entry.title);
    expect(await reader.locator('.source-note').textContent()).toBe('Fetching the record…');
    expect(await reader.locator('.line').count()).toBe(0);
    sent.resolve();
    await reader.locator('.reading[aria-busy=false] .line').waitFor();
    expect(await reader.locator('.line').textContent()).toBe(entry.line);
    expect(await reader.locator('.source-note').count()).toBe(0);
  };

  const WAYS = {
    'its address': async (page: Page) => {
      await page.goto(at('view=scroll&at=2300-snow'));
      return '2300-snow';
    },
    'a tap on its line': async (page: Page) => {
      await page.goto(at('view=scroll'));
      await page.locator('.chart[data-mode="Exploring"]').waitFor();
      await settled(page);
      await tapWhere(page, page.locator('.stage-labels button[data-id="2300-snow"]').first());
      return '2300-snow';
    },
    'the Index': async (page: Page) => {
      await page.goto(at('view=scroll'));
      await fromIndex(page, '2300-snow', 'tap');
      return '2300-snow';
    },
    'the Index by keyboard': async (page: Page) => {
      await page.goto(at('view=scroll'));
      await fromIndex(page, '2300-snow', 'keyboard');
      return '2300-snow';
    },
  } as const;

  test.each(Object.keys(WAYS) as ReadonlyArray<keyof typeof WAYS>)(
    'opened by %s, waits under its name and then reads',
    async (way) => {
      const { page, sent } = await holding('period');
      await waitsThenReads(page, await WAYS[way](page), sent);
      await page.close();
    },
  );

  test('opened from the story among the events to come, waits and then reads', async () => {
    const { page, asked, sent } = await holding('event');
    await page.goto(at('chapter=to-come'));
    const station = page.locator('.procession .station-btn').first();
    await station.waitFor();
    const id = (await station.getAttribute('data-id')) ?? '';
    expect(asked).toEqual([]);
    await station.tap();
    await waitsThenReads(page, id, sent);
    expect(asked.filter((name) => name.startsWith('event'))).toEqual([`event-${id}`]);
    await page.close();
  });

  test('a question opened from its event, waits and then reads', async () => {
    const { page, sent } = await holding('question');
    await page.goto(at('chapter=to-come'));
    const question = page.locator('.procession .asked-btn').first();
    await question.waitFor();
    const id = (await question.getAttribute('data-id')) ?? '';
    await question.tap();
    await waitsThenReads(page, id, sent);
    await page.close();
  });

  test('a bearing read two ways is shown with both relations', async () => {
    const twice = Option.getOrThrow(
      Option.fromUndefinedOr(
        toCome.find((event) => event.bearings.some((bearing) => bearing.alsoRead)),
      ),
    );
    const { page, sent } = await holding('event');
    sent.resolve();
    await page.goto(at(`view=scroll&at=${twice.id}&depth=argument`));
    const relations = page.locator('.reader .bearings .relation');
    await relations.first().waitFor();
    expect(await relations.allTextContents()).toEqual(
      twice.bearings.map((bearing) =>
        bearing.alsoRead
          ? `${bearing.relation}, or ${bearing.alsoRead.relation}`
          : bearing.relation,
      ),
    );
    await page.close();
  });

  test.each(toCome.filter((event) => event.bearings.length > 0))(
    'every note of $id stands under who says it, and nowhere else',
    async (event) => {
      const page = await context.newPage();
      page.setDefaultTimeout(4500);
      await page.goto(at(`view=scroll&at=${event.id}&depth=argument`));
      await page.locator('.reader .bearings').waitFor();
      const shown = await page.locator('.reader .bearings .note').evaluateAll((notes) =>
        notes.map((note) => {
          const over = note.previousElementSibling;
          return [over?.className, over?.textContent, note.textContent];
        }),
      );
      expect(shown).toEqual([
        ...event.bearings.map((bearing) => ['by', writerSaid(bearing), bearing.note]),
        ...differencesOf(event.id).flatMap(({ says }) =>
          says.map((telling) => ['by', telling.by, telling.note]),
        ),
      ]);
      expect(await page.locator('.reader .bearings .by').count()).toBe(shown.length);
      await page.close();
    },
  );

  test('one side of a difference names the other, and each is fetched when it is opened, and once', async () => {
    const [one, other] = Option.getOrThrow(
      Option.fromUndefinedOr(
        toCome
          .flatMap((event) => event.bearings.map((bearing) => [event.id, bearing.event] as const))
          .find(([from, to]) => differencesOf(from).length > 0 && differencesOf(to).length > 0),
      ),
    );
    const { page, asked, sent } = await holding('event');
    sent.resolve();
    await page.goto(at(`view=scroll&at=${one}&depth=argument`));
    const bearings = page.locator('.reader .bearings');
    await bearings.waitFor();
    expect(asked).toEqual([`event-${one}`]);
    expect(await bearings.textContent()).toContain(Option.getOrThrow(entryById(other)).title);
    const [telling] = differencesOf(one)[0]?.says ?? [];
    expect(await bearings.textContent()).toContain(`${telling?.by ?? '-'}${telling?.note ?? '-'}`);
    await page.locator('.reader .close').tap();
    await fromIndex(page, other, 'tap');
    await page.locator('.reader .line').waitFor();
    expect(await page.locator('.reader .line').textContent()).toBe(
      Option.getOrThrow(entryById(other)).line,
    );
    expect(asked.filter((name) => name.startsWith('event'))).toEqual([
      `event-${one}`,
      `event-${other}`,
    ]);
    await page.close();
  });

  test('back and forward open it again, and its kind is fetched once', async () => {
    const { page, asked, sent } = await holding('period');
    await page.goto(at('view=scroll'));
    await fromIndex(page, '2300-snow', 'tap');
    await page.locator('.reader .reading[aria-busy=true]').waitFor();
    await page.goBack();
    await page.locator('.reader').waitFor({ state: 'hidden' });
    await page.goForward();
    await waitsThenReads(page, '2300-snow', sent);
    await page.locator('.reader .close').tap();
    await fromIndex(page, '6000-snow', 'tap');
    await page.locator('.reader .line').waitFor();
    expect(await page.locator('.reader .line').textContent()).toBe(
      Option.getOrThrow(entryById('6000-snow')).line,
    );
    await page.goBack();
    await page.locator('.reader').waitFor({ state: 'hidden' });
    expect(asked.filter((name) => name === 'period').length).toBe(1);
    await page.close();
  });

  test('refused, says so aloud and in place, and one press of Try again brings it', async () => {
    const { page } = await holding('none');
    await page.route('**/period-*.json', (route) => route.abort());
    await page.goto(at('view=scroll&at=2300-snow'));
    const reader = page.locator('.reader');
    await reader.locator('.source-again').waitFor();
    expect(await reader.locator('.source-note').textContent()).toBe('The record did not load.');
    expect(await reader.locator('h2').first().textContent()).toBe(
      Option.getOrThrow(entryById('2300-snow')).title,
    );
    const says = (words: string) =>
      page.waitForFunction(
        (want) => document.querySelector('.reader .sources-status')?.textContent === want,
        words,
      );
    await says('The record did not load.');
    await page.unroute('**/period-*.json');
    await reader.getByRole('button', { name: 'Try again' }).tap();
    await reader.locator('.line').waitFor();
    await says('The record loaded.');
    expect(
      await page.evaluate(() => document.activeElement?.classList.contains('reading') ?? false),
    ).toBe(true);
    await page.close();
  });

  test.each([
    ['story', 'chapter=decree-457', '.chapter[data-station="decree-457"] .proofs', '.ref'],
    ['journey', 'view=scroll&step=2', '.scene[data-active="yes"]', '.verse, .cite'],
    ['1850', 'view=chart&sheet=1850', '.awaiting-1850', ''],
  ] as const)(
    'the %s file refused says so, and Try again brings it',
    async (name, query, box, words) => {
      const { page } = await holding('none');
      await page.route(`**/${name}-*.json`, (route) => route.abort());
      await page.goto(at(query));
      if (name === 'story')
        await page.locator('.chapter[data-station="decree-457"] .proof-tap').first().tap();
      const place = page.locator(box).first();
      await place.locator('.source-again').first().waitFor();
      expect(await place.locator('.source-note').first().textContent()).toContain('did not load');
      await page.unroute(`**/${name}-*.json`);
      await place.locator('.source-again').first().tap();
      await page.waitForFunction(
        (where) =>
          document.querySelector(where)?.getAttribute('aria-busy') === 'false' &&
          document.querySelector(`${where} .source-again`) === null,
        box,
      );
      if (words !== '') await place.locator(words).first().waitFor({ state: 'attached' });
      await page.close();
    },
  );

  test('the journey file at its last stop, opened by its address, is told of from the margin: coming, not come, not come again, here', async () => {
    const { page } = await holding('none');
    const answers = [500, 500, 200].map((status) => ({
      status,
      sent: Promise.withResolvers<void>(),
    }));
    const waiting = [...answers];
    await page.route('**/journey-*.json', async (route) => {
      const answer = Option.getOrThrow(Option.fromUndefinedOr(waiting.shift()));
      await answer.sent.promise;
      if (answer.status === 200) return route.continue();
      return route.fulfill({ status: answer.status });
    });
    await page.addInitScript(() => {
      const said: string[] = [];
      Object.assign(window, { said });
      new MutationObserver(() => {
        const words = document.querySelector('.end-margin [role=status]')?.textContent ?? '';
        if (words !== '' && words !== said.at(-1)) said.push(words);
      }).observe(document, { childList: true, characterData: true, subtree: true });
    });
    const told = (count: number) =>
      page.waitForFunction(
        (wanted) => (window as unknown as { said: string[] }).said.length === wanted,
        count,
      );
    await page.goto(at(`view=scroll&step=${String(END_STEP)}`));
    const margin = page.locator('.end-margin');
    await margin.waitFor();
    await told(1);
    answers[0]?.sent.resolve();
    await told(2);
    for (const [turn, answer] of answers.slice(1).entries()) {
      await margin.getByRole('button', { name: 'Try again' }).tap();
      await told(3 + turn * 2);
      answer.sent.resolve();
      await told(4 + turn * 2);
    }
    await margin.locator('.cite').first().waitFor({ state: 'attached' });
    const region = margin.getByRole('status');
    expect(await region.count()).toBe(1);
    expect(await page.evaluate(() => (window as unknown as { said: string[] }).said)).toEqual([
      'Fetching the words after 1844.',
      'The words after 1844 did not load.',
      'Fetching the words after 1844.',
      'The words after 1844 did not load.',
      'Fetching the words after 1844.',
      'The words after 1844 loaded.',
    ]);
    await page.close();
  });
});
