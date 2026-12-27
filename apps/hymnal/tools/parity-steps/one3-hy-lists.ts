/* oxlint-disable effect/noGlobals, effect/noTryCatch, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noNullish, effect/noTernary -- a browser drive, a host boundary: it drives Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The web parity steps of the One 3 unit one3-hy-lists, run by
 * `tools/web-parity.ts` inside its drive of each target, each in light and
 * dark, named `pilot <scheme>: lists …` so `--steps '^pilot '` takes them.
 * What a v2 web reader sees of the lists: the Recent screen (`/recent`, its
 * title, its way back, its empty text and its rows once hymns are opened),
 * Recent written as a hymn opens (`lists.recent` in the store), the stack
 * titles each route gives the page, a row's link (a plain click opens the
 * hymn in the app, a Cmd-click leaves the page where it is and opens a tab),
 * the home list hydrating where the reader scrolled it before the
 * scripts ran, the home's heading and its Settings link, and the hymn
 * page's Favourite button keeping the hymn in `lists.favourites`. The
 * browser test's properties (`test/browser`), run on both builds: a list
 * comes back where the reader left it after Back and after the header's
 * link, across window heights and offsets to the list's very end, its rows
 * drawn; a scroll before hydration is kept at every window height; the
 * search field keeps the reader's focus and keys through hydration; a row
 * is a link Enter opens inside the app.
 */

import type { Browser, Page } from '@playwright/test';

export interface ListsDrive {
  readonly step: (name: string, act: () => Promise<string>) => Promise<void>;
  readonly browser: Browser;
  readonly base: string;
  readonly settle: (page: Page) => Promise<void>;
  readonly watch: (page: Page) => void;
  readonly onlyScheme: string | undefined;
}

const text = (page: Page) =>
  page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim().slice(0, 600));

const where = (page: Page) => {
  const url = new URL(page.url());
  return url.pathname + url.search;
};

/** The first few hymn links of the page, by href and text. */
const rows = (page: Page) =>
  page.$$eval('a[href^="/hymns/"]', (links) =>
    links
      .slice(0, 6)
      .map(
        (a) =>
          `${a.getAttribute('href')} ${a.getAttribute('aria-label') ?? ''} ${(a.textContent ?? '').replace(/\s+/g, ' ').trim()}`,
      )
      .join(' | '),
  );

/** An element's look: its font, size, weight and colour. */
const look = (page: Page, wanted: string) =>
  page.evaluate((w) => {
    const el = [...document.querySelectorAll<HTMLElement>('p, div, span, a')].find(
      (e) => e.innerText?.trim() === w && e.children.length === 0,
    );
    if (!el) return 'none';
    const s = getComputedStyle(el);
    return `${s.fontSize} ${s.fontWeight} ${s.fontFamily} ${s.color} padding=${s.padding}`;
  }, wanted);

/** The scroller under the list: the element that scrolls furthest. */
const scrollerTop = (page: Page) =>
  page.evaluate(() => {
    const all = [...document.querySelectorAll<HTMLElement>('*')].filter(
      (e) => e.scrollHeight - e.clientHeight > 1000,
    );
    const el = all.sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
    return Math.round(el?.scrollTop ?? -1);
  });

const scrollTo = (page: Page, y: number) =>
  page.evaluate((to) => {
    const all = [...document.querySelectorAll<HTMLElement>('*')].filter(
      (e) => e.scrollHeight - e.clientHeight > 1000,
    );
    const el = all.sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
    if (el) el.scrollTop = to;
  }, y);

/** The rows a reader can touch whole, by number: a row drawn under the page's head is not in view. */
const inView = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('a[href^="/hymns/"]')]
      .filter((a) => {
        const r = a.getBoundingClientRect();
        const shows = (y: number) => a.contains(document.elementFromPoint(r.left + r.width / 2, y));
        return r.height > 0 && shows(r.top + 1) && shows(r.bottom - 1);
      })
      .slice(0, 3)
      .map((a) => a.getAttribute('href'))
      .join(' '),
  );

/** The scroller's furthest offset. */
const scrollerEnd = (page: Page) =>
  page.evaluate(() => {
    const all = [...document.querySelectorAll<HTMLElement>('*')].filter(
      (e) => e.scrollHeight - e.clientHeight > 1000,
    );
    const el = all.sort((a, b) => b.scrollHeight - a.scrollHeight)[0];
    return Math.round((el?.scrollHeight ?? 0) - (el?.clientHeight ?? 0));
  });

/** A row's height on the web: a list that comes back within it came back where it was. */
const ROW = 44;

