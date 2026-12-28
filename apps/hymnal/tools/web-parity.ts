/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary, effect/noTryCatch -- a browser drive, a host boundary: it serves each build and drives Chromium one step after another through Playwright's promises, as test/browser does. */

/**
 * The web's parity drive: two built targets of the hymnal, each served and
 * driven through the same named steps in Playwright's Chromium, each step's
 * observation compared. It exits 0 only when every step run observes the same
 * on both targets and neither throws a page error or logs a console error.
 * The steps: a direct load of every route with each query it takes, and each
 * pointer gesture and key the web has (the dials' drags and double tap, the
 * position bar, the bar's play, seeker, swipe and back edge, the key button's
 * tap and hold, the find drums, the sung words' held seek by pointer and by
 * key, a wheel on the words, the pager's keys). A drag holds still before it
 * lifts, so neither target flings: a fling's glide follows the pointer's
 * speed, which the host's load sets.
 *
 * `bun tools/web-parity.ts [<a>] [<b>] [--steps <regex>]`, behind the hymnal
 * web lock (`lockf -k $TMPDIR/opencode/hymnal-web.lock …`). A target is
 * `v2` (One 2's `one serve` of `dist`, after `one build`) or
 * `pilot` (the One 3 app in `app-one3`, served from its `.one/web` after
 * `bun run build:app-one3`; its home, search and reader are the `pilot`
 * steps, `--steps '^pilot '`, each in light and dark; a pattern starting
 * `^pilot light` or `^pilot dark` drives that scheme alone), or
 * `one3:<outdir>` (One 3's `one serve --outdir <outdir>`, after a One 3
 * build into it with whichever config or routes directory it was built from;
 * `bun run build:one3` gives `one3:.one/web`). The default pair is `v2`
 * against `one3:.one/web`; `v2 v2` drives the v2 build against itself.
 * One 3 is the version `scripts/one3-version` pins. `--steps` runs
 * only the steps whose names match, for the screens a target has: steps in
 * one block run in order on one page, so a subset takes a block's steps from
 * its first (`--steps '^(load /player|bar: |tempo: )'`). The report is JSON
 * on stdout, each step with both targets' observations. It refuses to run,
 * naming the listener's pid and directory, when a target's port (4381, 4382)
 * already answers; serves each target on 127.0.0.1 alone (`--host` for
 * One 2, `HOST` for One 3, whose serve takes no host flag) and drives it
 * only while every listener on its port is the server it spawned, checked
 * before the first request, every 2 s while it drives and after
 * (`tools/own-server.ts`); ends its servers on every exit, a failed step,
 * SIGINT, SIGTERM and SIGHUP included; and exits 1 when a port of its own
 * still answers afterwards.
 */
import { check, type Own, start, stop, taken, watch } from './own-server';

import { chromium, type Browser, type Page } from '@playwright/test';
import { barTitleSteps } from './parity-steps/one3-hy-bar-title';
import { chordsSteps } from './parity-steps/one3-hy-chords';
import { dialsSteps } from './parity-steps/one3-hy-dials';
import { cuesSteps } from './parity-steps/one3-cues';
import { findSteps } from './parity-steps/one3-hy-find';
import { followSteps } from './parity-steps/one3-hy-follow';
import { pagerSteps } from './parity-steps/one3-hy-pager';
import { listsSteps } from './parity-steps/one3-hy-lists';
import { playerSteps } from './parity-steps/one3-hy-player';
import { settingsSteps } from './parity-steps/one3-hy-settings';
import { tunerSteps } from './parity-steps/one3-tuner';

type Seen = { readonly value: string; readonly errors: ReadonlyArray<string> };

interface Target {
  readonly name: string;
  readonly one3: boolean;
  readonly cwd: string;
  readonly serve: (port: number) => ReadonlyArray<string>;
}

const dir = new URL('..', import.meta.url).pathname;
const one3 = ['sh', `${dir}scripts/one3-bin.sh`];

