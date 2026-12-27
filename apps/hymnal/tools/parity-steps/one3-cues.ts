/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, eslint/no-await-in-loop, effect/noThrowStatement, effect/noNewError -- a browser drive's steps, a host boundary: they drive Chromium through Playwright's promises, as tools/web-parity.ts does. */

/**
 * The cues' parity steps (unit one3-cue-log), run by `tools/web-parity.ts`
 * on both targets and compared there, named `cues any: <what>`
 * (`--steps '^cues '`): on the web a cue makes no sound and no vibration.
 * Every way a page starts one (a Web Audio source's `start`, a media
 * element's `play`, `navigator.vibrate`) is counted while Favourite is
 * pressed and the key dial, which iOS ticks at each stop, is turned; a
 * source started by the step itself is counted first, so a count of none is a
 * count that could have been one.
 */

import type { Locator, Page } from '@playwright/test';

import type { Drive } from './one3-hy-player';

/** Counts each sound or vibration the page starts, in `cuesHeard`. */
const spy = () => {
  const heard: string[] = [];
  Object.assign(globalThis, { cuesHeard: heard });
  const start = AudioScheduledSourceNode.prototype.start;
  AudioScheduledSourceNode.prototype.start = function (when) {
    heard.push('source');
    start.call(this, when);
  };
  const startBuffer = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (when, offset, duration) {
    heard.push('source');
    startBuffer.call(this, when, offset, duration);
  };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    heard.push('media');
    return play.call(this);
  };
  const vibrate = Navigator.prototype.vibrate;
  Navigator.prototype.vibrate = function (pattern) {
    heard.push('vibration');
    return Reflect.apply(vibrate, this, [pattern]);
  };
};

const heard = (page: Page): Promise<string> =>
  page.evaluate(() => {
    const all: ReadonlyArray<string> = Reflect.get(globalThis, 'cuesHeard');
    return `${all.length} heard ${all.join(',')}`.trim();
  });

/** Where `dial` stands once the drawer that opens over it has come to rest. */
const stood = async (dial: Locator) => {
  let was = await dial.boundingBox();
  for (let k = 0; k < 20; k++) {
    await dial.page().waitForTimeout(300);
    const now = await dial.boundingBox();
    if (now && was && now.x === was.x && now.y === was.y) return now;
    was = now;
  }
  throw new Error('the key dial never came to rest');
};

/** The key dial is dragged twice: how far a drag turns it is the dials' own steps' to compare. Unwatched: v2's page loads recordings that answer 404 here, its own; the step's value is the proof. */
export async function cuesSteps({ browser, base, step, settle }: Drive) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await context.addInitScript(spy);
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const at = async (path: string) => {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await settle(page);
  };
  await at('/');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('One.Database.kv|hymnal|chords', 'true');
  });
  await at('/');
  await step('cues any: a sound the step starts itself is counted', async () => {
    await page.evaluate(() => {
      const audio = new AudioContext();
      const source = audio.createOscillator();
      source.start();
      source.stop();
    });
    return heard(page);
  });
  await at('/hymns/100');
  await step('cues any: Favourite pressed is silent', async () => {
    const favourite = page.getByRole('button', { name: 'Favourite', exact: true });
    await favourite.filter({ visible: true }).first().click();
    await page.waitForTimeout(700);
    const kept = await page.evaluate(() =>
      localStorage.getItem('One.Database.kv|hymnal|lists.favourites'),
    );
    return `favourites ${kept}, ${await heard(page)}`;
  });
  await step('cues any: the key dial turned is silent', async () => {
    await page.getByTestId('key-button').click();
    await page.waitForTimeout(900);
    const dial = page.getByTestId('dial-key').first();
    const was = await dial.getAttribute('aria-valuetext');
    const box = await stood(dial);
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    for (const _ of ['once', 'again']) {
      await page.mouse.move(x, y);
      await page.mouse.down();
      for (let k = 1; k <= 20; k++) {
        await page.mouse.move(x - k * 8, y, { steps: 2 });
        await page.waitForTimeout(16);
      }
      await page.waitForTimeout(300);
      await page.mouse.up();
      await page.waitForTimeout(900);
    }
    const turned = (await dial.getAttribute('aria-valuetext')) !== was;
    return `turned ${turned}, ${await heard(page)}`;
  });
  await context.close();
}
