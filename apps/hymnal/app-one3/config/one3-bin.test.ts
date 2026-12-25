/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals -- the test reads the committed sources from disk, and runs the script against a home folder of its own. */

/**
 * One 3 is the version `scripts/one3-version` pins, reached through
 * `scripts/one3-bin.sh` alone. The `one` in `~/.local/bin` is the whole
 * machine's: another project may move it at any time, so no script, tool or
 * doc of the hymnal's names it.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

const root = join(import.meta.dir, '../..');
const read = (file: string) => readFileSync(join(root, file), 'utf8');

const COMMAND = 'build|check|dev|run|serve|release|prebuild';
/** The machine's One, One 3 under a name a variable gives, and the `one` that `bunx` finds: One 2. */
const ELSEWHERE = [
  /\.local\/bin\/one\b/,
  /\bONE3\b/,
  new RegExp(`\\bbunx (?:--bun )?one (?:${COMMAND})\\b`),
];
/** A bare `one`, right only outside `app-one3`: there it is One 2. */
const BARE = new RegExp(`(?:^|&&|;|\\|)\\s*(?:bun )?one (?:${COMMAND})\\b`);

const elsewhere = (text: string) =>
  text.split('\n').filter((line) => ELSEWHERE.some((way) => way.test(line)));

/** The package scripts that run a bare `one` for the One 3 app. */
const bare = (scripts: Readonly<Record<string, string>>) =>
  Object.entries(scripts)
    .filter(([name, run]) => /one3/.test(name + run) && BARE.test(run))
    .map(([name]) => name);

describe('One 3 has one way in', () => {
  test('no script, tool or doc of the hymnal reaches it another way', () => {
    const files = [
      'package.json',
      'README.md',
      ...['scripts', 'tools', 'vite', 'app-one3'].flatMap((dir) =>
        [...new Bun.Glob(`${dir}/**/*.{ts,tsx,sh,md,json}`).scanSync({ cwd: root })].filter(
          (file) =>
            !/one3-(?:install\.sh|bin\.test\.ts)$/.test(file) && !/\/(?:dist|\.one)\//.test(file),
        ),
      ),
    ];
    expect(files).toContain('tools/web-parity.ts');
    expect(
      files.flatMap((file) => elsewhere(read(file)).map((line) => `${file}: ${line}`)),
    ).toEqual([]);
    expect(bare(JSON.parse(read('package.json')).scripts)).toEqual([]);
  });

  test.each([
    'cd app-one3 && ~/.local/bin/one dev',
    "const one3 = Bun.env['ONE3']",
    'cd app-one3 && bunx one build',
  ])('told: %s', (line) => {
    expect(elsewhere(line)).toEqual([line]);
  });

  test("a package script's bare one is told for the One 3 app alone", () => {
    expect(
      bare({
        build: 'one build',
        'build:app-one3': 'bun gen.ts && cd app-one3 && one build',
        'serve:one3': 'sh scripts/one3-bin.sh serve',
      }),
    ).toEqual(['build:app-one3']);
  });

  test("the pinned version runs from its own install, not the machine's one", () => {
    const home = mkdtempSync(join(tmpdir(), 'one3-bin-'));
    const says = (dir: string, words: string) => {
      mkdirSync(join(home, dir), { recursive: true });
      writeFileSync(join(home, dir, 'one'), `#!/bin/sh\necho "${words} $*"\n`, { mode: 0o755 });
    };
    says('.local/bin', "the machine's");
    says(`.local/share/one3/${read('scripts/one3-version').trim()}/bin`, 'the pinned');
    const ran = Bun.spawnSync(
      ['/bin/sh', join(root, 'scripts/one3-bin.sh'), 'check', '--no-types'],
      {
        env: { HOME: home, PATH: '/usr/bin:/bin' },
      },
    );
    rmSync(home, { recursive: true });
    expect(ran.stdout.toString()).toBe('the pinned check --no-types\n');
  });
});
