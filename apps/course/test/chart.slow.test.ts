/* oxlint-disable effect/noAsyncFunction, effect/noNewPromise, effect/noTestLifecycleHooks, effect/noGlobals -- a browser check, a host boundary: Playwright and the built page's server answer with promises, and one browser and one server serve every case. */

/**
 * The chart in the built site: a record opened by its address, old and new, the way back to a
 * lesson, the two sheets kept from each other's boxes, the story whole under the head, and none of
 * the chart in what the other pages load. It needs `bun run build` first; `bun run test:slow` builds, then runs it.
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import type { Browser, Page } from '@playwright/test';
import { Schema } from 'effect';

import { serveDist } from '../scripts/serve.ts';
import { launch } from './chromium.ts';

const HEIGHT = 900;
const LESSON = '/lessons/33';
const RECORD = 'at=2300-snow';
const TITLE = 'The 2300 days: Snow, autumn 457 B.C. to the tenth day of the seventh month, 1844';
const WORDS = 'Whole years from autumn 457 B.C.: 456 years and a part, then 1843 years';

/** The most the front page's scripts and sheets may weigh gzipped: 131,416 B before the chart stood in the site, and a twentieth more. */
const FRONT_BUDGET = 137_986;

/** What the chart's own page weighed before, its opening script and sheet gzipped: reaching the chart from the site may never cost more. */
const STANDALONE = 190_791;

/** The most the chart may add, gzipped, to the scripts and sheets the front page loaded: 87,447 B when this was set, and a twentieth more. */
const ADDED_BUDGET = 91_819;

/** The most the scripts and sheets of the chart may weigh gzipped for a reader who opens it first: 215,087 B when this was set, and a twentieth more. */
const COLD_BUDGET = 225_841;

/** The packages the site and the chart both run on. */
const SHARED = [
  'effect',
  'effect-machine',
  'solid-js',
  '@solidjs/signals',
  '@solidjs/web',
  '@manna/atom-solid',
  '@manna/url-state',
];

/** What `packagesHeld` in `vite.config.ts` writes of the build: by script, by package, the folders its code was read from. */
const Held = Schema.Record(
  Schema.String,
  Schema.Record(Schema.String, Schema.Array(Schema.String)),
);

/** The colour of the site's name and of its entries in the head before the chart had one. */
const INK = 'rgb(31, 38, 34)';

/** The entries the head has had since: the tour's and the chart's. */
const NEW = ['The tour', 'The chart'];

/** A box: its left edge, its top, its width and its height, in px. */
type Box = readonly [left: number, top: number, width: number, height: number];

/**
 * Where boxes of the chart and of the head stood before the two were one site, at a window `HEIGHT`
 * tall. The chart's are measured from its own top, its stage as tall as the window with no head over it. The head's own
 * were measured with no entry for the tour or the chart. The site's boxes have the room above them for
 * their top (`roomOf`).
 */
const BEFORE = [
  {
    width: 390,
    head: {
      '.top': [20, 0, 350, 115.6],
      '.top .name': [20, 12, 161.4, 43.2],
      '.top nav a:nth-of-type(1)': [20, 60.4, 58.3, 43.2],
      '.top nav a:nth-of-type(2)': [102.3, 60.4, 40.2, 43.2],
      '.top nav a:nth-of-type(3)': [166.5, 60.4, 37.9, 43.2],
      '.top select': [242, 12.4, 128, 44],
    },
    site: {
      front: { '.stage': [20, 98.4, 350, 241.8], '.index': [20, 108, 350, 937] },
      lesson: { '.verse': [20, 18.4, 350, 310.6] },
    },
    chart: {
      '.stage': [0, 48, 390, HEIGHT - 48],
      '.reader h2': [57, 91.3, 262, 105.6],
      '.depths': [25, 1215.5, 340, 47.5],
    },
  },
  {
    width: 1280,
    head: {
      '.top': [162, 0, 956, 92.4],
      '.top .name': [162, 24, 161.4, 43.2],
      '.top nav a:nth-of-type(1)': [564.5, 25, 58.3, 43.2],
      '.top nav a:nth-of-type(2)': [646.8, 25, 40.2, 43.2],
      '.top nav a:nth-of-type(3)': [711, 25, 37.9, 43.2],
      '.top select': [990, 24.4, 128, 44],
    },
    site: {
      front: { '.stage': [162, 98.4, 956, 189], '.index': [162, 108, 956, 456.5] },
      lesson: { '.verse': [162, 18.4, 624, 206.3] },
    },
    chart: {
      '.stage': [0, 52, 1280, HEIGHT - 52],
      '.reader h2': [891, 99.3, 314, 79.2],
      '.depths': [859, 1130.2, 392, 47.5],
    },
  },
] satisfies ReadonlyArray<{
  readonly width: number;
  readonly head: Record<string, Box>;
  readonly site: Record<keyof typeof SAME_NAMES, Record<string, Box>>;
  readonly chart: Record<string, Box>;
}>;