/** The browser test's window heights (`test/browser/visits.ts`), a phone's width under a Mac window's height. */
const windowOf = (height: number) => ({ width: (height > 1000 && 1024) || 402, height });

/** The browser test's properties (`test/browser/list.slow.test.ts`), on the build under test. */
async function browserSteps({ step, browser, base, settle, watch }: ListsDrive) {
  const at = (name: string) => `pilot light: lists browser ${name}`;
  for (const height of [568, 874, 1400])
    for (const share of [0.1, 0.6, 1])
      for (const way of ['back', 'header'] as const) {
        const context = await browser.newContext({
          viewport: windowOf(height),
          colorScheme: 'light',
        });
        const page = await context.newPage();
        page.setDefaultTimeout(8000);
        watch(page);
        await page.goto(base + '/', { waitUntil: 'networkidle' });
        await settle(page);
        await scrollTo(page, Math.round(share * (await scrollerEnd(page))));
        await page.waitForTimeout(400);
        const left = await scrollerTop(page);
        const row = (await inView(page)).split(' ')[0] ?? '';
        await page.locator(`a[href="${row}"]`).first().click();
        await page.waitForURL('**/hymns/**');
        await page.waitForTimeout(500);
        if (way === 'back') await page.goBack();
        else await page.getByRole('link', { name: /Hymns/ }).first().click();
        await page.waitForURL((url) => url.pathname === '/');
        await page.waitForTimeout(800);
        const back = await scrollerTop(page);
        await step(at(`window ${height} at ${share * 100}% back by ${way}`), async () => {
          const shown = await inView(page);
          return `back ${Math.round((back - left) / ROW)} rows from where it was left, first row ${shown.split(' ')[0]}, rows drawn ${shown.length > 0}`;
        });
        await context.close();
      }
  for (const height of [568, 1400]) {
    const context = await browser.newContext({ viewport: windowOf(height), colorScheme: 'light' });
    const page = await context.newPage();
    watch(page);
    const scripts = { held: true };
    await page.route(/\.(m?js)(\?.*)?$/, async (route) => {
      while (scripts.held) await Bun.sleep(50);
      await route.continue();
    });
    await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await scrollTo(page, Math.round(0.33 * (await scrollerEnd(page))));
    const drawn = await scrollerTop(page);
    scripts.held = false;
    await page.waitForLoadState('networkidle');
    await settle(page);
    await step(at(`window ${height} keeps a scroll made before hydration`), async () => {
      const after = await scrollerTop(page);
      return `within a row ${Math.abs(after - drawn) <= ROW} rows drawn ${(await inView(page)).length > 0}`;
    });
    await context.close();
  }
  {
    const context = await browser.newContext({ viewport: windowOf(874), colorScheme: 'light' });
    const page = await context.newPage();
    watch(page);
    const scripts = { held: true };
    await page.route(/\.(m?js)(\?.*)?$/, async (route) => {
      while (scripts.held) await Bun.sleep(50);
      await route.continue();
    });
    await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
    await page.locator('input').first().click();
    await page.keyboard.type('gra');
    scripts.held = false;
    await page.waitForLoadState('networkidle');
    await settle(page);
    await page.keyboard.type('ce');
    await step(at('the search field keeps focus and keys through hydration'), () =>
      page.evaluate(() => {
        const field = document.activeElement;
        const value = (field instanceof HTMLInputElement && field.value) || 'none';
        return `focused ${field?.tagName} value ${value}`;
      }),
    );
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await settle(page);
    await page.locator('a[href="/hymns/3"]').first().focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/hymns/3');
    await page.waitForTimeout(500);
    await step(
      at('a row is a link Enter opens inside the app'),
      async () =>
        `${where(page)} ${await page.evaluate(() => performance.getEntriesByType('navigation').length)}`,
    );
    await context.close();
  }
}

export async function listsSteps(drive: ListsDrive) {
  if (drive.onlyScheme !== 'dark') {
    try {
      await browserSteps(drive);
    } catch (e) {
      await drive.step(
        'pilot light: lists browser drive',
        async () => `failed: ${String(e).split('\n')[0]}`,
      );
    }
  }
  for (const scheme of ['light', 'dark'] as const) {
    if (drive.onlyScheme && drive.onlyScheme !== scheme) continue;
    try {
      await schemeSteps(drive, scheme);
    } catch (e) {
      await drive.step(
        `pilot ${scheme}: lists drive`,
        async () => `failed: ${String(e).split('\n')[0]}`,
      );
    }
  }
}

