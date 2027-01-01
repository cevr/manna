/* oxlint-disable effect/noAsyncFunction, effect/noNewPromise, effect/noTestLifecycleHooks -- a browser check, a host boundary: Playwright answers with promises, and one browser and one server serve every case. */

/**
 * The built site as its reader opens it: each kind of page, and a chapter of each of the nine books,
 * at a phone's width and a laptop's, in light and in dark. It needs `bun run build` first; `bun run test:slow` builds, then runs it.
 * A picture of each page is kept in `node_modules/.cache/reader-shots/`.
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import * as BunServices from '@effect/platform-bun/BunServices';
import type { Browser, Locator, Page } from '@playwright/test';
import { Effect, FileSystem, Schema } from 'effect';

import { serveDist } from '../scripts/serve.ts';
import { IndexedBook } from '../src/content/record.ts';
import { launch } from './chromium.ts';

const SHOTS = `${import.meta.dir}/../node_modules/.cache/reader-shots`;
const PAGES = {
  front: '/',
  lesson: '/lessons/33',
  chapter: '/books/cis/1',
  note: '/notes/babylon',
  books: '/#books',
  contents: '/books/cis',
  study: '/books/cis/1/study',
  written: '/books/gc/3',
} as const;
/** A chapter of each of the nine books: pages many screens long, pictured only where they open. */
const CHAPTERS = {
  'chapter of SDP': '/books/sdp/8',
  'chapter of SSP': '/books/ssp/4',
  'chapter of CIS': '/books/cis/14',
  'chapter of PP': '/books/pp/1',
  'chapter of PK': '/books/pk/40',
  'chapter of DA': '/books/da/1',
  'chapter of AA': '/books/aa/1',
  'chapter of GC': '/books/gc/1',
  'chapter of DAR': '/books/dar/9',
} as const;
const ANSWERS = 76;

const decodeBook = Schema.decodeUnknownSync(Schema.fromJsonString(IndexedBook));
// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const indexed = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const text = yield* fs.readFileString(`${import.meta.dir}/../content/books/index.jsonl`);
    return text
      .trim()
      .split('\n')
      .map((line) => decodeBook(line));
  }).pipe(Effect.provide(BunServices.layer)),
);
const allChapters = indexed.flatMap(({ id, chapters }) =>
  chapters.map(({ n }) => `/books/${id}/${String(n)}`),
);
/** Every chapter's path, ten at a time, each ten by the first of them. */
const inTens = Array.from({ length: Math.ceil(allChapters.length / 10) }, (_, at) => {
  const ten = allChapters.slice(at * 10, at * 10 + 10);
  return [ten[0] ?? '', ten] as const;
});

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

interface Look {
  readonly width: number;
  readonly height?: number;
  readonly reducedMotion?: 'reduce' | 'no-preference';
  readonly colorScheme?: 'light' | 'dark';
}

/** Reads the page at `path` with `read`, and holds it to say no error and to need no scrolling sideways. */
const visit = async <A>(look: Look, path: string, read: (page: Page) => Promise<A>) => {
  const { width, height = 900, colorScheme = 'light', reducedMotion = 'no-preference' } = look;
  const viewport = { width, height };
  const context = await browser.newContext({ viewport, colorScheme, reducedMotion });
  const page = await context.newPage();
  const errors: Array<string> = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(new URL(path, server.url).href, { waitUntil: 'networkidle' });
  await page.locator('h1').waitFor();
  const found = await read(page);
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await context.close();
  expect({ path, errors, over }).toEqual({ path, errors: [], over: 0 });
  return found;
};

/** Resolves with the page's offset once it has stood at one offset for twelve frames, so a smooth scroll still under way is over. */
const atRest = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((settled) => {
        let last = window.scrollY;
        let same = 0;
        const frame = () => {
          if (window.scrollY === last) same += 1;
          else same = 0;
          last = window.scrollY;
          if (same >= 12) settled(last);
          else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      }),
  );

/** Where a pressed line and the box it opened stand in the window. */
const standing = (link: Locator) =>
  link.evaluate((pressed) => {
    const box = document.getElementById(pressed.getAttribute('aria-controls') ?? '');
    const { top = 0, bottom = 0 } = box?.getBoundingClientRect() ?? {};
    return {
      line: pressed.getClientRects()[0]?.top ?? -1,
      top,
      bottom,
      height: window.innerHeight,
    };
  });

type Standing = Awaited<ReturnType<typeof standing>>;

/**
 * Whether the line is still in the window, whether what it opened begins there, and whether the
 * page moved no more than showing that needed: not at all, until its end is in sight, or until the
 * line is at the top.
 */
const held = (before: Standing, after: Standing) => ({
  isLineSeen: after.line >= 0 && after.line < after.height,
  isBoxSeen: after.top >= 0 && after.top <= after.height - 40 && after.bottom > after.top,
  isNeeded:
    Math.abs(after.line - before.line) < 1 ||
    (after.line < before.line && (after.bottom >= after.height - 40 || after.line < 100)),
});

/**
 * What the reader sees: the boxes that are open, in what order and at what height, where the page stands, and the
 * paragraph 200 pixels down the window, with where that begins.
 */
const viewOf = async (page: Page) => {
  await atRest(page);
  return page.evaluate(() => {
    const lines = [...document.querySelectorAll('main h1, main .text p, main p')].filter(
      (each) => !each.closest('.opened') && each.getBoundingClientRect().bottom > 200,
    );
    return {
      title: document.querySelector('h1')?.textContent,
      boxes: [...document.querySelectorAll('.opened')].map((box) => [
        box.getAttribute('aria-label'),
        document.querySelector(`[aria-controls="${box.id}"]`)?.textContent,
      ]),
      tops: [...document.querySelectorAll('.opened')].map((box) =>
        Math.round(box.getBoundingClientRect().top),
      ),
      top: Math.round(window.scrollY),
      line: lines[0]?.textContent?.slice(0, 60),
      at: Math.round(lines[0]?.getBoundingClientRect().top ?? -1),
    };
  });
};

/** Follows a link from the keyboard, so the page does not move to it first. */
const follow = async (page: Page, link: Locator) => {
  await link.evaluate((element) => {
    if (element instanceof HTMLElement) element.focus({ preventScroll: true });
  });
  await page.keyboard.press('Enter');
};

