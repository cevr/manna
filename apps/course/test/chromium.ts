/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- a browser harness, a host boundary: it starts the process that holds Chromium and connects to it through Playwright's promises. */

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
