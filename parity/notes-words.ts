/* oxlint-disable effect/noTernary -- a generator: each choice is one word of a text. */
import { Array as Arr } from 'effect';

import type { generator } from './suite.ts';

type Generator = ReturnType<typeof generator>;

const some = (g: Generator, most: number, one: () => string, between = '') =>
  Arr.makeBy(1 + (g.next() % most), one).join(between);

const SCALARS = [
  'plain',
  'two words',
  'x-coredata://6A3F/ICNote/p12',
  "'it''s'",
  '"a \\"b\\" \\n c"',
  '"\\u00e9\\x41\\t"',
  'yes',
  'No',
  'on',
  'true',
  'False',
  'null',
  '~',
  '',
  '12',
  '-3',
  '0x1F',
  '0b101',
  '017',
  '08',
  '1_000',
  '1.5',
  '-.inf',
  '.nan',
  '1e3',
  '1.0',
  '190:20:30',
  '12e03',
  '+7',
  '-0',
  '1234567890123456789012',
  '<<',
  '=',
  'a: b',
  'a:b',
  'a #c',
  'a#c',
  '#c',
  '- a',
  '-a',
  '? q',
  '?q',
  '[a, b]',
  '[a, [b, c], ]',
  '{a: 1, b: [2]}',
  '{a, b: }',
  '[]',
  '{}',
  '[a',
  '*id',
  '&id v',
  '&id',
  '!!str 12',
  '!!int "3"',
  '!!float 1',
  '!!bool yes',
  '!!null ""',
  '!x y',
  '!!binary aGk=',
  '!!set {a, b}',
  '!!omap [a: 1]',
  '!!pairs [a: 1, a: 2]',
  '!!seq []',
  '!!map',
  '"open',
  "'open",
  '@at',
  '`tick`',
  '%p',
  'é à ü',
  '“quoted” — dash',
  '🙏 amen',
  'tab\there',
  'trailing  ',
  '  leading',
  'a\u00a0b',
  '\u200b',
  'x\u0007y',
  'a\u0085b',
  'a\u2028b',
  "it's",
  '"',
  "'",
  '|',
  '>',
  '|-',
  '>+',
  '|2',
  '>-2',
  'y',
  'n',
  '...',
  '---',
  '--- a',
  '!',
  '&',
  '*',
  ',a',
  'a, b',
  'a]',
  '}',
  'Rom 4:3',
  'Heb 1:1, 2',
  '4:30',
  '"#1"',
  '1:',
  ':a',
  ': a',
  '::',
  'ends:',
  "'a'b",
  '"a" # c',
  '[a, b] # c',
  '{"a":1}',
  '"a": 1',
  '0.1',
  '1e21',
  '1e-7',
  '123456789.125',
  '.5',
  '5.',
  '0o17',
  '1__0',
  '_1',
  'a very long line of plain words that goes past the eighty columns the writer keeps to, so that it is folded when it is written again',
] as const;
const DATES = [
  '2026-12-24',
  '2001-12-14t21:59:43.10-05:00',
  '2001-12-14 21:59:43.1',
  '2026-1-2',
  '2026-13-40',
  '2026-02-30',
  '2001-12-14T21:59:43Z',
] as const;
const KEYS = [
  'apple_note_id',
  'topic',
  'apple_note_split',
  'created_at',
  'tags',
  'a',
  'b',
  '10',
  '9',
  '01',
  '-1',
  'yes',
  'null',
  'true',
  '~',
  '1.0',
  '0x10',
  '"q k"',
  "'s k'",
  'two words',
  'é',
  '<<',
  '? c',
  '[x, y]',
  '{x: y}',
  '!!str k',
  '&k k',
  '__proto__',
  'constructor',
  'a:b',
  '#k',
  '',
  '-',
  '4294967295',
  '4294967294',
] as const;
const [scalar, ...scalars] = SCALARS;
const [date, ...dates] = DATES;
const [key, ...keys] = KEYS;

