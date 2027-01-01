/* oxlint-disable effect/noNodeBuiltinImport -- a build-time host script's test, as one3-gen.ts: it runs a derivation under Bun and compares its text. */

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'bun:test';

import { generated, moduleOf } from './one3-gen';
import { passage } from './plugin';

const plugin = passage();

/** What one short derivation may take, a cold start's time being the machine's (effect/requireSpawnBudget). */
const SPAWNS_MS = 20_000;

/** The text One 3 is given for a module. */
const given = (module: keyof typeof generated) =>
  moduleOf(
    execFileSync('bun', [fileURLToPath(new URL(generated[module][0], import.meta.url))], {
      encoding: 'utf8',
    }),
  );

test('One 3 is given each module v2’s plugin serves, and no other', () => {
  expect(Object.keys(generated).toSorted()).toEqual([
    'virtual:heartseed-kjv',
    'virtual:heartseed-lexicon',
    'virtual:heartseed-licence',
    'virtual:heartseed-passage',
  ]);
  for (const module of Object.keys(generated)) expect(plugin.resolveId(module)).toBe(`\0${module}`);
});

test(
  'the licence One 3 is given is v2’s, byte for byte',
  () => {
    expect(given('virtual:heartseed-licence')).toBe(
      plugin.load('\0virtual:heartseed-licence') ?? '',
    );
  },
  SPAWNS_MS,
);
