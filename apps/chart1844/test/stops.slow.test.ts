/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noNewPromise, effect/noGlobals, effect/noNullish -- a browser harness, a host boundary: it serves the built page and drives a Chromium of its own one step after another through Playwright's promises. */

/**
 * A stop of the tour in the built page, in a Chromium this file starts for itself. A link to a
 * section or a quotation, with the stop's words held back half a second, ends with it at the top of
 * the screen at a phone's, a tablet's and a desk's width; a reader who moves first is left where he
 * is; the stop is walked by keyboard alone, with motion and without; nothing runs off the side.
 * Run `bun run build` first.
 */

import { afterAll, describe, expect, test } from 'bun:test';
import type { Page } from '@playwright/test';

import { serveDist } from '../scripts/serve.ts';
import { launch } from './chromium.ts';

const WIDTHS = [
  { width: 390, height: 844 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
] as const;
const MOTION = ['no-preference', 'reduce'] as const;
const STOP = '/stops/the-seven-times';
const SECTION = 'edson';
const QUOTATION = 'arsh-january-10-1856-page-114-1-we-reckon-from-the';
const HELD = 500;

const server = serveDist();
const browser = await launch(['--use-mock-keychain', '--password-store=basic']);

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

interface Opened {
  readonly path: string;
  readonly size?: (typeof WIDTHS)[number];
  readonly reducedMotion?: (typeof MOTION)[number];
  readonly held?: number;
}

/** Opens a page, runs `check` on it, and holds it to no error of its own. */
const opened = async (
  { path, size = WIDTHS[2], reducedMotion = 'no-preference', held = 0 }: Opened,
  check: (page: Page) => Promise<void>,
) => {
  const context = await browser.newContext({ viewport: size, reducedMotion });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route(/\/stop-the-seven-times-[^/]*\.json/, async (route) => {
    const asked = await page.evaluate(() => performance.now());
    await page.waitForFunction((at) => performance.now() >= at, asked + held);
    await route.continue();
  });
  await page.goto(new URL(path, server.url).href);
  await check(page);
  expect(errors).toEqual([]);
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  await context.close();
};

const atRest = (page: Page) => page.waitForSelector('[data-arriving="Reading"] article');
const topOf = (page: Page, id: string) =>
  page.evaluate((at) => document.getElementById(at)?.getBoundingClientRect().top ?? -1, id);
const focused = (page: Page) =>
  page.evaluate(() => (document.activeElement?.textContent ?? '').trim());

const expectAtTop = async (page: Page, id: string) => {
  const top = await topOf(page, id);
  expect(top).toBeGreaterThanOrEqual(0);
  expect(top).toBeLessThanOrEqual(26);
};

describe('a link into a stop', () => {
  for (const size of WIDTHS)
    for (const to of [SECTION, QUOTATION])
      test(`to ${to} has it at the top at ${String(size.width)}, its words half a second late`, () =>
        opened({ path: `${STOP}#${to}`, size, held: HELD }, async (page) => {
          expect(await page.locator('article').count()).toBe(0);
          await atRest(page);
          await expectAtTop(page, to);
          expect(await page.locator(`#${to}`).isVisible()).toBe(true);
          expect(await page.locator('[data-marked="true"]').count()).toBe(Number(to === QUOTATION));
        }));

  for (const size of WIDTHS)
    test(`to a quotation keeps it at the top at ${String(size.width)} when the letterforms come after the words`, () =>
      opened({ path: `${STOP}#${QUOTATION}`, size }, async (page) => {
        await atRest(page);
        await page.waitForFunction(() => document.fonts.status === 'loaded');
        await expectAtTop(page, QUOTATION);
      }));

  test('leaves a reader who has moved himself where he is', () =>
    opened({ path: `${STOP}#${QUOTATION}`, held: HELD }, async (page) => {
      await page.waitForSelector('[data-arriving="Fetching"]');
      await page.keyboard.press('ArrowDown');
      await atRest(page);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    }));

  test('to nothing the stop holds opens it at its head', () =>
    opened({ path: `${STOP}#see-also` }, async (page) => {
      await atRest(page);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      expect(await focused(page)).toBe('Seven times over');
    }));

  test('to a stop not written yet, or to none, opens the page as a bare address does', async () => {
    for (const path of ['/stops/rome', '/stops/the-flood'])
      await opened({ path }, async (page) => {
        await page.waitForSelector('.story');
        expect(await page.locator('[data-stop]').count()).toBe(0);
      });
  });
});

describe('a stop', () => {
  test('names its document, and gives the page its name back when it is left for the chart', () =>
    opened({ path: STOP }, async (page) => {
      await atRest(page);
      expect(await page.title()).toBe('The seven times, stop 4 of 20');
      const description = page.locator('meta[name="description"]');
      expect(await description.getAttribute('content')).toStartWith('A threat in Leviticus');
      expect(await page.locator('h1').count()).toBe(1);
      await page.getByRole('link', { name: 'The sum at the head of the 1843 chart' }).click();
      await page.waitForSelector('[data-stop]', { state: 'detached' });
      expect(page.url()).toBe(new URL('/?at=seven-times', server.url).href);
      expect(await page.title()).toStartWith('How long?');
    }));

  test('takes a reader from a number to its quotation, and Back to the line he left', () =>
    opened({ path: STOP }, async (page) => {
      await atRest(page);
      const number = page.locator('.stop-row p .stop-note').nth(3);
      await number.scrollIntoViewIfNeeded();
      const from = await page.evaluate(() => window.scrollY);
      const id = (await number.getAttribute('data-note')) ?? '';
      await number.click();
      await page.waitForFunction((at) => location.hash === `#${at}`, id);
      await atRest(page);
      await expectAtTop(page, id);
      await page.goBack();
      await page.waitForFunction((at) => Math.abs(window.scrollY - at) < 3, from);
      await atRest(page);
      await number.click();
      await atRest(page);
      await page.locator(`#${id}`).getByRole('link', { name: 'Back to the text' }).click();
      expect(await focused(page)).toBe((await number.textContent()) ?? '');
    }));

  for (const size of WIDTHS)
    test(`at ${String(size.width)} keeps to the width, to lines of 75 letters and to targets of 44 px`, () =>
      opened({ path: `${STOP}#the-words-quoted`, size }, async (page) => {
        await atRest(page);
        const sources = page.locator('.stop-sources ul').first();
        expect(await sources.isVisible()).toBe(size.width >= 1180);
        for (const button of await page.locator('.stop-sources button:visible').all())
          await button.click();
        const { over, longest, small, touching } = await page.evaluate(() => {
          const lineOf = (el: Element) => {
            const lines = new Map<number, number>();
            const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            const range = document.createRange();
            while (walk.nextNode())
              for (let at = 0; at < (walk.currentNode.textContent ?? '').length; at += 1) {
                range.setStart(walk.currentNode, at);
                range.setEnd(walk.currentNode, at + 1);
                const row = Math.round(range.getBoundingClientRect().bottom / 12);
                lines.set(row, (lines.get(row) ?? 0) + 1);
              }
            return Math.max(...lines.values());
          };
          const boxes = [...document.querySelectorAll('.stop-row, .stop-pull, .stop-verse')];
          return {
            over: document.documentElement.scrollWidth - window.innerWidth,
            longest: Math.max(
              ...[...document.querySelectorAll('.stop-row > p, .stop-verse > p')].map(lineOf),
            ),
            small: [...document.querySelectorAll('.stop a, .stop button, .stop summary')]
              .filter((el) => !el.matches('p .stop-note, figcaption .stop-note'))
              .map((el) => ({ el, box: el.getBoundingClientRect() }))
              .filter(({ box }) => box.width > 0 && box.height < 43.5)
              .map(({ el }) => `${el.className} ${el.textContent}`),
            touching: boxes.filter((el, at) => {
              const next = boxes[at + 1]?.getBoundingClientRect().top ?? Infinity;
              return [...el.children].some(
                (child) => child.getBoundingClientRect().bottom > next + 1,
              );
            }).length,
          };
        });
        expect(over).toBeLessThanOrEqual(0);
        expect(longest).toBeLessThanOrEqual(75);
        if (size.width < 1180) expect(small).toEqual([]);
        expect(touching).toBe(0);
      }));

  for (const reducedMotion of MOTION)
    test(`is walked by keyboard alone, motion ${reducedMotion}`, () =>
      opened({ path: STOP, reducedMotion }, async (page) => {
        await atRest(page);
        expect(await focused(page)).toBe('Seven times over');
        const walked: string[] = [];
        for (let press = 0; press < 120; press += 1) {
          await page.keyboard.press('Tab');
          const at = await page.evaluate(() => {
            const el = document.activeElement;
            const box = el?.getBoundingClientRect();
            const style = getComputedStyle(el ?? document.body);
            return {
              name: el?.getAttribute('aria-label') ?? el?.textContent?.trim() ?? '',
              rel: el?.getAttribute('rel') ?? '',
              summary: el?.tagName === 'SUMMARY',
              seen: (box?.bottom ?? 0) > 0 && (box?.top ?? Infinity) < window.innerHeight,
              ringed: style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) >= 2,
            };
          });
          expect(at).toMatchObject({ seen: true, ringed: true });
          walked.push(at.name);
          if (at.summary) {
            await page.keyboard.press('Enter');
            expect(await page.locator(`#${QUOTATION}`).isVisible()).toBe(true);
            await page.keyboard.press('Enter');
          }
          if (at.rel === 'next') break;
        }
        expect(walked).toContain('Note 1, William Miller');
        expect(walked).toContain('Link to Edson begins again');
        await page.keyboard.press('Enter');
        await page.waitForSelector('[data-stop="the-great-jubilee"][data-arriving="Reading"]');
        expect(await focused(page)).toBe('The great jubilee');
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
        expect(page.url()).toBe(new URL('/stops/the-great-jubilee', server.url).href);
        for (let press = 0; press < 120; press += 1) {
          await page.keyboard.press('Tab');
          const rel = await page.evaluate(() => document.activeElement?.getAttribute('rel'));
          if (rel === 'prev') break;
        }
        await page.keyboard.press('Enter');
        await page.waitForSelector('[data-stop="the-seven-times"][data-arriving="Reading"]');
        expect(await focused(page)).toBe('Seven times over');
      }));
});
