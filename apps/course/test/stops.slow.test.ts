/* oxlint-disable effect/noAsyncFunction, eslint/no-await-in-loop, effect/noTestLifecycleHooks, effect/noGlobals -- a browser harness, a host boundary: it serves the built page and drives a Chromium of its own one step after another through Playwright's promises. */

/**
 * A stop of the tour in the built page, in a Chromium this file starts for itself. A link to a
 * section or a quotation, with the stop's words or its view held back half a second, ends with it at
 * the top of the screen at a phone's, a tablet's and a desk's width; a reader who moves first is left
 * where he is; a view that does not come says so and comes on another try; the stop is walked by keyboard alone, with motion and without; nothing runs off the side.
 * Run `bun run build` first.
 */

import { afterAll, describe, expect, test } from 'bun:test';
import type { Page, Route } from '@playwright/test';
import { Option } from 'effect';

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
/** The page a stop is followed from: the story on the chart. */
const CHART = '/chart';
/** The page of a stop not written yet, which loads no view of a stop. */
const UNWRITTEN = '/stops/rome';
/** What each of these pages shows once it is here. */
const BEFORE = new Map([
  [CHART, '.story'],
  [UNWRITTEN, 'main h1'],
]);
const HELD = 500;
/** The stop's view and its sheet, which the page's opening leaves out. */
const VIEW = /\/stop-view-[^/]*\.(?:js|css)$/;

const server = serveDist();
const browser = await launch(['--use-mock-keychain', '--password-store=basic']);

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

interface Opened {
  readonly path: string;
  /** The host the page is opened on: the built page's own when none is named. */
  readonly host?: URL;
  readonly size?: { readonly width: number; readonly height: number };
  readonly reducedMotion?: (typeof MOTION)[number];
  readonly held?: number;
  /** How late the letterforms come, in ms. */
  readonly faces?: number;
  /** How late the stop's view comes, in ms. */
  readonly view?: number;
  /** The files the host refuses, and how. */
  readonly refused?: ReadonlyArray<
    readonly [files: RegExp, refuse: (route: Route) => Promise<void>]
  >;
}

/** Opens a page, runs `check` on it, and holds it to no error of its own. */
const opened = async (
  {
    path,
    host = server.url,
    size = WIDTHS[2],
    reducedMotion = 'no-preference',
    held = 0,
    faces = 0,
    view = 0,
    refused = [],
  }: Opened,
  check: (page: Page) => Promise<void>,
) => {
  const context = await browser.newContext({ viewport: size, reducedMotion });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const [late, by] of [
    [/\/stop-the-seven-times-[^/]*\.json/, held],
    [/\.woff2$/, faces],
    [VIEW, view],
  ] as const)
    if (by > 0)
      await page.route(late, async (route) => {
        const asked = await page.evaluate(() => performance.now());
        await page.waitForFunction((at) => performance.now() >= at, asked + by);
        await route.continue();
      });
  await page.addInitScript(() => {
    new MutationObserver(() => {
      if (document.querySelectorAll('.story, .scene').length > 0)
        document.documentElement.dataset['opened'] = 'the opening';
    }).observe(document, { childList: true, subtree: true });
  });
  for (const [files, refuse] of refused) await page.route(files, refuse);
  await page.goto(new URL(path, host).href, {
    waitUntil: (['load', 'commit'] as const)[Number(view > 0)],
  });
  await check(page);
  expect(errors).toEqual([]);
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  await context.close();
};

const atRest = (page: Page) => page.waitForSelector('[data-arriving="Reading"] article');
/** How far one press of the down arrow scrolls, in px: the head stands above the stop, so a stop still coming can be scrolled. */
const ONE_PRESS = 40;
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
      expect(await page.evaluate(() => window.scrollY)).toBe(ONE_PRESS);
    }));

  test('to nothing the stop holds opens it at its head', () =>
    opened({ path: `${STOP}#see-also` }, async (page) => {
      await atRest(page);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      expect(await focused(page)).toBe('Seven times over');
    }));

  test('to a stop not written yet, or to none, opens a page that says so', async () => {
    for (const [path, said] of [
      ['/stops/rome', 'This stop is not written yet.'],
      ['/stops/the-flood', 'There is no such page'],
    ] as const)
      await opened({ path }, async (page) => {
        await page.locator('main').getByText(said).waitFor();
        expect(await page.locator('[data-stop]').count()).toBe(0);
      });
  });
});

