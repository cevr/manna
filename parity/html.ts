import { Match, Schema } from 'effect';

import type { generator } from './suite.ts';

type Generator = ReturnType<typeof generator>;

/** One of its arguments, by the generator's high bits: the low ones repeat after
 *  a few draws. */
export const picker =
  ({ next }: Generator) =>
  <T>(first: T, ...rest: ReadonlyArray<T>): T =>
    rest[((next() >>> 8) % (rest.length + 1)) - 1] ?? first;

/** A stored paragraph's tree, of the shape `parseParagraphContent` gives. */
const Children = Schema.Array(Schema.suspend((): Schema.Codec<StoredNode> => StoredNode));
interface Link {
  readonly title: string;
  readonly dataLink: string;
  readonly children: ReadonlyArray<StoredNode>;
}
export type StoredNode =
  | { readonly _tag: 'Text'; readonly text: string }
  | { readonly _tag: 'LineBreak' }
  | { readonly _tag: 'PageBreak'; readonly page: number }
  | { readonly _tag: 'Emphasis'; readonly children: ReadonlyArray<StoredNode> }
  | { readonly _tag: 'Comment'; readonly children: ReadonlyArray<StoredNode> }
  | ({ readonly _tag: 'ScriptureRef' } & Link)
  | ({ readonly _tag: 'BookRef' } & Link)
  | {
      readonly _tag: 'Unknown';
      readonly tag: string;
      readonly className: string;
      readonly children: ReadonlyArray<StoredNode>;
    };
const LINK = { title: Schema.String, dataLink: Schema.String, children: Children };
export const StoredNode: Schema.Codec<StoredNode> = Schema.Union([
  Schema.Struct({ _tag: Schema.tag('Text'), text: Schema.String }),
  Schema.Struct({ _tag: Schema.tag('LineBreak') }),
  Schema.Struct({ _tag: Schema.tag('PageBreak'), page: Schema.Finite }),
  Schema.Struct({ _tag: Schema.tag('Emphasis'), children: Children }),
  Schema.Struct({ _tag: Schema.tag('Comment'), children: Children }),
  Schema.Struct({ _tag: Schema.tag('ScriptureRef'), ...LINK }),
  Schema.Struct({ _tag: Schema.tag('BookRef'), ...LINK }),
  Schema.Struct({
    _tag: Schema.tag('Unknown'),
    tag: Schema.String,
    className: Schema.String,
    children: Children,
  }),
]);

/** How a tree is written: its text, an attribute, a tag's name. */
interface Hand {
  readonly text: (text: string) => string;
  readonly attribute: (name: string, value: string) => string;
  readonly name: (name: string) => string;
  readonly breaks: () => string;
}

const VOID = new Set(['img', 'hr', 'br', 'wbr', 'col', 'input', 'link', 'meta']);

const written = (nodes: ReadonlyArray<StoredNode>, hand: Hand): string => {
  const element = (
    name: string,
    attributes: ReadonlyArray<readonly [string, string]>,
    children: ReadonlyArray<StoredNode>,
  ) => {
    const start = [hand.name(name), ...attributes.map((a) => hand.attribute(...a))].join(' ');
    if (VOID.has(name)) return `<${start}>`;
    return `<${start}>${written(children, hand)}</${hand.name(name)}>`;
  };
  const link = (kind: string, node: { readonly title: string; readonly dataLink: string }) =>
    [
      ['class', `egwlink egwlink_${kind}`],
      ['data-link', node.dataLink],
      ['title', node.title],
    ] as const;
  const one = Match.type<StoredNode>().pipe(
    Match.tagsExhaustive({
      Text: ({ text }) => hand.text(text),
      LineBreak: hand.breaks,
      PageBreak: ({ page }) =>
        element('span', [['class', 'page-break'] as const, ['data-page', String(page)]], []),
      Emphasis: ({ children }) => element('em', [], children),
      Comment: ({ children }) => element('span', [['class', 'non-egw-comment']], children),
      ScriptureRef: (node) => element('span', link('bible', node), node.children),
      BookRef: (node) => element('span', link('book', node), node.children),
      Unknown: ({ tag, className, children }) =>
        element(
          tag,
          [['class', className] as const].filter(([, value]) => value !== ''),
          children,
        ),
    }),
  );
  return nodes.map(one).join('');
};

