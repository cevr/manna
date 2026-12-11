/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise, no-await-in-loop -- a host script run by hand: it launches the built app with open, signals the pid it started, reads the scratch inbox and ffprobe's JSON, and exits 0 when every case passes. */
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { isPartial, isTake } from '../state/takes';

const appDir = join(import.meta.dir, '..');
const bundle = join(appDir, '.one/native/macos/Slate.app');
const binary = `${bundle}/Contents/MacOS/`;
const sample = join(appDir, 'test/sample.mov');
const scratch: string[] = [];

const fail = (why: string): never => {
  console.error(`[drive] fail ${why}`);
  endApp('SIGTERM');
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
  process.exit(1);
};

/** The pids of the app this drive launched from `app` (the bundle in this checkout, or the drive's copy). */
const pids = (app = binary) =>
  Bun.spawnSync(['pgrep', '-f', app]).stdout.toString().split('\n').filter(Boolean).map(Number);

const copies: string[] = [];

function endApp(signal: 'SIGTERM' | 'SIGKILL') {
  for (const app of [binary, ...copies]) for (const pid of pids(app)) process.kill(pid, signal);
}

const until = async (what: string, test: () => boolean, ms: number) => {
  for (let waited = 0; waited < ms; waited += 100) {
    if (test()) return;
    await Bun.sleep(100);
  }
  fail(`waited ${ms} ms for ${what}`);
};

/** Launches the app in the background (never taking focus) on the test sample into `inbox` with `script`. */
const launch = (inbox: string, script: string, app = bundle) =>
  Bun.spawn(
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
      `SLATE_SCRIPT=${script}`,
      app,
    ],
    { stdout: 'inherit', stderr: 'inherit' },
  );

const ended = async (app: ReturnType<typeof launch>, what: string, from = binary) => {
  const quit = await Promise.race([
    app.exited.then(() => true),
    Bun.sleep(90_000).then(() => false),
  ]);
  if (!quit) fail(`${what}: the app did not end within 90 s`);
  await until(`${what}: the app's process to end`, () => pids(from).length === 0, 10_000);
};

const streamsOf = (
  path: string,
): ReadonlyArray<{ codec_type: string; codec_name: string; duration?: string }> =>
  JSON.parse(
    Bun.spawnSync([
      'ffprobe',
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,codec_name,duration',
      '-of',
      'json',
      path,
    ]).stdout.toString(),
  ).streams ?? [];

/** Passes when `inbox` holds exactly one take, its video and audio tracks each of a length `fits` takes, and no hidden file. */
const oneTake = (what: string, inbox: string, fits: (seconds: number) => boolean) => {
  const names = readdirSync(inbox);
  const hidden = names.filter((name) => name.startsWith('.'));
  if (hidden.length > 0) fail(`${what}: hidden files left: ${hidden.join(', ')}`);
  const takes = names.filter(isTake);
  if (takes.length !== 1)
    fail(`${what}: the inbox holds ${takes.length} takes: ${names.join(', ')}`);
  const take = join(inbox, takes.join(''));
  const streams = streamsOf(take);
  const video = streams.filter((s) => s.codec_type === 'video');
  const audio = streams.filter((s) => s.codec_type === 'audio');
  if (video.length !== 1 || audio.length !== 1) fail(`${what}: streams ${JSON.stringify(streams)}`);
  for (const stream of [...video, ...audio]) {
    const seconds = Number(stream.duration);
    if (!fits(seconds)) fail(`${what}: ${stream.codec_type} lasts ${seconds} s`);
  }
  console.log(
    `[drive] pass ${what}: take=${takes.join('')} ${streams.map((s) => `${s.codec_type}=${s.codec_name} ${Number(s.duration).toFixed(2)}s`).join(' ')}`,
  );
};

const scratchInbox = () => {
  const dir = mkdtempSync(join(tmpdir(), 'slate-drive-'));
  scratch.push(dir);
  return dir;
};

const partialIn = (inbox: string) => readdirSync(inbox).some(isPartial);

if (pids().length > 0) fail('a Slate from this checkout is already running');

{
  const inbox = scratchInbox();
  await ended(launch(inbox, 'record:2000,quit'), 'record and stop');
  oneTake('record and stop', inbox, (s) => Math.abs(s - 2) <= 0.75);
}

{
  const inbox = scratchInbox();
  await ended(launch(inbox, 'hold:2500,quit'), 'quit mid-take');
  oneTake('quit mid-take', inbox, (s) => s >= 1.5);
}

{
  const inbox = scratchInbox();
  const app = launch(inbox, 'hold:60000');
  await until('the take to start', () => partialIn(inbox), 30_000);
  await Bun.sleep(3000);
  endApp('SIGTERM');
  await ended(app, 'SIGTERM mid-take');
  oneTake('SIGTERM mid-take', inbox, (s) => s >= 1.5);
}

{
  const inbox = scratchInbox();
  const a = launch(inbox, 'record:20000,quit');
  await until('the take to start', () => partialIn(inbox), 30_000);
  const partial = readdirSync(inbox).filter(isPartial).join('');
  const place = mkdtempSync(join(tmpdir(), 'slate-second-'));
  scratch.push(place);
  const copy = join(place, 'Slate.app');
  const copyBinary = `${copy}/Contents/MacOS/`;
  copies.push(copyBinary);
  const unmarked = [
    ['cp', '-cR', bundle, copy],
    ['plutil', '-remove', 'LSMultipleInstancesProhibited', join(copy, 'Contents/Info.plist')],
    [
      'codesign',
      '--force',
      '--sign',
      '-',
      '--entitlements',
      join(appDir, 'slate.entitlements'),
      copy,
    ],
  ];
  for (const argv of unmarked) {
    if (Bun.spawnSync(argv, { stderr: 'ignore' }).exitCode !== 0)
      fail(`second instance: ${argv[0]} failed`);
  }
  await ended(launch(inbox, 'quit', copy), 'a second instance on the same inbox', copyBinary);
  const during = readdirSync(inbox);
  if (pids().length !== 1) fail('second instance: the recording Slate ended early');
  if (!during.includes(partial) || during.some(isTake)) {
    fail(`second instance: the live partial ${partial} was touched: ${during.join(', ')}`);
  }
  console.log(`[drive] pass a second instance left the live partial ${partial} as it was`);
  const again = Bun.spawnSync(
    ['open', '-g', '-n', '--env', `SLATE_INBOX=${inbox}`, '--env', 'SLATE_SCRIPT=quit', bundle],
    { stderr: 'ignore' },
  );
  await Bun.sleep(3000);
  if (again.exitCode !== 0 || pids().length !== 1) {
    fail(`one instance: a second open -n started another Slate (${pids().length} running)`);
  }
  console.log('[drive] pass a second open -n brought up the running Slate and started none');
  await ended(a, 'the recording Slate');
  oneTake('a second instance during a take', inbox, (s) => Math.abs(s - 20) <= 0.75);
}

{
  const inbox = scratchInbox();
  const app = launch(inbox, 'hold:60000');
  await until('the take to start', () => partialIn(inbox), 30_000);
  await Bun.sleep(4000);
  endApp('SIGKILL');
  await ended(app, 'SIGKILL mid-take');
  if (!partialIn(inbox))
    fail(`SIGKILL mid-take: no partial was left to recover: ${readdirSync(inbox).join(', ')}`);
  await ended(launch(inbox, 'quit'), 'relaunch after SIGKILL');
  oneTake('SIGKILL mid-take, recovered at relaunch', inbox, (s) => s >= 1.5);
}

for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
