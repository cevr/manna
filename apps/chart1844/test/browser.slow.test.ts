/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noNewPromise, effect/noTernary, effect/noNullish, effect/noGlobals -- a browser harness, a host boundary: it serves the built page and drives Chromium one step after another through Playwright's promises, samples a screenshot's pixels with the browser's own decoder, one browser for the file and one page for each setting, as packages/ui's and the hymnal's browser tests do. */

/**
 * The built page in Chromium (Playwright), at a phone's width and a desk's, drawn with WebGPU,
 * WebGL2 and the 2D canvas, in all three views (scroll, plumb lines, the chart), light and dark,
 * with reduced motion on and off. Every setting draws as it was asked and puts ink on its canvas
 * (its pixels sampled), lists every record, opens a line (or a box on the chart) by keyboard and
 * by tap through every depth, turns to another view, throws no page error, and draws nothing past
 * 1844. A browser whose GPU hands out an adapter and draws nothing still gets ink. In four
 * settings every record is opened from the Index by keyboard and by tap; in two the journey is
 * travelled station by station to its stop at 1844 and on to the events to come. The opening is
 * the whole span with every line a target; the wheel and the keys travel time forward and back;
 * past the rule the events to come stand as an order with no years. It needs `bun run build` first, and
 * Playwright's Chromium.
 */

import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'bun:test';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';

import { chartElements } from '../src/data/charts/index.ts';
import { layout } from '../src/page/layout.ts';
import { entries } from '../src/page/records.ts';
import { placesOf, shareOut } from '../src/page/sheet.ts';
import { toCome } from '../src/data/index.ts';
import { journey } from '../src/page/journey.ts';
import { serveDist } from '../scripts/serve.ts';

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
    chromium.launch({ args: [...SAFE, '--use-angle=swiftshader', '--enable-features=Vulkan'] }),
    chromium.launch({ args: [...SAFE] }),
  ]);
});

afterAll(async () => {
  await Promise.all([browser.close(), silent.close()]);
  await server.stop(true);
});

interface Chart {
  readonly kind: string;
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
  await page.goto(`${server.url.href}?view=${setting.view}&draw=${setting.draw}`);
  await page.waitForFunction(
    () => 'still' in ((window as unknown as { __chart1844?: object }).__chart1844 ?? {}),
  );
  await page.locator('.chart[data-mode="Exploring"]').waitFor();
  await settled(page);
  return { context, page, errors };
};

