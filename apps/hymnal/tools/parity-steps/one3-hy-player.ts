/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError, effect/noNullish, effect/noTernary -- a browser drive's steps, a host boundary: they drive Chromium one step after another through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The player's parity steps (unit one3-hy-player), run by `tools/web-parity.ts`
 * on both targets and compared there: the bar under a hymn page and its
 * play, seeker, Sound switch, spring, swipe and opener; the full player
 * sheet (`/player`), its position bar, buttons, stanza chips (stanza 1
 * alone cutting the timeline), Start and Chords switches as drawn, title and
 * back link; another hymn played over a page; the Media Session's presses and
 * the media element's play and pause; the recording's host; a play offline;
 * under Reduce Motion the bar and the knob landing at once; the sheet's
 * spinner while the recording loads. Each step is
 * named `player <scheme>: <what>`, or `player any: <what>` where the scheme
 * does not matter (`--steps '^player '`), and observes the
 * same facts on v2 and on the One 3 app: roles, names, values and states
 * from Playwright's aria snapshot, boxes, computed colours, and the URL.
 */

import type { Browser, Locator, Page } from '@playwright/test';

export interface Drive {
  readonly browser: Browser;
  readonly base: string;
  readonly step: (name: string, act: () => Promise<string>) => Promise<void>;
  readonly settle: (page: Page) => Promise<void>;
  readonly watch: (page: Page) => void;
}

/** A time shown as `m:ss of m:ss` as `~<seconds>s`, read within the drive's drift. */
const rough = (text: string | null) => {
  const m = /(\d+):(\d\d)/.exec(text ?? '');
  return m ? `~${Number(m[1]) * 60 + Number(m[2])}s` : String(text);
};

/** The semantic lines of a locator's aria snapshot: roles with names and states, no plain text. */
const roles = async (target: Locator) =>
  (await target.ariaSnapshot())
    .split('\n')
    .filter((l) =>
      /^\s*- (button|slider|switch|heading|group|region|status|progressbar|checkbox|link)\b/.test(
        l,
      ),
    )
    .map((l) => l.replace(/: "?\d+(:\d\d)?"?$/, '').replace(/(- button "Key"):.*$/, '$1'))
    .join(' / ');

const where = (page: Page) => {
  const url = new URL(page.url());
  return url.pathname + url.search;
};

/** Each named element's box, rounded: `x,y wxh`. */
const box = async (target: Locator) => {
  const b = await target.first().boundingBox();
  return b
    ? `${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`
    : 'none';
};

/** An element's computed colour and background. */
const paint = (target: Locator) =>
  target.first().evaluate((el: Element) => {
    const s = getComputedStyle(el);
    return `bg ${s.backgroundColor} ink ${s.color}`;
  });

/** Every play and pause asked of a media element since the page loaded (`sessionSpy`). */
const mediaCalls = (page: Page) =>
  page.evaluate(() => {
    const calls: unknown = Reflect.get(globalThis, '__media');
    return Array.isArray(calls) ? calls.map(String) : [];
  });

/** A switch's drawn colours: the first painted layer under its left and right ends, and its state. */
const switchLook = async (target: Locator) => {
  const b = await target.boundingBox();
  if (!b) return 'none';
  const layer = (x: number, y: number) =>
    target.page().evaluate(
      ([px, py]) => {
        for (const el of document.elementsFromPoint(px ?? 0, py ?? 0)) {
          const c = getComputedStyle(el).backgroundColor;
          if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c;
        }
        return 'none';
      },
      [x, y],
    );
  const y = b.y + b.height / 2;
  const left = await layer(b.x + 6, y);
  const right = await layer(b.x + b.width - 6, y);
  const ends = await layer(b.x + b.width / 2, b.y + 1);
  return `${Math.round(b.width)}x${Math.round(b.height)} checked ${await target.isChecked()} disabled ${await target.isDisabled()} left ${left} right ${right} mid-top ${ends}`;
};