/** Goes by one of the chapter's own ways to the chapter next to it. */
const step = async (page: Page, which: 'first' | 'last') => {
  const link = page.getByRole('navigation', { name: 'Chapters' }).getByRole('link')[which]();
  const to = (await link.getAttribute('href')) ?? '';
  await follow(page, link);
  await page.waitForURL((url) => url.pathname === to);
  await page.waitForLoadState('networkidle');
  await atRest(page);
};

/** Opens a note or a verse, a later one, and one in the first box where it holds any. */
const openSome = async (page: Page) => {
  const closed = page.locator('.text > .row button.ref[aria-expanded="false"]');
  await closed.nth(2).click();
  await closed.first().click();
  const inside = page.locator('.opened button.ref');
  if ((await inside.count()) > 0) await inside.first().click();
  await atRest(page);
};

/** Presses links of the text by their numbers, one after another, however often. */
const pressEach = async (page: Page, links: ReadonlyArray<number>) => {
  const all = await page.locator('.text > .row button.ref:not(.opened *)').elementHandles();
  await links.reduce(async (before, at) => {
    await before;
    await all[at]?.click();
    await atRest(page);
  }, Promise.resolve());
};

/** Follows `link`, comes back with the browser's own button, and holds the page to stand where it was left. */
const thereAndBack = async (page: Page, link: Locator, to: string) => {
  const from = page.url();
  await atRest(page);
  await link.evaluate((element) =>
    element.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  const left = await atRest(page);
  await link.click();
  await page.waitForURL((url) => url.pathname === to);
  await page.locator('h1').waitFor();
  await page.goBack();
  await page.waitForURL(from);
  await page.locator('h1').waitFor();
  await page.waitForLoadState('networkidle');
  await page.evaluate(
    () => new Promise((settled) => requestAnimationFrame(() => requestAnimationFrame(settled))),
  );
  expect(left).toBeGreaterThan(300);
  expect({ to, top: await page.evaluate(() => window.scrollY) }).toEqual({ to, top: left });
};

const tallyOf = (page: Page) => page.locator('.tally').textContent();

/** Whether an element, or the first line of it, stands whole in the window. */
const isInWindow = (element: Element) => {
  const [line] = element.getClientRects();
  return [line].some((each) => each && each.top >= 0 && each.bottom <= window.innerHeight);
};

describe.each([
  { width: 390, colorScheme: 'light' },
  { width: 390, colorScheme: 'dark' },
  { width: 1280, colorScheme: 'light' },
  { width: 1280, colorScheme: 'dark' },
] as const)('the reader at $width px in $colorScheme', (look) => {
  const opens = (
    name: string,
    path: string,
    picture: (page: Page, file: string) => Promise<unknown>,
  ) =>
    visit(look, path, async (page) => {
      const paper = await page.evaluate(() => {
        const [red = 0] = getComputedStyle(document.body).backgroundColor.match(/\d+/g) ?? [];
        return Number(red) > 128;
      });
      expect(paper).toBe(look.colorScheme === 'light');
      expect(await page.locator('a[href^="/workshop"]').count()).toBe(1);
      const drawn = await page
        .locator('img')
        .evaluateAll((all) =>
          Promise.all(
            all.map(
              (image) => image instanceof HTMLImageElement && image.decode().then(() => true),
            ),
          ),
        );
      expect(drawn).toEqual(drawn.map(() => true));
      const file = `${SHOTS}/${name.replaceAll(' ', '-')}-${String(look.width)}-${look.colorScheme}`;
      await page.screenshot({ path: `${file}.png` });
      await picture(page, file);
    });

  test.each(Object.entries(PAGES))('opens the %s, with one way to the workshop', (name, path) =>
    opens(name, path, (page, file) =>
      page.screenshot({ path: `${file}-whole.png`, fullPage: true }),
    ),
  );

  test.each(Object.entries(CHAPTERS))(
    'opens a %s, with verses to open and a way on',
    (name, path) =>
      opens(name, path, async (page) => {
        expect(await page.locator('.text button.ref').count()).toBeGreaterThan(0);
        expect(
          await page.getByRole('navigation', { name: 'Chapters' }).getByRole('link').count(),
        ).toBeGreaterThan(0);
      }),
  );

  test('sets each type beside its antitype in the note on Babylon, and opens a verse of each', async () => {
    await visit(look, PAGES.note, async (page) => {
      const table = page.getByRole('table').filter({ hasText: 'Babylon of Revelation' });
      const uneven = await table.locator('tbody > tr:first-child').evaluateAll((rows) =>
        rows.flatMap((row) => {
          const cells = [...row.children].map((cell) => ({
            at: cell.getBoundingClientRect(),
            isOver: cell.scrollWidth > cell.clientWidth,
          }));
          const isBeside = cells.every(
            ({ at, isOver }, order) =>
              !isOver &&
              cells
                .slice(0, order)
                .every((left) => left.at.top === at.top && left.at.right <= at.left),
          );
          return [row.textContent].filter(() => !isBeside || cells.length !== 2);
        }),
      );
      expect(uneven).toEqual([]);
      const row = table.locator('tbody').nth(4);
      const openIn = async (cell: Locator, words: string) => {
        await cell.locator('button.ref').first().click();
        await row.locator('.opened', { hasText: words }).waitFor();
        await atRest(page);
      };
      await openIn(row.getByRole('rowheader'), 'Flee out of the midst of Babylon');
      await openIn(row.getByRole('cell').first(), 'that ye receive not of her plagues');
      await row.screenshot({
        path: `${SHOTS}/types-${String(look.width)}-${String(look.colorScheme)}.png`,
      });
    });
  });
});

describe.each([{ width: 390 }, { width: 1280 }])('the reader at $width px', (look) => {
  test.each([
    ['CIS', PAGES.chapter, ANSWERS, true],
    ['SDP', '/books/sdp/5', 20, false],
    ['GC', PAGES.written, 60, true],
  ] as const)(
    'covers a passage of %s, uncovers it, and keeps what he says of his answer',
    async (_, chapter, questions, isMarked) => {
      await visit(look, chapter, async (page) => {
        await page.getByText(`There are ${String(questions)} questions.`).waitFor();
        await page.getByRole('link', { name: 'Study this chapter' }).click();
        const passage = page.locator('.passage').first();
        const words = passage.locator('.words');
        await words.waitFor();
        expect(new URL(page.url()).pathname).toBe(`${chapter}/study`);
        expect(await tallyOf(page)).toBe(`${String(questions)} questions`);
        const isOn = (name: string) =>
          passage
            .getByRole('button', { name })
            .evaluate((button) => button === document.activeElement);

        await passage.getByRole('button', { name: 'Cover it and answer' }).click();
        await words.waitFor({ state: 'hidden' });
        const asked = await passage.locator('.a-q').textContent();
        expect(await isOn('Uncover')).toBe(true);
        expect(await passage.locator('.card').evaluate(isInWindow)).toBe(true);

        await passage.getByRole('button', { name: 'Uncover' }).click();
        await words.waitFor();
        expect(await isOn('Yes')).toBe(true);
        expect(await passage.locator('.a-q').textContent()).toBe(asked);
        expect(await passage.locator('.a-q').evaluate(isInWindow)).toBe(true);
        expect((await page.locator('.lit').count()) > 0).toBe(isMarked);
        const answer = page.locator('.lit').first();
        if (isMarked) expect(await answer.evaluate(isInWindow)).toBe(true);

        await passage.getByRole('button', { name: 'Not yet' }).click();
        const notYet = `0 found, 1 not yet, ${String(questions - 1)} to go`;
        await page.locator('.tally').getByText(notYet).waitFor();
        expect(await page.locator('.lit').count()).toBe(0);

        const next = page.locator('.passage').nth(1);
        await next.getByRole('button', { name: 'Cover it and answer' }).click();
        await next.getByRole('button', { name: 'Uncover' }).click();
        await next.getByRole('button', { name: 'Yes' }).click();
        const marked = `1 found, 1 not yet, ${String(questions - 2)} to go`;
        await page.locator('.tally').getByText(marked).waitFor();
        await page.reload({ waitUntil: 'networkidle' });
        await page.locator('.tally').getByText(marked).waitFor();

        await page.getByRole('link', { name: 'Back to the chapter' }).click();
        await page.getByText(`So far you have found 1 of ${String(questions)} answers.`).waitFor();
        await page.getByRole('link', { name: 'Go on with the study' }).click();
        await page.getByRole('button', { name: 'Clear my tally' }).click();
        await page
          .locator('.tally')
          .getByText(`${String(questions)} questions`)
          .waitFor();
      });
    },
  );

  test('goes on through the questions of a passage, and opens it after the last', async () => {
    await visit(look, PAGES.study, async (page) => {
      const passage = page.locator('.passage').nth(2);
      const cover = passage.getByRole('button', { name: 'Cover it and answer' });
      await cover.click();
      await [1, 2, 3].reduce(async (before, at) => {
        await before;
        await passage.getByText(`Question ${String(at)} of 3`).waitFor();
        await passage.getByRole('button', { name: 'Uncover' }).click();
        await passage.getByRole('button', { name: 'Yes' }).click();
      }, Promise.resolve());
      await passage.getByText('3 of 3 found').waitFor();
      expect(await passage.locator('.words').isVisible()).toBe(true);
      expect(await cover.evaluate((button) => button === document.activeElement)).toBe(true);
    });
  });

  test('gives the answer in our words, and its verse, once the passage is uncovered', async () => {
    await visit(look, `${PAGES.written}/study`, async (page) => {
      const passage = page.locator('.passage').first();
      await passage.getByRole('button', { name: 'Cover it and answer' }).click();
      await passage.getByText('Who foretold the great apostasy?').waitFor();
      expect(await passage.getByText('The apostle Paul foretold it.').count()).toBe(0);
      await passage.getByRole('button', { name: 'Uncover' }).click();
      await passage.getByText('The apostle Paul foretold it.').waitFor();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    });
  });

  test('offers no study of a chapter whose questions have no passage', async () => {
    await visit(look, CHAPTERS['chapter of SSP'], async (page) => {
      expect(await page.locator('.text button.ref').count()).toBeGreaterThan(0);
      expect(await page.locator('a[href$="/study"]').count()).toBe(0);
    });
  });

  test('shows the answer to each Look back question on request, and the verse it comes from', async () => {
    await visit(look, PAGES.lesson, async (page) => {
      const asked = page.locator('.look > li');
      expect(await asked.count()).toBe(3);
      expect(await page.getByText('God did:').count()).toBe(0);
      const show = page.getByRole('button', { name: 'Show the answer' });
      expect(await show.count()).toBe(3);
      await show.first().click();
      const answer = page.getByRole('group', { name: 'The answer' });
      await answer.getByText('God did:').waitFor();
      expect(await show.first().getAttribute('aria-expanded')).toBe('true');
      expect(
        await asked.evaluateAll((all) => all.map((each) => getComputedStyle(each).display)),
      ).toEqual(['list-item', 'list-item', 'list-item']);
      await answer.getByRole('button', { name: 'Daniel 2:37, 38' }).click();
      await page.locator('.opened .o-v').waitFor();
      await show.nth(2).click();
      await page.getByText('We know from history that Rome conquered Greece').waitFor();
      const left = await viewOf(page);
      await page.reload({ waitUntil: 'networkidle' });
      expect(await viewOf(page)).toEqual(left);
    });
  });

  test('stands where it stood after a reload, before its drawings have come', async () => {
    await visit(look, PAGES.lesson, async (page) => {
      await page.getByRole('button', { name: 'Show the answer' }).last().click();
      const left = await viewOf(page);
      const held = Promise.withResolvers<true>();
      let drawings = 0;
      await page.route(/\/course\/read-.+\.svg$/, async (route) => {
        drawings += 1;
        await held.promise;
        await route.continue();
      });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.locator('.opened').waitFor();
      expect(await viewOf(page)).toEqual(left);
      held.resolve(true);
      await page.waitForLoadState('networkidle');
      expect(await viewOf(page)).toEqual(left);
      expect(drawings).toBeGreaterThan(0);
    });
  });

  test('opens a verse and a note beside the line, and goes back to the link on Escape', async () => {
    await visit(look, PAGES.lesson, async (page) => {
      const verse = page.locator('.text button.ref').first();
      await verse.click();
      await page.locator('.opened .o-v').waitFor();
      expect(await verse.getAttribute('aria-expanded')).toBe('true');
      await page.keyboard.press('Escape');
      await page.locator('.opened').waitFor({ state: 'detached' });
      expect(await verse.evaluate((link) => link === document.activeElement)).toBe(true);
      await page.locator('a.note', { hasText: 'Babylon' }).first().click();
      await page.getByRole('link', { name: 'Open this note' }).click();
      await page.getByRole('heading', { level: 1, name: 'Babylon' }).waitFor();
      expect(new URL(page.url()).pathname).toBe(PAGES.note);
      await page
        .locator('.links')
        .getByRole('link', { name: /^33\. / })
        .click();
      await page.getByRole('heading', { level: 1, name: 'Gold, silver, brass, iron' }).waitFor();
      expect(await page.title()).toBe('Gold, silver, brass, iron · Prophecy and History');
    });
  });

  test('keeps a link inside an older box where it was pressed, and as it closes', async () => {
    await visit(look, CHAPTERS['chapter of SDP'], async (page) => {
      await page
        .getByRole('button', { name: /^The printed note/ })
        .first()
        .click();
      const inside = page.locator('.opened button.ref').first();
      await pressEach(page, [1]);
      await inside.evaluate((link) =>
        link.scrollIntoView({ block: 'center', behavior: 'instant' }),
      );
      await atRest(page);
      const before = await standing(inside);
      await inside.click();
      await atRest(page);
      expect(held(before, await standing(inside))).toEqual({
        isLineSeen: true,
        isBoxSeen: true,
        isNeeded: true,
      });
      const { line } = await standing(inside);
      await page.keyboard.press('Escape');
      await atRest(page);
      expect(Math.abs((await standing(inside)).line - line)).toBeLessThan(1.5);
    });
  });

  test('goes from any page to a section of the front page', async () => {
    await visit(look, PAGES.note, async (page) => {
      await page
        .getByRole('navigation', { name: 'Site' })
        .getByRole('link', { name: 'Books' })
        .click();
      const books = page.getByRole('heading', { name: 'Books to read and answer' });
      await books.waitFor();
      await page.waitForFunction(
        () => (document.getElementById('books')?.getBoundingClientRect().top ?? 900) < 200,
      );
      await page.getByRole('link', { name: 'The Cross and Its Shadow' }).click();
      await page.getByRole('heading', { level: 1, name: 'The Cross and Its Shadow' }).waitFor();
      expect(await page.locator('.contents li').count()).toBe(50);
      await page.getByRole('link', { name: 'Light in the Darkness' }).click();
      await page.getByRole('heading', { level: 1, name: 'Light in the Darkness' }).waitFor();
    });
  });

  test('opens a verse and a printed note beside the line of an old book', async () => {
    await visit(look, CHAPTERS['chapter of SDP'], async (page) => {
      const mark = page.getByRole('button', { name: /^The printed note/ }).first();
      await mark.click();
      const note = page.getByRole('group', { name: 'The printed note' });
      const verse = note.locator('button.ref').first();
      await verse.click();
      await page.locator('.opened .o-v').waitFor();
      expect(await verse.getAttribute('aria-expanded')).toBe('true');
      await page.keyboard.press('Escape');
      await page.locator('.opened .o-v').waitFor({ state: 'detached' });
      expect(await verse.evaluate((link) => link === document.activeElement)).toBe(true);
      await verse.click();
      await page.locator('.opened .o-v').waitFor();
      await mark.click();
      await page.locator('.opened').first().waitFor({ state: 'detached' });
      expect(await page.locator('.opened').count()).toBe(0);
      expect(await mark.evaluate((link) => link === document.activeElement)).toBe(true);
    });
  });

  test.each([
    ['/books/ssp/12', '.text', 0],
    ['/books/ssp/12', '.text', 5],
    ['/books/ssp/12', '.text', 9],
    ['/books/sdp/11', '.text', 0],
    ['/books/sdp/11', '.text', 7],
    ['/books/sdp/11', '.text', 15],
    ['/books/gc/18', '.text', 22],
    ['/books/dar/2', '.text', 0],
    ['/books/dar/2', '.text', 12],
    ['/books/dar/17', '.text', 12],
    ['/books/dar/17', '.text', 30],
    ['/books/cis/34', 'td', 0],
    [PAGES.lesson, '.text', 0],
    [PAGES.lesson, '.text', 4],
    [PAGES.lesson, '.text', 8],
    [PAGES.lesson, '.labels', 0],
  ] as const)(
    'keeps the line of %s that was pressed in sight, and what it opens (%s %i)',
    async (path, within, at) => {
      await visit(look, path, async (page) => {
        const link = page.locator(`${within} button.ref`).nth(at);
        await link.evaluate((pressed) =>
          pressed.scrollIntoView({ block: 'center', behavior: 'instant' }),
        );
        await atRest(page);
        const before = await standing(link);
        await link.click();
        await atRest(page);
        expect(held(before, await standing(link))).toEqual({
          isLineSeen: true,
          isBoxSeen: true,
          isNeeded: true,
        });
        await page.keyboard.press('Escape');
        await page.locator('.opened').waitFor({ state: 'detached' });
        expect(await link.evaluate((pressed) => pressed === document.activeElement)).toBe(true);
      });
    },
  );

  test.each([
    ['/lessons/33', 0],
    ['/lessons/33', 7],
    ['/books/cis/34', 0],
    ['/books/cis/34', 11],
  ] as const)(
    'shows each box the tables of %s open from link %i on, one after another, none closed',
    async (path, from) => {
      await visit({ ...look, reducedMotion: 'reduce' }, path, async (page) => {
        const closed = page.locator(':is(td, .labels) button.ref[aria-expanded="false"]');
        const stood = await Array.fromAsync({ length: 11 }, async (_, turn) => {
          if ((await closed.count()) <= from) return [];
          await closed
            .nth(from)
            .evaluate((next, nth) => next.setAttribute('data-nth', nth), String(turn));
          const link = page.locator(`[data-nth="${String(turn)}"]`);
          await link.evaluate((pressed) =>
            pressed.scrollIntoView({ block: 'center', behavior: 'instant' }),
          );
          const before = await standing(link);
          await link.click();
          await atRest(page);
          return [{ box: await link.textContent(), ...held(before, await standing(link)) }];
        });
        expect(stood.flat().length).toBeGreaterThan(5);
        expect(
          stood
            .flat()
            .filter(
              ({ isLineSeen, isBoxSeen, isNeeded }) => !(isLineSeen && isBoxSeen && isNeeded),
            ),
        ).toEqual([]);
      });
    },
  );

  test('goes to the chapter before, the one after, and the book’s contents', async () => {
    await visit(look, '/books/dar/13', async (page) => {
      const steps = page.getByRole('navigation', { name: 'Chapters' }).getByRole('link');
      expect(await steps.count()).toBe(2);
      await steps.last().click();
      await page.waitForURL((url) => url.pathname === '/books/dar/14');
      await page.locator('h1').waitFor();
      await steps.first().click();
      await page.waitForURL((url) => url.pathname === '/books/dar/13');
      await page.locator('.kicker').getByRole('link').click();
      await page.getByRole('heading', { level: 1, name: 'Daniel and the Revelation' }).waitFor();
      expect(await page.locator('.contents').count()).toBe(2);
      await page.locator('.contents').first().getByRole('link').first().click();
      await page.waitForURL((url) => url.pathname === '/books/dar/1');
      await page.locator('h1').waitFor();
      expect(await steps.count()).toBe(1);
    });
  });

  test('reads on from a quote at its own paragraph of the chapter, which lists the lesson', async () => {
    await visit(look, PAGES.lesson, async (page) => {
      const quote = page.locator('details.deep').filter({ hasText: 'Prophets and Kings' });
      await quote.locator('summary').click();
      await quote.getByRole('link', { name: 'Read on in the chapter' }).click();
      await page.waitForURL((url) => url.pathname === CHAPTERS['chapter of PK']);
      await atRest(page);
      const place = await page.evaluate(() => ({
        id: document.activeElement?.id,
        top: Math.round(document.activeElement?.getBoundingClientRect().top ?? -1),
        said: document.activeElement?.textContent?.slice(0, 26),
      }));
      expect(place).toEqual({ id: 'pk-501-1', top: 24, said: 'Hundreds of years before c' });
      await page.goBack();
      await quote.getByRole('link', { name: 'Read on in the chapter' }).waitFor();
      await page.goForward();
      await page
        .locator('.links')
        .getByRole('link', { name: /^33\. / })
        .waitFor();
    });
  });
});

/**
 * Keeps on each page the tab loads what a reader saw of it: for every frame that had its heading,
 * the face of the text, whether its letters were there, and where the first lines stood.
 */
const watchLetters = (page: Page) =>
  page.addInitScript(() => {
    const seen = new Set<string>();
    const look = () => {
      for (const line of [...document.querySelectorAll('main:has(h1) .text > .row p')].slice(
        0,
        1,
      )) {
        const { fontFamily, fontSize } = getComputedStyle(line);
        const { top, height } = line.getBoundingClientRect();
        const face = document.fonts.check(`${fontSize} ${fontFamily.split(',')[0] ?? ''}`);
        seen.add(
          [fontFamily.split(',')[0], face, Math.round(top + window.scrollY), height].join(' '),
        );
        document.documentElement.dataset['seen'] = [...seen].join('\n');
      }
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });

const seenOn = async (page: Page) => {
  await page.locator('h1').waitFor();
  await page.waitForLoadState('networkidle');
  await atRest(page);
  return page.evaluate(() => document.documentElement.dataset['seen']?.split('\n') ?? []);
};

const TYPEFACES = [
  ['atkinson', '"Atkinson Hyperlegible Next"'],
  ['literata', 'Literata'],
  ['open-sans', '"Open Sans"'],
] as const;

describe.each([
  { width: 390, colorScheme: 'light' },
  { width: 390, colorScheme: 'dark' },
  { width: 1280, colorScheme: 'light' },
  { width: 1280, colorScheme: 'dark' },
] as const)('the typeface at $width px in $colorScheme', (look) => {
  test.each(
    TYPEFACES.flatMap(([face, family]) =>
      ([PAGES.lesson, '/books/dar/2'] as const).map((path) => [face, path, family] as const),
    ),
  )(
    '%s, once chosen on %s, is the only one seen after a reload and Back',
    async (face, path, family) => {
      await visit(look, path, async (page) => {
        await watchLetters(page);
        await page.getByLabel('Typeface').selectOption(face);
        await page.waitForFunction(
          (chosen) => document.documentElement.dataset['face'] === chosen,
          face,
        );
        const name = `face-${face}${path.replaceAll('/', '-')}`;
        await page.screenshot({
          path: `${SHOTS}/${name}-${String(look.width)}-${look.colorScheme}.png`,
        });
        await page.reload();
        const reloaded = await seenOn(page);
        await page.getByRole('link', { name: 'Workshop' }).click();
        await page.waitForURL((url) => url.pathname === '/workshop');
        await page.goBack();
        const returned = await seenOn(page);
        expect(reloaded).toHaveLength(1);
        expect(reloaded[0]).toStartWith(`${family} true `);
        expect(returned).toEqual(reloaded);
        expect(await page.getByLabel('Typeface').inputValue()).toBe(face);
      });
    },
  );
});

describe.each([{ width: 390 }, { width: 1280 }])('the look at $width px', (look) => {
  test('is Atkinson Hyperlegible where what the browser keeps is no face', async () => {
    await visit(look, PAGES.note, async (page) => {
      await watchLetters(page);
      await page.getByLabel('Typeface').selectOption('literata');
      await page.evaluate(() => {
        window.localStorage['face'] = 'wingdings';
      });
      await page.reload();
      expect((await seenOn(page))[0]).toStartWith('"Atkinson Hyperlegible Next" true ');
    });
  });

  test.each(Object.entries(PAGES))(
    'sets the title, the sections and the small labels of the %s apart from its text',
    async (_, path) => {
      const found = await visit(look, path, (page) =>
        page.evaluate(() => {
          const body = getComputedStyle(document.body);
          const size = (element: Element) => Number.parseFloat(getComputedStyle(element).fontSize);
          const text = Number.parseFloat(body.fontSize);
          const all = [...document.querySelectorAll('main :is(h2, h3)')];
          const labels = all.filter((each) => each.matches('.label'));
          const sections = all.filter((each) => !each.matches('.label'));
          const titles = [...document.querySelectorAll('main h1')].map(size);
          const sizes = sections.map(size);
          return {
            isTitleLargest: Math.min(...titles) >= Math.max(text, ...sizes) * 1.2,
            weakSections: sections
              .filter((each) => size(each) < text * 1.35)
              .map((each) => each.textContent),
            weakLabels: labels
              .filter((each) => {
                const { color, fontWeight } = getComputedStyle(each);
                return size(each) > text || color === body.color || Number(fontWeight) < 700;
              })
              .map((each) => each.textContent),
          };
        }),
      );
      expect(found).toEqual({ isTitleLargest: true, weakSections: [], weakLabels: [] });
    },
  );

  test('draws the years in proportion, each bar the way to its lesson', async () => {
    await visit(look, PAGES.front, async (page) => {
      const bars = await page.locator('.years li').evaluateAll((all) =>
        all.map((each) => {
          const [bar, track] = [each.querySelector('.track b'), each.querySelector('.track')];
          return (
            (bar?.getBoundingClientRect().width ?? 0) / (track?.getBoundingClientRect().width ?? 1)
          );
        }),
      );
      expect(bars.map((share) => Math.round(share * 2449))).toEqual(
        [68, 207, 170, 636, 490, 1260, 2300].map((years) => expect.closeTo(years, -1)),
      );
      await page.getByRole('link', { name: /^Babylon 606–538 B\.C\., 68 years$/ }).click();
      await page.getByRole('heading', { level: 1, name: 'Babylon, the golden city' }).waitFor();
    });
  });
});

describe('every chapter at 390 px', () => {
  test.each(inTens)('needs no scrolling sideways, from %s', async (_, paths) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 900 } });
    const over = await Promise.all(
      paths.map(async (path) => {
        const page = await context.newPage();
        await page.goto(new URL(path, server.url).href);
        await page.locator('h1').waitFor();
        const by = await page.evaluate(() =>
          document.fonts.ready.then(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
        );
        return [{ path, by }].filter((each) => each.by > 0);
      }),
    );
    await context.close();
    expect(over.flat()).toEqual([]);
  });
});

