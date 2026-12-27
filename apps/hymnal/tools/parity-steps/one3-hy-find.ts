/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The find's parity steps (unit one3-hy-find), run by `tools/web-parity.ts`
 * on both targets and compared there, named `find any: <what>`
 * (`--steps '^find '`): the home's search field is a searchbox named by
 * its label (D39), and the search runs as the reader types, the results
 * following each key (D37); a wheel's scroll of the results leaves the
 * field focused, and a finger's drag on them takes the focus away, as the
 * phone's keyboard goes down (C9); Back from a hymn opened by a result,
 * by pointer or by Enter, finds the query kept and the focus where v2
 * leaves it, so the reader types on (D9). The phone's find bar, drums and results
 * are the iPhone's checks (`tools/ios-steps/one3-hy-find.ts`).
 */

import type { Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

/** The results' first rows' links and the empty line, as the reader sees them now. */
const results = (page: Page) =>
  page.evaluate(() => {
    const empty = /No hymn matches[^\n]*/.exec(document.body.innerText)?.[0] || '';
    const rows = [...document.querySelectorAll('a[href^="/hymns/"]')]
      .slice(0, 3)
      .map((a) => a.getAttribute('href'));
    return `${rows.join(' ')}${empty}`;
  });

/** Unwatched: v2's page loads recordings that answer 404 here, its own; the step's value is the proof. */
export async function findSteps({ browser, base, step, settle }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await settle(page);
  const box = page.getByRole('searchbox');
  await step('find any: the search field is a searchbox named by its label', async () => {
    const named = await box.evaluateAll((all) =>
      all.map((el) => el.getAttribute('aria-label') || 'unnamed'),
    );
    return `searchboxes ${named.join(', ')}`;
  });
  await step(
    'find any: the search runs as the reader types, the results following each key',
    async () => {
      await box.first().click();
      const seen: Array<string> = [];
      for (const key of ['3', '0', '0', 'z']) {
        await page.keyboard.type(key);
        await page.waitForTimeout(400);
        seen.push(`${await box.first().inputValue()} → ${await results(page)}`);
      }
      return seen.join(' | ');
    },
  );
  await step(
    'find any: a wheel leaves the field focused, and a finger dragging the results takes its focus',
    async () => {
      const focused = () => page.evaluate(() => document.activeElement instanceof HTMLInputElement);
      await box.first().fill('');
      await page.keyboard.type('lo');
      await page.waitForTimeout(600);
      await page.mouse.move(195, 500);
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(400);
      const afterWheel = await focused();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: 195, y: 600 }],
      });
      for (const y of [580, 540, 500, 460])
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x: 195, y }],
        });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.waitForTimeout(400);
      return `after the wheel focused=${afterWheel}, after the drag focused=${await focused()}`;
    },
  );
  await step(
    'find any: Back from a hymn opened by a result finds the query, and where the focus stands, by pointer and by Enter',
    async () => {
      const at = () =>
        page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return 'the page';
          return `${el.tagName} ${el.getAttribute('aria-label') || el.getAttribute('href') || ''}`;
        });
      const seen: Array<string> = [];
      for (const how of ['pointer', 'Enter']) {
        await page.goto(base + '/', { waitUntil: 'networkidle' });
        await settle(page);
        await box.first().fill('great is');
        await page.waitForTimeout(600);
        const row = page.locator('a[href="/hymns/100"]').first();
        if (how === 'Enter') await row.press('Enter');
        else await row.click();
        await page.waitForURL('**/hymns/100');
        await page.waitForTimeout(800);
        await page.goBack();
        await page.waitForURL((url) => url.pathname === '/');
        const early = await at();
        await page.waitForTimeout(1000);
        seen.push(`${how}: ${early} then ${await at()} | ${await box.first().inputValue()}`);
        await page.keyboard.type(' thy');
        await page.waitForTimeout(400);
        seen.push(`typed on: ${await box.first().inputValue()} → ${await results(page)}`);
      }
      return seen.join(' ; ');
    },
  );
  await context.close();
}
