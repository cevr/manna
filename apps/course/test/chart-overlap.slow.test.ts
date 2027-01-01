/* oxlint-disable effect/noAsyncFunction, effect/noTestLifecycleHooks, eslint/no-await-in-loop, effect/noNullish, effect/noNewPromise -- a browser harness, a host boundary: it serves the built page and reads every box Chromium lays out through Playwright's promises, one browser for the file and one page for each size, as test/browser.slow.test.ts does. */

/**
 * No two things on the screen lie on each other. Along the whole journey (the opening on the
 * whole span, every station and the camera half way between each two, and the procession of the
 * events to come screen by screen as it rises over the axis and is read down), in free
 * exploration in every view, at a desk's sizes and a phone's (and on the phone with a record, an
 * event to come and a question open at each depth), the on-screen box of every piece of text and
 * every control is collected, the drawing's names among them, and none may cross another unless
 * one holds the other, nor be cut by the screen or by a box that clips it, nor have a drawn leader
 * run through it. Each place is measured once the camera has settled there. The chart's tap
 * areas are left out: they lie unseen over the scan, nested as the chart's own boxes are, and the
 * tap tests hold them.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';

import { journey, TO_COME } from '../src/chart/journey.ts';
import { collisions, openingFaults, quiet } from './collisions.ts';
import { neverWhole } from './sideways.ts';
import { layout } from '../src/chart/layout.ts';
import { entries } from '../src/chart/records.ts';
import { serveDist } from '../scripts/serve.ts';
import { launch, warm } from './chromium.ts';

const SAFE = ['--use-mock-keychain', '--password-store=basic', '--enable-unsafe-webgpu'] as const;
const VIEWS = ['scroll', 'plumb', 'chart'] as const;
const SIZES = [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
] as const;
const DEPTHS = ['line', 'paragraph', 'argument', 'source'] as const;
const AXES = ['scroll', 'plumb'] as const;
const OPENED = ['2300-miller', 'seven-last-plagues', 'tabernacles-antitype'] as const;
/** The parts the way down the procession is read in, a case each. */
const PARTS = [1, 2, 3, 4] as const;
/** The id each label the stage draws carries: a period's one line, and each band drawn apart from the lines. */
const drawnIn = (view: (typeof AXES)[number]) => {
  const placed = layout(entries, { view, width: 1440, height: 900 });
  return [...placed.lines.map((line) => line.id), ...placed.bands.map((band) => band.id)];
};

/** Where the journey is measured, in screens of scroll: each station, and half way between each two. */
const places = journey.stations.flatMap((station, index) => {
  const at = station.at + Number(station.kind === TO_COME);
  const between = journey.stations.slice(index + 1, index + 2).map((next) => ({
    name: `between ${station.id} and ${next.id}`,
    p: (station.at + station.hold + next.at) / 2,
  }));
  return [{ name: `at ${station.id}`, p: at + 0.001 }, ...between];
});
const rising = journey.stations
  .filter((station) => station.kind === TO_COME)
  .map((station) => ({ name: 'the procession rising over the axis', p: station.at + 0.5 }));

let browser: Browser;
let server: ReturnType<typeof serveDist>;

beforeAll(async () => {
  server = serveDist();
  browser = await launch([...SAFE, '--use-angle=swiftshader', '--enable-features=Vulkan']);
});

beforeAll(() => warm(browser, `${server.url.href}chart?view=scroll&draw=webgl2`));

afterAll(async () => {
  await browser.close();
  await server.stop(true);
});

const states = [
  { name: 'free exploration', view: 'scroll' },
  { name: 'free exploration', view: 'plumb' },
  { name: 'free exploration', view: 'chart' },
] as const;

