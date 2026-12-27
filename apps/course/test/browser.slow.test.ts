/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise, effect/noTestLifecycleHooks -- a browser check, a host boundary: Playwright answers with promises, and one browser and one server serve every case. */

/**
 * The built page read as its owner reads it, on a phone's width and a laptop's. It needs
 * `bun run build` first; `bun run test:slow` builds, then runs it.
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import type { Browser, Page } from '@playwright/test';

import { serveDist } from '../scripts/serve.ts';
import { launch } from './chromium.ts';

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

/** Reads the page at `path` with `read`, and holds it to throw nothing and to need no scrolling sideways. */
const visit = async <A>(width: number, path: string, read: (page: Page) => Promise<A>) => {
  const context = await browser.newContext({ viewport: { width, height: 844 } });
  const page = await context.newPage();
  const errors: Array<string> = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(new URL(path, server.url).href, { waitUntil: 'networkidle' });
  const found = await read(page);
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await context.close();
  expect({ path, errors, over }).toEqual({ path, errors: [], over: 0 });
  return found;
};

describe.each([390, 1280])('the built page at %d px', (width) => {
  test('opens on the six stages and the work so far, and fetches none of the rest', async () => {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    const asked: Array<string> = [];
    page.on('request', (request) => asked.push(new URL(request.url()).pathname));
    await page.goto(server.url.href, { waitUntil: 'networkidle' });
    expect(await page.locator('.ladder .at').allTextContents()).toEqual([
      '0',
      '10',
      '25',
      '50',
      '75',
      '100',
    ]);
    expect(await page.locator('.work > li').count()).toBe(9);
    expect(asked.filter((path) => path.startsWith('/course/'))).toEqual([]);
    await page.getByRole('link', { name: /Lessons 31 to 56/ }).click();
    await page.locator('.lessons > li').first().waitFor();
    expect(new URL(page.url()).search).toBe('?stage=25');
    expect(await page.locator('.lessons > li').count()).toBe(26);
    await context.close();
  });

  test('lists 191 lessons, and a lesson links what it needs and what it unlocks', async () => {
    expect(await visit(width, '/lessons', (page) => page.locator('.lessons > li').count())).toBe(
      191,
    );
    await visit(width, '/lessons/4', async (page) => {
      const needs = page.locator('.block > div', { hasText: 'Needs first' }).getByRole('link');
      expect(await needs.evaluateAll((all) => all.map((a) => a.getAttribute('href')))).toEqual([
        '/lessons/3',
      ]);
      await needs.first().click();
      await page.getByRole('heading', { level: 1, name: /^3\. / }).waitFor();
      await page.goBack();
      await page.getByRole('heading', { level: 1, name: /^4\. / }).waitFor();
    });
  });

  test('asks the Cross’s first question, and answers it only on the teacher’s sheet', async () => {
    await visit(width, '/guides/cis/1', async (page) => {
      const first = page.locator('.sheet > li').first();
      expect(await first.textContent()).toBe(
        'What has the Lord given to every voyager on the sea of life? When was it given? Repeat the words of which it consists.',
      );
      expect(await page.locator('.answer').count()).toBe(0);
      await page.getByRole('button', { name: 'Teacher' }).click();
      await first.locator('.words').first().waitFor();
      expect(await first.locator('.ref').first().textContent()).toStartWith('CIS ');
      expect(new URL(page.url()).searchParams.has('teacher')).toBe(true);
      await page.getByRole('link', { name: /Next/ }).click();
      await page.getByRole('heading', { level: 1, name: /^2\. / }).waitFor();
      expect(await page.locator('.answer').count()).toBeGreaterThan(0);
    });
  });

  test('holds 21 decisions, 14 research files, 163 visuals and nine guides, each page fitting the screen', async () => {
    const count = (path: string, what: string) =>
      visit(width, path, (page) => page.locator(what).count());
    expect(
      await Promise.all([
        count('/decisions', '.decisions > li'),
        count('/research', '.lessons > li'),
        count('/visuals', '.visuals > li'),
        count('/guides', '.work > li'),
        count('/guides/sdp/about/outline', '.diagram img'),
        count('/plan', '.document article'),
        count('/lessons/192', 'main h1'),
      ]),
    ).toEqual([21, 14, 163, 9, 1, 1, 1]);
  });

  test('reads every research file without scrolling sideways', async () => {
    const files = Array.from({ length: 14 }, (_, at) => String(at + 1).padStart(2, '0'));
    expect(
      await Promise.all(
        files.map((file) =>
          visit(width, `/research/${file}`, (page) => page.locator('.document article').count()),
        ),
      ),
    ).toEqual(files.map(() => 1));
  });
});