const server = serveDist();
let browser: Browser;
beforeAll(async () => {
  browser = await launch([]);
});
afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

const urlOf = (path: string) => new URL(path, server.url).href;

/** Opens `path` in a browser of its own and reads it, and holds it to say no error and to need no scrolling sideways. */
const visit = async <A>(width: number, path: string, read: (page: Page) => Promise<A>) => {
  const context = await browser.newContext({
    viewport: { width, height: HEIGHT },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const errors: Array<string> = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(urlOf(path), { waitUntil: 'networkidle' });
  const found = await read(page);
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await context.close();
  expect({ path, errors, over }).toEqual({ path, errors: [], over: 0 });
  return found;
};

/** The boxes of the site whose names, `stage`, `index` and `verse`, the chart's sheet has too. */
const SAME_NAMES = { front: ['.stage', '.index'], lesson: ['.verse'] } as const;

/**
 * The first box of each selector with, for its top, the room kept above it: the gaps before it and
 * before each part it lies in. A longer text higher on the page moves none of it.
 */
const roomOf = async (page: Page, names: ReadonlyArray<string>) =>
  Object.fromEntries(
    await Promise.all(
      Object.entries(await boxesOf(page, names)).map(async ([name, [left, , width, height]]) => {
        const above = await page
          .locator(name)
          .first()
          .evaluate((box) => {
            const gapOf = (el: Element, parent: Element) => {
              const { top } = el.getBoundingClientRect();
              const before = [...parent.children]
                .slice(0, [...parent.children].indexOf(el))
                .map((each) => each.getBoundingClientRect())
                .filter((each) => each.height > 0 && each.bottom <= top + 1)
                .map((each) => each.bottom);
              return top - Math.max(parent.getBoundingClientRect().top, ...before);
            };
            let room = 0;
            for (let el = box; el.parentElement instanceof HTMLElement; el = el.parentElement)
              room += gapOf(el, el.parentElement);
            return room;
          });
        return [name, [left, above, width, height] satisfies Box] as const;
      }),
    ),
  );

/** Where the first box of each selector stands on the page, once its letters are here. */
const boxesOf = async (page: Page, names: ReadonlyArray<string>) => {
  await page.evaluate(() => document.fonts.ready);
  return Object.fromEntries(
    await Promise.all(
      names.map(async (name) => {
        const box = await page
          .locator(name)
          .first()
          .evaluate((el): Box => {
            const { left, top, width, height } = el.getBoundingClientRect();
            return [left, top + window.scrollY, width, height];
          });
        return [name, box] as const;
      }),
    ),
  );
};

/** Holds each box to where it stood, to a pixel, its top counted from `from`. */
const holds = (
  boxes: Readonly<Record<string, Box>>,
  before: Readonly<Record<string, Box>>,
  from = 0,
) => {
  const moved = Object.entries(before).map(([name, [left, top, width, height]]) => ({
    name,
    was: [left, top + from, width, height],
    now: boxes[name] ?? [],
  }));
  expect(
    moved.filter(
      ({ was, now }) =>
        now.length !== was.length || now.some((n, at) => Math.abs(n - (was[at] ?? 0)) > 1),
    ),
  ).toEqual([]);
};

/** Holds the first box of each selector of `before` on the page. */
const stands = async (page: Page, before: Readonly<Record<string, Box>>, from = 0) =>
  holds(await boxesOf(page, Object.keys(before)), before, from);

const followed = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name, exact: true }).click();