const value = (g: Generator, name: string, depth: number, indent: string): string => {
  const kind = g.next() % 24;
  const deeper = `${indent}${g.pick('  ', '  ', '  ', ' ', '    ')}`;
  if (kind < 15) {
    const dated = kind === 0 && name !== 'topic';
    return ` ${dated ? g.pick(date, ...dates) : g.pick(scalar, ...scalars)}\n`;
  }
  if (kind < 17 && depth < 3) return `\n${pairs(g, depth + 1, deeper)}`;
  if (kind < 20 && depth < 3) {
    const list = g.pick(indent, deeper);
    return `\n${some(g, 4, () => `${list}-${value(g, '', depth + 1, `${list}  `)}`)}`;
  }
  if (kind < 22) {
    const head = g.pick('|', '>', '|-', '>-', '|+', '>+', '|1', '>2', '| # c', '|x');
    const line = () =>
      `${g.pick(deeper, deeper, deeper, `${deeper} `, '')}${g.pick('', 'one', 'two words', '- x', '# no', 'a: b', '\t', scalar, ...scalars)}\n`;
    return ` ${head}\n${some(g, 5, line)}`;
  }
  return ` ${g.pick(scalar, ...scalars)}\n${deeper}${g.pick(scalar, ...scalars)}\n`;
};

const pairs = (g: Generator, depth: number, indent: string): string =>
  some(g, 4, () => {
    const name = g.pick(key, 'apple_note_id', 'topic', 'apple_note_split', ...keys);
    const comment = g.next() % 12 === 0 ? g.pick('# c\n', '\n', '  # c\n', ' \n', '\t\n') : '';
    return `${comment}${indent}${name}${g.pick(':', ':', ':', ':', ':', ':', ':', ' :', '')}${value(g, name, depth, indent)}`;
  });

const JSONS = [
  '{"apple_note_id":"x","topic":"T","n":[1,2.50,-0,1e30]}',
  '{"a":{"b":null,"c":true},"9":1,"a b":"\\u00e9\\ud83d\\ude4f/\\/"}',
  '{}',
  '[]',
  '[1,"b"]',
  '"text"',
  '{"a":1,}',
  '{a:1}',
  '01',
  '1.',
  ' {"a":"\\n"} ',
  'null',
  '{"a":1} x',
  '{"a":"\t"}',
  '{"__proto__":1}',
] as const;
const [json, ...jsons] = JSONS;

/** A file with front matter, whole or broken. */
export const filed = (g: Generator): string => {
  const words = () =>
    g.pick(
      'Text.',
      '# Title',
      '',
      '  indented',
      '---',
      '---\na: 1\n---\nInner',
      '---\n--- x',
      'a\n---\nb',
      '\ufeffx',
      '\u00a0',
    );
  const kind = g.next() % 16;
  const open = g.pick(
    '---',
    '---',
    '---',
    '---',
    '---',
    '---',
    '--- yaml',
    '---YML',
    '---yaml ',
    '----',
    '\ufeff---',
    ' ---',
    '--- # c',
  );
  const close = g.pick(
    '---\n',
    '---\n',
    '---\n',
    '---\r\n',
    '--- x\n',
    '----\n',
    '---',
    '',
    '...\n',
  );
  if (kind === 0)
    return `---${g.pick('json', ' json', 'JSON')}\n${g.pick(json, ...jsons)}\n${close}${words()}`;
  if (kind === 1)
    return `${open}${g.pick('', '\n', '\n\n', '\n# c\n', '\n  \n#c\n', '\n#\n')}${close}${words()}\n${words()}`;
  if (kind === 2) return `${open}\n${g.pick(scalar, ...scalars)}\n${close}${words()}`;
  const block = `${open}\n${pairs(g, 0, '')}${close}`;
  const inner = kind === 3 ? `---${g.pick('', 'json')}\n${pairs(g, 1, '')}---\n` : '';
  const text = `${block}${inner}${words()}\n${words()}${g.pick('', '\n', '\n\n')}`;
  return kind === 4 ? text.replaceAll('\n', '\r\n') : text;
};

