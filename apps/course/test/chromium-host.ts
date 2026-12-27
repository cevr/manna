/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport, effect/noNullish, effect/noAsyncFunction -- a host boundary: the process that holds Chromium for the browser checks, read from its stdin and stdout. */

/**
 * Holds one Chromium for a browser check in a process of its own, and prints where to connect.
 * Bun ends every process a test spawned when that test times out; this process lets that signal
 * pass, so one slow test never takes the browser, and with it every test after it, down. It
 * closes Chromium when the check lets go of its stdin, or ends.
 */

import process from 'node:process';
import { chromium } from '@playwright/test';

process.on('SIGTERM', () => undefined);
const server = await chromium.launchServer({
  args: JSON.parse(process.argv[2] ?? '[]'),
  handleSIGTERM: false,
});
console.log(server.wsEndpoint());
await Bun.stdin.stream().pipeTo(new WritableStream());
await server.close();
process.exit(0);
