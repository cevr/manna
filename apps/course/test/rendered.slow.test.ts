/* oxlint-disable effect/noAsyncFunction, effect/noGlobals, effect/noNewPromise, effect/noTestLifecycleHooks -- a browser check, a host boundary: Playwright answers with promises, and one browser and one server serve every case, and a built drawing is read from disk. */

/**
 * How each written lesson is laid out once it is drawn, on a phone's width and a laptop's. It needs
 * `bun run build` first; `bun run test:slow` builds, then runs it.
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import type { Browser } from '@playwright/test';
import { Effect } from 'effect';

import { serveDist } from '../scripts/serve.ts';
import { content } from '../src/compile/fixtures.ts';
import { compileSite } from '../src/compile/site.ts';
import { launch } from './chromium.ts';

const written = Effect.runSync(compileSite(content)).home.written.map((n) => ({ n }));

/** The least a lesson's drawings and paintings may take of its page, in hundredths. */
const LEAST = 45;
/** The size a caption is set in, in pixels, and so the least the words in a drawing may be. */
const CAPTION = 15;

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

/** What a lesson's page measures from its top to "Say it back", with each picture on it loaded. */
const measured = async (n: number, width: number) => {
  const context = await browser.newContext({ viewport: { width, height: 844 } });
  const page = await context.newPage();
  await page.goto(new URL(`/lessons/${String(n)}`, server.url).href, { waitUntil: 'networkidle' });
  await page.locator('.say').waitFor();
  const found = await page.evaluate(async () => {
    const pictures = [...document.querySelectorAll('figure img')].filter(
      (each) => each instanceof HTMLImageElement,
    );
    await Promise.all(pictures.map((each) => each.decode()));
    await document.fonts.ready;
    const body = document.querySelector('.say')?.getBoundingClientRect().top ?? 0;
    const visual = [...document.querySelectorAll('figure')]
      .map((each) => each.getBoundingClientRect().height)
      .reduce((sum, height) => sum + height, 0);
    return {
      share: Math.floor((visual / (body + window.scrollY)) * 100),
      drawn: pictures.map((each) => ({
        address: new URL(each.currentSrc).pathname,
        width: each.getBoundingClientRect().width,
      })),
      over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  await context.close();
  return found;
};

/** The smallest words of a drawing, in pixels, where the page draws it `width` wide. */
const smallest = async (address: string, width: number) => {
  const svg = await Bun.file(new URL(`../dist${address}`, import.meta.url)).text();
  const across = Number(/viewBox="0 0 (\d+) /.exec(svg)?.[1]);
  const sizes = [...svg.matchAll(/font-size="(\d+)"/g)].map(([, size]) => Number(size));
  return Math.min(...sizes) * (width / across);
};

describe.each([390, 1280])('a written lesson at %d px', (width) => {
  test.each(written)('is about half drawings and paintings: lesson $n', async ({ n }) => {
    const { share, over } = await measured(n, width);
    expect(share).toBeGreaterThanOrEqual(LEAST);
    expect(over).toBe(0);
  });

  test.each(written)(
    'has no words in a drawing smaller than a caption: lesson $n',
    async ({ n }) => {
      const { drawn } = await measured(n, width);
      const drawings = drawn.filter(({ address }) => address.endsWith('.svg'));
      const sizes = await Promise.all(
        drawings.map(async (each) => ({
          address: each.address,
          size: await smallest(each.address, each.width),
        })),
      );
      expect(drawings.length).toBeGreaterThan(0);
      expect(sizes.filter(({ size }) => size < CAPTION)).toEqual([]);
    },
  );
});
