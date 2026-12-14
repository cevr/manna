/**
 * Runs each slow test file of this package one after another, so one heavy
 * file holds the machine at a time, and prints one line per file with its
 * pass and fail counts; exits 1 when any file fails.
 *
 *   bun run test:slow
 */
import { readdirSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dir, '..');
const files = ['src', 'scripts', 'scripts/render']
  .flatMap((dir) =>
    readdirSync(path.join(root, dir))
      .filter((name) => /\.slow\.test\.ts$/.test(name))
      .map((name) => `${dir}/${name}`),
  )
  .toSorted();
let failed = 0;
for (const file of files) {
  const run = Bun.spawnSync(['bun', 'test', `./${file}`], {
    cwd: root,
    stdout: 'pipe',
    stderr: 'pipe',
  });
  const out = `${run.stdout.toString()}${run.stderr.toString()}`;
  const pass = /^ (\d+) pass$/m.exec(out)?.[1] ?? '0';
  const fail = /^ (\d+) fail$/m.exec(out)?.[1] ?? '0';
  if (run.exitCode !== 0) {
    failed++;
    console.log(
      out
        .split('\n')
        .filter((line) => line.startsWith('(fail)'))
        .join('\n'),
    );
  }
  console.log(`slow ${file} pass=${pass} fail=${fail} exit=${run.exitCode}`);
}
console.log(`slow files=${files.length} failed=${failed}`);
process.exit(failed > 0 ? 1 : 0);