/** What stands in the page while the stop's view is not here: its words, and whether they are seen on the stop's ground. */
const waiting = (page: Page) =>
  page.evaluate(() => {
    const note = document.querySelector('.stop > .source-note');
    return {
      said: note?.textContent ?? '',
      seen: note?.checkVisibility({ opacityProperty: true }) ?? false,
      opening: document.querySelectorAll('.story, .scene').length,
      ground: getComputedStyle(document.querySelector('.stop') ?? document.body).backgroundColor,
    };
  });
const WAITS = { seen: true, opening: 0, ground: 'rgb(255, 255, 255)' } as const;
const COMING = { ...WAITS, said: 'Fetching the stop…' } as const;
const FAILED = { ...WAITS, said: 'The stop did not load.' } as const;

/** The stop opened from within the page, at `to` in it, as a link to it or Forward opens it. */
const followed = (page: Page, to = '') =>
  page.evaluate((href) => {
    window.history.pushState({ key: 'followed' }, '', href);
    window.dispatchEvent(new PopStateEvent('popstate', { state: { key: 'followed' } }));
  }, `${STOP}${to}`);
const tryAgain = (page: Page) => page.getByRole('button', { name: 'Try again' });
/** Answers with a script that runs, holding `body`. */
const ran = (body: string) => (route: Route) =>
  route.fulfill({ contentType: 'text/javascript', body });

