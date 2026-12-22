/* oxlint-disable effect/noNodeBuiltinImport -- the test reads its fixture app from disk, as the check itself does, and writes a copy of one source beside it. */

/**
 * Heartseed's ledger check (`tools/ledger-check.ts`) over a small fixture
 * app (`tools/fixtures/ledger-check`): each item Heartseed's own reading
 * adds to the shared one is found with its file and line, a test's rig, a Swift
 * package file and a log line are not, the fixture ledger covers every item,
 * a row taken out names itself and what it covered, a row whose cited line
 * reads otherwise names itself, a row whose cited line is not there is red and
 * no stamp takes it, a stamp says what it wrote, and a control added to a
 * source names itself.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import { check, extract, sources } from './ledger-check.ts';
import { stamp, stamped } from './held.ts';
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
        'animation src/word.tsx:30',
        'animation src/word.tsx:8',
        'feel src/word.tsx:20',
        'feel src/word.tsx:30',
        'handler src/word.tsx:21',
        'leftover exact/voice.d.ts:1',
        'leftover package.json:3',
        'leftover src/left.ts:1',
        'leftover vite/first.ts:1',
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
        'missing A2 is named under Rows held and has no row',
      ],
    });
  });

  test.each([
    [
      'a hook called through React',
      'const [on, setOn] = React.useState(false);',
      ['state 1 React.useState(false)'],
    ],
    [
      'a module variable',
      'let last = 1;\nconst f = () => { let own = 1; };',
      ['state 1 let last = 1;', 'animation 1 last 1', 'animation 2 own 1'],
    ],
    [
      'a store call’s literal key',
      "AsyncStorage.setItem('lastVerse', on);\nkv.set('seen', on);\nheld.set('seen', on);",
      ['setting 1 lastVerse', 'setting 2 seen'],
    ],
    [
      'a key under another name',
      "const WHERE = 'heartseed/recall/';\nconst tag = 'heartseed/sayit/Haptics';",
      ['setting 1 heartseed/recall/'],
    ],
    [
      'a call into another package',
      "import { impactAsync } from 'expo-haptics';\nimport * as Awake from 'expo-keep-awake';\nimport { Linking } from 'react-native';\nimpactAsync();\nAwake.activate();\nLinking.openURL(url);",
      ['native 4 impactAsync()', 'native 5 Awake.activate', 'native 6 Linking.openURL'],
    ],
    [
      'the status bar',
      "import { StatusBar } from 'react-native';\nconst a = <StatusBar hidden />;",
      ['native 2 <StatusBar hidden />'],
    ],
    [
      'a component drawn with props',
      "import { Pulse } from './draw';\nconst a = <Pulse busy />;\nconst b = <View busy />;",
      ['feel 2 <Pulse busy />'],
    ],
    [
      'a timing under any name',
      'const GROW = 240;\nconst SWAP = { out: 90 };\nconst at = { x: 90 };',
      ['animation 1 GROW 240', 'animation 2 SWAP out 90'],
    ],
    [
      'a style’s and a keyframe’s values',
      'new Keyframe({ 60: { opacity: 1, transform: [{ scale: 1.06 }] } });',
      ['animation 1 opacity: 1', 'animation 1 transform: [{ scale: 1.06 }]'],
    ],
    ['a word an arrow returns', "const nameOf = () => 'Her';", ['string 1 word: Her']],
  ])('sees %s', (_, source, items) => {
    expect(seen('a.tsx', source).sort()).toEqual([...items].sort());
  });

  test('each row taken out is red, one whose lines another row cites among them', () => {
    for (const id of ['A1', 'A2', 'A3', 'A4']) {
      const cut = ledger.replace(new RegExp(`^\\| ${id} .*\\n`, 'm'), '');
      expect(check(root, cut).lines).toContain(
        `missing ${id} is named under Rows held and has no row`,
      );
    }
  });

  test('only a row marked remove holds what the ended port left', () => {
    const kept = ledger.replace(/^(\| A3 .*)\| remove \|$/m, '$1| open   |');
    expect(check(root, kept).lines).toEqual([
      "uncovered leftover src/left.ts:1 /** Held to the Exact port's own. */",
      'uncovered leftover exact/voice.d.ts:1 exact/voice.d.ts',
      'uncovered leftover package.json:3 "./voice": "./exact/voice.d.ts"',
      'uncovered leftover vite/first.ts:1 /** Handed to the Exact port. */',
    ]);
  });

  test('a row the list does not name, an id on two rows, and a line that reads otherwise are red', () => {
    const row = ledger.split('\n').find((line) => line.startsWith('| A4 ')) ?? '';
    expect(check(root, ledger.replace(row, row + '\n' + row)).lines).toEqual([
      'twice A4 names two rows',
    ]);
    expect(check(root, ledger.replace(row, row + '\n' + row.replace('A4', 'A5'))).lines).toEqual([
      'unlisted A5 is a row Rows held does not name',
    ]);
    expect(check(root, ledger.replace(/A4 [0-9a-f]{8}/, 'A4 00000000')).lines).toEqual([
      'changed A4 cites lines that read other than when it was last read',
    ]);
  });

  test('a stamp writes the list the ledger holds, and mends a stale one in place', () => {
    expect(stamped(root, ledger)).toBe(ledger);
    expect(stamped(root, ledger.replace(/A4 [0-9a-f]{8}/, 'A4 00000000'))).toBe(ledger);
  });

  const cited = (from: string, to: string) => {
    const moved = ledger.replace(from, to);
    expect(moved).not.toBe(ledger);
    return moved;
  };
  const gone = [
    [
      'a file that is not there',
      cited('`src/word.tsx:11-12`', '`src/gone.tsx:11-12`'),
      'absent A2 cites src/gone.tsx:11-12, which is not there',
    ],
    [
      'a line past the file’s end',
      cited('`src/word.tsx:30` ', '`src/word.tsx:36` '),
      'absent A4 cites src/word.tsx:36, which is not there',
    ],
    [
      'a range that runs past the file’s end',
      cited('`src/word.tsx:30` ', '`src/word.tsx:30-36` '),
      'absent A4 cites src/word.tsx:30-36, which is not there',
    ],
    ['no line at all', cited('`src/word.tsx:30` ', 'the word        '), 'absent A4 cites no line'],
  ] as const;

  test.each(gone)('a row that cites %s is red, whatever its digest', (_, moved, line) => {
    const blank = moved.replace(/A(\d) [0-9a-f]{8}/g, 'A$1 00000000');
    expect(check(root, moved).lines).toContain(line);
    expect(check(root, blank).lines).toContain(line);
  });

  test.each(gone)('a stamp refuses a row that cites %s, and writes nothing', (_, moved, line) => {
    expect(stamp(root, moved)).toEqual({ ledger: moved, stamped: [], refused: [line] });
  });

  test('a stamp says each row whose digest it changed, wrote first or dropped', () => {
    const row = ledger.split('\n').find((line) => line.startsWith('| A4 ')) ?? '';
    const added = row.replace('A4', 'A5');
    const digest = /A4 ([0-9a-f]{8})/.exec(ledger)?.[1] ?? '';
    expect(stamp(root, ledger)).toEqual({ ledger, stamped: [], refused: [] });
    expect(
      stamp(root, ledger.replace(row, added).replace(/A2 [0-9a-f]{8}/, 'A2 00000000')).stamped,
    ).toEqual([
      expect.stringMatching(/^stamped A2 from 00000000 to [0-9a-f]{8}$/),
      `stamped A5 to ${digest}`,
      `stamped A4 off the list, which was ${digest}`,
    ]);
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