const headOf = (page: Page) =>
  page.locator('.top').evaluate((head) => head.getBoundingClientRect().bottom);

describe.each(BEFORE)('at $width', ({ width, head, site, chart }) => {
  test.each([`/chart?${RECORD}`, `/?${RECORD}`])('%s opens the record under the head', (path) =>
    visit(width, path, async (page) => {
      const panel = page.locator('.reader-panel');
      await panel.getByText(WORDS).waitFor();
      expect(await panel.locator('h2').innerText()).toBe(TITLE);
      expect(page.url()).toBe(urlOf(`/chart?${RECORD}`));
      expect(await page.title()).toBe('The chart · Prophecy and History');
      const entries = page.getByRole('navigation', { name: 'Site' }).getByRole('link');
      expect(await entries.allInnerTexts()).toEqual([
        'The path',
        'The tour',
        'The chart',
        'Books',
        'Index',
      ]);
      const rows = await entries.evaluateAll((all) =>
        all.map((each) => Math.round(each.getBoundingClientRect().top)),
      );
      expect(new Set(rows).size).toBe(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight),
      ).toBe(0);
    }),
  );

  test('a reader goes from a lesson to the chart, opens a record, and Back brings him to the lesson where he stood', () =>
    visit(width, LESSON, async (page) => {
      const heading = page.getByRole('heading', { level: 1 });
      const title = await heading.innerText();
      await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
      await page.evaluate(() => {
        const link = [...document.querySelectorAll('.top nav a')].find(
          (each) => each.textContent === 'The chart',
        );
        if (link instanceof HTMLElement) link.focus({ preventScroll: true });
      });
      await page.keyboard.press('Enter');
      await page.locator('.chart').waitFor();
      expect(new URL(page.url()).pathname).toBe('/chart');
      await page.getByRole('button', { name: 'Index', exact: true }).click();
      await page.locator('.index-item[data-id="2300-snow"]').click();
      await page.locator('.reader-panel').getByText(WORDS).waitFor();
      await page.goBack();
      await page.locator('.reader-panel').waitFor({ state: 'detached' });
      await page.goBack();
      await page.locator('.verse').first().waitFor();
      expect(await heading.innerText()).toBe(title);
      expect(page.url()).toBe(urlOf(LESSON));
      await page.waitForFunction(() => Math.abs(window.scrollY - 700) < 2);
    }));

  test.each([
    { from: 'its address', path: `/chart?${RECORD}`, ways: [] },
    {
      from: 'the index',
      path: '/chart?view=scroll',
      ways: ['.masthead .ctl:has-text("Index")', '.index-item[data-id="2300-snow"]'],
    },
    {
      from: 'its line on the chart',
      path: '/chart?view=scroll',
      ways: ['.stage-labels button[data-id="2300-snow"]'],
    },
  ])('Escape closes a record opened from $from, and the address lets it go', ({ path, ways }) =>
    visit(width, path, async (page) => {
      await ways.reduce(
        (before, way) => before.then(() => page.locator(way).first().click()),
        Promise.resolve(),
      );
      await page.locator('.reader-panel').getByText(WORDS).waitFor();
      await page.keyboard.press('Escape');
      await page.locator('.reader-panel').waitFor({ state: 'detached', timeout: 1500 });
      expect(new URL(page.url()).searchParams.has('at')).toBe(false);
    }),
  );

  test('an old address leaves nothing behind it to go Back to', () =>
    visit(width, LESSON, async (page) => {
      await page.goto(urlOf(`/?${RECORD}`));
      await page.locator('.reader-panel').waitFor();
      await page.goBack();
      await page.locator('.verse').first().waitFor();
      expect(page.url()).toBe(urlOf(LESSON));
    }));

  test.each([
    { path: '/', current: [] },
    { path: LESSON, current: [] },
    { path: '/chart', current: ['The chart'] },
    { path: '/stops', current: ['The tour'] },
  ])('the head of $path is as it was, but for its new entries', ({ path, current }) =>
    visit(width, path, async (page) => {
      const colours = await page
        .locator('.top a')
        .evaluateAll((all) => all.map((each) => [each.textContent, getComputedStyle(each).color]));
      const now = page.getByRole('navigation', { name: 'Site' }).locator('[aria-current="page"]');
      expect(await now.allInnerTexts()).toEqual([...current]);
      expect(colours.filter(([name]) => !NEW.includes(name ?? ''))).toEqual(
        ['Prophecy and History', 'The path', 'Books', 'Index'].map((name) => [name, INK]),
      );
      expect(colours.filter(([, colour]) => colour !== INK).map(([name]) => name)).toEqual([
        ...current,
      ]);
      await page.locator('.top nav a').evaluateAll((all, names) => {
        for (const each of all) if (names.includes(each.textContent ?? '')) each.remove();
      }, NEW);
      if (path !== '/chart') await stands(page, head);
    }),
  );

  test('the chart’s sheet moves no box of the site’s, once it is loaded', async () => {
    const front = await visit(width, '/', (page) => boxesOf(page, SAME_NAMES.front));
    const lesson = await visit(width, LESSON, (page) => boxesOf(page, SAME_NAMES.lesson));
    await visit(width, `/chart?${RECORD}`, async (page) => {
      await page.locator('.reader-panel').waitFor();
      await followed(page, 'The path');
      await stands(page, front);
      await page.evaluate((href) => {
        const link = document.querySelector(`a[href="${href}"]`);
        for (const part of document.querySelectorAll('details')) part.open = true;
        if (link instanceof HTMLElement) link.click();
      }, LESSON);
      await stands(page, lesson);
      expect(
        await page.evaluate(() =>
          [...document.styleSheets].some((sheet) =>
            [...sheet.cssRules].some(
              (rule) =>
                rule.cssText.includes('.chart1844)') && rule.cssText.includes('.reader-panel'),
            ),
          ),
        ),
      ).toBe(true);
    });
  });

  test.each([
    { name: 'front', path: '/' },
    { name: 'lesson', path: LESSON },
  ] as const)('the boxes of the $name stand where they stood', ({ name, path }) =>
    visit(width, path, async (page) => {
      holds(await roomOf(page, SAME_NAMES[name]), site[name]);
    }),
  );

  test('the site’s sheet moves no box of the chart’s', () =>
    visit(width, `/chart?${RECORD}&view=scroll&draw=2d`, async (page) => {
      await page.locator('.reader-panel').getByText(WORDS).waitFor();
      const from = await headOf(page);
      const [left, top, across, tall] = chart['.stage'];
      await stands(page, { ...chart, '.stage': [left, top, across, tall - from] }, from);
    }));

  test('the story told on the chart is whole under the head, to its last line', () =>
    visit(width, '/chart?chapter=seventh-month-1844', async (page) => {
      const last = page
        .locator('.chapter-body', { hasText: 'the tenth day of the seventh month' })
        .locator('p')
        .last();
      const seen = await last.evaluate((line) => {
        const text = line.closest('.story-text');
        const below =
          line.getBoundingClientRect().bottom - (text?.getBoundingClientRect().bottom ?? 0);
        if (text instanceof HTMLElement) text.scrollTop += Math.ceil(below) + 1;
        const { left, bottom } = line.getBoundingClientRect();
        const story = document.querySelector('.story')?.getBoundingClientRect();
        return {
          isHere: line.contains(document.elementFromPoint(left + 4, bottom - 6)),
          end: story?.bottom ?? 0,
          window: window.innerHeight,
          bottom,
        };
      });
      expect(seen.isHere).toBe(true);
      expect(seen.end).toBeLessThanOrEqual(seen.window);
      expect(seen.bottom).toBeLessThanOrEqual(seen.window);
    }));
});