const press = (page: Page, name: string) =>
  page
    .getByRole('button', { name, exact: true })
    .filter({ visible: true })
    .first()
    .click({ timeout: 5000 });

/** Waits until a button named `name` is drawn, up to `ms`. */
const until = async (page: Page, name: string, ms: number) => {
  await page
    .getByRole('button', { name, exact: true })
    .first()
    .waitFor({ state: 'visible', timeout: ms })
    .catch(() => undefined);
};

/** Drags from an element's centre by dx, dy, holding before it lifts, so no fling. */
const drag = async (page: Page, target: Locator, dx: number, dy: number) => {
  const b = await target.first().boundingBox();
  if (!b) throw new Error('not drawn');
  const x = b.x + b.width / 2;
  const y = b.y + b.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let k = 1; k <= 20; k++) {
    await page.mouse.move(x + (dx * k) / 20, y + (dy * k) / 20, { steps: 2 });
    await page.waitForTimeout(16);
  }
  await page.waitForTimeout(300);
  await page.mouse.up();
  await page.waitForTimeout(900);
};

export async function playerSteps({ browser, base, step, settle, watch }: Drive) {
  for (const scheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: scheme,
    });
    await context.addInitScript(sessionSpy);
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    const at = (name: string) => `player ${scheme}: ${name}`;
    const recordings: string[] = [];
    page.on('request', (r) => {
      if (/\.(m4a|mp3|aac|mp4)(\?|$)/.test(r.url())) recordings.push(new URL(r.url()).host);
    });
    const bar = () => page.getByRole('region', { name: 'Player', exact: true }).first();
    const seek = () => page.getByTestId('seek').first();
    const spring = () => page.getByTestId('bar-spring').first();
    const height = async () => Math.round((await spring().boundingBox())?.height ?? 0);

    await page.goto(base + '/player', { waitUntil: 'networkidle' });
    await settle(page);
    await step(at('sheet with nothing playing'), async () => {
      const head = page.getByRole('heading', { level: 1 }).first();
      const said = await page.getByText('No hymn is playing.', { exact: true }).count();
      return `${await head.innerText()} | ${await paint(head)} | told: ${said}`;
    });

    await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
    await settle(page);
    await step(at('bar on a page'), async () => roles(bar()));
    await step(at('bar columns round a centre'), async () => {
      const grabber = await page.getByTestId('bar-grabber').first().boundingBox();
      const centre = grabber ? Math.round(grabber.x + grabber.width / 2) : 0;
      return `key ${await box(page.getByTestId('bar-side-key'))} marks ${await box(page.getByTestId('bar-side-marks'))} grabber centre ${centre} bar ${await box(bar())}`;
    });
    await step(at('bar room under the page'), async () => {
      const room = page.getByTestId('bar-room').first();
      return `${await box(room)} hidden=${await room.getAttribute('aria-hidden')}`;
    });
    await step(at('bar look'), async () => {
      const frame = await bar().evaluate((el: Element) => {
        const s = getComputedStyle(el);
        return `bg ${s.backgroundColor} line ${s.borderTopWidth} ${s.borderTopColor}`;
      });
      return `${frame} | height ${await height()}`;
    });
    await step(at('marks of one size'), async () => {
      const sound = page.getByRole('button', { name: 'Sound', exact: true });
      const play = page.getByRole('button', { name: 'Play hymn 100', exact: true });
      return `sound ${(await box(sound)).split(' ')[1]} ${(await box(page.getByTestId('mark-sound-on'))).split(' ')[1]} play ${(await box(play)).split(' ')[1]} ${(await box(page.getByTestId('mark-play'))).split(' ')[1]} hidden=${await page.getByTestId('mark-play').first().getAttribute('aria-hidden')}`;
    });
    await step(
      at('play: the pressed fill, a spinner named Loading, then Pause, the bar sprung tall'),
      async () => {
        const play = page.getByRole('button', { name: 'Play hymn 100', exact: true }).first();
        const b = await play.boundingBox();
        if (!b) throw new Error('no play');
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        const rest = await paint(play);
        await page.mouse.down();
        await page.waitForTimeout(150);
        const held = await paint(play);
        await page.mouse.up();
        let spinner = 'none';
        for (let k = 0; k < 40 && spinner === 'none'; k++) {
          const loading = page.locator('[aria-label="Loading hymn 100"]').first();
          if ((await loading.count()) > 0)
            spinner = (await loading.getAttribute('role')) ?? 'no role';
          else await page.waitForTimeout(25);
        }
        await until(page, 'Pause hymn 100', 8000);
        await page.waitForTimeout(1200);
        return `rest ${rest} | held ${held} | spinner ${spinner} | ${await roles(bar())} | height ${await height()}`;
      },
    );
    await step(at('seeker while playing'), async () => {
      await page.waitForTimeout(1500);
      const same = await bar().evaluate((region: Element) => {
        const told = region
          .querySelector('[aria-label="Open player"]')
          ?.getAttribute('aria-valuetext');
        const place = region.querySelector('[data-testid="seek"]')?.getAttribute('aria-valuetext');
        return told !== undefined && told === place;
      });
      const times = (await bar().ariaSnapshot())
        .split('\n')
        .filter((l) => /\d:\d\d/.test(l) && !/slider/.test(l));
      return `the opener tells the seeker's place: ${same}; times read: ${times.length}`;
    });
    await step(at('seeker track colours'), async () => {
      const played = page.getByTestId('seek-played').first();
      const colours = await played.evaluate(
        (el: Element) =>
          `played ${getComputedStyle(el).backgroundColor} rest ${getComputedStyle(el.parentElement ?? el).backgroundColor}`,
      );
      return colours;
    });
    await step(at('seeker: the knob grows under the finger and settles'), async () => {
      const knob = await seek().evaluate((el: Element) => {
        const all = [...el.querySelectorAll('*')];
        const k = all.find((c) => Math.round(c.getBoundingClientRect().width) === 14);
        if (k) k.setAttribute('data-knob', 'yes');
        return k !== undefined;
      });
      const scale = () =>
        page
          .locator('[data-knob="yes"]')
          .first()
          .evaluate((el: Element) => {
            const m = /matrix\(([^,]+)/.exec(getComputedStyle(el).transform);
            return m ? Number(m[1]) : 1;
          });
      const b = await seek().boundingBox();
      if (!b || !knob) throw new Error('no knob');
      await page.mouse.move(b.x + b.width * 0.3, b.y + b.height / 2);
      await page.mouse.down();
      for (let k = 1; k <= 6; k++)
        await page.mouse.move(b.x + b.width * 0.3 + k * 4, b.y + b.height / 2);
      let peak = 1;
      for (let k = 0; k < 14; k++) {
        peak = Math.max(peak, await scale());
        await page.waitForTimeout(40);
      }
      const grown = await scale();
      await page.mouse.up();
      let low = grown;
      for (let k = 0; k < 20; k++) {
        low = Math.min(low, await scale());
        await page.waitForTimeout(40);
      }
      await page.waitForTimeout(1200);
      const settled = await scale();
      return `peak ${peak.toFixed(1)} undershoot ${low.toFixed(1)} settled ${settled.toFixed(1)}`;
    });
    await step(at('seeker: drag right 100'), async () => {
      await drag(page, seek(), 100, 0);
      return rough(await seek().getAttribute('aria-valuetext'));
    });
    await step(at('seeker: a tap jumps there'), async () => {
      const b = await seek().boundingBox();
      if (!b) throw new Error('no seeker');
      await page.mouse.click(b.x + b.width * 0.75, b.y + b.height / 2);
      await page.waitForTimeout(1200);
      return rough(await seek().getAttribute('aria-valuetext'));
    });
    await step(at('Sound off: the mark slashed, the score clock runs'), async () => {
      const before = rough(await seek().getAttribute('aria-valuetext'));
      const asked = await mediaCalls(page);
      await press(page, 'Sound');
      await page.waitForTimeout(2500);
      const off = (await mediaCalls(page)).slice(asked.length);
      const sound = page.getByRole('button', { name: 'Sound', exact: true }).first();
      const after = rough(await seek().getAttribute('aria-valuetext'));
      const ran = Number(after.slice(1, -1)) > Number(before.slice(1, -1));
      const state = `checked ${await sound.getAttribute('aria-checked')} ${(await page.getByTestId('mark-sound-off').count()) > 0 ? 'slashed' : 'waves'}`;
      const kept = await mediaCalls(page);
      await press(page, 'Sound');
      await page.waitForTimeout(800);
      const on = (await mediaCalls(page)).slice(kept.length);
      return `${state} clock ran ${ran} | media asked on Sound off [${off.join(',')}], last on Sound on ${on.at(-1) ?? 'none'}`;
    });
    await step(at('Media Session pause and play'), async () => {
      const told = await page.evaluate(() => {
        const handlers: unknown = Reflect.get(globalThis, '__sessionHandlers');
        const press = (action: string) => {
          const handler: unknown = handlers instanceof Map ? handlers.get(action) : undefined;
          // oxlint-disable-next-line effect/noRuntimeTypeof -- in the page: the browser's handler as the spy kept it, called as the browser would
          if (typeof handler !== 'function') return false;
          handler({ action });
          return true;
        };
        return press('pause') ? 'pressed' : 'no handler';
      });
      await until(page, 'Play hymn 100', 4000);
      const paused = await roles(bar());
      await page.evaluate(() => {
        const handlers: unknown = Reflect.get(globalThis, '__sessionHandlers');
        const press = (action: string) => {
          const handler: unknown = handlers instanceof Map ? handlers.get(action) : undefined;
          // oxlint-disable-next-line effect/noRuntimeTypeof -- in the page: the browser's handler as the spy kept it, called as the browser would
          if (typeof handler !== 'function') return false;
          handler({ action });
          return true;
        };
        press('play');
      });
      await until(page, 'Pause hymn 100', 6000);
      return `${told} | ${paused} | ${await roles(bar())}`;
    });
    await step(at('pause settles the bar'), async () => {
      await press(page, 'Pause hymn 100');
      await page.waitForTimeout(1200);
      return `${await roles(bar())} height ${await height()}`;
    });
    await step(at('recordings come from'), async () => [...new Set(recordings)].join(' '));
    await step(at('swipe up on the bar opens the sheet'), async () => {
      await drag(page, spring(), 0, -260);
      return where(page);
    });
    await step(at('sheet while paused'), async () =>
      roles(page.getByRole('group', { name: 'Recording', exact: true })),
    );
    await step(at('sheet title, caption and times'), async () => {
      const title = page
        .getByRole('button', { name: '100, Great Is Thy Faithfulness', exact: true })
        .first();
      const live = page.locator('[aria-live="polite"]').first();
      const head = page.getByRole('heading', { level: 1 }).first();
      return `${await head.innerText()} | number ${await paint(head.locator('span').first())} | caption "${await live.innerText()}" ${await paint(live)} | ${await title.count()}`;
    });
    await step(at('sheet buttons look'), async () => {
      const button = page.getByRole('button', { name: 'Play hymn 100', exact: true }).first();
      const look = await button.evaluate((el: Element) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return `${s.backgroundColor} ${Math.round(r.height)} radius ${s.borderTopLeftRadius}`;
      });
      const words = button.getByText('Play', { exact: true }).first();
      return `${look} | ${await words.evaluate((e: Element) => `ink ${getComputedStyle(e).color} ${getComputedStyle(e).fontSize} ${getComputedStyle(e).fontWeight}`)}`;
    });
    await step(at('sheet position: keys step it'), async () => {
      const position = page.getByRole('slider', { name: 'Position' }).first();
      await position.focus();
      for (let k = 0; k < 5; k++) await page.keyboard.press('ArrowRight');
      await page.keyboard.press('PageUp');
      await page.waitForTimeout(900);
      return rough(await position.getAttribute('aria-valuetext'));
    });
    await step(at('sheet position: drag'), async () => {
      const position = page.getByRole('slider', { name: 'Position' }).first();
      await drag(page, position, 60, 0);
      return rough(await position.getAttribute('aria-valuetext'));
    });
    await step(at('sheet position colours'), async () =>
      page
        .getByRole('slider', { name: 'Position' })
        .first()
        .evaluate((el: Element) => getComputedStyle(el).backgroundImage),
    );
    await step(at('stanza chips'), async () => {
      const chips = page.getByRole('group', { name: 'Stanzas', exact: true });
      const first = await roles(chips);
      const chip = chips.getByRole('button', { name: 'Stanza 2', exact: true }).first();
      const look = await paint(chip);
      await chip.click();
      await page.waitForTimeout(500);
      const chosen = await roles(chips);
      const lookAfter = await paint(chip);
      await chips.getByRole('button', { name: 'All', exact: true }).first().click();
      await page.waitForTimeout(500);
      return `${first} || ${chosen} || ${look} -> ${lookAfter} || ${await roles(chips)}`;
    });
    await step(at('Start: Intro off disables Click'), async () => {
      const start = page.getByRole('group', { name: 'Start', exact: true });
      const first = await roles(start);
      await start.getByRole('switch', { name: 'Intro' }).first().click();
      await page.waitForTimeout(400);
      const off = await roles(start);
      await start.getByRole('switch', { name: 'Intro' }).first().click();
      await page.waitForTimeout(400);
      return `${first} || ${off} || ${await roles(start)}`;
    });
    await step(at('Chord settings: the Chords switch'), async () => {
      const group = page.getByRole('group', { name: 'Chord settings', exact: true });
      const first = await roles(group);
      await group.getByRole('switch', { name: 'Chords' }).first().click();
      await page.waitForTimeout(400);
      const on = await roles(group).then((r) => r.split(' / ').slice(0, 2).join(' / '));
      await group.getByRole('switch', { name: 'Chords' }).first().click();
      await page.waitForTimeout(400);
      return `${first} || ${on}`;
    });
    await step(at('sheet switches: drawn on and off, as v2 draws them'), async () => {
      const looks = async () => {
        const out: string[] = [];
        for (const name of ['Intro', 'Click', 'Chords'])
          out.push(
            `${name} ${await switchLook(page.getByRole('switch', { name, exact: true }).first())}`,
          );
        return out.join(' | ');
      };
      const first = await looks();
      await page.getByRole('switch', { name: 'Click', exact: true }).first().click();
      await page.waitForTimeout(400);
      const clicked = await looks();
      await page.getByRole('switch', { name: 'Click', exact: true }).first().click();
      await page.getByRole('switch', { name: 'Intro', exact: true }).first().click();
      await page.waitForTimeout(400);
      const introOff = await looks();
      await page.getByRole('switch', { name: 'Intro', exact: true }).first().click();
      await page.waitForTimeout(400);
      return `${first} || Click on: ${clicked} || Intro off: ${introOff}`;
    });
    await step(at('stanzas: stanza 1 alone cuts the timeline'), async () => {
      const chips = page.getByRole('group', { name: 'Stanzas', exact: true });
      const total = async () =>
        /of (\d+:\d\d)/.exec(
          (await page
            .getByRole('slider', { name: 'Position', exact: true })
            .first()
            .getAttribute('aria-valuetext')) ?? '',
        )?.[1] ?? 'none';
      const recording = page.getByRole('group', { name: 'Recording', exact: true }).first();
      const play = recording.getByRole('button', { name: 'Play hymn 100', exact: true }).first();
      const started = (await play.count()) > 0;
      if (started) {
        await play.click();
        await until(page, 'Pause hymn 100', 10000);
      }
      const every = await total();
      await chips.getByRole('button', { name: 'Stanza 1', exact: true }).first().click();
      await page.waitForTimeout(600);
      const one = await total();
      await chips.getByRole('button', { name: 'All', exact: true }).first().click();
      await page.waitForTimeout(600);
      const again = await total();
      if (started)
        await recording
          .getByRole('button', { name: 'Pause hymn 100', exact: true })
          .first()
          .click();
      return `played ${started} | every stanza: of ${every} | stanza 1 alone: of ${one} | All again: of ${again}`;
    });
    await step(at('sheet title goes to the page'), async () => {
      await press(page, '100, Great Is Thy Faithfulness');
      await page.waitForTimeout(900);
      return where(page);
    });
    await step(at("Open player opens the sheet on the bar's hymn"), async () => {
      await press(page, 'Open player');
      await page.waitForTimeout(900);
      const url = where(page);
      await page.goBack();
      await page.waitForTimeout(900);
      return `${url} -> ${where(page)}`;
    });
    await context.close();
    {
      const fresh = await browser.newContext({
        viewport: { width: 390, height: 844 },
        colorScheme: scheme,
      });
      const keyPage = await fresh.newPage();
      keyPage.setDefaultTimeout(8000);
      watch(keyPage);
      await keyPage.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
      await settle(keyPage);
      await (async (page: Page) => {
        await step(at('key button face'), async () => {
          const key = page.getByTestId('key-button').first();
          const face = page.getByTestId('key-face').first();
          const look = await face.evaluate((el: Element) => {
            const s = getComputedStyle(el);
            return `${s.borderTopWidth} ${s.borderTopColor} ${s.backgroundColor} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`;
          });
          return `${await key.getAttribute('aria-label')} ${look}`;
        });
        await step(at('key button presses in and lets go'), async () => {
          const face = page.getByTestId('key-face').first();
          const b = await face.boundingBox();
          if (!b) throw new Error('no key');
          const scale = () =>
            face.evaluate((el: Element) => {
              const t = getComputedStyle(el).transform;
              const m = /matrix\(([^,]+)/.exec(t);
              return m ? Number(m[1]) : 1;
            });
          await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
          await page.mouse.down();
          await page.waitForTimeout(140);
          const half = await scale();
          await page.waitForTimeout(110);
          const pressed = await scale();
          await page.mouse.move(b.x + b.width / 2 + 150, b.y + b.height / 2 + 40);
          await page.mouse.up();
          await page.waitForTimeout(60);
          const going = await scale();
          await page.waitForTimeout(500);
          const back = await scale();
          return `shrinking ${half < 1 && pressed < half && pressed > 0.9} going back ${going > pressed && going < 1} back ${back.toFixed(2)}`;
        });
      })(keyPage);
      await fresh.close();
    }
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    const bar = () => page.getByRole('region', { name: 'Player', exact: true }).first();
    await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
    await settle(page);
    await step('player any: another hymn over a page', async () => {
      await press(page, 'Play hymn 100');
      await until(page, 'Pause hymn 100', 8000);
      await page.getByRole('link', { name: /Hymns/ }).first().click();
      await page.waitForTimeout(900);
      const home = `${where(page)} ${await roles(bar())} ${(await bar().innerText()).replace(/\s+/g, ' ').replace(/−?\d+:\d\d/g, 'm:ss')}`;
      await page.locator('a[href="/hymns/5"]').first().click();
      await page.waitForTimeout(1200);
      const over = `${where(page)} ${await roles(bar())} ${(await bar().innerText()).replace(/\s+/g, ' ').replace(/−?\d+:\d\d/g, 'm:ss')}`;
      await press(page, 'Open player');
      await page.waitForTimeout(900);
      const sheet = `${where(page)} ${await roles(page.getByRole('group', { name: 'Recording', exact: true }))}`;
      await page.goBack();
      await page.waitForTimeout(900);
      await press(page, 'Play hymn 5');
      await until(page, 'Pause hymn 5', 8000);
      await page.waitForTimeout(600);
      return `${home} || ${over} || ${sheet} || ${await roles(bar())}`;
    });
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    await page.goto(base + '/player?hymn=100', { waitUntil: 'networkidle' });
    await settle(page);
    await step('player any: the sheet before the length is known', async () => {
      const position = page.getByRole('slider', { name: 'Position' }).first();
      const state = await position.evaluate(
        (el: Element) =>
          `disabled ${el.matches(':disabled') || el.getAttribute('aria-disabled') === 'true'} value ${el.getAttribute('aria-valuetext')}`,
      );
      return `${state} | ${await roles(page.getByRole('group', { name: 'Recording', exact: true }))}`;
    });
    await context.close();
  }

  {
    /** Unwatched: the failed loads here are the drive's own (offline, a key's recording answered 404); each step's value is the proof. */
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.goto(base + '/player?hymn=100', { waitUntil: 'networkidle' });
    await settle(page);
    await step('player any: offline, the recording needs a connection', async () => {
      await context.setOffline(true);
      await press(page, 'Play hymn 100');
      await until(page, 'Retry hymn 100', 15000);
      const live = page.locator('[aria-live="polite"]').first();
      const said = await live.innerText();
      await context.setOffline(false);
      return `"${said}" | ${await roles(page.getByRole('group', { name: 'Recording', exact: true }))}`;
    });
    await step(
      'player any: the recording notice when the chosen key has no recording',
      async () => {
        await page.route(/-up2\//, (route) => route.fulfill({ status: 404, body: '' }));
        await page.evaluate(() => {
          localStorage.setItem('One.Database.kv|hymnal|chords', 'true');
          localStorage.setItem(
            'One.Database.kv|hymnal|move.100',
            JSON.stringify({ transpose: 2, capo: 0 }),
          );
        });
        await page.goto(base + '/player?hymn=100', { waitUntil: 'networkidle' });
        await settle(page);
        await press(page, 'Play hymn 100');
        await until(page, 'Pause hymn 100', 10000);
        const notice = page.getByTestId('recording-key-fallback').first();
        await notice.waitFor({ state: 'visible', timeout: 5000 }).catch(() => undefined);
        if ((await notice.count()) === 0) return 'no notice';
        const look = await notice.evaluate((el: Element) => {
          const s = getComputedStyle(el);
          return `${el.getAttribute('role')} ${el.getAttribute('aria-live')} ${s.color} ${s.fontSize} ${s.textAlign}`;
        });
        return `"${await notice.innerText()}" ${look} | ${await roles(page.getByRole('group', { name: 'Recording', exact: true }))}`;
      },
    );
    await context.close();
  }

  for (const scheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: scheme,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    await page.goto(base + '/player?hymn=100', { waitUntil: 'networkidle' });
    await settle(page);
    await step(`player ${scheme}: the sheet's page links back to the hymns`, async () => {
      const back = page.getByRole('link', { name: '‹ Hymns', exact: true }).first();
      if ((await back.count()) === 0) return 'no link';
      const look = await back.evaluate((el: Element) => {
        const inked = [el, ...el.querySelectorAll('*')].filter((c) =>
          c.textContent?.includes('Hymns'),
        );
        const s = getComputedStyle(inked.at(-1) ?? el);
        return `${s.color} ${s.fontSize} ${s.textDecorationLine}`;
      });
      const at = await box(back);
      await back.click();
      await page
        .waitForURL((url) => url.pathname === '/', { timeout: 5000 })
        .catch(() => undefined);
      return `${look} at ${at} | goes to ${where(page)}`;
    });
    await context.close();
  }

  {
    /** Reduce Motion on: v2's Reanimated springs land at once, the key button's press excepted. */
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    await page.goto(base + '/hymns/100', { waitUntil: 'networkidle' });
    await settle(page);
    await step('player any: Reduce Motion: the bar jumps to its height, no spring', async () => {
      await page.evaluate(() => {
        const seen: number[] = [];
        Reflect.set(globalThis, '__heights', seen);
        const read = () => {
          const el = document.querySelector('[data-testid="bar-spring"]');
          const h = Math.round(el?.getBoundingClientRect().height ?? 0);
          if (seen.at(-1) !== h) seen.push(h);
          if (seen.length < 200) requestAnimationFrame(read);
        };
        requestAnimationFrame(read);
      });
      await press(page, 'Play hymn 100');
      await until(page, 'Pause hymn 100', 8000);
      await page.waitForTimeout(1500);
      const seen = await page.evaluate(() => {
        const heights: unknown = Reflect.get(globalThis, '__heights');
        return Array.isArray(heights) ? heights.map(Number) : [];
      });
      const last = seen.at(-1) ?? 0;
      return `heights ${seen.join('→')} (over the last: ${seen.some((h) => h > last)})`;
    });
    await step('player any: Reduce Motion: the knob grows and settles at once', async () => {
      const seek = page.getByTestId('seek').first();
      await seek.evaluate((el: Element) => {
        const k = [...el.querySelectorAll('*')].find(
          (c) => Math.round(c.getBoundingClientRect().width) === 14,
        );
        k?.setAttribute('data-knob', 'yes');
      });
      const scales: number[] = [];
      const scale = async () => {
        const s = await page
          .locator('[data-knob="yes"]')
          .first()
          .evaluate((el: Element) => {
            const m = /matrix\(([^,]+)/.exec(getComputedStyle(el).transform);
            return m ? Number(m[1]) : 1;
          });
        if (scales.at(-1) !== Number(s.toFixed(2))) scales.push(Number(s.toFixed(2)));
      };
      const b = await seek.boundingBox();
      if (!b) return 'no seeker';
      await page.mouse.move(b.x + b.width * 0.3, b.y + b.height / 2);
      await page.mouse.down();
      for (let k = 1; k <= 6; k++)
        await page.mouse.move(b.x + b.width * 0.3 + k * 4, b.y + b.height / 2);
      for (let k = 0; k < 10; k++) {
        await scale();
        await page.waitForTimeout(30);
      }
      await page.mouse.up();
      for (let k = 0; k < 10; k++) {
        await scale();
        await page.waitForTimeout(30);
      }
      return `knob scales ${scales.join('→')}`;
    });
    await context.close();
  }

  {
    /** The recording held back 2 s, so the sheet's loading state shows. */
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    watch(page);
    await page.route(/\.(m4a|mp3|aac|mp4)(\?|$)/, async (route) => {
      await Bun.sleep(2000);
      await route.continue();
    });
    await page.goto(base + '/player?hymn=100', { waitUntil: 'networkidle' });
    await settle(page);
    await step("player any: the sheet's spinner is the button, named Loading", async () => {
      const group = page.getByRole('group', { name: 'Recording', exact: true }).first();
      await group.getByRole('button', { name: 'Play hymn 100', exact: true }).first().click();
      let seen = 'none';
      for (let k = 0; k < 60 && seen === 'none'; k++) {
        const loading = group.locator('[aria-label="Loading hymn 100"]').first();
        if ((await loading.count()) > 0) seen = `role ${await loading.getAttribute('role')}`;
        else await page.waitForTimeout(25);
      }
      const during = await roles(group);
      await until(page, 'Pause hymn 100', 10000);
      return `${seen} | ${during.replace(/"\d+:\d\d of \d+:\d\d"/g, '')}`;
    });
    await context.close();
  }
}

/** Kept on the page before it loads, so a step can press the Media Session's buttons as the browser would, and read each play and pause asked of a media element. */
export const sessionSpy = `
(() => {
  const handlers = new Map();
  Reflect.set(globalThis, '__sessionHandlers', handlers);
  const media = [];
  Reflect.set(globalThis, '__media', media);
  for (const call of ['play', 'pause']) {
    const was = HTMLMediaElement.prototype[call];
    HTMLMediaElement.prototype[call] = function (...args) {
      media.push(call);
      return was.apply(this, args);
    };
  }
  const session = navigator.mediaSession;
  if (!session) return;
  const set = session.setActionHandler.bind(session);
  session.setActionHandler = (action, handler) => {
    if (handler) handlers.set(action, handler); else handlers.delete(action);
    try { set(action, handler); } catch {}
  };
})();
`;
