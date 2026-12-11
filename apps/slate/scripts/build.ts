/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noTernary -- a host script run by hand or by the package's build: it runs One's CLI under the host's build lock with the repository baked in, then marks the app one instance (LSMultipleInstancesProhibited, which One's config cannot set for macOS) and signs it again ad hoc with its entitlements; it exits with the first failing code. */

import { join } from 'node:path';

const app = join(import.meta.dir, '..');
const one = join(process.env['HOME'] ?? '', '.local/bin/one');
const repo = Bun.spawnSync(['git', 'rev-parse', '--show-toplevel'], { cwd: app })
  .stdout.toString()
  .trim();
const checking = process.argv.includes('--check');

const command = checking
  ? [one, 'check', '--target', 'macos']
  : [
      'lockf',
      '-k',
      '/tmp/manna-ios-build.lock',
      one,
      'build',
      '--target',
      'macos',
      '--entitlements',
      'slate.entitlements',
    ];

const step = (argv: ReadonlyArray<string>) =>
  Bun.spawnSync([...argv], {
    cwd: app,
    env: { ...process.env, ONE_PUBLIC_SLATE_REPO: repo },
    stdout: 'inherit',
    stderr: 'inherit',
  }).exitCode ?? 1;

const bundle = join(app, '.one/native/macos/Slate.app');
const steps: ReadonlyArray<ReadonlyArray<string>> = checking
  ? [command]
  : [
      command,
      [
        'plutil',
        '-replace',
        'LSMultipleInstancesProhibited',
        '-bool',
        'YES',
        join(bundle, 'Contents/Info.plist'),
      ],
      ['codesign', '--force', '--sign', '-', '--entitlements', 'slate.entitlements', bundle],
    ];
process.exit(Number(steps.some((argv) => step(argv) !== 0)));