describe('what a page loads', () => {
  /** The files of the site that the page at `path` asks for. */
  const asked = async (path: string) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: HEIGHT } });
    const page = await context.newPage();
    const names: Array<string> = [];
    page.on('request', (request) => names.push(new URL(request.url()).pathname));
    await page.goto(urlOf(path), { waitUntil: 'networkidle' });
    await context.close();
    return names.filter((name) => name.startsWith('/assets/') || name.startsWith('/course/'));
  };

  test('the chart’s code, sheet, faces and records are asked for on its own page alone', async () => {
    const [front, lesson, chart] = await Promise.all([
      asked('/'),
      asked(LESSON),
      asked(`/chart?${RECORD}`),
    ]);
    const own = chart.filter((name) => !front.includes(name));
    for (const kind of ['.js', '.css', '.json', '.ttf'])
      expect(own.filter((name) => name.endsWith(kind))).not.toEqual([]);
    expect(lesson.filter((name) => own.includes(name) && !name.endsWith('.woff2'))).toEqual([]);
  });

  /** What the scripts and sheets among `names` weigh gzipped, in bytes. */
  const weightOf = async (names: ReadonlyArray<string>) => {
    const built = names.filter((name) => /\.(?:js|css)$/.test(name));
    expect(built).not.toEqual([]);
    const sizes = await Promise.all(
      built.map(async (name) => {
        const answer = await fetch(urlOf(name));
        return Bun.gzipSync(await answer.arrayBuffer()).length;
      }),
    );
    return sizes.reduce((all, size) => all + size, 0);
  };

  test('the front page weighs no more than a twentieth over what it did', async () => {
    expect(await weightOf(await asked('/'))).toBeLessThanOrEqual(FRONT_BUDGET);
  });

  test('the chart adds no more than a twentieth over what it did to what the front page loaded, and less than its own page weighed', async () => {
    const [front, chart] = await Promise.all([asked('/'), asked(`/chart?${RECORD}`)]);
    const added = await weightOf(chart.filter((name) => !front.includes(name)));
    expect(added).toBeLessThanOrEqual(ADDED_BUDGET);
    expect(added).toBeLessThan(STANDALONE);
  });

  test('the chart opened first weighs no more than a twentieth over what it did', async () => {
    expect(await weightOf(await asked(`/chart?${RECORD}`))).toBeLessThanOrEqual(COLD_BUDGET);
  });

  test('each page asks for the view it draws and no other', async () => {
    const views = await Promise.all(
      [
        '/',
        LESSON,
        '/stops',
        '/stops/rome',
        '/stops/the-seven-times',
        `/chart?${RECORD}`,
        `/?${RECORD}`,
      ].map(async (path) => {
        const names = await asked(path);
        return names.flatMap(
          (name) => /^\/assets\/(front|reading|stop-view|app)-.*\.js$/.exec(name)?.[1] ?? [],
        );
      }),
    );
    expect(views).toEqual([
      ['front'],
      ['reading'],
      ['reading'],
      ['reading'],
      ['stop-view'],
      ['app'],
      ['app'],
    ]);
  });

  test('the chart and the site run on one copy of each package they share', async () => {
    const names = (await asked(`/chart?${RECORD}`)).filter((name) => name.endsWith('.js'));
    expect(names.toSorted()).toEqual([...new Set(names)].toSorted());
    const answer = await fetch(urlOf('/.vite/packages.json'));
    const held = Schema.decodeUnknownSync(Held)(await answer.json());
    const scripts = names.map((name) => held[name.slice(1)]);
    expect(names.filter((name) => !(name.slice(1) in held))).toEqual([]);
    const copies = SHARED.map((name) => ({
      name,
      folders: [...new Set(scripts.flatMap((each) => each?.[name] ?? []))],
    }));
    expect(copies.filter(({ folders }) => folders.length !== 1)).toEqual([]);
  });
});