const INLINES = [
  'word',
  'and',
  'the Lord',
  '**bold**',
  '*em*',
  '_Rom 4:3._',
  '"quote"',
  '— gloss',
  '`code`',
  '[link](http://x.y)',
  '<b>raw</b>',
  '&amp;',
  '&',
  '<',
  '~~old~~',
  'http://a.b/c?d=e&f',
  '![i](a.png)',
  '\\*',
  '↗',
  '▸ builds on: x',
  '⇄ y',
  '? Why',
  'Ask: who',
  '#',
  '##',
  '🙏',
  'é',
  '\u00a0',
  '***',
  '__x__',
  '|',
  '- ',
  '1. ',
  '> ',
  '$x$',
  '[^1]',
  '[ ]',
  '[x]',
  'a\\',
  '  ',
  '"',
  '“x”',
  '...',
  'www.example.com',
  'me@example.com',
  '<!-- c -->',
  '\t',
] as const;
const [inline, ...inlines] = INLINES;
const STARTS = [
  '',
  '',
  '',
  '# ',
  '## ',
  '### ',
  '#### ',
  '##### ',
  '#',
  '##',
  '- ',
  '- ',
  '* ',
  '1. ',
  '2) ',
  '  - ',
  '    ',
  '> ',
  '? ',
  'Ask: ',
  '↗ ',
  '- ↗ ',
  '▸ builds on: ',
  '⇄ ',
  '- _Rom 4:3._ "faith" — ',
  '- _Heb 1:1, 2._ "God" — ',
  '[SOP DA 25.2] "Christ" — ',
  '| a | b |\n|---|---|\n| ',
  '---',
  '===',
  '```',
  '```js',
  '# Part I — ',
  '# part 2 ',
  '## 1. ',
  '## 12. ',
  '#\t',
  '<div>',
  '- [ ] ',
  '- [x] ',
  '\t',
  ' # ',
] as const;
const [start, ...starts] = STARTS;

/** A document in Markdown, as a teaching writes it and as nobody does. */
export const written = (g: Generator): string =>
  some(
    g,
    9,
    () =>
      `${g.pick(start, ...starts)}${some(g, 5, () => g.pick(inline, ...inlines), g.pick(' ', ' ', ' ', ''))}${g.pick('', '', '', ' #', ' ##', '  ', '\r')}`,
    g.pick('\n', '\n\n', '\n\n'),
  ) + g.pick('', '\n');

const LEADS = [
  '',
  '',
  '',
  '',
  ' ',
  '  ',
  '   ',
  '    ',
  '     ',
  '\t',
  ' \t',
  '- ',
  '-  ',
  '-',
  '* ',
  '+ ',
  '1. ',
  '2. ',
  '1) ',
  '10. ',
  '> ',
  '>',
  '> > ',
  '- - ',
  '- [ ] ',
  '- [x] ',
  '- [x]',
  '      ',
  '-\t',
  '>\t',
  '1.',
  '# ',
  '## ',
  '###',
  '#### x #',
  '```',
  '~~~',
  '```js x',
  '    ```',
  '<div>',
  '</div>',
  '<!--',
  '-->',
  '<pre>',
  '</pre>',
  '<b>',
  '<?a',
  '?>',
  '<![CDATA[',
  ']]>',
  '| a | b |',
  '|-|:-:|',
  '|---|---|',
  '-|-',
  'a|b',
  '| c \\| d | e | f |',
  '---',
  '***',
  '===',
  '--',
  '[a]: x',
  '[b]: <y z> "t"',
  '[a]:',
  '[c]: x (t)',
  "[A b]: /u\n  'q'",
  '"t"',
] as const;
const [lead, ...leads] = LEADS;
const PIECES = [
  'a',
  'b',
  'foo',
  ' ',
  '  ',
  '*',
  '**',
  '***',
  '_',
  '__',
  '~',
  '~~',
  '~~~',
  '`',
  '``',
  '[a]',
  '[a][]',
  '[a][b]',
  '[x](y)',
  '[x](<y z> "t")',
  "![i](j 'k')",
  '![',
  '[',
  ']',
  '(',
  ')',
  '](u)',
  '!',
  '\\',
  '\\*',
  '&amp;',
  '&',
  '&#65;',
  '&copy;',
  '&nope;',
  '<b>',
  '</b>',
  '<b c="d">',
  '<',
  '>',
  '<http://x.y/z>',
  '<a@b.c>',
  '"',
  "'",
  '|',
  '\\|',
  '\t',
  'é',
  '“',
  '”',
  'ß',
  '—',
  '.',
  ',',
  '#',
  '-',
  '+',
  '=',
  '1.',
  ':',
  '\u0000',
  '\u00a0',
  'http://a.b',
  'x_y',
  '[^1]',
  '$',
  '%',
  '  \n',
  '\\\n',
  '\n',
] as const;
const [piece, ...pieces] = PIECES;

/** Lines of every mark that a Markdown reader looks at, thrown together. */
export const marked = (g: Generator): string =>
  some(
    g,
    7,
    () =>
      `${some(g, 2, () => g.pick(lead, ...leads))}${some(g, 9, () => g.pick(piece, ...pieces))}${g.pick('', '', '', '  ')}${g.pick('\n', '\n', '\n', '\n', '\n\n', '\n \n', '\r\n', '\r')}`,
  );

