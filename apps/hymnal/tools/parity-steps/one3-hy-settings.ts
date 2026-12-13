/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The settings' parity steps (unit one3-hy-settings), run by
 * `tools/web-parity.ts` on both targets and compared there, named
 * `settings any: <what>` (`--steps '^settings '`): the Settings page's
 * headings, radio groups, radios and switches, with chords off and on and
 * a radio pressed; About's credits, links and the Gemma Terms button
 * opening and closing them; every stored setting read back after a reload
 * (appearance, chords, chord style and placement, a hymn's own placement,
 * key move, tempo and stanzas, sound, sounds and haptics, Intro and Click,
 * text size, font, spacing, the screen kept on and recent; the web
 * pilot's home has no tabs, so favourites and the home tab are the
 * iPhone's), with no hydration error; a hymn's head line, a button named
 * `About this hymn` with the line as its value, opening About this hymn
 * with its groups and links; an irregular metre grouping no hymns; a topic
 * opening home's Topics tab at it (a passage's search is the iPhone's:
 * v2's web logs an error of its own on it). The
 * iPhone's sheets are `tools/ios-steps/one3-hy-settings.ts`.
 */

import type { Locator, Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

const kv = 'One.Database.kv|hymnal|';

/** Every stored setting the reload must bring back, each away from its first value. */
const stored: ReadonlyArray<readonly [string, string]> = [
  ['appearance', JSON.stringify('dark')],
  ['chords', JSON.stringify(true)],
  ['chords.style', JSON.stringify('advanced')],
  ['chords.placement', JSON.stringify('simpler')],
  ['chords.placement.5', JSON.stringify('file')],
  ['move.100', JSON.stringify({ transpose: 2, capo: 0 })],
  ['tempo.100', JSON.stringify(90)],
  ['stanzas.100', JSON.stringify([1, 3])],
  ['sound', JSON.stringify(false)],
  ['feel', JSON.stringify(false)],
  ['intro', JSON.stringify(false)],
  ['click', JSON.stringify(true)],
  ['reading.size', JSON.stringify(4)],
  ['reading.font', JSON.stringify('serif')],
  ['reading.spacing', JSON.stringify('roomy')],
  ['reading.awake', JSON.stringify(true)],
  ['lists.favourites', JSON.stringify([5, 100])],
  ['lists.recent', JSON.stringify([12, 100])],
  ['home.tab', JSON.stringify('Favourites')],
];

/** The semantic lines of a locator's aria snapshot: roles with names and states; v2's `Downloads` group is one3-hy-offline's. */
const roles = async (target: Locator) =>
  (await target.ariaSnapshot())
    .split('\n')
    .filter((l) => !/"(Downloads|Download all recordings|Delete downloads)"/.test(l))
    .filter((l) =>
      /^\s*- (button|switch|checkbox|heading|radiogroup|radio|link|slider|group|tab)\b/.test(l),
    )
    .map((l) => l.trim())
    .join(' / ');

/** The ground painted under the middle of the page: the first filled layer there. */
const ground = (page: Page) =>
  page.evaluate(() => {
    for (const el of document.elementsFromPoint(200, 600)) {
      const c = getComputedStyle(el).backgroundColor;
      if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c;
    }
    return 'none';
  });

const where = (page: Page) => {
  const url = new URL(page.url());
  return url.pathname + url.search;
};

const switchOf = (page: Page, name: string) =>
  page
    .getByRole('switch', { name, exact: true })
    .or(page.getByRole('checkbox', { name, exact: true }))
    .first();

export async function settingsSteps({ browser, base, step, settle, watch }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  watch(page);
  const load = async (path: string) => {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await settle(page);
  };
  await load('/settings');
  await page.evaluate(() => localStorage.clear());
  await load('/settings');
  await step('settings any: the Settings page with chords off', async () =>
    roles(page.locator('body')),
  );
  await step('settings any: a radio pressed is chosen, chords on show their choices', async () => {
    await page.getByRole('radio', { name: 'Dark', exact: true }).click();
    await switchOf(page, 'Chords').click();
    await page.waitForTimeout(400);
    const look = await ground(page);
    return `${await roles(page.locator('body'))} | scheme ${look}`;
  });
  await step('settings any: About credits and the Gemma notice', async () => {
    const links = await page
      .getByRole('link')
      .evaluateAll((all) =>
        all
          .map((el) => el.textContent?.trim() ?? '')
          .filter((t) => t !== '' && !t.includes('Hymns')),
      );
    const credits = await page.getByText(/^(Piano|Strings|Organ|The recordings)/).allInnerTexts();
    return `links ${links.join(' | ')} || ${credits.join(' | ')}`;
  });
  await step(
    'settings any: the Gemma Terms button shows the Terms in place and hides them',
    async () => {
      const button = page.getByRole('button', { name: 'Gemma Terms of Use', exact: true }).first();
      const terms = () => page.getByTestId('gemma-terms-text').count();
      const shut = `${await button.getAttribute('aria-expanded')} ${await terms()}`;
      await button.click();
      const open = `${await button.getAttribute('aria-expanded')} ${await terms()}`;
      const head = (await page.getByTestId('gemma-terms-text').first().innerText()).slice(0, 40);
      await button.click();
      return `${shut} → ${open} (${head}) → ${await button.getAttribute('aria-expanded')} ${await terms()}`;
    },
  );

  await page.evaluate(
    ({ prefix, values }) => {
      localStorage.clear();
      for (const [key, value] of values) localStorage.setItem(`${prefix}${key}`, value);
    },
    { prefix: kv, values: stored },
  );
  await load('/settings');
  await step('settings any: stored settings come back on Settings after a reload', async () => {
    const radios = await page.getByRole('radio', { checked: true }).allInnerTexts();
    const switches = `chords ${await switchOf(page, 'Chords').isChecked()} feel ${await switchOf(page, 'Sounds and haptics').isChecked()}`;
    const scheme = await ground(page);
    return `${radios.map((t) => t.replace('✓', '').trim()).join(',')} | ${switches} | scheme ${scheme}`;
  });
  await load('/player?hymn=100');
  await step(
    'settings any: stored settings come back in the player sheet after a reload',
    async () => {
      const radios = await page.getByRole('radio', { checked: true }).allInnerTexts();
      const sliders = await page
        .getByRole('slider')
        .evaluateAll((all) =>
          all.map((el) => `${el.getAttribute('aria-label')}=${el.getAttribute('aria-valuetext')}`),
        );
      const chips = await page
        .getByRole('group', { name: 'Stanzas' })
        .getByRole('button')
        .evaluateAll((all) =>
          all.map(
            (el) =>
              `${el.getAttribute('aria-label')}:${el.getAttribute('aria-checked') ?? el.getAttribute('aria-pressed')}`,
          ),
        );
      const switches: string[] = [];
      for (const name of ['Intro', 'Click', 'Keep screen on', 'Chords'])
        switches.push(`${name} ${await switchOf(page, name).isChecked()}`);
      return `${radios.map((t) => t.replace('✓', '').trim()).join(',')} | ${sliders.join(', ')} | ${chips.join(' ')} | ${switches.join(', ')}`;
    },
  );
  await page.evaluate((key) => localStorage.setItem(key, 'false'), `${kv}reading.awake`);
  await load('/hymns/100');
  await step('settings any: the stored sound and key move come back on a hymn page', async () => {
    const sound = await page
      .getByRole('button', { name: 'Sound', exact: true })
      .first()
      .getAttribute('aria-checked');
    await page.getByRole('button', { name: 'Key', exact: true }).first().click();
    await page.waitForTimeout(900);
    const dials = await page
      .getByRole('slider')
      .evaluateAll((all) =>
        all.map((el) => `${el.getAttribute('aria-label')}=${el.getAttribute('aria-valuetext')}`),
      );
    return `sound ${sound} | ${dials.join(', ')}`;
  });
  await load('/player?hymn=5');
  await step("settings any: a hymn's own stored placement comes back", async () =>
    String(
      await page
        .getByRole('slider', { name: 'Chord placement', exact: true })
        .first()
        .getAttribute('aria-valuetext'),
    ),
  );
  await load('/recent');
  await step('settings any: the stored recent hymns come back', async () =>
    String(await page.getByRole('link', { name: /^(12|100)\b/ }).count()),
  );

  await page.evaluate(() => localStorage.clear());
  await load('/hymns/100');
  await step(
    'settings any: the head line is a button named About this hymn that opens its sheet',
    async () => {
      const line = page.getByRole('button', { name: 'About this hymn', exact: true }).first();
      const value = await line.getAttribute('aria-valuetext');
      await line.click();
      await page.waitForURL(/about/);
      await settle(page);
      return `value "${value}" → ${where(page)}`;
    },
  );
  await step('settings any: About this hymn: Done, the hymn, its groups and links', async () => {
    const name = await page.getByText(/^100 /).first().innerText();
    return `${name} | ${await roles(page.locator('body'))}`;
  });
  await step('settings any: a hymn row of About opens that hymn', async () => {
    const row = page.getByRole('link', { name: /^\d+, / }).first();
    const label = await row.getAttribute('aria-label');
    await row.click();
    await page.waitForURL(/hymns/);
    return `${label} → ${where(page)}`;
  });
  await load('/about?hymn=100');
  await step('settings any: a topic of About opens home on its Topics tab at it', async () => {
    const topic = page.getByTestId('about-topic-0').first();
    const label = await topic.getAttribute('aria-label');
    await topic.click();
    await page.waitForURL((url) => url.pathname === '/');
    await settle(page);
    return `${label} → ${where(page)} tab ${(await page.getByRole('tab', { selected: true }).allInnerTexts()).join(',')}`;
  });
  await step('settings any: an irregular metre groups no hymns', async () => {
    const heads: string[] = [];
    for (const n of [100, 622]) {
      await load(`/about?hymn=${n}`);
      heads.push(
        `${n}: ${(await page.getByRole('heading', { level: 2 }).allInnerTexts()).join(',')}`,
      );
    }
    return heads.join(' | ');
  });
  await context.close();
}
