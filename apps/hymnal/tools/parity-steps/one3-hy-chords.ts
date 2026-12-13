/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNullish, effect/noTernary -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The chord sheet's parity steps (unit one3-hy-chords), run by
 * `tools/web-parity.ts` on both targets and compared there, named
 * `chords any: <what>` (`--steps '^chords '`): with chords on, hymn 100's
 * first chord a button named by it and drawn as its text; a click opening
 * the sheet's route (`/chord?chords=…&played=…`) with `Done` and the
 * chord's box, named by its words; `Done` going back to the page; hymn 181,
 * which has none, saying `No chords for this hymn yet.` with no chord; a direct
 * load of three chords (an open F, A over D up the neck, A over E-flat
 * played as A) with each box's name, note, size and its dots, barre, nut and
 * first fret placed in it; `/chord` naming none saying `No chord`; and in
 * dark the sheet's ground, names and dots. The sheet's form on a phone is
 * the iPhone's check (`tools/ios-steps/one3-hy-chords.ts`).
 */

import type { Locator, Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

const where = (page: Page) => {
  const url = new URL(page.url());
  return url.pathname + url.search;
};

/** Three chords in C: F (a barre at the nut), A over D (up the neck) and A over E-flat (played as A). */
const three =
  '/chord?' +
  String(
    new URLSearchParams({
      chords: JSON.stringify([
        { root: 5, quality: '' },
        { root: 9, quality: '', bass: 2 },
        { root: 9, quality: '', bass: 3 },
      ]),
      played: JSON.stringify({ tonic: 'C', minor: false }),
    }),
  );

const size = async (target: Locator) => {
  const b = await target.boundingBox();
  return b ? `${Math.round(b.width)}x${Math.round(b.height)}` : 'none';
};

/** Each box's name, the words over it, its size, and its parts' places and colours within it. */
const boxes = (page: Page) =>
  page.locator('[data-testid^="chord-box-"][role="img"]').evaluateAll((all) =>
    all
      .map((box) => {
        const at = box.getBoundingClientRect();
        const parts = [...box.querySelectorAll('[data-testid]')]
          .map((el) => {
            const r = el.getBoundingClientRect();
            const id = (el.getAttribute('data-testid') ?? '').replace(/^chord-box-\d+-?/, '');
            return `${id}@${Math.round(r.x - at.x)},${Math.round(r.y - at.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${(el.textContent ?? '').trim()}`;
          })
          .join(' ');
        const words = [...(box.parentElement?.children ?? [])]
          .filter((el) => el !== box)
          .map((el) => (el.textContent ?? '').trim())
          .join(' / ');
        const line = box.firstElementChild?.firstElementChild?.getBoundingClientRect();
        return `[${words}] ${box.getAttribute('aria-label')} ${Math.round(at.width)}x${Math.round(at.height)} string ${line?.width ?? 'none'}x${Math.round(line?.height ?? 0)} ${parts}`;
      })
      .join(' | '),
  );

const sheetText = (page: Page) =>
  page
    .getByTestId('chord-sheet')
    .first()
    .evaluate((el) => String(Reflect.get(el, 'innerText')).replace(/\s+/g, ' ').trim());

const fresh = async ({ browser, base, settle }: Drive, scheme: 'light' | 'dark', path: string) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: scheme,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('One.Database.kv|hymnal|chords', 'true');
  });
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await settle(page);
  return { context, page };
};

/** Unwatched: v2's page loads recordings that answer 404 here, its own; the step's value is the proof. */
export async function chordsSteps(drive: Drive) {
  const { step } = drive;
  const { context, page } = await fresh(drive, 'light', '/hymns/100');
  const chord = page.getByRole('button', { name: 'Db', exact: true }).first();
  await step(
    'chords any: a chord on the page is a button named by it, drawn as its text',
    async () => {
      const look = await chord.evaluate((el) => {
        let text: Element = el;
        while (text.firstElementChild) text = text.firstElementChild;
        const s = getComputedStyle(text);
        return `${s.fontSize} ${s.fontWeight} ${s.color} ${String(Reflect.get(el, 'innerText'))}`;
      });
      return `${await page.getByRole('button', { name: 'Db', exact: true }).count()} Db buttons | ${look} | ${await size(chord)}`;
    },
  );
  await step('chords any: a tap opens the chord sheet with Done and its box', async () => {
    await chord.click();
    await page.getByTestId('chord-sheet').first().waitFor();
    await page.waitForTimeout(600);
    const done = await page.getByRole('button', { name: 'Done', exact: true }).count();
    return `${where(page)} | Done ${done} | ${await sheetText(page)} | ${await boxes(page)}`;
  });
  await step('chords any: Done goes back to the page', async () => {
    await page.getByRole('button', { name: 'Done', exact: true }).first().click();
    await page.waitForTimeout(900);
    return `${where(page)} | ${await page.getByRole('heading', { level: 1 }).first().innerText()}`;
  });
  await page.goto(drive.base + '/hymns/181', { waitUntil: 'networkidle' });
  await drive.settle(page);
  await step('chords any: a hymn with no chords says so, with no chord to tap', async () => {
    const notice = page.getByText('No chords for this hymn yet.', { exact: true });
    const look = await notice.first().evaluate((el) => {
      const s = getComputedStyle(el);
      return `${s.fontSize} ${s.color}`;
    });
    const names = await page
      .getByRole('button')
      .evaluateAll((buttons) =>
        buttons
          .map((b) => b.getAttribute('aria-label') ?? b.textContent ?? '')
          .filter((name) => /^[A-G][#b]?(?:m|maj|dim|aug|sus|add|\d|\/|\s|$)/.test(name)),
      );
    return `notice ${await notice.count()} ${look} | chord buttons ${names.length} ${names.join(' ')}`;
  });
  await context.close();
  const loaded = await fresh(drive, 'light', three);
  await step(
    'chords any: three chords, each named over its box, played as and up the neck',
    async () => `${await sheetText(loaded.page)} | ${await boxes(loaded.page)}`,
  );
  await loaded.page.goto(drive.base + '/chord', { waitUntil: 'networkidle' });
  await drive.settle(loaded.page);
  await step('chords any: a route naming no chord says No chord', () => sheetText(loaded.page));
  await loaded.context.close();
  const dark = await fresh(drive, 'dark', three);
  await step('chords any: dark ground, names, lines and dots', () =>
    dark.page
      .getByTestId('chord-sheet')
      .first()
      .evaluate((sheet) => {
        const colour = (el: Element | null, prop: 'color' | 'backgroundColor') =>
          el ? getComputedStyle(el)[prop] : 'none';
        const box = sheet.querySelector('[data-testid="chord-box-1"]');
        return [
          `ground ${colour(sheet, 'backgroundColor')}`,
          `name ${colour(box?.parentElement?.firstElementChild ?? null, 'color')}`,
          `dot ${colour(sheet.querySelector('[data-testid="chord-box-1-dot-3"]'), 'backgroundColor')}`,
          `finger ${colour(sheet.querySelector('[data-testid="chord-box-1-dot-3"] > *'), 'color')}`,
          `first ${colour(sheet.querySelector('[data-testid="chord-box-1-first"]'), 'color')}`,
        ].join(' ');
      }),
  );
  await dark.context.close();
}
