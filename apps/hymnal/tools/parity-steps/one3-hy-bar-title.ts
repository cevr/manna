/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The bar over another hymn's page (unit one3-hy-bar-title), run by
 * `tools/web-parity.ts` on both targets and compared there: while hymn 3
 * plays, on hymn 4's page reached from the hymn list, the bar's title ends
 * left of the page's compact Play, cut short with an ellipsis, and the Play
 * is named `Play hymn 4` showing `Play 4` (`--steps '^bar title '`).
 */

import type { Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

/** The bar's title against the page's Play: whether the title's box ends before the Play's, is cut, and ends in an ellipsis; and the Play's word. */
const titleAgainstPlay = (page: Page, title: string, play: string) =>
  page.evaluate(
    ([t, p]) => {
      const bar = [...document.querySelectorAll('[role="region"]')].find(
        (el) => el.getAttribute('aria-label') === 'Player',
      );
      const named = (name: string) =>
        [...(bar?.querySelectorAll('[role="button"], button') ?? [])].find(
          (el) => el.getAttribute('aria-label') === name,
        );
      const opener = named('Open player');
      const button = named(p);
      const words = [...(opener?.querySelectorAll('*') ?? [])].find(
        (el) => el.textContent === t && el.children.length === 0,
      );
      if (!words || !button)
        return `title ${words ? 'drawn' : 'none'} play ${button ? 'drawn' : 'none'}`;
      const box = words.getBoundingClientRect();
      const at = button.getBoundingClientRect();
      const s = getComputedStyle(words);
      return [
        `title ends before Play ${box.right <= at.left + 0.5}`,
        `cut ${words.scrollWidth > words.clientWidth + 1}`,
        `ends in ${s.textOverflow}`,
        `on one line ${s.whiteSpace === 'nowrap' || s.whiteSpace === 'pre'}`,
        `Play shows "${(button.textContent ?? '').trim()}"`,
      ].join(', ');
    },
    [title, play] as const,
  );

export async function barTitleSteps({ browser, base, step, settle, watch }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  watch(page);
  await page.goto(base + '/hymns/3', { waitUntil: 'networkidle' });
  await settle(page);
  await step('bar title any: hymn 3 playing over hymn 4, the title cut before Play 4', async () => {
    await page.getByRole('button', { name: 'Play hymn 3', exact: true }).first().click();
    await page
      .getByRole('button', { name: 'Pause hymn 3', exact: true })
      .first()
      .waitFor({ state: 'visible', timeout: 8000 })
      .catch(() => undefined);
    await page.getByRole('link', { name: /Hymns/ }).first().click();
    await page.waitForTimeout(900);
    await page.locator('a[href="/hymns/4"]').first().click();
    await page.waitForTimeout(1200);
    return titleAgainstPlay(page, 'God Himself Is With Us', 'Play hymn 4');
  });
  await context.close();
}