async function schemeSteps(
  { step, browser, base, settle, watch }: ListsDrive,
  scheme: 'light' | 'dark',
) {
  {
    const at = (name: string) => `pilot ${scheme}: lists ${name}`;
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: scheme,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    const go = async (path: string) => {
      const response = await page.goto(base + path, { waitUntil: 'networkidle' });
      await settle(page);
      return response?.status() ?? 0;
    };

    const empty = await go('/recent');
    await step(
      at('recent empty'),
      async () => `${empty} ${await page.title()} | ${await text(page)}`,
    );
    await step(at('recent empty look'), () => look(page, 'The hymns you open show here.'));
    await step(at('recent back link'), async () => {
      const back = page.getByRole('link', { name: /Hymns/ }).first();
      return `${(await back.innerText()).trim()} ${await back.getAttribute('href')}`;
    });

    await go('/hymns/100');
    await step(at('hymn title'), async () => page.title());
    await step(at('favourite button'), async () => {
      const star = page.getByRole('button', { name: 'Favourite' });
      const before = `${await star.getAttribute('aria-selected')} ${(await star.innerText()).trim()}`;
      await star.click();
      await page.waitForTimeout(300);
      const on = `${await star.getAttribute('aria-selected')} ${(await star.innerText()).trim()}`;
      const kept = await page.evaluate(
        () => localStorage.getItem('One.Database.kv|hymnal|lists.favourites') ?? 'none',
      );
      await star.click();
      await page.waitForTimeout(300);
      const off = await page.evaluate(
        () => localStorage.getItem('One.Database.kv|hymnal|lists.favourites') ?? 'none',
      );
      return `${before} -> ${on} kept=${kept} -> ${await star.getAttribute('aria-selected')} kept=${off}`;
    });
    await go('/hymns/5');
    await go('/hymns/100');
    await go('/hymns/1');
    await step(at('recent stored'), () =>
      page.evaluate(() => localStorage.getItem('One.Database.kv|hymnal|lists.recent') ?? 'none'),
    );
    await go('/recent');
    await step(at('recent rows'), async () => `${await page.title()} | ${await rows(page)}`);
    await page.locator('a[href="/hymns/5"]').first().click();
    await page.waitForURL('**/hymns/5');
    await page.waitForTimeout(800);
    await step(at('recent row opens its hymn'), async () => `${where(page)} ${await page.title()}`);
    await page.goBack();
    await page.waitForTimeout(800);
    await step(at('recent after back'), async () => `${where(page)} | ${await rows(page)}`);

    await go('/');
    await step(at('home title'), async () => page.title());
    await step(at('home heading and Settings link'), async () => {
      const heading = page.getByRole('heading', { level: 1 });
      const settings = page.getByRole('link', { name: 'Settings' });
      const box = await settings.boundingBox();
      return `${await heading.innerText()} ${await settings.getAttribute('href')} height=${Math.round(box?.height ?? 0)} ${await look(page, 'Settings')}`;
    });
    const before = context.pages().length;
    const popup = context.waitForEvent('page', { timeout: 3000 }).catch(() => undefined);
    await page
      .locator('a[href="/hymns/2"]')
      .first()
      .click({ modifiers: ['Meta'] });
    const opened = await popup;
    await page.waitForTimeout(800);
    await step(
      at('row Cmd-click leaves the page and opens a tab'),
      async () =>
        `${where(page)} tabs ${before}->${context.pages().length} ${opened ? new URL(opened.url()).pathname : 'none'}`,
    );
    await opened?.close();
    await step(at('row link role'), async () => {
      const link = page.getByRole('link', { name: '2, All Creatures of Our God and King' });
      return `${await link.count()} ${await link.first().getAttribute('href')}`;
    });
    await page.locator('a[href="/hymns/2"]').first().click();
    await page.waitForURL('**/hymns/2');
    await page.waitForTimeout(500);
    await step(
      at('row plain click opens the hymn in the app'),
      async () =>
        `${where(page)} ${await page.evaluate(() => performance.getEntriesByType('navigation').length)}`,
    );
    await context.close();

    const early = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: scheme,
      javaScriptEnabled: true,
    });
    const first = await early.newPage();
    watch(first);
    const scripts = { held: true };
    await first.route(/\.(m?js)(\?.*)?$/, async (route) => {
      while (scripts.held) await Bun.sleep(50);
      await route.continue();
    });
    await first.goto(base + '/', { waitUntil: 'domcontentloaded' });
    await first.waitForTimeout(500);
    await scrollTo(first, 2000);
    const drawn = await scrollerTop(first);
    scripts.held = false;
    await first.waitForLoadState('networkidle');
    await settle(first);
    await step(
      at('home hydrates where it was scrolled'),
      async () => `before ${drawn} after ${await scrollerTop(first)} | ${await inView(first)}`,
    );
    await early.close();
  }
}