describe('the view of a stop', () => {
  test('is not asked for by a reader who opens none', () =>
    opened({ path: CHART }, async (page) => {
      await page.waitForSelector('.story');
      expect(await page.locator('html').getAttribute('data-opened')).toBe('the opening');
      await page.waitForLoadState('networkidle');
      const asked = await page.evaluate(() =>
        performance.getEntriesByType('resource').map((entry) => entry.name),
      );
      expect(asked.length).toBeGreaterThan(0);
      expect(asked.filter((name) => /\/stop-|Archivo|Literata/.test(name))).toEqual([]);
      const coming = page.waitForRequest(VIEW);
      await followed(page);
      await coming;
      await atRest(page);
      expect(await focused(page)).toBe('Seven times over');
      await page.goBack();
      await page.waitForSelector('.story');
      expect(await page.title()).toBe('The chart · Prophecy and History');
      await page.goForward();
      await atRest(page);
      expect(await page.title()).toBe('The seven times, stop 4 of 20');
    }));

  for (const size of WIDTHS)
    test(`half a second late at ${String(size.width)}, is waited for on the stop's own ground, never on the opening`, () =>
      opened({ path: `${STOP}#${SECTION}`, size, view: HELD }, async (page) => {
        await page.waitForSelector('.stop > .source-note');
        expect(await waiting(page)).toEqual(COMING);
        expect(await page.locator('.stop').getAttribute('aria-busy')).toBe('true');
        await atRest(page);
        await expectAtTop(page, SECTION);
        expect(await page.title()).toBe('The seven times, stop 4 of 20');
        expect(await page.locator('html').getAttribute('data-opened')).toBeNull();
      }));

  test('late, has the reader at the headline, or where he is if he moved', async () => {
    for (const [moves, at, top] of [
      [false, 'Seven times over', 0],
      [true, '', ONE_PRESS],
    ] as const)
      await opened({ path: STOP, view: HELD }, async (page) => {
        await page.waitForSelector('.stop > .source-note');
        if (moves) await page.keyboard.press('ArrowDown');
        await atRest(page);
        expect(await page.evaluate(() => window.scrollY)).toBe(top);
        expect(
          await page.evaluate(() => document.activeElement?.closest('h1')?.textContent ?? ''),
        ).toBe(at);
      });
  });

  for (const [how, parts, refuse] of [
    ['not found', ['js', 'css'], (route: Route) => route.fulfill({ status: 404, body: 'None' })],
    ['cut off', ['js', 'css'], (route: Route) => route.abort()],
    ['empty', ['js'], ran('')],
    ['another script', ['js'], ran('export const Sheet = () => null;')],
    ['a script whose view is no view', ['js'], ran('export const Stop = {};')],
  ] as const)
    for (const part of parts)
      test(`says so when its ${part} is ${how}, and a press of Try again brings it`, () => {
        const refused = new RegExp(`/stop-view-[^/]*\\.${part}$`);
        return opened(
          { path: `${STOP}#${SECTION}`, refused: [[refused, refuse]] },
          async (page) => {
            await tryAgain(page).waitFor();
            expect(await waiting(page)).toEqual(FAILED);
            await page.waitForFunction(
              (said) => document.querySelector('[role="status"]')?.textContent === said,
              FAILED.said,
            );
            await tryAgain(page).click();
            await page.waitForEvent('load');
            await tryAgain(page).waitFor();
            expect(await waiting(page)).toEqual(FAILED);
            await page.unroute(refused);
            await tryAgain(page).click();
            await atRest(page);
            await expectAtTop(page, SECTION);
            expect(
              await page.locator('h1').evaluate((el) => getComputedStyle(el).lineHeight),
            ).not.toBe('normal');
          },
        );
      });

  test('that came empty gives the story back on Back', () =>
    opened({ path: CHART, refused: [[VIEW, ran('')]] }, async (page) => {
      await page.waitForSelector('.story');
      await followed(page);
      await tryAgain(page).waitFor();
      await page.goBack();
      await page.waitForSelector('.story');
      expect(await page.locator('[data-stop]').count()).toBe(0);
    }));

  for (const [how, body] of [
    ['throws as it is drawn', "export const Stop = () => { throw new Error('planted'); };"],
    ['throws after it', "export const Stop = () => () => { throw new Error('planted'); };"],
    ['draws nothing', 'export const Stop = () => {};'],
    ['draws an empty box', "export const Stop = () => document.createElement('main');"],
  ] as const)
    test(`that ${how} says so, gives the page before it on Back, and comes on another try`, async () => {
      for (const from of [CHART, UNWRITTEN])
        await opened({ path: from, refused: [[VIEW, ran(body)]] }, async (page) => {
          await page.waitForSelector(BEFORE.get(from) ?? '');
          if (from === CHART) await followed(page);
          else await page.goto(new URL(`${STOP}#${SECTION}`, server.url).href);
          await tryAgain(page).waitFor();
          expect(await waiting(page)).toEqual(FAILED);
          await page.goBack();
          await page.waitForSelector(BEFORE.get(from) ?? '');
          expect(await page.locator('[data-stop]').count()).toBe(0);
          await page.goForward();
          await tryAgain(page).waitFor();
          await page.unroute(VIEW);
          await tryAgain(page).click();
          await atRest(page);
          if (from !== CHART) await expectAtTop(page, SECTION);
        });
    });

  test('that throws once its words are on the page says so, and Back gives the story', () =>
    opened({ path: CHART }, async (page) => {
      await page.waitForSelector('.story');
      await page.evaluate(() => {
        Object.defineProperty(document, 'getElementById', { value: 'planted' });
      });
      await followed(page);
      await tryAgain(page).waitFor();
      expect(await waiting(page)).toEqual(FAILED);
      await page.goBack();
      await page.waitForSelector('.story');
      expect(await page.locator('[data-stop]').count()).toBe(0);
    }));

  test('is asked for along with the words of the stop, neither after the other', () =>
    opened({ path: STOP, view: HELD }, async (page) => {
      await page.waitForSelector('.stop > .source-note');
      await page.waitForFunction(() =>
        performance.getEntriesByType('resource').some(({ name }) => name.endsWith('.json')),
      );
      expect(await waiting(page)).toEqual(COMING);
      await atRest(page);
      const asked = await page.evaluate(() =>
        performance.getEntriesByType('resource').map(({ name }) => name),
      );
      expect(asked.filter((name) => name.includes('/stop-the-seven-times-'))).toHaveLength(1);
    }));

  test('here, with its words come empty, says so, and a press of Try again brings them', () => {
    const words = /\/stop-the-seven-times-[^/]*\.json$/;
    return opened(
      { path: STOP, refused: [[words, (route) => route.fulfill({ body: '' })]] },
      async (page) => {
        await tryAgain(page).waitFor();
        expect(await waiting(page)).toEqual(FAILED);
        await page.unroute(words);
        await tryAgain(page).click();
        await atRest(page);
        expect(await page.locator('h1').textContent()).toBe('Seven times over');
      },
    );
  });

  test('tried again offline, takes no copy of the page the browser kept for the host answering', async () => {
    const keeps = Bun.serve({
      port: 0,
      hostname: '127.0.0.1',
      fetch: async (request) => {
        const { pathname } = new URL(request.url);
        if (VIEW.test(pathname)) return new Response('None', { status: 404 });
        const answer = await fetch(new URL(pathname, server.url));
        const headers = { 'cache-control': 'max-age=600' };
        return new Response(answer.body, {
          headers: { ...headers, 'content-type': answer.headers.get('content-type') ?? '' },
        });
      },
    });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(new URL(STOP, keeps.url).href);
    await tryAgain(page).waitFor();
    await context.setOffline(true);
    await page.evaluate(() => document.documentElement.setAttribute('data-same', ''));
    const refused = page.waitForEvent('console', (said) =>
      said.text().includes('script.fetch.failed'),
    );
    await tryAgain(page).click();
    await refused;
    await tryAgain(page).waitFor();
    expect(await waiting(page)).toEqual(FAILED);
    expect(await page.locator('html[data-same]').count()).toBe(1);
    await context.close();
    await keeps.stop(true);
  });

  test('followed to offline, keeps the reader in the page until the line is back', () =>
    opened({ path: CHART }, async (page) => {
      await page.waitForSelector('.story');
      await page.context().setOffline(true);
      await followed(page);
      await tryAgain(page).waitFor();
      await tryAgain(page).click();
      await tryAgain(page).waitFor();
      expect(await waiting(page)).toEqual(FAILED);
      await page.context().setOffline(false);
      await tryAgain(page).click();
      await atRest(page);
      expect(page.url()).toBe(new URL(STOP, server.url).href);
      expect(await focused(page)).toBe('Seven times over');
    }));
});