describe.each([
  { width: 390, reducedMotion: 'no-preference' },
  { width: 1280, reducedMotion: 'no-preference' },
  { width: 390, reducedMotion: 'reduce' },
  { width: 1280, reducedMotion: 'reduce' },
] as const)('Back at $width px, motion $reducedMotion', (look) => {
  test('returns to the line of a note whose link was followed, and Forward to the lesson', async () => {
    await visit(look, PAGES.note, async (page) => {
      const lesson = page.locator('.links').getByRole('link', { name: /^33\. / });
      await thereAndBack(page, lesson, PAGES.lesson);
      await lesson.click();
      await page.getByRole('heading', { level: 1, name: 'Gold, silver, brass, iron' }).waitFor();
      await page.evaluate(() => window.scrollTo({ top: 2000, behavior: 'instant' }));
      await page.goBack();
      await lesson.waitFor();
      await page.goForward();
      await page.waitForFunction(() => window.scrollY === 2000);
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForFunction(() => window.scrollY === 2000);
    });
  });

  test('returns to the line of a chapter whose lesson was followed', async () => {
    await visit(look, CHAPTERS['chapter of PK'], async (page) => {
      await page.locator('.text button.ref').first().click();
      const lesson = page.locator('.links').getByRole('link', { name: /^33\. / });
      await thereAndBack(page, lesson, PAGES.lesson);
      expect(await page.locator('.opened').count()).toBe(1);
    });
  });

  test('returns to a printed note and a later verse that were open', async () => {
    await visit(look, CHAPTERS['chapter of SDP'], async (page) => {
      const note = page.getByRole('button', { name: /^The printed note/ }).first();
      const after = page.locator('.row:has([aria-expanded="true"]) + .row ~ .row button.ref');
      await note.click();
      await page.locator('.opened').waitFor();
      await after.first().click();
      await page.locator('.opened').nth(1).waitFor();
      await page.locator('.opened button.ref').last().click();
      await page.locator('.opened').nth(2).waitFor();
      const labels = () =>
        page
          .locator('.opened')
          .evaluateAll((all) => all.map((box) => box.getAttribute('aria-label')));
      const left = await labels();
      await page.reload({ waitUntil: 'networkidle' });
      await page.locator('.opened').nth(2).waitFor();
      expect(await labels()).toEqual(left);
    });
  });

  test.each([
    ['/books/sdp/8', 'last'],
    ['/books/ssp/12', 'last'],
    ['/books/pk/40', 'last'],
    ['/books/sdp/8', 'first'],
    ['/books/ssp/12', 'first'],
    ['/books/pk/40', 'first'],
  ] as const)(
    'returns to %s as it was left, from the chapter that is %s of its ways on',
    async (path, which) => {
      await visit(look, path, async (page) => {
        await openSome(page);
        await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
        const left = await viewOf(page);
        expect(left.boxes.length).toBeGreaterThan(1);
        await step(page, which);
        expect(await viewOf(page)).toMatchObject({ boxes: [], top: 0 });
        await page.goBack();
        expect(await viewOf(page)).toEqual(left);
      });
    },
  );

  test.each(['/books/sdp/7', '/books/ssp/11', '/books/pk/39'])(
    'goes Back to %s and Forward, each as it was left',
    async (path) => {
      await visit(look, path, async (page) => {
        await openSome(page);
        const before = await viewOf(page);
        await step(page, 'last');
        await openSome(page);
        await page.evaluate(() => window.scrollBy({ top: 1500, behavior: 'instant' }));
        const after = await viewOf(page);
        expect(after.title).not.toBe(before.title);
        await page.goBack();
        expect((await viewOf(page)).boxes).toEqual(before.boxes);
        await page.goForward();
        expect(await viewOf(page)).toEqual(after);
      });
    },
  );

  test.each(['/books/sdp/8', '/books/ssp/12', '/books/pk/40'])(
    'stands %s as it was left on a reload, and on a return from the workshop',
    async (path) => {
      await visit(look, path, async (page) => {
        await openSome(page);
        await page.evaluate(() => window.scrollBy({ top: 1500, behavior: 'instant' }));
        const after = await viewOf(page);
        await page.reload({ waitUntil: 'networkidle' });
        expect(await viewOf(page)).toEqual(after);
        await follow(page, page.getByRole('link', { name: 'Workshop' }));
        await page.waitForURL('**/workshop');
        await page.goBack({ waitUntil: 'networkidle' });
        expect(await viewOf(page)).toEqual(after);
      });
    },
  );

  test.each([
    ['/books/gc/18', 'the last is closed', [1, 4, 5, 5, 5, 7, 7]],
    ['/books/cis/33', 'the last is closed', [1, 4, 5, 5, 5, 7, 7]],
    ['/books/gc/18', 'a middle one is closed', [1, 4, 5, 4]],
    ['/books/cis/33', 'a middle one is closed', [1, 4, 5, 4]],
  ] as const)(
    'stands the boxes of %s where they stood after %s, on Back and on a reload',
    async (path, _, links) => {
      await visit(look, path, async (page) => {
        await pressEach(page, links);
        const left = await viewOf(page);
        expect(left.boxes.length).toBeGreaterThan(1);
        await step(page, 'last');
        await page.goBack();
        expect(await viewOf(page)).toEqual(left);
        await page.reload({ waitUntil: 'networkidle' });
        expect(await viewOf(page)).toEqual(left);
      });
    },
  );

  test.each(['/books/gc/18', '/books/cis/33', '/books/dar/17', '/books/sdp/8'])(
    'stands the boxes of %s where they stood after a return and a close, on Forward and Back',
    async (path) => {
      await visit(look, path, async (page) => {
        await pressEach(page, [1, 2, 0]);
        await step(page, 'last');
        await page.goBack();
        await atRest(page);
        await page.locator('.opened').first().getByRole('button', { name: 'Close' }).click();
        const left = await viewOf(page);
        expect(left.boxes.length).toBeGreaterThan(1);
        await page.goForward();
        await atRest(page);
        await page.goBack();
        expect(await viewOf(page)).toEqual(left);
      });
    },
  );

  test.each([
    ['covered after them', [0, 1, 'cover']],
    ['covered before them', ['cover', 0, 1]],
    ['uncovered after them', [0, 1, 'cover', 'uncover']],
    ['uncovered before them', ['cover', 'uncover', 0, 1]],
    ['uncovered before the last, which is closed', [0, 'cover', 'uncover', 1, 1]],
  ] as const)('stands a passage %s and the boxes where they stood', async (_, presses) => {
    await visit(look, PAGES.study, async (page) => {
      const passage = page.locator('.passage').first();
      const verses = await page
        .locator('.passage ~ .passage .words > .row button.ref')
        .elementHandles();
      await presses.reduce(async (before, each) => {
        await before;
        if (each === 'cover')
          await passage.getByRole('button', { name: 'Cover it and answer' }).click();
        else if (each === 'uncover') await passage.getByRole('button', { name: 'Uncover' }).click();
        else await verses[each]?.click();
        await atRest(page);
      }, Promise.resolve());
      const seen = async () => ({
        ...(await viewOf(page)),
        asked: await page.locator('.a-q').allTextContents(),
        isRead: await passage.locator('.words').isVisible(),
        card: await passage
          .locator('.card')
          .evaluate((card) => Math.round(card.getBoundingClientRect().top)),
      });
      const left = await seen();
      expect(left.asked.length).toBe(1);
      expect(left.boxes.length).toBeGreaterThan(0);
      await follow(page, page.getByRole('link', { name: 'Back to the chapter' }));
      await page.waitForURL((url) => url.pathname === PAGES.chapter);
      await page.waitForLoadState('networkidle');
      await page.goBack();
      expect(await seen()).toEqual(left);
      await page.reload({ waitUntil: 'networkidle' });
      expect(await seen()).toEqual(left);
    });
  });

  test('returns to the path with the part that was opened open', async () => {
    await visit(look, PAGES.front, async (page) => {
      await page
        .getByRole('navigation', { name: 'Site' })
        .getByRole('link', { name: 'The path' })
        .click();
      const part = page.locator('details.part').nth(3);
      await part.locator('summary').click();
      const lesson = part.getByRole('link').last();
      await thereAndBack(page, lesson, (await lesson.getAttribute('href')) ?? '');
      expect(await page.locator('details.part[open]').count()).toBe(1);
      expect(await part.getAttribute('open')).toBe('');
    });
  });

  test('returns to a note opened beside its line, and from the workshop', async () => {
    await visit(look, PAGES.lesson, async (page) => {
      await page.locator('a.note', { hasText: 'Babylon' }).first().click();
      await thereAndBack(page, page.getByRole('link', { name: 'Open this note' }), PAGES.note);
      await thereAndBack(page, page.getByRole('link', { name: 'Workshop' }), '/workshop');
    });
  });
});

