/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The dials' parity steps (unit one3-hy-dials), run by `tools/web-parity.ts`
 * on both targets and compared there, named `dials any: <what>`
 * (`--steps '^dials '`): with chords on, hymn 100's key button and its
 * state (`aria-expanded`) shut, open after a click and shut after another,
 * the key and capo dials it opens (names and values), gone once the close ends. The sheet's dials are
 * the iPhone's checks (`tools/ios-steps/one3-hy-dials.ts`).
 */

import type { Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

const keyButton = (page: Page) => page.getByRole('button', { name: 'Key', exact: true }).first();
const expanded = async (page: Page) => String(await keyButton(page).getAttribute('aria-expanded'));

/** Unwatched: v2's page loads recordings that answer 404 here, its own; the step's value is the proof. */
export async function dialsSteps({ browser, base, step, settle }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('One.Database.kv|hymnal|chords', 'true');
  });
  await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
  await settle(page);
  await step('dials any: the key button opens the key and capo dials and tells it', async () => {
    const shut = await expanded(page);
    await keyButton(page).click();
    await page.waitForTimeout(900);
    const open = await expanded(page);
    const dials = await page
      .getByRole('slider')
      .evaluateAll((all) =>
        all
          .map((el) => `${el.getAttribute('aria-label')}=${el.getAttribute('aria-valuetext')}`)
          .join(', '),
      );
    await keyButton(page).click();
    await page.getByRole('slider').first().waitFor({ state: 'detached', timeout: 3000 });
    return `expanded ${shut} → ${open} → ${await expanded(page)} | dials ${dials} | after ${await page.getByRole('slider').count()} sliders`;
  });
  await context.close();
}
