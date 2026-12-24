/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noGlobals -- a browser harness, a host boundary: it serves the built page and drives a Chromium of its own one step after another through Playwright's promises. */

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
/** Every width a layout of the stop changes at, and the ends of the range it is read at. */
const READ_AT = [320, 390, 768, 820, 1024, 1179, 1180, 1280, 1920] as const;
/** The widths a note number is pressed at. */
const PRESSED_AT = [320, 390, 820, 1024, 1280, 1920] as const;
/**
 * The numbers in a line of the text, the inline exception of WCAG 2.5.8: those inside a running
 * sentence, and those of the labelled run that trails a paragraph. Each is a target of 24 px where
 * every other is one of 44.
 */
const IN_TEXT_LINE = '.stop-row > p .stop-note';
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
  readonly size?: { readonly width: number; readonly height: number };
  readonly reducedMotion?: (typeof MOTION)[number];
  readonly held?: number;
  /** How late the letterforms come, in ms. */
  readonly faces?: number;
}

/** Opens a page, runs `check` on it, and holds it to no error of its own. */
const opened = async (
  { path, size = WIDTHS[2], reducedMotion = 'no-preference', held = 0, faces = 0 }: Opened,
  check: (page: Page) => Promise<void>,
) => {
  const context = await browser.newContext({ viewport: size, reducedMotion });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const [late, by] of [
    [/\/stop-the-seven-times-[^/]*\.json/, held],
    [/\.woff2$/, faces],
  ] as const)
    await page.route(late, async (route) => {
      const asked = await page.evaluate(() => performance.now());
      await page.waitForFunction((at) => performance.now() >= at, asked + by);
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

/** The block of the text nearest the top of the screen, and how far from it: where a reader is. */
const readingAt = (page: Page) =>
  page.evaluate(() => {
    const [nearest] = [...document.querySelectorAll('.stop-row, .stop-quoted li, .stop-onward')]
      .map((el) => ({ el, top: el.getBoundingClientRect().top }))
      .filter(({ el }) => el.checkVisibility())
      .toSorted((one, two) => Math.abs(one.top) - Math.abs(two.top));
    return { text: nearest?.el.textContent ?? '', top: nearest?.top ?? -1 };
  });

/** Reloads, and holds the reader to within a line of where he was. */
const reloadsInPlace = async (page: Page) => {
  const before = await readingAt(page);
  await page.reload();
  await atRest(page);
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  const after = await readingAt(page);
  expect(after.text).toBe(before.text);
  expect(Math.abs(after.top - before.top)).toBeLessThan(24);
};
const readOn = (page: Page, by: number) =>
  page.evaluate((down) => window.scrollBy({ top: down, behavior: 'instant' }), by);

describe('a reload', () => {
  for (const size of WIDTHS)
    for (const [late, held, faces] of [
      ['nothing', 0, 0],
      ['the words', HELD, 0],
      ['the letterforms', 0, HELD],
    ] as const)
      for (const to of ['', `#${SECTION}`])
        test(`keeps the reader's place at ${String(size.width)}, ${late} late, the address ${STOP}${to}`, () =>
          opened({ path: `${STOP}${to}`, size, held, faces }, async (page) => {
            await atRest(page);
            await readOn(page, 1400);
            await reloadsInPlace(page);
            await readOn(page, 500);
            await reloadsInPlace(page);
          }));

  test('keeps the place after a link within the stop, with what was opened above it', () =>
    opened({ path: STOP, size: WIDTHS[0] }, async (page) => {
      await atRest(page);
      await page.locator('.stop-sources button').first().click();
      const link = page.getByRole('link', { name: 'Link to Edson begins again' });
      await link.scrollIntoViewIfNeeded();
      const from = await readingAt(page);
      await link.click();
      await page.waitForFunction((at) => location.hash === `#${at}`, SECTION);
      await atRest(page);
      await readOn(page, 500);
      await reloadsInPlace(page);
      await page.locator('.stop-quoted summary').click();
      await page.locator(`#${QUOTATION}`).evaluate((el) => el.scrollIntoView());
      await reloadsInPlace(page);
      await page.goBack();
      await atRest(page);
      expect(new URL(page.url()).hash).toBe('');
      expect((await readingAt(page)).text).toBe(from.text);
      await page.goto('about:blank');
      await page.goto(new URL(`${STOP}#${SECTION}`, server.url).href);
      await atRest(page);
      await expectAtTop(page, SECTION);
    }));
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

  for (const width of READ_AT)
    test(`at ${String(width)} keeps to the width, every block of text to lines of 75 letters and every target to 44 px, or to 24 for a number inside a sentence or in the run that trails a paragraph`, () =>
      opened({ path: `${STOP}#the-words-quoted`, size: { width, height: 800 } }, async (page) => {
        await atRest(page);
        await page.waitForFunction(() => document.fonts.status === 'loaded');
        expect(await page.locator('.stop-sources ul').first().isVisible()).toBe(width >= 1180);
        for (const button of await page.locator('.stop-sources button:visible').all())
          await button.click();
        const { over, blocks, long, small, crossed, touching } = await page.evaluate((inline) => {
          const blockOf = (node: Node): Element => {
            const el = node.parentElement ?? document.body;
            if (getComputedStyle(el).display.startsWith('inline')) return blockOf(el);
            return el;
          };
          const texts = new Map<Element, { last: number; line: number; longest: number }>();
          const walk = document.createTreeWalker(
            document.querySelector('.stop') ?? document.body,
            NodeFilter.SHOW_TEXT,
          );
          const range = document.createRange();
          while (walk.nextNode()) {
            const block = blockOf(walk.currentNode);
            if (block.matches('.stop-heard')) continue;
            const seen = texts.get(block) ?? { last: -Infinity, line: 0, longest: 0 };
            for (let at = 0; at < (walk.currentNode.textContent ?? '').length; at += 1) {
              range.setStart(walk.currentNode, at);
              range.setEnd(walk.currentNode, at + 1);
              const { left, width: wide } = range.getBoundingClientRect();
              if (wide === 0) continue;
              if (left < seen.last) seen.line = 0;
              seen.line += 1;
              seen.last = left;
              seen.longest = Math.max(seen.longest, seen.line);
            }
            if (seen.longest > 0) texts.set(block, seen);
          }
          const named = (el: Element) =>
            `${el.tagName}.${el.className} ${(el.textContent ?? '').slice(0, 30)}`;
          const targets = [...document.querySelectorAll('.stop a, .stop button, .stop summary')]
            .map((el) => ({ el, box: el.getBoundingClientRect() }))
            .filter(({ box }) => box.width > 0);
          const boxes = [...document.querySelectorAll('.stop-row, .stop-pull, .stop-verse')];
          return {
            over: document.documentElement.scrollWidth - window.innerWidth,
            blocks: texts.size,
            long: [...texts]
              .filter(([, { longest }]) => longest > 75)
              .map(([el, { longest }]) => `${String(longest)} ${named(el)}`),
            small: targets
              .filter(({ el, box }) => {
                const least = 44 - 20 * Number(el.matches(inline));
                return box.width < least - 0.01 || box.height < least - 0.01;
              })
              .map(
                ({ el, box }) => `${box.width.toFixed(1)}x${box.height.toFixed(1)} ${named(el)}`,
              ),
            crossed: targets.flatMap((one, at) =>
              targets
                .slice(at + 1)
                .filter(
                  ({ box }) =>
                    Math.min(box.right, one.box.right) - Math.max(box.left, one.box.left) > 0.5 &&
                    Math.min(box.bottom, one.box.bottom) - Math.max(box.top, one.box.top) > 0.5,
                )
                .map((two) => `${named(one.el)} / ${named(two.el)}`),
            ),
            touching: boxes.filter((el, at) => {
              const next = boxes[at + 1]?.getBoundingClientRect().top ?? Infinity;
              return [...el.children].some(
                (child) => child.getBoundingClientRect().bottom > next + 1,
              );
            }).length,
          };
        }, IN_TEXT_LINE);
        expect(over).toBeLessThanOrEqual(0);
        expect(blocks).toBeGreaterThan(60);
        expect(long).toEqual([]);
        expect(small).toEqual([]);
        expect(crossed).toEqual([]);
        expect(touching).toBe(0);
      }));

  for (const width of PRESSED_AT)
    test(`at ${String(width)} every note number takes a press over the whole of its box`, () =>
      opened({ path: STOP, size: { width, height: 800 } }, async (page) => {
        await atRest(page);
        await page.waitForFunction(() => document.fonts.status === 'loaded');
        for (const button of await page.locator('.stop-sources button:visible').all())
          await button.click();
        const { pressed, missed } = await page.evaluate(() => {
          const notes = [...document.querySelectorAll('.stop-note')].filter((el) =>
            el.checkVisibility(),
          );
          return {
            pressed: notes.length,
            missed: notes.flatMap((note) => {
              note.scrollIntoView({ block: 'center', behavior: 'instant' });
              const { left, right, top, bottom } = note.getBoundingClientRect();
              const [x, y] = [(left + right) / 2, (top + bottom) / 2];
              return Object.entries({
                centre: [x, y],
                left: [left + 2, y],
                right: [right - 2, y],
                top: [x, top + 2],
                bottom: [x, bottom - 2],
              } as const)
                .filter(([, [px, py]]) => !note.contains(document.elementFromPoint(px, py)))
                .map(
                  ([where]) =>
                    `${note.textContent ?? ''} ${where} ${note.closest('p, li, figure, aside')?.className ?? ''}`,
                );
            }),
          };
        });
        expect(pressed).toBeGreaterThan(30);
        expect(missed).toEqual([]);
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
