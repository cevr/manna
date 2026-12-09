/* oxlint-disable effect/noNodeBuiltinImport -- the test reads its fixture ledger from disk, as the check itself does. */

/**
 * The ledger's completeness check (`tools/ledger-check.ts`) over a small
 * fixture app (`tools/fixtures/ledger-check`): each of the seven classes is
 * extracted from TSX, Swift and the web manifest with its file and line; the
 * fixture ledger covers every item; and a citation taken from a row, an
 * entry taken from "Not a behaviour" or an entry with no reason turns it red.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import { check, extract } from '../tools/ledger-check.ts';

const root = join(import.meta.dir, '..', 'tools', 'fixtures', 'ledger-check');
const ledger = readFileSync(join(root, 'ledger.md'), 'utf8');

describe('ledger-check', () => {
  test('extracts each class with its file and line', () => {
    const seen = new Set(extract(root).map((item) => `${item.cls} ${item.file}:${item.line}`));
    expect([...seen].sort()).toEqual(
      [
        'a11y native/tool/Tool.swift:6',
        'a11y native/tool/Tool.swift:10',
        'a11y src/Row.tsx:14',
        'a11y src/Row.tsx:21',
        'a11y src/Row.tsx:22',
        'animation native/tool/Tool.swift:9',
        'animation src/Row.tsx:12',
        'animation src/Row.tsx:25',
        'handler native/tool/Tool.swift:11',
        'handler src/Row.tsx:23',
        'handler src/Row.tsx:34',
        'motion native/tool/Tool.swift:6',
        'motion src/Row.tsx:14',
        'setting native/tool/Tool.swift:5',
        'setting src/Row.tsx:8',
        'state native/tool/Tool.swift:4',
        'state native/tool/Tool.swift:5',
        'state src/Row.tsx:10',
        'state src/Row.tsx:17',
        'state src/Row.tsx:18',
        'string native/tool/Tool.swift:9',
        'string public/manifest.webmanifest:2',
        'string public/manifest.webmanifest:3',
        'string src/Row.tsx:28',
      ].sort(),
    );
  });

  test('passes when every item lies in a row citation or a reasoned entry', () => {
    expect(check(root, ledger)).toEqual({ ok: true, lines: [] });
  });

  test("turns red when a row's citation no longer holds an item", () => {
    const cut = ledger.replace('`src/Row.tsx:17-23,28`', '`src/Row.tsx:17-23`');
    expect(check(root, cut)).toEqual({
      ok: false,
      lines: ['uncovered string src/Row.tsx:28 text: Open the row'],
    });
    const swift = ledger.replace(', `native/tool/Tool.swift:9,11`', '');
    expect(check(root, swift).lines).toEqual([
      'uncovered string native/tool/Tool.swift:9 Button("Listen") { withAnimation(.easeOut(duration: 0.2)) { on.toggle() } }',
      'uncovered animation native/tool/Tool.swift:9 Button("Listen") { withAnimation(.easeOut(duration: 0.2)) { on.toggle() } }',
      'uncovered handler native/tool/Tool.swift:11 .onTapGesture { on = true }',
    ]);
  });

  test('an appendix row covers nothing, and an entry needs a reason', () => {
    const gone = ledger.replace(
      "- `native/tool/Tool.swift:10` the fixture's button stands for no control\n",
      '',
    );
    expect(check(root, gone).lines).toEqual([
      'uncovered a11y native/tool/Tool.swift:10 .accessibilityLabel("Listen")',
    ]);
    const bare = ledger.replace("the fixture's button stands for no control", '');
    expect(check(root, bare)).toEqual({
      ok: false,
      lines: [
        'uncovered a11y native/tool/Tool.swift:10 .accessibilityLabel("Listen")',
        'unreasoned - `native/tool/Tool.swift:10`',
      ],
    });
  });
});
