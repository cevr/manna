/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNullish, effect/noTernary -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does, and wait on the page's frames inside it. */

/**
 * The hymn page's parity steps (unit one3-hy-pager), run by
 * `tools/web-parity.ts` on both targets and compared there, named
 * `pager any: <what>` (`--steps '^pager '`). Hymn 695's title is the
 * page's one level-one heading; the hyphens drawn between a word's
 * syllables are hidden from a screen reader, so its line is read whole.
 * About for a number with no hymn says `No hymn`. On playing hymn 100 a
 * press held in the screen's left 20 pixels (the browser's back swipe)
 * takes no hold; a press held on the words does, and while it holds a
 * wheel moves nothing and the context menu is kept back; Escape cancels it
 * and the hymn plays on.
 */

import type { Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

const status = (page: Page) =>
  page
    .getByTestId('reader-seek-status')
    .first()
    .evaluate((el) => el.getAttribute('aria-label') ?? 'none')
    .catch(() => 'none');

const marker = async (page: Page) =>
  (await page.getByTestId('reader-seek-marker').count()) > 0 ? 'shown' : 'none';

/** Opens hymn `n` fresh with `values` stored, the reader's settings at their defaults otherwise. */
const open = async (page: Page, base: string, n: number, values: Record<string, string>) => {
  await page.goto(base + '/hymns/1', { waitUntil: 'networkidle' });
  await page.evaluate((stored) => {
    localStorage.clear();
    for (const [k, v] of Object.entries(stored))
      localStorage.setItem(`One.Database.kv|hymnal|${k}`, v);
  }, values);
  await page.goto(base + `/hymns/${n}`, { waitUntil: 'networkidle' });
};

/** The first line in view whose top lies between 200 and 500 pixels: its box. */
const lineInView = (page: Page) =>
  page.evaluate(() => {
    const line = [...document.querySelectorAll('[data-testid="line"]')]
      .map((el) => el.getBoundingClientRect())
      .find((r) => r.top > 200 && r.top < 500 && r.height > 0);
    return line ? { x: line.x, y: line.y + line.height / 2, width: line.width } : undefined;
  });

export async function pagerSteps({ browser, base, step, settle, watch }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  watch(page);

  await open(page, base, 695, { sound: 'false' });
  await settle(page);
  await step("pager any: the hymn's title is the page's one level-one heading", async () => {
    const titles = await page
      .getByRole('heading', { level: 1 })
      .filter({ visible: true })
      .allInnerTexts();
    return titles.map((t) => t.replace(/\s+/g, ' ').trim()).join(' / ');
  });
  await step(
    "pager any: a word's syllable hyphens are hidden from a screen reader, its line read whole",
    async () =>
      page.evaluate(() => {
        const line = [...document.querySelectorAll('[data-testid="line"]')].find((el) =>
          (el.textContent ?? '').includes('crea'),
        );
        if (!line) return 'no line';
        const hidden = [...line.querySelectorAll('[aria-hidden="true"], [aria-hidden=""]')].map(
          (el) => el.textContent,
        );
        const read = [...line.childNodes]
          .map((node) =>
            node instanceof Element && node.closest('[aria-hidden]') ? '' : node.textContent,
          )
          .join('');
        const name = line.getAttribute('aria-label') ?? read;
        return `name ${name.replace(/\s+/g, ' ').trim()} | hidden ${hidden.join('')}`;
      }),
  );

  await page.goto(base + '/about?hymn=9999', { waitUntil: 'networkidle' });
  await settle(page);
  await step('pager any: About for a number with no hymn says No hymn', async () =>
    (await page.getByText('No hymn', { exact: true }).count()) > 0 ? 'No hymn' : 'none',
  );

  await open(page, base, 100, { sound: 'false', intro: 'false' });
  await settle(page);
  await page
    .getByRole('button', { name: 'Play hymn 100', exact: true })
    .filter({ visible: true })
    .first()
    .click();
  await page.waitForTimeout(3500);
  await step("pager any: a press held in the screen's left 20 pixels takes no hold", async () => {
    const line = await lineInView(page);
    if (!line) return 'no line in view';
    await page.mouse.move(12, line.y);
    await page.mouse.down();
    await page.waitForTimeout(700);
    const held = await marker(page);
    await page.mouse.up();
    return `hold ${held}`;
  });
  await step(
    'pager any: a press held on the words holds; a wheel moves nothing and the context menu is kept back while it holds',
    async () => {
      await page.waitForTimeout(800);
      const line = await lineInView(page);
      if (!line) return 'no line in view';
      await page.mouse.move(line.x + 40, line.y);
      await page.mouse.down();
      await page.waitForTimeout(700);
      const held = await marker(page);
      const scroll = page.getByTestId('hymn-scroll').first();
      const before = await scroll.evaluate((el) => el.scrollTop);
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(400);
      const after = await scroll.evaluate((el) => el.scrollTop);
      const menu = await page.evaluate(
        ({ x, y }) => {
          const target = document.elementFromPoint(x, y);
          const event = new MouseEvent('contextmenu', {
            bubbles: true,
            cancelable: true,
            clientX: x,
            clientY: y,
          });
          return target ? !target.dispatchEvent(event) : false;
        },
        { x: line.x + 40, y: line.y },
      );
      return `hold ${held} wheel moved ${Math.abs(after - before) > 2} menu kept back ${menu}`;
    },
  );
  await step('pager any: Escape cancels a held press and the hymn plays on', async () => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    const after = await marker(page);
    const said = await status(page);
    await page.mouse.up();
    await page.waitForTimeout(400);
    const playing =
      (await page
        .getByRole('button', { name: 'Pause hymn 100', exact: true })
        .filter({ visible: true })
        .count()) > 0;
    return `marker ${after} status ${said} playing ${playing}`;
  });
  await context.close();
}