const targetOf = (name: string): Target => {
  if (name === 'v2')
    return {
      name,
      one3: false,
      cwd: dir,
      serve: (port) => [
        './node_modules/.bin/one',
        'serve',
        '--host',
        '127.0.0.1',
        '--port',
        String(port),
      ],
    };
  if (name === 'pilot')
    return {
      name,
      one3: true,
      cwd: `${dir}app-one3`,
      serve: (port) => [...one3, 'serve', '--outdir', '.one/web', '--port', String(port)],
    };
  const outdir = /^one3:(.+)$/.exec(name)?.[1];
  if (outdir === undefined) throw new Error(`a target is v2, pilot or one3:<outdir>, not ${name}`);
  return {
    name,
    one3: true,
    cwd: dir,
    serve: (port) => [...one3, 'serve', '--outdir', outdir, '--port', String(port)],
  };
};

const argv = Bun.argv.slice(2);
const flag = argv.indexOf('--steps');
const only = new RegExp((flag >= 0 && argv[flag + 1]) || '');
const onlyScheme = /^\^?pilot (light|dark)\b/.exec(only.source)?.[1];
const named = argv.filter((_, i) => flag < 0 || (i !== flag && i !== flag + 1));
const targets = [targetOf(named[0] ?? 'v2'), targetOf(named[1] ?? 'one3:.one/web')] as const;

const routes = [
  '/',
  '/settings',
  '/recent',
  '/tuner',
  '/tuner?feed=E2:-12',
  '/chord',
  '/player',
  '/player?hymn=100',
  '/player?hymn=5',
  '/player?hymn=100&page=5',
  '/about',
  '/about?hymn=100',
  '/about?hymn=5',
  '/hymns/1',
  '/hymns/100',
  '/hymns/695',
  '/probe/scrub',
];

/** A time shown as `m:ss of m:ss`, as `~<seconds>s`: playback moves on between reads, so two match within `DRIFT`. */
const roughTime = (text: string | null) => {
  const m = /(\d+):(\d\d)/.exec(text ?? '');
  return m ? `~${Number(m[1]) * 60 + Number(m[2])}s` : String(text);
};

/** How many seconds two reads of a playing time may differ by. */
const DRIFT = 3;

/** Whether two observations match: equal, or two times within `DRIFT`. */
const same = (a: string, b: string) => {
  const ta = /^~(\d+)s$/.exec(a);
  const tb = /^~(\d+)s$/.exec(b);
  if (ta && tb) return Math.abs(Number(ta[1]) - Number(tb[1])) <= DRIFT;
  return a === b;
};

