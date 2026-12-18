/* oxlint-disable effect/noAsyncFunction, effect/noTestLifecycleHooks -- a browser harness, a host boundary: it serves the built page and reads every box Chromium lays out through Playwright's promises, one browser for the file and one page for each size, as test/browser.slow.test.ts does. */

/**
 * No two things on the screen lie on each other. In every scene of the guided reckoning and in
 * free exploration, in every view, at a desk's sizes and a phone's (and on the phone with a record
 * open at each depth), the on-screen box of every piece of text and every control is collected,
 * the drawing's names among them, and none may cross another unless one holds the other, nor be
 * cut by the screen or by a box that clips it, nor have a drawn leader run through it. Each
 * scene is measured once its arrival has settled; the opening is measured with its card up. The chart's tap areas are left out: they lie
 * unseen over the scan, nested as the chart's own boxes are, and the tap tests hold them.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';

import { tour } from '../src/page/tour.ts';
import { collisions, quiet } from './collisions.ts';
import { serveDist } from '../scripts/serve.ts';

const SAFE = ['--use-mock-keychain', '--password-store=basic', '--enable-unsafe-webgpu'] as const;
const VIEWS = ['scroll', 'plumb', 'chart'] as const;
const SIZES = [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
] as const;
const DEPTHS = ['line', 'paragraph', 'argument', 'source'] as const;

let browser: Browser;
let server: ReturnType<typeof serveDist>;

beforeAll(async () => {
  server = serveDist();
  browser = await chromium.launch({
    args: [...SAFE, '--use-angle=swiftshader', '--enable-features=Vulkan'],
  });
});

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

const states = [
  ...tour.map((step, index) => ({
    name: `scene ${String(index + 1)}, ${step.heading}`,
    step: index + 1,
  })),
  { name: 'free exploration', step: 0 },
  { name: 'the opening', step: -1 },
];

describe.each(SIZES)('nothing lies on anything at $width by $height', (size) => {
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

  test.each(VIEWS.flatMap((view) => states.map((state) => ({ ...state, view }))))(
    '$view view, $name',
    async (state) => {
      if (state.step > 0) {
        await page.goto(
          `${server.url.href}?view=${state.view}&step=${String(state.step)}&draw=webgl2`,
        );
        await page.waitForFunction(
          (step) =>
            document.querySelectorAll('.scene')[step - 1]?.getAttribute('data-active') === 'yes',
          state.step,
        );
        await quiet(page);
        await page.waitForFunction(
          (step) => new URL(location.href).searchParams.get('step') === String(step),
          state.step,
        );
      } else if (state.step < 0) {
        await page.goto(`${server.url.href}?view=${state.view}&draw=webgl2`);
        await page.locator('.opening').waitFor({ state: 'visible' });
      } else {
        await page.goto(`${server.url.href}?view=${state.view}&draw=webgl2`);
        await page.locator('.opening .ctl', { hasText: 'Explore the chart' }).tap();
      }
      await quiet(page);
      expect(await collisions(page)).toEqual([]);
    },
  );

  test.each(
    VIEWS.flatMap((view) => DEPTHS.map((depth) => ({ view, depth }))).filter(
      () => size.width < 760,
    ),
  )('a record open in the $view view at $depth depth', async (open) => {
    await page.goto(
      `${server.url.href}?view=${open.view}&at=2300-miller&depth=${open.depth}&draw=webgl2`,
    );
    await page.locator('.reader').waitFor({ state: 'visible', timeout: 3000 });
    await quiet(page);
    expect(await collisions(page)).toEqual([]);
  });
});
