#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { load } from 'cheerio';
import { Array as Arr, Console, Effect, FileSystem, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { seedFlag } from './flags.ts';
import { picker } from './html.ts';
import { generator } from './suite.ts';

const quoted = Schema.encodeSync(Schema.fromJsonString(Schema.String));

/** Tags that the tree construction has rules for, by what they are of. */
const TAGS = [
  'a b i u em font nobr small code strong',
  'p div ul ol li dl dt dd h1 h2 section address blockquote pre listing form fieldset center',
  'table table tbody thead tfoot tr tr td td th caption colgroup col',
  'select option optgroup hr input keygen textarea button',
  'html head body title style script noscript template template meta link base noframes',
  'svg math mi mo desc title foreignObject annotation-xml mglyph malignmark g path tr font',
  'br img image wbr area embed iframe object applet marquee xmp noembed plaintext param source',
  'ruby rb rt rtc rp span x-y frameset frame span menu dialog search',
].map((names) => names.split(' '));

const ATTRIBUTES = [
  ' class="btn-u btn-u-sm" href="/a?b=1&amp;c"',
  ' href=x',
  ' class=a class=b',
  ' type=hidden',
  ' type="HIDDEN"',
  ' type=text',
  ' color=red',
  ' encoding="text/html"',
  ' encoding=application/xhtml+xml',
  ' xlink:href="/y"',
  ' /',
  '/',
  ' a=/',
  ' =x',
  ' a\0b="\0"',
];

const TEXTS = [
  'one',
  ' ',
  '\n',
  '\n\nx',
  '\0',
  ' \0 y',
  'x & y &amp; z &copy=',
  'a < b',
  '<',
  '</',
  '</ x>',
  '</>',
  '<!-- c -->',
  '<!---->',
  '<!-->x-->',
  '<?php ?>',
  '<![CDATA[ d ]]>',
  '\r\nq',
  '<!doctype html>',
];

const DOCTYPES = [
  '',
  '',
  '<!DOCTYPE html>',
  '<!DOCTYPE html>',
  '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">',
  '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">',
  '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2 Final//EN">',
  '<!doctype html system "about:legacy-compat">',
  '<!doctype html system>',
  '<!doctype>',
];

/** A document of tags in no good order. Half of them stay among a few tags, so
 *  that rules about two elements of a kind are met. */
const document = (g: ReturnType<typeof generator>) => {
  const pick = picker(g);
  const of = <T>(from: ReadonlyArray<T>, none: T): T =>
    from[(g.next() >>> 8) % from.length] ?? none;
  const some = () => of(TAGS, []);
  const groups = [some(), some(), some()];
  const name = () => {
    const from = pick(some(), ...groups);
    return from[(g.next() >>> 8) % from.length] ?? 'p';
  };
  const piece = () => {
    const kind = (g.next() >>> 8) % 10;
    if (kind < 5) {
      const attributes = pick('', '', of(ATTRIBUTES, ''));
      return `<${name()}${attributes}>`;
    }
    if (kind < 8) return `</${name()}>`;
    return of(TEXTS, '');
  };
  const size = 3 + ((g.next() >>> 8) % 25);
  const body = Arr.makeBy(size, piece).join('');
  return `${of(DOCTYPES, '')}${body}${pick('', 'end', '<a href')}`;
};

type Nodes = ReturnType<ReturnType<typeof load>['root']>[0]['children'];

/** A tree as one line: "name{attribute="value"}(children)", texts as JSON
 *  strings. No comments, neighbouring texts as one, a template's content as its
 *  children, attribute names in small letters. */
const drawn = (nodes: Nodes): string => {
  const parts: Array<string> = [];
  let text = '';
  const flush = () => {
    if (text !== '') parts.push(quoted(text));
    text = '';
  };
  for (const node of nodes) {
    if (node.type === 'text') text += node.data;
    if (node.type === 'root') {
      flush();
      parts.push(drawn(node.children));
    }
    if (node.type === 'tag' || node.type === 'script' || node.type === 'style') {
      flush();
      const attributes = Object.entries(node.attribs)
        .map(([key, value]) => `${key.toLowerCase()}=${quoted(value)}`)
        .sort()
        .join(' ');
      parts.push(`${node.name}{${attributes}}(${drawn(node.children)})`);
    }
  }
  flush();
  return parts.join('');
};

/** Records cheerio's trees of generated bad HTML in
 *  ergo/dom/testdata/trees-<seed>.tsv, for the test TreesAreParse5s:
 *  "<HTML as a JSON string>\t<tree>" on each line. */
const record = Effect.fn('record')(function* (seed: number, count: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const rows = Arr.makeBy(count, () => {
    const html = document(g);
    return `${quoted(html)}\t${drawn(load(html).root()[0]?.children ?? [])}\n`;
  });
  const file = path.join(import.meta.dir, '..', 'ergo', 'dom', 'testdata', `trees-${seed}.tsv`);
  yield* fs.makeDirectory(path.dirname(file), { recursive: true });
  yield* fs.writeFileString(file, rows.join(''));
  yield* Console.log(`${file}: ${rows.length} documents`);
});

const count = Flag.Int('count').pipe(Flag.withDefault(1500));

Command.make('html-trees-record', { seed: seedFlag, count }, ({ seed, count: cases }) =>
  record(seed, cases),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