async function drive(target: Target, port: number, browser: Browser) {
  const base = `http://127.0.0.1:${port}`;
  const seen = new Map<string, Seen>();
  let errors: Array<string> = [];
  const watch = (page: Page) => {
    page.on('pageerror', (e) => errors.push(`page: ${String(e).slice(0, 240)}`));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console: ${m.text().slice(0, 240)}`);
    });
  };
  const record = (name: string, value: string) => {
    seen.set(name, { value, errors });
    errors = [];
  };
  const step = async (name: string, act: () => Promise<string>) => {
    if (!only.test(name)) return;
    let value: string;
    try {
      value = await act();
    } catch (e) {
      value = `failed: ${String(e).split('\n')[0]?.slice(0, 160)}`;
    }
    record(name, value);
  };
  const settle = async (page: Page) => {
    if (target.one3)
      await page
        .waitForFunction(() => Reflect.get(globalThis, '__oneHydrated') !== undefined, undefined, {
          timeout: 8000,
        })
        .catch(() => undefined);
    await page.waitForTimeout(1500);
  };
  const fresh = async (path: string) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      permissions: ['microphone'],
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    const response = await page.goto(base + path, { waitUntil: 'networkidle' });
    await settle(page);
    return { context, page, status: response?.status() ?? 0 };
  };
  const where = (page: Page) => {
    const url = new URL(page.url());
    return url.pathname + url.search;
  };
  const text = (page: Page) =>
    page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim().slice(0, 1500));
  /** Leaves home its rows in the window: how many a list draws past it is the list's own count, which no reader sees. The `#` over them goes too: `find: open the drums` compares it. */
  const showRowsInView = (page: Page) =>
    page.evaluate(() => {
      for (const row of document.querySelectorAll<HTMLElement>('a[href^="/hymns/"]'))
        if (row.getBoundingClientRect().top >= innerHeight) row.style.display = 'none';
      const byNumber = document.querySelector<HTMLElement>('[aria-label="Find a hymn by number"]');
      if (byNumber) byNumber.style.display = 'none';
    });
  const loaded = async (path: string) => {
    const { context, page, status } = await fresh(path);
    if (path === '/') await showRowsInView(page);
    const value = `${status} ${await text(page)}`;
    await context.close();
    return value;
  };
  const valueOf = (page: Page, testID: string) =>
    page.getByTestId(testID).first().getAttribute('aria-valuetext');
  const drag = async (page: Page, testID: string, dx: number, dy: number, hold = 0) => {
    const box = await page.getByTestId(testID).first().boundingBox();
    if (!box) throw new Error(`${testID} is not drawn`);
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    if (hold) await page.waitForTimeout(hold);
    for (let k = 1; k <= 20; k++) {
      await page.mouse.move(x + (dx * k) / 20, y + (dy * k) / 20, { steps: 2 });
      await page.waitForTimeout(16);
    }
    await page.waitForTimeout(300);
    await page.mouse.up();
    await page.waitForTimeout(900);
  };
  const shown = (page: Page, pattern: string) =>
    page.evaluate(
      (source) =>
        [...document.querySelectorAll('[data-testid]')]
          .filter((e) => e instanceof HTMLElement && e.offsetParent !== null)
          .map((e) => e.getAttribute('data-testid') ?? '')
          .filter((id) => new RegExp(source).test(id))
          .join(' '),
      pattern,
    );
  const button = (page: Page, name: string) =>
    page
      .getByRole('button', { name, exact: true })
      .filter({ visible: true })
      .first()
      .click({ timeout: 5000 });

  for (const path of routes) await step(`load ${path}`, () => loaded(path));

  {
    const { context, page } = await fresh('/hymns/100');
    await step('key: tap turns chords on', async () => {
      await page.getByTestId('key-button').click({ timeout: 5000 });
      await page.waitForTimeout(800);
      return String(await valueOf(page, 'key-button'));
    });
    await step('chord: tap a chord on the page', async () => {
      await page.locator('[data-testid^="chord-"]').first().click({ timeout: 5000 });
      await page.waitForTimeout(900);
      return where(page);
    });
    const chord = where(page);
    await step('chord: direct load of the chord just opened', () => loaded(chord));
    await step('chord: back', async () => {
      await page.goBack();
      await page.waitForTimeout(900);
      return where(page);
    });
    await step('key: tap opens the dials', async () => {
      await page.getByTestId('key-button').click({ timeout: 5000 });
      await page.waitForTimeout(900);
      return shown(page, '^dial-[a-z]+$');
    });
    for (const id of (await shown(page, '^dial-[a-z]+$')).split(' ').filter(Boolean)) {
      await step(`${id}: drag right 80`, async () => {
        await drag(page, id, 80, 0);
        return String(await valueOf(page, id));
      });
      await step(`${id}: drag left 160`, async () => {
        await drag(page, id, -160, 0);
        return String(await valueOf(page, id));
      });
    }
    await step('key: hold opens the wheel', async () => {
      const box = await page.getByTestId('key-button').boundingBox();
      if (!box) throw new Error('no key button');
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(700);
      const open = await shown(page, 'wheel|ring');
      await page.mouse.up();
      await page.waitForTimeout(700);
      return `${open} | after: ${await shown(page, 'wheel|ring')}`;
    });
    await context.close();
  }

  {
    const { context, page } = await fresh('/hymns/100');
    await step('bar: play', async () => {
      await button(page, 'Play hymn 100');
      await page.waitForTimeout(2500);
      return roughTime(await valueOf(page, 'seek'));
    });
    await step('seek: drag the knob right 100', async () => {
      await drag(page, 'seek', 100, 0);
      return roughTime(await valueOf(page, 'seek'));
    });
    await step('words: Enter, ArrowDown twice, Enter', async () => {
      await page.getByTestId('reader-word-seek-area').focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(1200);
      const at = roughTime(await valueOf(page, 'seek'));
      return at;
    });
    await step('words: hold and drag down', async () => {
      const box = await page.getByTestId('syllable-2-1-1').boundingBox();
      if (!box) throw new Error('no syllable');
      await page.mouse.move(box.x + 4, box.y + 4);
      await page.mouse.down();
      await page.waitForTimeout(700);
      for (let k = 1; k <= 10; k++)
        await page.mouse.move(box.x + 4, box.y + 4 + k * 6, { steps: 2 });
      await page.mouse.up();
      await page.waitForTimeout(1200);
      const at = roughTime(await valueOf(page, 'seek'));
      return at;
    });
    await step('bar: pause', async () => {
      await button(page, 'Pause hymn 100');
      await page.waitForTimeout(500);
      return roughTime(
        await page
          .getByRole('button', { name: 'Open player', exact: true })
          .first()
          .getAttribute('aria-valuetext'),
      );
    });
    await step('bar: swipe up opens the player', async () => {
      await drag(page, 'bar-spring', 0, -260);
      return where(page);
    });
    await step('tempo: drag right 160', async () => {
      if (!where(page).startsWith('/player')) await button(page, 'Open player');
      await page.waitForTimeout(900);
      await drag(page, 'dial-tempo', 160, 0);
      return String(await valueOf(page, 'dial-tempo'));
    });
    await step('tempo: drag left 120', async () => {
      await drag(page, 'dial-tempo', -120, 0);
      return String(await valueOf(page, 'dial-tempo'));
    });
    await step('tempo: drag right 60', async () => {
      await drag(page, 'dial-tempo', 60, 0);
      return String(await valueOf(page, 'dial-tempo'));
    });
    await step('tempo: double tap resets', async () => {
      await page.getByTestId('dial-tempo').dblclick();
      await page.waitForTimeout(900);
      return String(await valueOf(page, 'dial-tempo'));
    });
    await step('size: drag left 80', async () => {
      await drag(page, 'dial-size', -80, 0);
      return String(await valueOf(page, 'dial-size'));
    });
    await step('size: drag right 160', async () => {
      await drag(page, 'dial-size', 160, 0);
      return String(await valueOf(page, 'dial-size'));
    });
    await step('position: ArrowRight three times', async () => {
      const bar = page.getByRole('slider', { name: 'Position' }).first();
      await bar.focus();
      for (let k = 0; k < 3; k++) await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(900);
      return roughTime(await bar.getAttribute('aria-valuetext'));
    });
    await step('position: press at the middle', async () => {
      const bar = page.getByRole('slider', { name: 'Position' }).first();
      const box = await bar.boundingBox();
      if (!box) throw new Error('no position bar');
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(900);
      return roughTime(await bar.getAttribute('aria-valuetext'));
    });
    await step('player: back closes it', async () => {
      await page.goBack();
      await page.waitForTimeout(900);
      return where(page);
    });
    await step('words: a wheel scrolls the hymn', async () => {
      const box = await page.getByTestId('hymn-scroll').boundingBox();
      if (!box) throw new Error('no scroll');
      await page.mouse.move(box.x + box.width / 2, box.y + 200);
      await page.mouse.wheel(0, 400);
      await page.waitForTimeout(900);
      return String(
        await page.getByTestId('hymn-scroll').evaluate((e) => Math.round(e.scrollTop / 10) * 10),
      );
    });
    await step('find: open the drums', async () => {
      await button(page, 'Find a hymn by number');
      await page.waitForTimeout(900);
      return shown(page, '^(find-|drum-[a-z]+$)');
    });
    await step('find: drag the first drum up', async () => {
      const drum = (await shown(page, '^drum-[a-z]+$')).split(' ').find(Boolean);
      if (!drum) throw new Error('no drum');
      await drag(page, drum, 0, -60);
      return `${drum} ${await valueOf(page, drum)}`;
    });
    await step('find: Open', async () => {
      await page.getByTestId('find-open').click({ timeout: 5000 });
      await page.waitForTimeout(900);
      return where(page);
    });
    await step('bar: back edge swipe', async () => {
      await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
      await settle(page);
      await button(page, 'Play hymn 100');
      await page.waitForTimeout(1200);
      await drag(page, 'bar-back-edge', 150, 0);
      return where(page);
    });
    await step('pager: ArrowRight then ArrowLeft', async () => {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(700);
      const right = where(page);
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(700);
      return `${right} ${where(page)}`;
    });
    await context.close();
  }

  for (const scheme of ['light', 'dark'] as const) {
    if (onlyScheme && onlyScheme !== scheme) continue;
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: scheme,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    const at = (name: string) => `pilot ${scheme}: ${name}`;
    const field = () => page.locator('input').first();
    const rows = () =>
      page.$$eval('a[href^="/hymns/"]', (links) =>
        links
          .slice(0, 5)
          .map(
            (a) => `${a.getAttribute('href')} ${(a.textContent ?? '').replace(/\s+/g, ' ').trim()}`,
          )
          .join(' | '),
      );
    const focused = () =>
      page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return 'body';
        const role = el.getAttribute('role') ?? (el.matches('a[href]') ? 'link' : '');
        return `${el.tagName} ${role} ${el.getAttribute('aria-label') ?? ''}`;
      });
    const paint = (x: number, y: number) =>
      page.evaluate(
        ([px, py]) => {
          let el: Element | null = document.elementFromPoint(px ?? 0, py ?? 0);
          while (el) {
            const c = getComputedStyle(el).backgroundColor;
            if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c;
            el = el.parentElement;
          }
          return getComputedStyle(document.body).backgroundColor;
        },
        [x, y],
      );
    const store = (values: Record<string, string>) =>
      page.evaluate((entries) => {
        localStorage.clear();
        for (const [key, value] of Object.entries(entries))
          localStorage.setItem(`One.Database.kv|hymnal|${key}`, value);
      }, values);
    const word = (text: string) =>
      page.evaluate((wanted) => {
        const el = [...document.querySelectorAll('span, div, p')].find(
          (e) => e.textContent === wanted && e.children.length === 0,
        );
        if (!el) return 'none';
        const s = getComputedStyle(el);
        return `${s.fontSize} ${s.lineHeight} ${s.fontFamily} ${s.color}`;
      }, text);
    const line = (start: string) =>
      page.evaluate((wanted) => {
        const found = [...document.querySelectorAll<HTMLElement>('p, div, span')].filter((e) =>
          e.innerText.replace(/\s+/g, ' ').trim().startsWith(wanted),
        );
        const el = found.at(-1);
        if (!el) return 'none';
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const first = walker.nextNode()?.parentElement ?? el;
        const s = getComputedStyle(first);
        const b = el.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(el);
        const rects = [...range.getClientRects()]
          .filter((r) => r.width > 0)
          .sort((x, y) => x.top - y.top);
        const lines: Array<{ bottom: number; left: number }> = [];
        for (const r of rects) {
          const last = lines.at(-1);
          if (last && (r.top + r.bottom) / 2 < last.bottom) last.left = Math.min(last.left, r.left);
          else lines.push({ bottom: r.bottom, left: r.left });
        }
        const starts = lines.map((l) => Math.round(l.left - b.left));
        return `${s.fontSize} ${s.lineHeight} ${s.fontFamily} ${s.color} box=${Math.round(b.width)}x${Math.round(b.height)} line starts=${starts.slice(0, 4).join(',')}`;
      }, start);
    const look = (target: ReturnType<typeof page.locator>) =>
      target.evaluate((el: Element) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node = walker.nextNode();
        while (node && (node.textContent ?? '').trim() === '') node = walker.nextNode();
        const s = getComputedStyle(node?.parentElement ?? el);
        return `${s.fontFamily} ${s.fontSize} ${s.fontWeight} ${s.fontStyle} ${s.color}`;
      });
    const pageText = (from: string, length: number) =>
      page.evaluate(
        ([start, size]) => {
          const flat = document.body.innerText.replace(/\s+/g, ' ');
          const i = flat.indexOf(start ?? '');
          return i < 0 ? 'absent' : flat.slice(i, i + Number(size));
        },
        [from, String(length)],
      );

    const home = await page.goto(base + '/', { waitUntil: 'networkidle' });
    await settle(page);
    await step(at('home status and title'), async () => `${home?.status()} ${await page.title()}`);
    await step(at('home heading'), async () => {
      const heading = page.locator('h1, [role=heading]').first();
      return `${await heading.innerText()} | ${await look(heading)}`;
    });
    await step(at('home focus as it opens'), focused);
    await step(at('search field'), () =>
      field().evaluate((input: HTMLInputElement) => {
        const s = getComputedStyle(input);
        const b = input.getBoundingClientRect();
        return [
          `type=${input.type} role=${input.getAttribute('role')}`,
          `placeholder=${input.placeholder}`,
          `autocapitalize=${input.getAttribute('autocapitalize')} autocorrect=${input.getAttribute('autocorrect')}`,
          `spellcheck=${input.spellcheck} autocomplete=${input.autocomplete}`,
          `box=${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`,
          `border=${s.borderTopWidth} ${s.borderTopColor} radius=${s.borderTopLeftRadius}`,
          `focus ring=${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`,
          `font=${s.fontFamily} ${s.fontSize} ${s.fontWeight} ${s.color}`,
          `placeholder font=${getComputedStyle(input, '::placeholder').fontFamily} ${getComputedStyle(input, '::placeholder').color}`,
        ].join('; ');
      }),
    );
    await step(at('home first rows'), rows);
    await step(at('home first row look'), async () => {
      const row = page.locator('a[href="/hymns/1"]').first();
      const parts = row.locator('span, div, p').filter({ hasNotText: /^$/ });
      const count = await parts.count();
      const looks = [];
      for (let i = 0; i < Math.min(count, 4); i++) looks.push(await look(parts.nth(i)));
      return `${await look(row)} | ${[...new Set(looks)].join(' | ')}`;
    });
    await step(at('home first row box'), async () => {
      const b = await page.locator('a[href="/hymns/1"]').first().boundingBox();
      return b
        ? `${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`
        : 'none';
    });
    await step(at('home ground'), () => paint(200, 700));
    await step(at('row press fill'), async () => {
      const b = await page.locator('a[href="/hymns/2"]').first().boundingBox();
      if (!b) throw new Error('no row 2');
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(150);
      const held = await paint(b.x + b.width / 2, b.y + b.height / 2);
      await page.mouse.move(b.x + b.width / 2, b.y + 400, { steps: 4 });
      await page.mouse.up();
      await page.waitForTimeout(300);
      return `${held} then ${new URL(page.url()).pathname}`;
    });
    await field().focus();
    await page.keyboard.type('great is');
    await page.waitForTimeout(500);
    await step(at('search rows'), rows);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    await step(
      at('search Escape keeps the query'),
      async () => `${await field().inputValue()} | ${await rows()}`,
    );
    await field().focus();
    await page.keyboard.press('Tab');
    await step(at('search Tab reaches the first result'), focused);
    await field().fill('zzzq');
    await page.waitForTimeout(500);
    await step(at('search nothing found'), async () => {
      const none = page.getByText('No hymn matches').first();
      return `${await none.innerText()} | ${await look(none)}`;
    });
    await field().fill('great is');
    await page.waitForTimeout(500);
    await page.locator('a[href="/hymns/100"]').first().click();
    await page.waitForURL('**/hymns/100');
    await page.waitForTimeout(800);
    await step(at('hymn opened'), async () => where(page));
    await step(at('hymn heading'), async () => {
      const heading = page.locator('h1, [role=heading]').filter({ hasText: 'Faithfulness' }).last();
      return `${await heading.innerText()} | ${await look(heading)}`;
    });
    await step(at('hymn head line'), () => pageText('Faithfulness of God', 40));
    await step(at('hymn first lines'), () => pageText('Great is Thy', 200));
    await step(at('hymn section labels'), () =>
      page.evaluate(() =>
        document.body.innerText
          .split('\n')
          .map((s) => s.trim())
          .filter((s) => /^(\d|Refrain)$/.test(s))
          .slice(0, 6)
          .join(' '),
      ),
    );
    await step(at('hymn section names'), async () => {
      const groups = page
        .locator('[role=group][aria-label]')
        .filter({ has: page.locator('h2, [role=heading]') });
      const seen: string[] = [];
      for (let i = 0; i < Math.min(await groups.count(), 6); i++) {
        const tree = await groups.nth(i).ariaSnapshot();
        seen.push(
          tree
            .split('\n')
            .filter((l) => /^- group\b|^ {2}- heading\b/.test(l))
            .map((l) => l.trim())
            .join(' '),
        );
      }
      return seen.join(' | ');
    });
    await step(at('hymn words look'), () => line('Great is Thy'));
    await step(at('hymn ground'), () => paint(200, 700));
    await page.goBack();
    await page.waitForTimeout(800);
    await step(
      at('back keeps the query'),
      async () => `${await field().inputValue()} | ${await rows()}`,
    );
    await page.locator('a[href="/hymns/100"]').first().click();
    await page.waitForURL('**/hymns/100');
    await page.waitForTimeout(800);
    await step(at('back link'), async () => {
      const back = page.getByRole('link', { name: /Hymns/ }).first();
      const label = `${(await back.innerText()).trim()} ${await back.getAttribute('href')} ${await look(back)}`;
      await back.click();
      await page.waitForTimeout(800);
      return `${label} -> ${where(page)} | ${await field().inputValue()} | ${await rows()}`;
    });
    for (const [name, values] of [
      ['large serif', { 'reading.size': '5', 'reading.font': '"serif"' }],
      ['largest, compact', { 'reading.size': '7', 'reading.spacing': '"compact"' }],
      ['smallest, roomy', { 'reading.size': '0', 'reading.spacing': '"roomy"' }],
      ['chords on', { chords: 'true' }],
      ['chords on, appearance dark', { chords: 'true', appearance: '"dark"' }],
      ['appearance light', { appearance: '"light"' }],
    ] as const) {
      await store(values);
      await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
      await settle(page);
      await step(at(`stored ${name}: words`), () => line('Great is Thy'));
      await step(at(`stored ${name}: chord`), () => word('Db'));
      await step(at(`stored ${name}: text`), () => pageText('Great is Thy', 160));
      await step(at(`stored ${name}: ground`), () => paint(200, 700));
    }
    await store({});
    for (const path of ['/hymns/9999', '/hymns/0', '/hymns/abc']) {
      const missing = await page.goto(base + path, { waitUntil: 'networkidle' });
      errors = errors.filter((e) => !e.includes('the server responded with a status of 404'));
      await step(
        at(`missing ${path}`),
        async () =>
          `${missing?.status()} ${(await page.locator('body').innerText()).trim().slice(0, 80)} | ${await look(page.locator('body'))}`,
      );
    }
    await context.close();
  }
  await listsSteps({ step, browser, base, settle, watch, onlyScheme });
  await playerSteps({ browser, base, step, settle, watch });
  await dialsSteps({ browser, base, step, settle, watch });
  await findSteps({ browser, base, step, settle, watch });
  await settingsSteps({ browser, base, step, settle, watch });
  await chordsSteps({ browser, base, step, settle, watch });
  await followSteps({ browser, base, step, settle, watch });
  await pagerSteps({ browser, base, step, settle, watch });
  await barTitleSteps({ browser, base, step, settle, watch });
  await tunerSteps({ browser, base, step, settle, watch });
  await cuesSteps({ browser, base, step, settle, watch });
  return seen;
}

