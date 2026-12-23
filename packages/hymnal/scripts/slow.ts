/**
 * `bun scripts/slow.ts <name>…`: runs each named package script one after
 * another, every one whatever the one before it answered, so one heavy file
 * holds the machine at a time, and prints one line per script with the file
 * it runs and its pass and fail counts; exits 1 when any fails. A name that
 * ends in `:` names every script under it, in the package's order. A failed
 * script's output is printed whole but for its passing tests.
 *
 * Each `test:slow:*` script is a plain `bun test` of one slow file, so the
 * repo's test reach (`packages/scripts/src/test-budget/reach.ts`) reads which
 * script runs each file, and is red on a slow file no script names.
 *
 *   bun run test:slow
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dir, '..');
const scripts: Record<string, string> = JSON.parse(
  readFileSync(path.join(root, 'package.json'), 'utf8'),
).scripts;
const names = Bun.argv.slice(2).flatMap((name) => {
  if (name.endsWith(':')) return Object.keys(scripts).filter((key) => key.startsWith(name));
  return [name];
});
if (names.length === 0) {
  console.error('slow: no script named; run `bun run test:slow`');
  process.exit(1);
}
let failed = 0;
for (const name of names) {
  const run = Bun.spawnSync(['bun', 'run', name], {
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
        .filter((line) => !line.startsWith('(pass)'))
        .join('\n'),
    );
  }
  const file = (scripts[name] ?? name).replace(/^bun test (?:\.\/)?/, '');
  console.log(`slow ${file} pass=${pass} fail=${fail} exit=${run.exitCode}`);
}
console.log(`slow files=${names.length} failed=${failed}`);
process.exit(failed > 0 ? 1 : 0);
