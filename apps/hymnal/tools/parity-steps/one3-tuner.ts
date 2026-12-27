/* oxlint-disable effect/noAsyncFunction, effect/noNullish -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The tuner's parity steps (unit one3-tuner-rest), run by
 * `tools/web-parity.ts` on both targets and compared there
 * (`--steps '^tuner '`): the back link `‹ Hymns` drawn over the tuner as over
 * every page but home, where it stands, how it is drawn and where it leads,
 * with the tuner's own `Done` under it.
 */

import type { Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

/** The back link's words, place, size, colour and line, and whether `Done` stands under it. */
const linkSeen = (page: Page) =>
  page.evaluate(() => {
    const link = [...document.querySelectorAll('a')].find(
      (el) => el.textContent?.trim() === '‹ Hymns' && el.getClientRects().length > 0,
    );
    const done = [...document.querySelectorAll('[role="button"], button')].find(
      (el) => el.getAttribute('aria-label') === 'Done',
    );
    if (!link || !done) return `link ${Boolean(link)} done ${Boolean(done)}`;
    const words = [link, ...link.querySelectorAll('*')].findLast(
      (el) => el.textContent?.trim() === '‹ Hymns',
    );
    const box = link.getBoundingClientRect();
    const style = getComputedStyle(words ?? link);
    return [
      `link to ${new URL(link.href).pathname}`,
      `at ${Math.round(box.left)},${Math.round(box.top)}`,
      `size ${style.fontSize}`,
      `colour ${style.color}`,
      `line ${style.textDecorationLine}`,
      `Done under it ${done.getBoundingClientRect().top >= box.bottom}`,
    ].join(', ');
  });

export async function tunerSteps({ browser, base, step, settle, watch }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  watch(page);
  await page.goto(base + '/tuner', { waitUntil: 'networkidle' });
  await settle(page);
  await step('tuner any: the back link ‹ Hymns is drawn over the tuner', () => linkSeen(page));
  await step('tuner any: a click on the back link shows the hymn list', async () => {
    await page
      .locator('a')
      .filter({ hasText: '‹ Hymns', visible: true })
      .first()
      .click({ timeout: 5000 });
    await page.waitForTimeout(900);
    const { pathname } = new URL(page.url());
    return `${pathname} list ${(await page.locator('a[href="/hymns/1"]').count()) > 0}`;
  });
  await context.close();
}
