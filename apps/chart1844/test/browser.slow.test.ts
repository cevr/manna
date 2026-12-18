/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noNewPromise, effect/noTernary, effect/noNullish, effect/noGlobals -- a browser harness, a host boundary: it serves the built page and drives Chromium one step after another through Playwright's promises, samples a screenshot's pixels with the browser's own decoder, one browser for the file and one page for each setting, as packages/ui's and the hymnal's browser tests do. */

/**
 * The built page in Chromium (Playwright), at a phone's width and a desk's, drawn with WebGPU,
 * WebGL2 and the 2D canvas, in all three views (scroll, plumb lines, the chart), light and dark,
 * with reduced motion on and off. Every setting draws as it was asked and puts ink on its canvas
 * (its pixels sampled), lists every record, opens a line (or a box on the chart) by keyboard and
 * by tap through every depth, turns to another view, throws no page error, and draws nothing past
 * 1844. A browser whose GPU hands out an adapter and draws nothing still gets ink. In four
 * settings every record is opened from the Index by keyboard and by tap; in two the guided
 * reckoning is followed scene by scene to its stop. It needs `bun run build` first, and
 * Playwright's Chromium.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';

import { entries } from '../src/page/records.ts';
import { tour } from '../src/page/tour.ts';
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

/** Waits until the stage has stopped moving. */
const settled = (page: Page) =>
  page.waitForFunction(() => (window as unknown as { __chart1844: Chart }).__chart1844.still());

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
const ink = async (page: Page, view: Setting['view']) => {
  const canvas = view === 'chart' ? '.plate canvas' : '.stage-ink canvas';
  const probe = await page.addStyleTag({
    content: `body * { visibility: hidden !important; } ${canvas} { visibility: visible !important; }`,
  });
  const box = await page.locator(canvas).first().boundingBox();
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
    let inked = 0;
    for (let index = 0; index < pixels.length; index += 16) {
      const off =
        Math.abs((pixels[index] ?? 0) - (paper[0] ?? 0)) +
        Math.abs((pixels[index + 1] ?? 0) - (paper[1] ?? 0)) +
        Math.abs((pixels[index + 2] ?? 0) - (paper[2] ?? 0));
      if (off > 60) inked += 1;
    }
    return inked / (pixels.length / 16);
  }, shot.toString('base64'));
};

/** Messages a browser whose GPU process is gone prints, which the page answers by falling back. */
const LOST_GPU = /external Instance reference|GPU process|WebGPU/;

/** A page in one setting, opened past the opening for free exploration, and the errors it throws. */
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
  await page.locator('.opening .ctl', { hasText: 'Explore the chart' }).tap();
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
        .locator(setting.view === 'chart' ? '.hotspot[data-chart="1843"]' : '.lbl-chip')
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
  { ...WIDTHS[1], draw: 'webgpu', view: 'scroll', scheme: 'light', reduced: true },
  { ...WIDTHS[0], draw: '2d', view: 'plumb', scheme: 'dark', reduced: true },
] as const)('the guided reckoning at $width wide, $view', (setting) => {
  let context: BrowserContext;
  let page: Page;
  let errors: string[];

  beforeAll(async () => {
    ({ context, page, errors } = await opened(setting));
    await page.locator('.masthead .ctl', { hasText: 'Follow' }).tap();
  });

  afterAll(async () => {
    await context.close();
  });

  test.each(tour.map((step, index) => [index, step] as const))(
    'scene %i stands alone, its sums tied to the axis, and goes on by keyboard or tap',
    async (index, step) => {
      await page.waitForFunction(
        (heading) =>
          document.querySelector('.scene[data-active="yes"] .scene-heading')?.textContent ===
          heading,
        step.heading,
      );
      expect(await page.locator('.scene[data-active="yes"]').count()).toBe(1);
      if (step.blocks.some((block) => block.kind === 'calc'))
        await page
          .locator('.leaders .leader')
          .first()
          .waitFor({ state: 'attached', timeout: 2000 });
      if (step.end) return;
      const next = page.locator('.scene[data-active="yes"] .scene-actions .ctl', {
        hasText: 'Next',
      });
      if (index % 2 === 0) {
        await next.focus();
        await page.keyboard.press('Enter');
      } else {
        await next.tap();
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
});