const GREAT = '/stops/the-great-jubilee';
const HEADLINE = 'Seven times over';

/** The built files another build with other words in a stop names anew, and the mark in each name. */
const marked = [
  ...new Bun.Glob('{index,stop}-*.{js,json}').scanSync(`${import.meta.dir}/../dist/assets`),
];
const marks = marked.map((name) => name.replace(/\.\w+$/, '').slice(-8));
const remarked = (text: string) =>
  marks.reduce(
    (now, mark, index) => now.replaceAll(mark, `deploy${String(index).padStart(2, '0')}`),
    text,
  );

/**
 * A host of the built page which `deploy` gives a build where only the words of `changed` differ, so
 * every name that held an old mark is gone. A browser may keep what it serves for `keeps` seconds.
 */
const deploying = (changed: string, keeps: number) => {
  let deployed = false;
  const host = Bun.serve({
    port: 0,
    hostname: '127.0.0.1',
    fetch: async (request) => {
      const { pathname } = new URL(request.url);
      if (deployed && marks.some((mark) => pathname.includes(mark)))
        return new Response('Not found', { status: 404 });
      const was = marked.find((name) => `/assets/${remarked(name)}` === pathname);
      const path = Option.match(Option.fromUndefinedOr(was), {
        onNone: () => pathname,
        onSome: (name) => `/assets/${name}`,
      });
      const answer = await fetch(new URL(path, server.url));
      const headers = {
        'content-type': answer.headers.get('content-type') ?? '',
        'cache-control': ['no-cache', `max-age=${String(keeps)}`][Number(keeps > 0)] ?? '',
      };
      if (!deployed || !/html|javascript|json/.test(headers['content-type']))
        return new Response(answer.body, { headers });
      const text = remarked(await answer.text());
      if (!pathname.startsWith(`/assets/stop-${changed}-`)) return new Response(text, { headers });
      return new Response(text.replace(/"headline":"[^"]*/, '$& (put right)'), { headers });
    },
  });
  return {
    host,
    deploy: () => {
      deployed = true;
    },
  };
};

describe('a page older than its host', () => {
  for (const [which, changed, headline] of [
    ['another stop', 'the-great-jubilee', HEADLINE],
    ['the stop gone to', 'the-seven-times', `${HEADLINE} (put right)`],
  ] as const)
    for (const [how, keeps] of [
      ['left open', 0],
      ['kept by the browser', 600],
    ] as const)
      test(`${how}, with the words of ${which} changed since, shows the stop on one press of Try again`, async () => {
        const { host, deploy } = deploying(changed, keeps);
        await opened({ path: GREAT, host: host.url }, async (page) => {
          await atRest(page);
          deploy();
          if (keeps > 0) {
            await page.goto('about:blank');
            await page.goto(new URL(GREAT, host.url).href);
            await atRest(page);
          }
          await page.getByRole('link', { name: 'Previous: 4. The seven times' }).click();
          await tryAgain(page).waitFor();
          await tryAgain(page).click();
          await atRest(page);
          expect(await page.locator('h1').textContent()).toBe(headline);
          expect(page.url()).toBe(new URL(STOP, host.url).href);
        });
        await host.stop(true);
      });

  test('opens the stop at the section its address names, on one press of Try again', async () => {
    const { host, deploy } = deploying('the-great-jubilee', 0);
    await opened({ path: GREAT, host: host.url }, async (page) => {
      await atRest(page);
      deploy();
      await followed(page, `#${SECTION}`);
      await tryAgain(page).click();
      await atRest(page);
      await expectAtTop(page, SECTION);
    });
    await host.stop(true);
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
      await page.waitForSelector('.chart');
      expect(page.url()).toBe(new URL('/chart?at=seven-times', server.url).href);
      expect(await page.title()).toBe('The chart · Prophecy and History');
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
