/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks -- a browser harness, a host boundary: it serves the built page and drives Chromium one step after another through Playwright's promises, one browser for the file and one page for each setting, as packages/ui's and the hymnal's browser tests do. */

/**
 * The built page in Chromium (Playwright), at a phone's width and a desk's, drawn with WebGPU,
 * WebGL2 and the 2D canvas, in both views, light and dark, with reduced motion on and off.
 * Every setting draws as it was asked, lists every record, opens a line on the chart by keyboard
 * and by tap through every depth, turns to the other view, throws no page error, and draws
 * nothing past 1844. In four of them every record is opened from the Index by keyboard and by
 * tap, through every depth. It needs `bun run build` first, and Playwright's Chromium.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';

import { entries } from '../src/page/records.ts';
import { serveDist } from '../scripts/serve.ts';

const DRAWS = ['webgpu', 'webgl2', '2d'] as const;
const VIEWS = ['scroll', 'plumb'] as const;
const WIDTHS = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
] as const;
const DEPTHS = ['line', 'paragraph', 'argument', 'source'] as const;
const OTHER = { scroll: 'plumb', plumb: 'scroll' } as const;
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
let server: ReturnType<typeof serveDist>;

beforeAll(async () => {
  server = serveDist();
  browser = await chromium.launch({
    args: [
      '--use-mock-keychain',
      '--password-store=basic',
      '--enable-unsafe-webgpu',
      '--use-angle=swiftshader',
      '--enable-features=Vulkan',
    ],
  });
});

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

interface Chart {
  readonly kind: string;
  readonly reach: () => { readonly farthest: number; readonly rule: number };
  readonly still: () => boolean;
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

/** A page in one setting, opened past the opening for free exploration, and the errors it throws. */
const opened = async (setting: Setting) => {
  const context = await browser.newContext({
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
  await page.locator('.opening .ctl:not(.ctl-strong)').tap();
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

  test('draws as asked, in the view asked, and lists every record', async () => {
    expect(
      await page.evaluate(() => (window as unknown as { __chart1844: Chart }).__chart1844.kind),
    ).toBe(setting.draw);
    expect(await page.locator('.chart').getAttribute('data-view')).toBe(setting.view);
    await page.locator('.masthead .ctl', { hasText: 'Index' }).tap();
    const listed = await page
      .locator('.index-item')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-id')));
    expect(listed.toSorted()).toEqual(entries.map((entry) => entry.id).toSorted());
    await page.keyboard.press('Escape');
    await nothingPastTheRule(page);
  });

  test('a line on the chart opens by keyboard and by tap, through every depth', async () => {
    const chip = page.locator('.lbl-chip').first();
    const id = (await chip.getAttribute('data-id')) ?? '';
    await chip.focus();
    await page.keyboard.press('Enter');
    await readThrough(page, id, 'keyboard');
    await chip.tap();
    await readThrough(page, id, 'tap');
  });

  test('turns to the other view, and nothing is drawn past 1844', async () => {
    const other = OTHER[setting.view];
    await page.locator(`.view-btn[data-view=${other}]`).tap();
    await page.waitForFunction(
      (to) => document.querySelector('.chart')?.getAttribute('data-view') === to,
      other,
    );
    await settled(page);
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