/** Where each open box stands in the window, by what it is called and the link that opened it. */
const boxesOf = async (page: Page) => {
  await atRest(page);
  return page.locator('.opened').evaluateAll((all) =>
    all.map((box) => {
      const { top, bottom } = box.getBoundingClientRect();
      return {
        id: box.id,
        name: box.getAttribute('aria-label') ?? '',
        top: Math.round(top),
        bottom: Math.round(bottom),
      };
    }),
  );
};

/** The box opened last, which the reader is in, and the link that opened it, by its place among the links. */
const newestOf = async (page: Page) => {
  const { id, at } = await page.evaluate(() => {
    const own = document.activeElement?.closest('.opened')?.id ?? '';
    const links = [...document.querySelectorAll('[aria-expanded]')];
    return { id: own, at: links.findIndex((each) => each.getAttribute('aria-controls') === own) };
  });
  return { id, line: page.locator('[aria-expanded]').nth(at), box: page.locator(`[id="${id}"]`) };
};

const topIn = (thing: Locator) => thing.evaluate((element) => element.getBoundingClientRect().top);

/** Scrolls until the foot of the box is half way up the window, or its line 60 pixels above it. */
const scrollPast = async (page: Page, line: Locator, box: Locator, place: 'foot' | 'line') => {
  const foot = () => box.evaluate((each) => each.getBoundingClientRect().bottom - 450);
  const past = async () => (await topIn(line)) + 60;
  const by = await { foot, line: past }[place]();
  await page.evaluate((top) => window.scrollBy({ top, behavior: 'instant' }), by);
  await atRest(page);
};

