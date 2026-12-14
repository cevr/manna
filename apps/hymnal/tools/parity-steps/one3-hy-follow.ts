/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noNewPromise -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does, and wait on the page's frames inside it. */

/**
 * The follow's parity steps (unit one3-hy-follow), run by
 * `tools/web-parity.ts` on both targets and compared there, named
 * `follow any: <what>` (`--steps '^follow '`). With Sound off (the score
 * clock) hymn 695 plays: before Play the sung words are a region
 * `Sung words` with its key shortcuts, each line one element named by its
 * words and none current; Play counts one bar in over the first line, a
 * progress bar `Count-in` read as `Beat <k> of <n>`, the line selected with
 * nothing lit; then the sung line is current (`aria-current`), its sung
 * syllable in the accent and the rest muted, and the marks move on line by
 * line. Hymn 100 follows down its page; a wheel holds the follow and shows
 * `Resume follow`, whose press scrolls back to the sung line. The keys hold
 * a seek: Enter takes it (the marker and the status, read as `Line <r> of
 * <n>, sung line <l>, word <w> of <m>`), the arrows step it, Escape cancels,
 * Enter plays from the choice. Hymn 181, with no syllable times, lights its
 * sung line whole on the soft tint, and a held seek on it says `Line timing
 * only`. With Sound on, hymn 100's intro is a progress bar `Introduction`
 * before its first line. A still press held on the words takes the hold,
 * its lift plays from it. Each beat mark of the count-in pulses as it
 * lights and a held seek's end scrolls back in motion; under Reduce Motion
 * (the browser's \`prefers-reduced-motion\`) the marks light with no pulse
 * and the end stands back at once. A still press on a chord (chords on)
 * of a playing hymn opens the chord's sheet and takes no hold.
 */

import type { Locator, Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

const press = (page: Page, name: string) =>
  page
    .getByRole('button', { name, exact: true })
    .filter({ visible: true })
    .first()
    .click({ timeout: 5000 });

/** Pauses hymn `n` if it plays, so a step that left it paused ends no later step's page. */
const pause = (page: Page, n: number) =>
  page
    .getByRole('button', { name: `Pause hymn ${n}`, exact: true })
    .filter({ visible: true })
    .first()
    .click({ timeout: 2000 })
    .catch(() => undefined);

/** Polls `read` every 50 ms until `done` holds of its answer, up to `ms`; the last answer. */
const until = async <A>(read: () => Promise<A>, done: (a: A) => boolean, ms: number) => {
  let last = await read();
  for (let t = 0; t < ms && !done(last); t += 50) {
    await Bun.sleep(50);
    last = await read();
  }
  return last;
};

/**
 * The page's lines in order: each one's name, its state, its words' text
 * runs counted by their computed colour (muted, or not: the accent, which
 * the themes share with the ink), and whether it or a part of it lies on
 * the soft tint; colours resolved in the line's own scope.
 */
const lines = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[data-testid="line"]')].map((line) => {
      const resolve = (prop: 'color' | 'backgroundColor', name: string) => {
        const probe = document.createElement('span');
        probe.style[prop] = `var(--${name})`;
        line.append(probe);
        const c = getComputedStyle(probe)[prop];
        probe.remove();
        return c;
      };
      const muted = resolve('color', 'muted');
      const soft = resolve('backgroundColor', 'soft');
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      const inks: string[] = [];
      for (let n = walker.nextNode(); n !== null; n = walker.nextNode()) {
        const parent = n.parentElement;
        if (parent === null || parent.closest('[aria-hidden="true"]') !== null) continue;
        if ((n.textContent ?? '').trim() === '') continue;
        inks.push(getComputedStyle(parent).color);
      }
      const box = line.getBoundingClientRect();
      return {
        name: line.getAttribute('aria-label') ?? '',
        current: line.getAttribute('aria-current') === 'true',
        selected: line.getAttribute('aria-selected') === 'true',
        accent: inks.filter((c) => c !== muted).length,
        muted: inks.filter((c) => c === muted).length,
        tinted: [line, ...line.querySelectorAll('*')].some(
          (el) => getComputedStyle(el).backgroundColor === soft,
        ),
        top: Math.round(box.top),
      };
    }),
  );