/** Reads the open record through every depth, each chosen by keyboard or by tap, and closes it the same way. */
const readThrough = async (page: Page, id: string, by: 'keyboard' | 'tap') => {
  await page.locator('.reader').waitFor({ state: 'attached', timeout: 2000 });
  expect(await page.evaluate(() => new URL(location.href).searchParams.get('at'))).toBe(id);
  for (const depth of DEPTHS) {
    const toggle = page.locator(`.reader .depth[data-depth=${depth}]`);
    if (by === 'keyboard') {
      await toggle.focus();
      await page.keyboard.press('Enter');
    } else {
      await toggle.tap();
    }
    await page
      .locator(`.reading[data-depth=${depth}]`)
      .waitFor({ state: 'attached', timeout: 2000 });
  }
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

  test.each(['keyboard', 'tap'] as const)(
    'a line on the chart (a box, on the chart view) opens by %s, through every depth',
    async (by) => {
      const target = page
        .locator(setting.view === 'chart' ? '.hotspot[data-chart="1843"]' : '.lbl-line')
        .first();
      const id = (await target.getAttribute('data-id')) ?? '';
      if (by === 'keyboard') {
        await target.focus();
        await page.keyboard.press('Enter');
      } else {
        await target.tap();
      }
      await readThrough(page, id, by);
      await turnTo(page, setting.view);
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

  test.each(entries.map((entry) => [entry.id]))(
    '%s opens from the Index by keyboard and by tap, through every depth',
    async (id) => {
      await fromIndex(page, id, 'keyboard');
      await readThrough(page, id, 'keyboard');
      await fromIndex(page, id, 'tap');
      await readThrough(page, id, 'tap');
    },
  );

  test('throws no page error, and nothing is drawn past 1844', async () => {
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
  });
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
  const placed = layout(entries, { view: size.view, width: size.width, height: size.height });
  const drawn = [...placed.lines.map((line) => line.id), ...placed.bands.map((band) => band.id)];

  test('every line and band opens its record from where the arrival shows it', async () => {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(`${server.url.href}?view=${size.view}&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await settled(page);
    const missed: string[] = [];
    for (const id of drawn) {
      const label = page.locator(`.stage-labels button[data-id="${id}"]`).first();
      await label.waitFor({ state: 'visible', timeout: 3000 });
      await tapWhere(page, label);
      const opened = await page
        .waitForFunction((want) => new URL(location.href).searchParams.get('at') === want, id, {
          timeout: 3000,
        })
        .then(
          () => true,
          () => false,
        );
      if (!opened) missed.push(id);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => new URL(location.href).searchParams.get('at') === null);
      await page.locator('.reader').waitFor({ state: 'hidden', timeout: 3000 });
      await settled(page);
    }
    expect(missed).toEqual([]);
    await context.close();
  });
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
      if (step.some((each) => each.blocks.some((block) => block.kind === 'calc')))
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
    expect(words).not.toMatch(/\d{3,4}|B\.C\.|A\.D\./);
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
    await page.goto(`${server.url.href}?draw=webgl2`);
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

  test('the wheel travels time forward, the year rising, each start announced as it passes', async () => {
    await page.locator('.masthead .ctl', { hasText: 'Travel' }).tap();
    await page.locator('.chart[data-mode="Opening"]').waitFor();
    const box = await page.locator('.stage').boundingBox();
    await page.mouse.move(
      (box?.x ?? 0) + (box?.width ?? 0) / 2,
      (box?.y ?? 0) + (box?.height ?? 0) - 40,
    );
    const seen: number[] = [];
    for (let turn = 0; turn < 12; turn += 1) {
      await page.mouse.wheel(0, 500);
      await page.evaluate(
        () =>
          new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(0)))),
      );
      seen.push(await step());
    }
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
    await page.goto(`${server.url.href}?step=${String(at)}&draw=webgl2`);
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

  test('past the rule, an order: side by side where no order is stated, and the questions with their findings', async () => {
    await page.goto(`${server.url.href}?step=${String(LAST)}&draw=webgl2`);
    await page.locator('.procession').waitFor({ state: 'visible', timeout: 3000 });
    const unordered = page.locator('.procession .row[data-unordered="true"]');
    expect(await unordered.count()).toBeGreaterThan(0);
    const lanes = await unordered
      .first()
      .locator('.lane')
      .evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
        }),
      );
    expect(lanes.length).toBe(2);
    const [left, right] = lanes;
    expect((left?.right ?? 0) <= (right?.left ?? 0)).toBe(true);
    expect((left?.top ?? 0) < (right?.bottom ?? 0) && (right?.top ?? 0) < (left?.bottom ?? 0)).toBe(
      true,
    );
    const shownOrder = await page
      .locator('.procession .station-btn')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-id')));
    expect(shownOrder).toEqual(toCome.toSorted((x, y) => x.order - y.order).map((e) => e.id));
    expect(await unordered.first().locator('.unordered').textContent()).toContain(
      'order not stated',
    );
    for (const [at, id] of [
      ['seven-last-plagues', 'plagues-length'],
      ['second-advent', 'tabernacles-antitype'],
      ['second-advent', 'day-reckoned'],
    ] as const) {
      const asked = page.locator(`.station:has([data-id="${at}"]) .asked-btn[data-id="${id}"]`);
      await asked.tap();
      await page.locator('.reader .findings').waitFor({ state: 'visible', timeout: 2000 });
      const verdicts = await page
        .locator('.reader .findings li')
        .evaluateAll((els) => els.map((el) => el.getAttribute('data-verdict')));
      expect(verdicts.length).toBeGreaterThan(0);
      expect(
        verdicts.every((each) => ['supported', 'contradicted', 'not found'].includes(each ?? '')),
      ).toBe(true);
      await page.locator('.reader .close').tap();
    }
    await nothingPastTheRule(page);
    expect(errors).toEqual([]);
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
      await page.goto(`${server.url.href}?view=${size.view}&step=${String(step)}&draw=webgl2`);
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
    await page.goto(`${server.url.href}?view=${size.from}&step=${String(END_STEP)}`);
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
    await page.goto(`${server.url.href}?view=${size.view}&step=${String(END_STEP)}`);
    await page.locator('.end-margin').waitFor({ state: 'visible', timeout: 3000 });
    await settled(page);
    expect(await inkUnderLabels(page, size.view)).toEqual([]);
  });

  test('after a box on the chart is tapped', async () => {
    await page.goto(`${server.url.href}?view=chart`);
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
    await page.goto(`${server.url.href}?view=chart&draw=webgl2`);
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
    await page.goto(`${server.url.href}?draw=webgl2`);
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
      await page.goto(`${server.url.href}?view=scroll&step=${String(END_STEP)}`);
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
    await page.goto(`${server.url.href}?view=${size.view}&step=${String(END_STEP)}&draw=webgl2`);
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
    await page.goto(`${server.url.href}?view=chart&draw=webgl2`);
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