const closeBy = (page: Page, box: Locator, how: 'Close' | 'Escape') =>
  ({
    Close: () => box.locator('> .close').click(),
    Escape: () => page.keyboard.press('Escape'),
  })[how]();

const isFocused = (link: Locator) => link.evaluate((element) => element === document.activeElement);

test('a close at 390 px, at the foot of a long note, brings its line into the window', async () => {
  await visit({ width: 390, height: 844 }, '/books/sdp/8', async (page) => {
    await pressEach(page, [2]);
    const { line, box } = await newestOf(page);
    await scrollPast(page, line, box, 'foot');
    expect(await topIn(line)).toBeLessThan(0);
    await closeBy(page, box, 'Close');
    await atRest(page);
    expect(await topIn(line)).toBeGreaterThanOrEqual(0);
    expect(await topIn(line)).toBeLessThan(844);
    expect(await isFocused(line)).toBe(true);
  });
});

const RETURNS = {
  Back: async (page: Page) => {
    await step(page, 'last');
    await page.goBack();
  },
  'a reload': (page: Page) => page.reload({ waitUntil: 'networkidle' }),
};

/** The links are numbered from 0, by their places in the text. */
describe('a close at 1280 px', () => {
  test.each([
    ['/books/gc/18', '1 Corinthians 15:50', [10, 11, 12]],
    ['/books/cis/33', 'Leviticus 25:1–7', [3, 4, 5]],
    ['/books/cis/33', '2 Chronicles 36:18–21', [6, 8, 7]],
    ['/books/cis/33', 'Jeremiah 4:23, 27', [10, 11, 12]],
    ['/books/dar/17', 'Genesis 49:9–10', [0, 2, 1]],
    ['/books/cis/14', 'Matthew 5:17–18', [6, 8, 7]],
  ] as const)('on %s leaves %s and all in sight where they stood', async (path, name, links) => {
    await visit({ width: 1280, height: 844 }, path, async (page) => {
      await pressEach(page, links);
      const before = await boxesOf(page);
      await page.keyboard.press('Escape');
      const after = await boxesOf(page);
      expect(after.length).toBe(before.length - 1);
      const stayed = before.filter(
        ({ id, top, bottom }) => top < 844 && bottom > 0 && after.some((other) => other.id === id),
      );
      expect(stayed.some((box) => box.name.includes(name))).toBe(true);
      expect(after).toEqual(expect.arrayContaining(stayed));
    });
  });

  test.each([
    ['/books/sdp/8', 'Close', [0, 1, 2], 'foot'],
    ['/books/sdp/8', 'Escape', [0, 1, 2], 'foot'],
    ['/books/gc/18', 'Close', [1, 2, 3], 'line'],
    ['/books/gc/18', 'Escape', [1, 2, 3], 'line'],
  ] as const)(
    'on %s by %s, the line above the window, moves nothing and gives the link focus',
    async (path, how, links, place) => {
      await visit({ width: 1280, height: 844 }, path, async (page) => {
        await pressEach(page, links);
        const { id: closed, line, box } = await newestOf(page);
        await scrollPast(page, line, box, place);
        const top = await atRest(page);
        const before = await boxesOf(page);
        expect(
          await line.evaluate((element) => element.getBoundingClientRect().bottom),
        ).toBeLessThan(0);
        await closeBy(page, box, how);
        expect(await atRest(page)).toBe(top);
        const stayed = before.filter(
          (each) => each.id !== closed && each.top < 844 && each.bottom > 0,
        );
        expect(stayed.length).toBeGreaterThan(0);
        expect(await boxesOf(page)).toEqual(expect.arrayContaining(stayed));
        expect(await isFocused(line)).toBe(true);
      });
    },
  );

  describe.each(['Back', 'a reload'] as const)('is kept by %s', (back) => {
    test.each([
      ['/books/gc/18', [10, 11, 12]],
      ['/books/cis/33', [3, 4, 5]],
      ['/books/cis/33', [6, 8, 7]],
      ['/books/cis/33', [10, 11, 12]],
      ['/books/dar/17', [0, 2, 1]],
      ['/books/cis/14', [6, 8, 7]],
    ] as const)('on %s, links %j', async (path, links) => {
      await visit({ width: 1280, height: 844 }, path, async (page) => {
        await pressEach(page, links);
        await page.keyboard.press('Escape');
        const left = await viewOf(page);
        await RETURNS[back](page);
        expect(await viewOf(page)).toEqual(left);
      });
    });

    test.each([
      ['/books/sdp/8', 'Close', [0, 1, 2], 'foot'],
      ['/books/gc/18', 'Escape', [1, 2, 3], 'line'],
    ] as const)('on %s by %s, the line above the window', async (path, how, links, place) => {
      await visit({ width: 1280, height: 844 }, path, async (page) => {
        await pressEach(page, links);
        const { line, box } = await newestOf(page);
        await scrollPast(page, line, box, place);
        await closeBy(page, box, how);
        const left = await viewOf(page);
        await RETURNS[back](page);
        expect(await viewOf(page)).toEqual(left);
      });
    });
  });

  test('and a reload keeps them where a letter comes late and the boxes change their heights', async () => {
    await visit({ width: 1280, height: 844 }, '/books/ssp/12', async (page) => {
      await pressEach(page, [13, 15, 17, 16]);
      await page.keyboard.press('Escape');
      const left = await viewOf(page);
      const landed = Promise.withResolvers<void>();
      await page.route(/atkinson-next-italic/, async (route) => {
        await landed.promise;
        await route.continue();
      });
      const letters = page.waitForResponse(/atkinson-next-italic/);
      await page.reload({ waitUntil: 'commit' });
      await page.locator('.opened').nth(2).waitFor();
      await atRest(page);
      landed.resolve();
      await letters;
      await page.evaluate(() => document.fonts.ready);
      expect(await viewOf(page)).toEqual(left);
    });
  });
});