type Line = Awaited<ReturnType<typeof lines>>[number];

const currentOf = (all: ReadonlyArray<Line>) => all.findIndex((l) => l.current);

/** The progress bar named `name`: its value's bounds, its value's words. */
const progress = async (page: Page, name: string) => {
  const bar = page.getByRole('progressbar', { name, exact: true }).first();
  if ((await bar.count()) === 0) return 'none';
  return `max=${await bar.getAttribute('aria-valuemax')} text=${(await bar.getAttribute('aria-valuetext'))?.replace(/\d+/, 'k')}`;
};

const status = (page: Page) =>
  page
    .getByTestId('reader-seek-status')
    .first()
    .evaluate((el) => `${el.getAttribute('aria-live')} ${el.getAttribute('aria-label')}`)
    .catch(() => 'none');

/** Whether a beat mark of the count-in was seen scaled (its pulse) in `ms` of samples. */
const pulsed = (page: Page, ms: number) =>
  page.evaluate(async (span) => {
    const end = performance.now() + span;
    let marks = 0;
    let scaled = false;
    while (performance.now() < end) {
      const all = [...document.querySelectorAll('[data-testid="count-in-mark"]')];
      marks = Math.max(marks, all.length);
      for (const el of all) {
        const t = getComputedStyle(el).transform;
        if (t !== 'none' && new DOMMatrix(t).a > 1.01) scaled = true;
      }
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    return `marks ${marks > 0} pulse ${scaled}`;
  }, ms);

/** Holds a seek by the keys on the playing page, steps it `down` lines, cancels it, and says whether the page stood back at once (its scroll after one frame where it rests after a second). */
const endsAtOnce = async (page: Page, area: Locator, down: number) => {
  await area.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  for (let k = 0; k < down; k++) {
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(700);
  const scroll = page.getByTestId('hymn-scroll').first();
  const held = await scroll.evaluate((el) => el.scrollTop);
  const first = await scroll.evaluate(async (el) => {
    el.ownerDocument.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return el.scrollTop;
  });
  await page.waitForTimeout(1200);
  const rest = await scroll.evaluate((el) => el.scrollTop);
  return `moved back ${Math.abs(rest - held) > 40} at once ${Math.abs(first - rest) <= 2}`;
};

const shown = async (target: Locator) => ((await target.count()) > 0 ? 'shown' : 'none');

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

export async function followSteps({ browser, base, step, settle, watch }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  watch(page);
  const area = () => page.getByRole('region', { name: 'Sung words', exact: true }).first();

  await open(page, base, 695, { sound: 'false' });
  await settle(page);
  await step(
    'follow any: the words a region Sung words, each line named by its words, none current',
    async () => {
      const region = `${await area().getAttribute('aria-keyshortcuts')} tabindex=${await area().getAttribute('tabindex')}`;
      const all = await lines(page);
      return `${region} | ${all.map((l) => `${l.name}${l.current ? ' *' : ''}${l.selected ? ' sel' : ''}`).join(' / ')}`;
    },
  );
  await press(page, 'Play hymn 695');
  await step('follow any: Play counts one bar in over the first line, nothing lit', async () => {
    const bar = await until(
      () => progress(page, 'Count-in'),
      (p) => p !== 'none',
      6000,
    );
    const all = await lines(page);
    const sel = all.findIndex((l) => l.selected);
    return `${bar} | selected line ${sel} current ${currentOf(all)} lit ${all[sel]?.accent ?? -1} tinted ${all[sel]?.tinted}`;
  });
  await step(
    'follow any: after the count the sung line is current, its sung syllable in the accent, the rest muted',
    async () => {
      const all = await until(
        () => lines(page),
        (a) => a.some((l) => l.current && l.accent === 1),
        10000,
      );
      const at = currentOf(all);
      const one = all[at];
      return `line ${at} accent ${one?.accent} muted>1 ${(one?.muted ?? 0) > 1} others current ${all.filter((l) => l.current).length} count-in ${await progress(page, 'Count-in')}`;
    },
  );
  await step('follow any: the marks move on to the next line', async () => {
    const all = await until(
      () => lines(page),
      (a) => currentOf(a) >= 1,
      15000,
    );
    return `line ${currentOf(all)} selected ${all.filter((l) => l.selected).length}`;
  });
  await pause(page, 695);

  await open(page, base, 100, { sound: 'false' });
  await settle(page);
  await press(page, 'Play hymn 100');
  await step('follow any: each beat mark of the count-in pulses as it lights', () =>
    pulsed(page, 1500),
  );
  const scroll = page.getByTestId('hymn-scroll').first();
  const top = () => scroll.evaluate((el) => el.scrollTop).catch(() => -1);
  await step('follow any: the page follows the sung line down', async () => {
    const all = await until(
      () => lines(page),
      (a) => currentOf(a) >= 7,
      60000,
    );
    const at = all[currentOf(all)];
    return `line ${currentOf(all)} scrolled ${(await top()) > 100} in the upper half ${(at?.top ?? 0) > 0 && (at?.top ?? 900) < 470}`;
  });
  await step('follow any: a wheel holds the follow and shows Resume follow', async () => {
    const box = await scroll.boundingBox();
    if (!box) throw new Error('no scroll');
    await page.mouse.move(box.x + box.width / 2, box.y + 300);
    await page.mouse.wheel(0, -2000);
    await page.waitForTimeout(800);
    const pill = page.getByRole('button', { name: 'Resume follow', exact: true });
    return `pill ${await shown(pill)} top ${await top()}`;
  });
  await step(
    'follow any: Resume follow scrolls back to the sung line and follows again',
    async () => {
      await press(page, 'Resume follow');
      await page.waitForTimeout(1200);
      const all = await lines(page);
      const at = all[currentOf(all)];
      const pill = page.getByRole('button', { name: 'Resume follow', exact: true });
      return `pill ${await shown(pill)} sung line in view ${(at?.top ?? 0) > 0 && (at?.top ?? 900) < 600}`;
    },
  );
  await step('follow any: Enter on the words holds a seek, read by line and word', async () => {
    await area().focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    return `${await status(page)} | marker ${await shown(page.getByTestId('reader-seek-marker'))}`
      .replace(/sung line \d+/, 'sung line l')
      .replace(/Line \d+ of/, 'Line r of')
      .replace(/word \d+ of \d+/, 'word w of m');
  });
  await step('follow any: ArrowDown steps the seek a line', async () => {
    const before = await status(page);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(300);
    const after = await status(page);
    const n = (s: string) => Number(/sung line (\d+)/.exec(s)?.[1] ?? 0);
    return `moved ${n(after) - n(before)}`;
  });
  await step('follow any: Escape cancels the seek', async () => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    return `status ${await status(page)} marker ${await shown(page.getByTestId('reader-seek-marker'))}`;
  });
  await step('follow any: Enter, ArrowDown twice, Enter plays from the chosen line', async () => {
    await area().focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    for (let k = 0; k < 2; k++) {
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(200);
    }
    const chosen = Number(/sung line (\d+)/.exec(await status(page))?.[1] ?? 0) - 1;
    await page.keyboard.press('Enter');
    const all = await until(
      () => lines(page),
      (a) => currentOf(a) === chosen,
      3000,
    );
    return `plays from the chosen line ${currentOf(all) === chosen} marker ${await shown(page.getByTestId('reader-seek-marker'))}`;
  });
  await step(
    'follow any: a still press on the words takes the hold at the sung line, its lift plays from it',
    async () => {
      await page.waitForTimeout(1000);
      const all = await lines(page);
      const pick = all.findIndex((l) => l.top > 150 && l.top < 600);
      const b = await page.locator('[data-testid="line"]').nth(Math.max(0, pick)).boundingBox();
      if (pick < 0 || !b) return `no line in view: ${all.map((l) => l.top).join(' ')}`;
      await page.mouse.move(b.x + 40, b.y + b.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(700);
      const held = await shown(page.getByTestId('reader-seek-marker'));
      const said = await status(page);
      const chosen = Number(/sung line (\d+)/.exec(said)?.[1] ?? 0) - 1;
      await page.mouse.up();
      const after = await until(
        () => lines(page),
        (a) => currentOf(a) === chosen,
        3000,
      );
      return `held ${held} at the sung line ${chosen === currentOf(all)} after ${await shown(page.getByTestId('reader-seek-marker'))} plays from it ${currentOf(after) === chosen}`;
    },
  );
  await pause(page, 100);

  await open(page, base, 181, { sound: 'false', intro: 'false' });
  await settle(page);
  await press(page, 'Play hymn 181');
  await step(
    'follow any: a line with no syllable times lights whole on the soft tint',
    async () => {
      const all = await until(
        () => lines(page),
        (a) => a.some((l) => l.current),
        8000,
      );
      const one = all[currentOf(all)];
      return `line ${currentOf(all)} muted ${one?.muted} tinted ${one?.tinted}`;
    },
  );
  await step('follow any: a held seek on a line-timed hymn says Line timing only', async () => {
    await area().focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    const note = page.getByTestId('reader-seek-line-only');
    const said = (await status(page)).replace(/\d+/g, 'n');
    const text = (await note.count()) > 0 ? await note.innerText() : 'none';
    await page.keyboard.press('Escape');
    return `${text} | ${said}`;
  });
  await pause(page, 181);

  await open(page, base, 100, {});
  await settle(page);
  await press(page, 'Play hymn 100');
  await step(
    'follow any: with Sound on the intro before the first line is a progress bar Introduction',
    async () => {
      const bar = page.getByRole('progressbar', { name: 'Introduction', exact: true }).first();
      await bar.waitFor({ state: 'attached', timeout: 10000 }).catch(() => undefined);
      if ((await bar.count()) === 0) return 'none';
      return `max=${await bar.getAttribute('aria-valuemax')} text=${(await bar.getAttribute('aria-valuetext'))?.replace(/\d+/, 'k')}`;
    },
  );
  await step('follow any: a held seek ended scrolls back to the sung line in motion', async () => {
    await until(
      () => lines(page),
      (a) => currentOf(a) >= 2,
      20000,
    );
    return endsAtOnce(page, area(), 6);
  });
  await pause(page, 100);

  await open(page, base, 100, { sound: 'false', chords: 'true' });
  await settle(page);
  await press(page, 'Play hymn 100');
  await step(
    'follow any: a still press on a chord on a playing hymn opens its sheet and takes no hold',
    async () => {
      await until(
        async () => `${await progress(page, 'Count-in')} ${currentOf(await lines(page))}`,
        (seen) => seen.startsWith('none ') && !seen.endsWith(' -1'),
        10000,
      );
      const chord = page.getByRole('button', { name: 'Db', exact: true }).first();
      const b = await chord.boundingBox();
      if (!b) return 'no Db chord';
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(700);
      const held = await shown(page.getByTestId('reader-seek-marker'));
      await page.mouse.up();
      const sheet = await page
        .getByTestId('chord-sheet')
        .first()
        .waitFor({ timeout: 4000 })
        .then(() => 'shown')
        .catch(() => 'none');
      const past =
        (await progress(page, 'Count-in')) === 'none' && currentOf(await lines(page)) >= 0;
      return `past the count ${past} hold ${held} status ${await status(page)} sheet ${sheet}`;
    },
  );
  await page.goto(base + '/hymns/1', { waitUntil: 'networkidle' });
  await context.close();

  const still = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const calm = await still.newPage();
  calm.setDefaultTimeout(8000);
  watch(calm);
  await open(calm, base, 100, { sound: 'false' });
  await settle(calm);
  await press(calm, 'Play hymn 100');
  await step('follow any: under Reduce Motion the count-in marks light with no pulse', () =>
    pulsed(calm, 1500),
  );
  await step(
    'follow any: under Reduce Motion a held seek ended stands back at the sung line at once',
    async () => {
      await until(
        () => lines(calm),
        (a) => currentOf(a) >= 2,
        20000,
      );
      return endsAtOnce(
        calm,
        calm.getByRole('region', { name: 'Sung words', exact: true }).first(),
        6,
      );
    },
  );
  await pause(calm, 100);
  await still.close();
}
