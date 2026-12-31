/* oxlint-disable effect/noAsyncFunction, effect/noNewPromise, effect/noTestLifecycleHooks, eslint/no-await-in-loop -- a browser harness, a host boundary: it serves the built page and drives Chromium one step after another through Playwright's promises, one browser for the file and one page for each case, as chart.slow.test.ts does. */

/**
 * The list of the tour in the built site, at a phone's width and a desk's: its twenty stops, where
 * each leads, and when a page that is read asks for its view and its file. Run `bun run build` first.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import type { Browser, Page } from '@playwright/test';

import { serveDist } from '../scripts/serve.ts';
import { tour } from '../src/compile/tour.ts';
import { launch } from './chromium.ts';

const WIDTHS = [390, 1280] as const;
const READING = /^\/assets\/reading-.*\.js$/;
const LESSON_FILE = /^\/course\/read-lesson-31-.*\.json$/;

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

const urlOf = (path: string) => new URL(path, server.url).href;

/** Opens `path` in a context of its own; `asked` gathers the files the page asks for, by path. */
const visit = async (
  width: number,
  path: string,
  read: (page: Page, asked: ReadonlyArray<string>) => Promise<void>,
) => {
  const context = await browser.newContext({
    viewport: { width, height: 844 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors: Array<string> = [];
  const asked: Array<string> = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => asked.push(new URL(request.url()).pathname));
  await page.goto(urlOf(path), { waitUntil: 'networkidle' });
  await read(page, asked);
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await context.close();
  expect({ errors, over }).toEqual({ errors: [], over: 0 });
};

describe.each(WIDTHS)('the tour at %i', (width) => {
  test('lists its twenty stops in order, and says which are told in the story', () =>
    visit(width, '/stops', async (page) => {
      expect(await page.title()).toBe('The tour · Prophecy and History');
      const rows = page.locator('main ol li');
      expect(await rows.getByRole('link').allInnerTexts()).toEqual(
        tour.stops.map(({ title }) => title),
      );
      expect(await rows.filter({ hasText: 'in the story' }).count()).toBe(18);
    }));

  test('sets each number beside the first line of its title', () =>
    visit(width, '/stops', async (page) => {
      const apart = await page.locator('main ol li').evaluateAll((rows) =>
        rows.map((row) => {
          const beside = document.createElement('span');
          beside.textContent = '1.';
          row.prepend(beside);
          const words = document.createRange();
          words.selectNodeContents(row.querySelector('a') ?? row);
          const [first] = words.getClientRects();
          const off = Math.abs((first?.top ?? 0) - beside.getBoundingClientRect().top);
          beside.remove();
          return Math.round(off);
        }),
      );
      expect(apart).toEqual(tour.stops.map(() => 0));
    }));

  test('opens a written stop as a page, and Back brings the reader to the list where he stood', () =>
    visit(width, '/stops', async (page) => {
      const link = page.locator('main').getByRole('link', { name: 'The great jubilee' });
      await link.scrollIntoViewIfNeeded();
      const from = await page.evaluate(() => window.scrollY);
      await link.click();
      await page.waitForSelector('[data-stop="the-great-jubilee"][data-arriving="Reading"]');
      expect(page.url()).toBe(urlOf('/stops/the-great-jubilee'));
      await page.goBack();
      await page.locator('main ol li').first().waitFor();
      await page.waitForFunction((at) => Math.abs(window.scrollY - at) < 2, from);
      expect(await page.title()).toBe('The tour · Prophecy and History');
    }));

  test('opens a stop that is not written at its chapter of the story', () =>
    visit(width, '/stops', async (page) => {
      const [first] = tour.stops.filter((stop) => !stop.isWritten);
      await page
        .locator('main')
        .getByRole('link', { name: first?.title ?? '' })
        .click();
      await page.locator('.story').waitFor();
      expect(page.url()).toBe(urlOf(`/chart?chapter=${first?.chapter ?? ''}`));
    }));

  test('has a page for a stop that is not written, which says so and leads to its chapter', () =>
    visit(width, '/stops/rome', async (page) => {
      const main = page.locator('main');
      const rome = tour.stops.find(({ id }) => id === 'rome');
      expect(await main.locator('h1').innerText()).toBe(rome?.title ?? '');
      expect(await main.innerText()).toContain('This stop is not written yet.');
      expect(await main.getByRole('link', { name: 'Read its chapter' }).getAttribute('href')).toBe(
        `/chart?chapter=${rome?.chapter ?? ''}`,
      );
      await main.getByRole('link', { name: 'The tour' }).click();
      await page.waitForFunction(() => document.querySelectorAll('main ol li').length === 20);
    }));
});

describe('a page that is read', () => {
  test('asks for its view and its file together, neither waiting for the other', async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const held: Array<() => Promise<void>> = [];
    await page.goto(urlOf('/'), { waitUntil: 'networkidle' });
    await page.route(
      ({ pathname }) => READING.test(pathname) || LESSON_FILE.test(pathname),
      (route) => {
        held.push(() => route.continue());
      },
    );
    const both = Promise.all([
      page.waitForRequest((request) => READING.test(new URL(request.url()).pathname)),
      page.waitForRequest((request) => LESSON_FILE.test(new URL(request.url()).pathname)),
    ]);
    await page.locator('main a[href="/lessons/31"]').first().click();
    await both;
    for (const release of held) await release();
    await page.locator('.verse').first().waitFor();
    await context.close();
  });

  test('has its view asked for as the reader comes to a link to it, and never while he is idle', () =>
    visit(1280, '/', async (page, asked) => {
      expect(asked.filter((name) => READING.test(name))).toEqual([]);
      await page.locator('.top nav a', { hasText: 'The chart' }).hover();
      await page.waitForLoadState('networkidle');
      expect(asked.filter((name) => READING.test(name) || /\/app-/.test(name))).toEqual([]);
      const coming = page.waitForRequest((request) =>
        READING.test(new URL(request.url()).pathname),
      );
      await page.locator('main a[href="/lessons/31"]').first().hover();
      await coming;
      expect(new URL(page.url()).pathname).toBe('/');
      expect(asked.filter((name) => LESSON_FILE.test(name))).toEqual([]);
    }));
});