/** Lines that quote, or nearly do. */
export const quoting = (g: Generator): string =>
  some(
    g,
    4,
    () => {
      const quote = `"${some(g, 6, () => g.pick('In the beginning', 'God', '[is]', '[Christ,]', '…', '...', '"', '’tis', 'naïve', '1844', '¶', '‹word›', ' ', 'a—b', '[', ']', 'ﬁne', '\r', 'İ'), ' ')}"`;
      const tail = g.pick(' — gloss', '—x', '', '  ', ' x', ' - gloss');
      const scripture = `${g.pick('- ', '-', '  - ', '* ', '-\t')}_${g.pick('Rom 4:3', 'Heb 1:1, 2', 'Heb 1:1,2,3', 'Jude 14', ' Gen 1:1 ', '', 'a_b', '1 John 1:9,  10')}${g.pick('._ ', '._ ', '._', '_ ', '._  ')}`;
      const witness = `${g.pick('', '  ', '-')}[${g.pick('SOP', 'PIONEER', 'SOPX', 'sop')}${g.pick(' ', '  ', '')}${g.pick('DA 25.2', 'Himes, Bliss, Hale, ST 1, 2', 'Waggoner, GCDB March 11, 1891, page 75.13', '', ' ', ',', 'a]')}]${g.pick(' ', '', '\t')}`;
      return `${g.pick(scripture, witness)}${quote}${tail}`;
    },
    '\n',
  );

export const words = (g: Generator): string =>
  some(
    g,
    7,
    () =>
      g.pick(
        'In the beginning',
        'God',
        '[is]',
        '[Christ,]',
        '’',
        "'",
        'naïve',
        'naive',
        '1844',
        '¶',
        '‹word›',
        'WORD',
        'word',
        'a—b',
        '[',
        ']',
        'ﬁne',
        'fine',
        'é',
        'e\u0301',
        'ẞ',
        '½',
        '٣',
        'ʼ',
        '\u00a0',
      ),
    g.pick(' ', ''),
  );

/** Names as files have them. */
export const names = (g: Generator): string =>
  some(
    g,
    8,
    () =>
      `${some(g, 4, () => g.pick('2026-01-02', '2025-12-31', 'a', 'A', 'b', 'é', 'e', 'E', 'É', 'ñ', 'n', '-', '_', ' ', '.', '1', '10', '9', '(', "'", '’', '—', '&', '+', 'z', 'Z', 'ö', 'o', ',', '!', '#', '@', '~', '$'))}.md`,
    '\n',
  );

type Marks = readonly [string, string];
const LONG = [
  ...['In', 'the', 'beginning', 'God', 'created', 'of', 'a', 'to', 'Jehovah', 'righteousness'],
  ...[
    '\\(1\\.2\\)',
    'AT&T',
    '&amp;',
    '—',
    '“all',
    'things”',
    'é\u0301a',
    '漢字',
    '👍🏽',
    '\\*\\*\\*',
  ],
  ...[
    'https://a\\.b/c',
    'a\\_b',
    '\u0007',
    '\u001b[31mred',
    '\t',
    '&#10;',
    'x'.repeat(41),
    'y'.repeat(97),
  ],
] as const;
const SPANS: readonly [Marks, ...ReadonlyArray<Marks>] = [
  ['**', '**'],
  ['~~', '~~'],
  ['*', '*'],
  ['`', '`'],
  ['[', '](https://egw.cvr.im/sync/20261018T090012Z.md)'],
  ['![', '](a.png "t")'],
  ['', ''],
];

/** Markdown of long lines, as the corpus sync's report writes it: headings,
 *  lists and quotations whose words are bold, struck or linked. */
export const wrapped = (g: Generator): string => {
  const line = (most: number): string =>
    some(
      g,
      most,
      () => {
        const [open, close] = g.pick(...SPANS);
        return `${open}${some(g, 9, () => g.pick(...LONG), ' ')}${close}`;
      },
      ' ',
    );
  return some(
    g,
    5,
    () =>
      g.pick('# ', '## ', '### ', '', '', '- ', '> ', '> ', '> > ', '1. ', '- - ', '    ') +
      line(6) +
      g.pick('', '', '\\\n') +
      g.pick('', `\n- ${line(2)}`, `\n${line(3)}`),
    '\n\n',
  );
};
