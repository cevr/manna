/**
 * The reckonings' unit tests run as parts, each a turbo task the gate runs: the
 * `test:<part>` scripts the commandless `test` of `turbo.json` depends on,
 * with no `test` script beside them, which turbo would run as well. Together
 * the parts run every `*.test.*` file of the workspace that is not a
 * `*.slow.test.*` file once, and `test:slow` runs each part by its script
 * before its own checks.
 *
 * Each part's command is read with a grammar for the forms the parts use
 * (`bun test`, the slow-file pattern, `--path-ignore-patterns=<file>`, `./`
 * files and folders); any other word refuses the command, so a part written
 * another way cannot pass by being read wrong.
 */
import { Glob } from 'bun';
import { describe, expect, test } from 'bun:test';

import reckonings from '../package.json' with { type: 'json' };
import turbo from '../turbo.json' with { type: 'json' };

const SLOW = "--path-ignore-patterns='**/*.slow.test.*'";
const IGNORED = /^--path-ignore-patterns=((?:[\w-]+\/)*[\w.-]+\.test\.ts)$/;
const PATH = /^\.\/((?:[\w-]+\/)*[\w-]+(?:\.test\.ts)?)$/;

const scripts: Readonly<Record<string, string>> = reckonings.scripts;
const parts = Object.keys(scripts).filter((name) => /^test:(?!slow$)/.test(name));

const read = (name: string) => {
  const [bun, runner, ...words] = (scripts[name] ?? '').split(' ');
  return {
    name,
    paths: words.flatMap((word) => PATH.exec(word)?.slice(1) ?? []),
    ignored: words.flatMap((word) => IGNORED.exec(word)?.slice(1) ?? []),
    slowIgnored: words.includes(SLOW),
    refused: [
      ...[`${bun} ${runner}`].filter((command) => command !== 'bun test'),
      ...words.filter((word) => word !== SLOW && !IGNORED.test(word) && !PATH.test(word)),
    ],
  };
};
const reads = parts.map(read);

const isUnder = (path: string, file: string) => file === path || file.startsWith(`${path}/`);

const files = [...new Glob('**/*.test.*').scanSync({ cwd: `${import.meta.dir}/..` })]
  .filter((file) => !/(?:^|\/)(?:node_modules|dist)\/|\.slow\.test\./.test(file))
  .toSorted();

describe('the unit-test parts', () => {
  test('are what the commandless test task depends on, every one, with no test script', () => {
    expect(parts.length).toBeGreaterThan(1);
    expect(Object.keys(scripts)).not.toContain('test');
    expect(turbo.tasks.test.dependsOn).toEqual(['$TURBO_EXTENDS$', ...parts]);
  });

  test('are read whole, and each ignores every slow file', () => {
    expect(reads.filter((part) => part.refused.length > 0 || !part.slowIgnored)).toEqual([]);
  });

  test('take every unit-test file, each in exactly one part', () => {
    expect(files.length).toBeGreaterThan(0);
    const owners = files.map((file) => ({
      file,
      parts: reads
        .filter(
          ({ ignored, paths }) =>
            paths.some((path) => isUnder(path, file)) && !ignored.includes(file),
        )
        .map(({ name }) => name),
    }));
    expect(owners.filter((owner) => owner.parts.length !== 1)).toEqual([]);
  });

  test('name no path that holds no unit test, to run or to leave out', () => {
    const empty = reads.flatMap(({ ignored, name, paths }) =>
      [...paths, ...ignored]
        .filter((path) => !files.some((file) => isUnder(path, file)))
        .map((path) => `${name}: ${path}`),
    );
    expect(empty).toEqual([]);
  });

  test('all run in test:slow, each by its own script', () => {
    const slow = scripts['test:slow']?.split(' && ') ?? [];
    expect(parts.filter((name) => !slow.includes(`bun run ${name}`))).toEqual([]);
  });
});