const escaped = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** The tree as the API writes its HTML. */
export const plainly = (nodes: ReadonlyArray<StoredNode>) =>
  written(nodes, {
    text: escaped,
    attribute: (name, value) => `${name}="${escaped(value).replaceAll('"', '&quot;')}"`,
    name: (name) => name,
    breaks: () => '<br>',
  });

const NAMED = new Map([
  ['&', '&amp;'],
  ['<', '&lt;'],
  ['>', '&gt;'],
  ['"', '&quot;'],
  ['\u00a0', '&nbsp;'],
  ['\u2014', '&mdash;'],
  ['\u2019', '&rsquo;'],
  ['\u201c', '&ldquo;'],
  ['\u201d', '&rdquo;'],
  ['\u00e9', '&eacute'],
]);

/** The tree as a careless hand writes it: any quotes or none, any spelling of a
 *  character, capitals in tags, comments, spaces inside tags, and now and then
 *  a last tag cut off. */
export const loosely = (nodes: ReadonlyArray<StoredNode>, g: Generator) => {
  const pick = picker(g);
  const spelled = (character: string) => {
    const code = character.codePointAt(0) ?? 0;
    return pick(
      NAMED.get(character) ?? character,
      `&#${code};`,
      `&#x${code.toString(16)};`,
      `&#X${code.toString(16).toUpperCase()};`,
    );
  };
  const text = (value: string) => value.replaceAll(/[&<>"'\u0080-\uffff]/gu, spelled);
  const html = written(nodes, {
    text: (value) => pick('', '', '', '<!-- > -->') + text(value),
    attribute: (name, value) => {
      const quoted = pick(`"${text(value)}"`, `'${text(value)}'`);
      const start = pick(name, name.toUpperCase()) + pick('=', ' = ');
      if (value === '' || /[\s"'<>&=`]/.test(value)) return start + quoted;
      return start + pick(value, quoted);
    },
    name: (name) => pick(name, name, name.toUpperCase()) + pick('', '', ' ', '\n'),
    breaks: () => pick('<br>', '<br/>', '<BR />', '</br>'),
  });
  return pick(html, html, html, html.slice(0, html.lastIndexOf('>')));
};

const TAGS = [
  'p', 'b', 'em', 'span', 'a', 'div', 'li', 'ul', 'br', 'img', 'image', 'hr', 'table', 'tr', 'td', 'th',
  'thead', 'tbody', 'h1', 'h3', 'form', 'option', 'optgroup', 'select', 'button', 'input', 'dd', 'dt', 'rt',
  'rp', 'script', 'style', 'title', 'textarea', 'xmp', 'iframe', 'plaintext', 'svg', 'math', 'mi',
  'foreignObject', 'desc', 'lineargradient', 'x-y', 'svg:a', 'scrip', 'styles', 'body', 'head', 'link',
] as const; // prettier-ignore
const ENTITIES = [
  '&amp;', '&amp', '&lt;', '&notit;', '&notin;', '&not', '&copy=', '&copy2', '&eacute', '&acE;', '&nbsp;',
  '&CounterClockwiseContourIntegral;', '&nosuch;', '&;', '&', '&#', '&#;', '&#x', '&#x;', '&#65;', '&#65',
  '&#x41;', '&#X4a', '&#128;', '&#150', '&#0;', '&#xD800;', '&#x110000;', '&#99999999999999999999;',
  '&#x1F600;', '&#129;', '&#9;', '&NBSP;', '&amp;amp;', '&fjlig;', '&#38;lt;',
] as const; // prettier-ignore
const TEXTS = [
  'word', ' ', '  \n', 'two words', '\u00e9t\u00e9', '\u{1f600}', '\u05d0\u05d1', '\u00a0', '"', "'", '>', '<',
  '<<', '< b', '<3', '=', '/', '-->', ']]>', '\t', '\r\n', '\0', '\u2028', '\u0085', '\ufffd',
] as const; // prettier-ignore
const DECLARATIONS = [
  '<!-- a -->', '<!---->', '<!-->', '<!--->', '<!-- a --!>', '<!-- a - b -- c -->', '<!--a---->', '<!--a--!-->',
  '<!-- <b> ', '<!--a--!', '<!--a--', '<!--a-', '<!doctype html>', '<!DOCTYPE html PUBLIC "a>b">', '<!doctyp>',
  '<!x>', '<!>', '<!', '<!-', '<!- a>', '<![CDATA[a <b> ]] ]]>', '<![CDATA[]]>', '<![CDATA[a', '<![cdata[a]]>',
  '<?xml version="1"?>', '<?', '</>', '</ b>', '</3>', '</', '<!---', '<!----!>',
] as const; // prettier-ignore

/** HTML no one should write: tags left open, stray and cut off, attributes
 *  without quotes, references of every kind, raw text, declarations. */
export const malformed = (g: Generator): string => {
  const pick = <T>(all: readonly [T, ...ReadonlyArray<T>]): T =>
    all[(g.next() >>> 8) % all.length] ?? all[0];
  const upTo = (n: number) => (g.next() >>> 8) % n;
  const many = (most: number, of: () => string) =>
    Array.from({ length: upTo(most + 1) }, of).join('');
  const cased = (name: string) => pick([name, name, name, name.toUpperCase()]);
  const space = () => pick([' ', ' ', '\n', '\t ', '/', ' / ', '\f', '']);
  const value = () =>
    many(3, () => pick<() => string>([() => pick(ENTITIES), () => pick(TEXTS)])());
  const attribute = () => {
    const name = pick([
      'a',
      'b',
      'A',
      'class',
      'data-page',
      'x"y',
      '=',
      "'",
      '<',
      '1',
      '__proto__',
      'na\u0130me',
      '\u00e9',
    ]);
    const equals = pick(['=', '=', ' = ', '=\n']);
    return pick<() => string>([
      () => name,
      () => `${name}${equals}"${value().replaceAll('"', '')}"`,
      () => `${name}${equals}'${value().replaceAll("'", '')}'`,
      () => name + equals + value(),
      () => `${name}${equals}"${value()}`,
    ])();
  };
  const open = () =>
    `<${cased(pick(TAGS))}${many(3, () => pick([' ', ' ', '\n', '/', '']) + attribute())}${space()}${pick(['>', '>', '>', '>', '/>', ''])}`;
  const close = () =>
    `</${cased(pick(TAGS))}${pick(['', '', '', ' ', ' a="b"', '/'])}${pick(['>', '>', '>', '>', ''])}`;
  const raw = () => {
    const name = pick([
      'script',
      'style',
      'title',
      'textarea',
      'xmp',
      'iframe',
      'noembed',
      'noframes',
    ]);
    return `<${cased(name)}>${many(4, () => pick<() => string>([() => pick(TEXTS), () => pick(ENTITIES), open, () => `</${name}x`, () => `</${name.slice(0, 3)}`, () => pick(DECLARATIONS)])())}${pick([`</${cased(name)}>`, `</${name} >`, ''])}`;
  };
  const piece = () =>
    pick<() => string>([
      open,
      open,
      open,
      close,
      close,
      raw,
      () => pick(TEXTS),
      () => pick(TEXTS),
      () => pick(ENTITIES),
      () => pick(DECLARATIONS),
    ])();
  const html = [...many(14, piece)];
  if (upTo(4) > 0) return html.join('');
  return html.slice(0, upTo(html.length + 1)).join('');
};
