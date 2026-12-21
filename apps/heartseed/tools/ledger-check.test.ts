/* oxlint-disable effect/noNodeBuiltinImport -- the test reads its fixture app from disk, as the check itself does, and writes a copy of one source beside it. */

/**
 * Heartseed's ledger check (`tools/ledger-check.ts`) over a small fixture
 * app (`tools/fixtures/ledger-check`): each item Heartseed's own reading
 * adds to the shared one is found with its file and line, a test's rig, a Swift
 * package file and a log line are not, the fixture ledger covers every item,
 * a row taken out names what it covered, and a control added to a source
 * names itself.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import { check, extract, sources } from './ledger-check.ts';
import { extractAll } from './more.ts';

const root = join(import.meta.dir, 'fixtures', 'ledger-check');
const read = (file: string) => readFileSync(join(root, file), 'utf8');
const ledger = read('ledger.md');
const seen = (file: string, source: string) =>
  extractAll(file, source).map((item) => `${item.cls} ${item.line} ${item.text}`);

describe('ledger-check', () => {
  test('reads the sources, nested Swift among them, and no rig or package file', () => {
    expect(sources(root)).toEqual(['native/voice/deep/Voice.swift', 'src/left.ts', 'src/word.tsx']);
  });

  test('extracts each class with its file and line', () => {
    const found = new Set(extract(root).map((item) => `${item.cls} ${item.file}:${item.line}`));
    expect([...found].sort()).toEqual(
      [
        'a11y src/word.tsx:19',
        'animation native/voice/deep/Voice.swift:3',
        'animation src/word.tsx:24',
        'animation src/word.tsx:8',
        'feel src/word.tsx:20',
        'feel src/word.tsx:30',
        'handler src/word.tsx:21',
        'leftover exact/voice.d.ts:1',
        'leftover package.json:3',
        'leftover src/left.ts:1',
        'native native/voice/deep/Voice.swift:2',
        'native src/word.tsx:22',
        'native src/word.tsx:25',
        'setting src/word.tsx:7',
        'state src/word.tsx:16',
        'string src/word.tsx:11',
        'string src/word.tsx:12',
      ].sort(),
    );
  });

  test('sees each kind it says it sees, and no log line or name', () => {
    expect(
      seen(
        'a.ts',
        [
          "import { AppState } from 'react-native';",
          "AppState.addEventListener('change', back);",
          'const add = runtime.fn(() => plant);',
          'const wait = Effect.sleep(WAIT_MS);',
          'const RESTS = { comma: 300 };',
          'const line = { title: `${n} verses`, status: "Moved" };',
          "Effect.logWarning('the store is gone');",
        ].join('\n'),
      ),
    ).toEqual([
      "handler 2 AppState.addEventListener('change', back)",
      'string 6 title: ${n} verses',
      'native 2 AppState.addEventListener',
      'state 3 runtime.fn(() => plant)',
      'animation 4 Effect.sleep(WAIT_MS)',
      'animation 5 RESTS comma 300',
      'string 6 phrase: `${n} verses`',
    ]);
    expect(seen('b.ts', 'const Appearance = make();\nAppearance.of({ held: One.value });')).toEqual(
      [],
    );
  });

  test('passes when a row or a reasoned entry holds every item', () => {
    expect(check(root, ledger)).toEqual({ ok: true, lines: [] });
  });

  test('a row taken out names what it covered', () => {
    const cut = ledger.replace(/^\| A2 .*\n/m, '');
    expect(check(root, cut)).toEqual({
      ok: false,
      lines: [
        'uncovered string src/word.tsx:11 word: Her',
        'uncovered string src/word.tsx:12 phrase: Nothing is due right now.',
      ],
    });
  });

  test('a control added to a source is an item of its own', () => {
    const before = new Set(seen('src/word.tsx', read('src/word.tsx')));
    const added = read('src/word.tsx').replace(
      '      hitSlop={10}\n',
      '      hitSlop={10} onLongPress={() => Voice.pause()}\n',
    );
    expect(seen('src/word.tsx', added).filter((item) => !before.has(item))).toEqual([
      'handler 20 onLongPress',
      'native 20 Voice.pause',
    ]);
  });
});
