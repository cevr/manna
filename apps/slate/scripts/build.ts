/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noTernary -- a host script run by hand or by the package's build: it runs One's CLI under the host's build lock with the repository baked in, and exits with its code. */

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

const run = Bun.spawnSync(command, {
  cwd: app,
  env: { ...process.env, ONE_PUBLIC_SLATE_REPO: repo },
  stdout: 'inherit',
  stderr: 'inherit',
});
process.exit(run.exitCode ?? 1);
