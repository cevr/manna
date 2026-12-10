/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise -- a host script run by hand: it launches the built app with open, waits on it, reads the scratch inbox and ffprobe's JSON, and exits 0 on a pass. */

import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { isPartial, isTake } from '../state/takes';

const appDir = join(import.meta.dir, '..');
const bundle = join(appDir, '.one/native/macos/Slate.app');
const sample = join(appDir, 'test/sample.mov');
const inbox = mkdtempSync(join(tmpdir(), 'slate-drive-'));
const seconds = 2;

const fail = (why: string): never => {
  console.error(`[drive] fail ${why}`);
  rmSync(inbox, { recursive: true, force: true });
  process.exit(1);
};

/** Ends the app this drive launched, if it is still running after the wait. */
const endApp = () => {
  const found = Bun.spawnSync(['pgrep', '-f', `${bundle}/Contents/MacOS/`])
    .stdout.toString()
    .trim();
  for (const pid of found.split('\n').filter(Boolean)) process.kill(Number(pid), 'SIGTERM');
};

const launch = Bun.spawn(
  [
    'open',
    '-g',
    '-n',
    '-W',
    '--env',
    `SLATE_SAMPLE=${sample}`,
    '--env',
    `SLATE_INBOX=${inbox}`,
    '--env',
    `SLATE_SCRIPT=record:${seconds * 1000},quit`,
    bundle,
  ],
  { stdout: 'inherit', stderr: 'inherit' },
);
const ended = await Promise.race([
  launch.exited.then(() => true),
  Bun.sleep(90_000).then(() => false),
]);
if (!ended) {
  endApp();
  launch.kill();
  fail('the app did not quit within 90 s');
}

const names = readdirSync(inbox);
const takes = names.filter(isTake);
if (names.some(isPartial)) fail(`a partial file was left: ${names.join(', ')}`);
if (takes.length !== 1) fail(`the inbox holds ${takes.length} takes: ${names.join(', ')}`);
const take = join(inbox, takes.join(''));
const probe = Bun.spawnSync([
  'ffprobe',
  '-v',
  'error',
  '-show_entries',
  'stream=codec_type,codec_name,duration',
  '-of',
  'json',
  take,
]);
const streams: ReadonlyArray<{ codec_type: string; codec_name: string; duration?: string }> =
  JSON.parse(probe.stdout.toString()).streams ?? [];
const video = streams.filter((s) => s.codec_type === 'video');
const audio = streams.filter((s) => s.codec_type === 'audio');
if (video.length !== 1 || audio.length !== 1) fail(`streams: ${JSON.stringify(streams)}`);
for (const stream of [...video, ...audio]) {
  const length = Number(stream.duration);
  if (!(Math.abs(length - seconds) <= 0.75))
    fail(`${stream.codec_type} lasts ${length} s, not about ${seconds} s`);
}
console.log(
  `[drive] pass take=${takes[0]} ${streams.map((s) => `${s.codec_type}=${s.codec_name} ${Number(s.duration).toFixed(2)}s`).join(' ')}`,
);
rmSync(inbox, { recursive: true, force: true });
