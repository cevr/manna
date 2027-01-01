/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise -- a browser harness, a host boundary: it starts the process that holds Chromium and connects to it through Playwright's promises. */

import { chromium, type Browser } from '@playwright/test';

/**
 * A Chromium for a browser check, held by its own process (`chromium-host.ts`) so that a test's
 * timeout, which ends every process the test file spawned, leaves it running for the tests after.
 * Closing the browser lets the host go.
 */
export const launch = async (args: ReadonlyArray<string>): Promise<Browser> => {
  const host = Bun.spawn(
    ['bun', new URL('chromium-host.ts', import.meta.url).pathname, JSON.stringify(args)],
    { stdin: 'pipe', stdout: 'pipe', stderr: 'inherit' },
  );
  const reader = host.stdout.getReader();
  const { value } = await reader.read();
  reader.releaseLock();
  const browser = await chromium.connect(new TextDecoder().decode(value).trim());
  browser.on('disconnected', () => {
    void host.stdin.end();
  });
  return browser;
};

/**
 * Opens `href` once in `browser` and closes it: the first page a browser draws starts its graphics
 * and compiles the page's scripts, which no case should pay for. It waits 4 s at most, under the 5 s
 * Bun gives a hook, and checks nothing: a page slow to come leaves the browser to every case.
 */
export const warm = async (browser: Browser, href: string) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const drawn = async () => {
    const page = await context.newPage();
    await page.goto(href, { waitUntil: 'commit', timeout: 1_000 });
    await page.waitForSelector('.chart', { timeout: 3_000 });
  };
  await Promise.allSettled([drawn()]);
  await context.close();
};