describe.each(SIZES)('nothing lies on anything at $width by $height', (size) => {
  let context: BrowserContext;
  let page: Page;

  beforeAll(async () => {
    context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    page = await context.newPage();
  });

  afterAll(async () => {
    await context.close();
  });

  test.each(states)('$view view, $name', async (state) => {
    await page.goto(`${server.url.href}chart?view=${state.view}&draw=webgl2`);
    await quiet(page);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await quiet(page);
    expect(await collisions(page)).toEqual([]);
  });

  test.each(
    OPENED.flatMap((at) =>
      [0, 12, journey.stations.length - 1].map((step) => ({ at, step: String(step) })),
    ),
  )('$at open beside the journey and the procession, at step $step', async ({ at, step }) => {
    await page.goto(`${server.url.href}chart?step=${step}&at=${at}&draw=webgl2`);
    await page.locator('.reader').waitFor({ state: 'visible', timeout: 3000 });
    await quiet(page);
    expect(await collisions(page)).toEqual([]);
  });

  test('the arrival, Across, shows every line and band at once, each shown whole and its own under a tap', async () => {
    await page.goto(`${server.url.href}chart?view=scroll&draw=webgl2`);
    await page.locator('.chart[data-mode="Exploring"]').waitFor();
    await quiet(page);
    expect(await openingFaults(page, drawnIn('scroll'))).toEqual([]);
  });

  /** The braid of the events to come, standing still. */
  const braidShown = async () => {
    await page.goto(`${server.url.href}chart?step=${String(journey.stations.length - 1)}&draw=2d`);
    const braid = page.locator('.procession .braid');
    await braid.waitFor({ state: 'visible', timeout: 3000 });
    await quiet(page);
    return braid;
  };

  test('the events to come: nothing in the sideways scroller is cut for good, and the keyboard scrolls it', async () => {
    const braid = await braidShown();
    expect(await neverWhole(page, '.procession .braid')).toEqual([]);
    if (!(await braid.evaluate((el) => el.scrollWidth > el.clientWidth))) return;
    await braid.focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(
      () => (document.querySelector('.procession .braid')?.scrollLeft ?? 0) > 0,
    );
  });

  test('the events to come: a piece wider than the sideways scroller is read as cut for good', async () => {
    const braid = await braidShown();
    if (!(await braid.evaluate((el) => el.scrollWidth > el.clientWidth))) return;
    await braid.evaluate((el) => {
      const piece = document.createElement('p');
      piece.dataset['piece'] = '';
      piece.textContent = 'wider than the view';
      piece.style.cssText = 'position:absolute;top:0;left:900px;width:3000px;margin:0';
      el.firstElementChild?.append(piece);
    });
    expect(await neverWhole(page, '.procession .braid')).toEqual(['wider than the view']);
  });

  test('the events to come: words in a box that does not scroll are read as cut by it', async () => {
    const braid = await braidShown();
    if (!(await braid.evaluate((el) => el.scrollWidth > el.clientWidth))) return;
    await page.locator('.procession-head').evaluate((el) => {
      const held = document.createElement('div');
      held.style.cssText = 'overflow:hidden;width:60px;white-space:nowrap';
      held.innerHTML = '<span class="held">cut by a box that does not scroll</span>';
      el.prepend(held);
      held.scrollIntoView({ block: 'center' });
    });
    await quiet(page);
    expect((await collisions(page)).filter((hit) => hit.includes('span.held'))).toContainEqual(
      expect.stringContaining('cut by div.'),
    );
  });

  /** The events to come with a box laid in the sideways scroller, most of it past the edge; none where the scroller holds it all. */
  const cutBox = async () => {
    await page.goto(`${server.url.href}chart?step=${String(journey.stations.length - 1)}&draw=2d`);
    const braid = page.locator('.procession .braid');
    await braid.waitFor({ state: 'visible', timeout: 3000 });
    if (!(await braid.evaluate((el) => el.scrollWidth > el.clientWidth))) return [];
    await page.locator('.corner-map .map-says').first().waitFor({ timeout: 3000 });
    await braid.evaluate((el) => {
      el.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    await quiet(page);
    await braid.evaluate((el) => {
      const [track, says] = [el.firstElementChild, document.querySelector('.corner-map .map-says')];
      const box = document.createElement('button');
      box.className = 'cut-box';
      box.textContent = 'cut by the scroller';
      const top = (says?.getBoundingClientRect().top ?? 0) - el.getBoundingClientRect().top;
      box.style.cssText = `position:absolute;z-index:9;top:${String(top)}px;left:${String(el.clientWidth - 80)}px;width:300px;height:40px;white-space:nowrap`;
      track?.append(box);
    });
    const hits = async () => {
      await quiet(page);
      return (await collisions(page)).filter((hit) => /cut-box|over-both/.test(hit));
    };
    return [{ braid, hits }];
  };
  const isOnWords = (hit: string) => /p\.(?:map-says|map-event|by|note) /.test(hit);
  const onMap = (hit: string) => hit.includes('cut-box') && isOnWords(hit);
  const onPiece = (hit: string) => hit.includes('cut-box') && hit.includes('over-both');

  /** Lays a piece over what is seen of the cut box and over the words of the map. */
  const layOver = (braid: Locator) =>
    braid.evaluate((el) => {
      const says = document.querySelector('.corner-map .map-says')?.getBoundingClientRect();
      const right = el.getBoundingClientRect().right;
      const frame = document.querySelector('.chart1844')?.getBoundingClientRect().top ?? 0;
      const piece = document.createElement('p');
      piece.className = 'over-both';
      piece.textContent = 'over what is seen of the box and over the words of the map '.repeat(4);
      piece.style.cssText = `position:fixed;z-index:99;margin:0;overflow:visible;white-space:nowrap;top:${String((says?.top ?? 0) - frame)}px;left:${String(right - 60)}px`;
      document.querySelector('.procession')?.append(piece);
    });

  test('the events to come: a box the sideways scroller cuts does not meet what lies past its edge', async () => {
    for (const { hits } of await cutBox()) {
      expect((await hits()).filter(onMap)).toEqual([]);
    }
  });

  test('the events to come: a box the sideways scroller cuts meets what lies over the part it shows', async () => {
    for (const { braid, hits } of await cutBox()) {
      await layOver(braid);
      const over = await hits();
      expect(over.filter(onPiece).length).toBeGreaterThan(0);
      expect(over.some((hit) => hit.includes('over-both') && isOnWords(hit))).toBe(true);
    }
  });

  test('the events to come: a box the sideways scroller cuts meets it still when scrolled along', async () => {
    for (const { braid, hits } of await cutBox()) {
      await layOver(braid);
      await page.locator('.over-both').evaluate((piece) => {
        piece.textContent = 'over the box';
        const right = document.querySelector('.braid')?.getBoundingClientRect().right ?? 0;
        piece.style.left = `${String(right - 100)}px`;
      });
      await braid.evaluate((el) => {
        el.scrollTo({ left: 240, behavior: 'instant' });
      });
      expect((await hits()).filter(onPiece).length).toBeGreaterThan(0);
    }
  });

  test('the events to come: a box the sideways scroller cuts meets the words of the map once the scroller cuts nothing', async () => {
    for (const { braid, hits } of await cutBox()) {
      await braid.evaluate((el) => {
        el.scrollTo({ left: 0, behavior: 'instant' });
        el.style.overflow = 'visible';
      });
      expect((await hits()).filter(onMap).length).toBeGreaterThan(0);
    }
  });

  /** The events to come with the map's words lying across the foot of the screen; none where no map stands. */
  const mapAtFoot = async () => {
    await page.goto(`${server.url.href}chart?step=${String(journey.stations.length - 1)}&draw=2d`);
    await page.locator('.procession .braid').waitFor({ timeout: 3000 });
    const words = page.locator('.corner-map .map-says').first();
    if (!(await words.isVisible())) return [];
    await words.evaluate((el) => {
      const box = el.getBoundingClientRect();
      document
        .querySelector('.scroller')
        ?.scrollBy({ top: box.top + 10 - innerHeight, behavior: 'instant' });
    });
    const cut = async () => {
      await quiet(page);
      return (await collisions(page)).filter((hit) => /^cut by the screen: p\.map-/.test(hit));
    };
    return [{ words, cut }];
  };

  test('the events to come: the map’s words at the foot of the screen are not cut while the map scrolls', async () => {
    for (const { cut } of await mapAtFoot()) {
      expect(await cut()).toEqual([]);
    }
  });

  test('the events to come: the map’s words at the foot of the screen are cut when the map is held there', async () => {
    for (const { words, cut } of await mapAtFoot()) {
      const across = await words.evaluate((el) => {
        const box = el.getBoundingClientRect();
        return box.top < innerHeight && box.bottom > innerHeight;
      });
      expect(across).toBe(true);
      await page.locator('.corner-map').evaluate((el) => {
        const edge = document.querySelector('.scroller')?.getBoundingClientRect().top ?? 0;
        el.style.top = `${String(el.getBoundingClientRect().top - edge)}px`;
      });
      expect((await cut()).length).toBeGreaterThan(0);
    }
  });

  /**
   * The journey is read with motion on. Its page arrives with motion reduced, so that no hook waits
   * the seconds the opening's camera takes to fly, and turns motion on before the first place.
   */
  describe.each(AXES)('the journey in the %s view', (view) => {
    let journeyPage: Page;
    let journeyContext: BrowserContext;

    beforeAll(async () => {
      journeyContext = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      journeyPage = await journeyContext.newPage();
      await journeyPage.goto(`${server.url.href}chart?view=${view}&draw=webgl2`);
      await journeyPage.locator('.masthead .ctl', { hasText: 'Travel' }).tap();
      await journeyPage.locator('.chart[data-mode="Opening"]').waitFor();
      await quiet(journeyPage);
      await journeyPage.emulateMedia({ reducedMotion: 'no-preference' });
      const moves = () => matchMedia('(prefers-reduced-motion: no-preference)').matches;
      expect(await journeyPage.evaluate(moves)).toBe(true);
    });

    afterAll(async () => {
      await journeyContext.close();
    });

    const scrollTo = async (p: number) => {
      await journeyPage.evaluate((to) => {
        const el = document.querySelector('.scroller');
        if (el !== null) el.scrollTop = to * el.clientHeight;
      }, p);
      await journeyPage.evaluate(
        () =>
          new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(0)))),
      );
      await quiet(journeyPage);
    };

    test.each([...places, ...rising])('$name', async (place) => {
      await scrollTo(place.p);
      expect(await collisions(journeyPage)).toEqual([]);
    });

    test.each(PARTS)('the procession, read down screen by screen, part %i', async (part) => {
      const last = journey.stations.at(-1);
      const from = (last?.at ?? 0) + 1;
      const screens = await journeyPage.evaluate(() => {
        const el = document.querySelector('.scroller');
        if (el === null) return 0;
        return (el.scrollHeight - el.clientHeight) / el.clientHeight;
      });
      expect(screens).toBeGreaterThan(from);
      const stops = Array.from(
        { length: Math.floor((screens + 0.01 - from) / 0.75) + 1 },
        (_stop, index) => from + index * 0.75,
      );
      const share = Math.ceil(stops.length / PARTS.length);
      const seen: string[] = [];
      for (const p of stops.slice((part - 1) * share, part * share)) {
        await scrollTo(Math.min(p, screens));
        seen.push(...(await collisions(journeyPage)).map((hit) => `at ${p.toFixed(2)}: ${hit}`));
      }
      expect(seen).toEqual([]);
    });
  });

  describe.each(
    VIEWS.flatMap((view) => OPENED.map((at) => ({ view, at }))).filter(() => size.width < 760),
  )('$at open in the $view view', (open) => {
    beforeAll(async () => {
      await page.goto(
        `${server.url.href}chart?view=${open.view}&at=${open.at}&depth=line&draw=webgl2`,
      );
      await page.locator('.reader').waitFor({ state: 'visible', timeout: 3000 });
    });

    test.each(DEPTHS)('at %s depth', async (depth) => {
      const toggle = page.locator(`.reader .depth[data-depth="${depth}"]`);
      await toggle.evaluate((el: HTMLButtonElement) => {
        if (el.getAttribute('aria-pressed') !== 'true') el.click();
      });
      await page.locator(`.reader .depth[data-depth="${depth}"][aria-pressed="true"]`).waitFor();
      await quiet(page);
      expect(new URL(page.url()).searchParams.get('depth') ?? 'line').toBe(depth);
      expect(await collisions(page)).toEqual([]);
    });
  });
});
