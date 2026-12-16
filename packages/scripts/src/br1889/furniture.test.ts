import { describe, expect, test } from 'bun:test';

import { dropLoneNames, stripRunningHeads } from './book.ts';
import { leftoversOf } from './check.ts';
import { bodyLines } from './layout.ts';

const answer = (text: string) => ({ page: 508, kind: 'answer' as const, text });

describe("the page's furniture", () => {
  test('a folio run into the last lines is cut, with its signature number and specks', () => {
    expect(bodyLines('Text of the page.\nset the prisoners free. [165]\n\nRom.')).toEqual([
      'Text of the page.',
      'set the prisoners free.',
      '',
      'Rom.',
    ]);
    expect(bodyLines('Text of the page.\nthirty-eight per\ncent. 20 [305 ]')).toEqual([
      'Text of the page.',
      'thirty-eight per',
      'cent.',
    ]);
    expect(bodyLines('Text.\nmartyrs of Jesus.” Rev. 17:6.\n: [107]\n\no')).toEqual([
      'Text.',
      'martyrs of Jesus.” Rev. 17:6.',
      '',
    ]);
  });

  test('a running head run into a paragraph is cut, a lone book name after its citation dropped', () => {
    const paragraphs = dropLoneNames(
      stripRunningHeads([
        answer(
          '“Is any among you afflicted? let him pray.” James 5:13 \\WPORTANCE OF PRAYER. 89% -',
        ),
        answer('“Whoso keepeth his mouth.” Prov. 21:23.'),
        answer('Prov.'),
      ]),
    );
    expect(paragraphs.map((paragraph) => paragraph.text)).toEqual([
      '“Is any among you afflicted? let him pray.” James 5:13',
      '“Whoso keepeth his mouth.” Prov. 21:23.',
    ]);
  });

  test('the structure check counts each kind left in', () => {
    const found = leftoversOf(
      [
        '“Riches.” Rev. 17:6.: [107] o',
        '7. 7. How was he manifested on the earth?',
        'Which may MODERN FORMS OF INTENMPERANOCE. be separated',
        'Prov.',
        '“Is any among you afflicted?” James 5:13.',
      ].map((text) => ({ page: 107, text, heading: false })),
    );
    expect(found.map((leftover) => leftover.kind)).toEqual([
      'page number',
      'doubled question number',
      'running head',
      'lone book name',
    ]);
  });
});