const ports = targets.map((_, k) => 4381 + k);
const servers = new Set<Own>();
const served = new Set<number>();
const browsers = new Set<Browser>();
let ending: Promise<never> | undefined;
const end = (code: number): Promise<never> =>
  (ending ??= (async () => {
    for (const browser of browsers) await browser.close().catch(() => undefined);
    for (const own of servers) await stop(own);
    let left = false;
    for (const port of served) {
      const held = await taken(port);
      if (held === undefined) continue;
      left = true;
      console.error(`web-parity: after its servers ended, ${held}`);
    }
    process.exit(left ? 1 : code);
  })());
process.on('SIGINT', () => void end(130));
process.on('SIGTERM', () => void end(143));
process.on('SIGHUP', () => void end(129));

const runs: Array<Map<string, Seen>> = [];
try {
  for (const port of ports) {
    const held = await taken(port);
    if (held !== undefined) throw new Error(`${held}; web-parity drives only a server it starts`);
  }
  for (const [k, target] of targets.entries()) {
    const port = ports[k] ?? 0;
    const server = await start(
      target.serve(port),
      target.cwd,
      port,
      (own) => {
        servers.add(own);
        served.add(port);
      },
      { env: { HOST: '127.0.0.1' } },
    );
    const browser = await chromium.launch({
      handleSIGINT: false,
      handleSIGTERM: false,
      handleSIGHUP: false,
      args: [
        '--mute-audio',
        '--autoplay-policy=no-user-gesture-required',
        '--use-fake-device-for-media-stream',
        '--use-fake-ui-for-media-stream',
      ],
    });
    browsers.add(browser);
    await check(server);
    const unwatch = watch(server, (message) => {
      console.error(`web-parity: while it drove, ${message}`);
      void end(1);
    });
    try {
      runs.push(await drive(target, port, browser));
    } finally {
      unwatch();
      await browser.close();
      browsers.delete(browser);
    }
    await check(server);
    await stop(server);
    servers.delete(server);
  }
} catch (error) {
  console.error(`web-parity: ${error instanceof Error ? error.message : String(error)}`);
  await end(1);
}

const [a = new Map<string, Seen>(), b = new Map<string, Seen>()] = runs;
const steps = [...new Set([...a.keys(), ...b.keys()])].map((name) => {
  const seenA = a.get(name);
  const seenB = b.get(name);
  const ok =
    seenA !== undefined &&
    seenB !== undefined &&
    same(seenA.value, seenB.value) &&
    !seenA.value.startsWith('failed') &&
    seenA.errors.length === 0 &&
    seenB.errors.length === 0;
  return { step: name, ok, a: seenA, b: seenB };
});
if (steps.length === 0) {
  console.error(`web-parity: --steps ${only.source} matches no step`);
  await end(1);
}
const failed = steps.filter((s) => !s.ok);
console.log(
  JSON.stringify(
    {
      a: targets[0].name,
      b: targets[1].name,
      pass: steps.length - failed.length,
      of: steps.length,
      failed,
      steps,
    },
    null,
    1,
  ),
);
await end(failed.length === 0 ? 0 : 1);
