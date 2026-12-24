#!/usr/bin/env bun
/* oxlint-disable no-restricted-imports, effect/noGlobals, effect/noTernary, effect/noNullish -- a driver of the readers inside @manna/core, timed against the port: nothing stands between a line and the reader. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Schemas } from '@manna/core/egw';
import { sourceDefinition } from '@manna/core/webster';
import { Effect, Exit, Option, Schema, Stdio, Stream } from 'effect';
import { Parser } from 'htmlparser2';

import { nodesToText, parseParagraphContent } from '../packages/core/src/egw/ast.ts';
import {
  chapterIdFromTocItem,
  formatEGWRef,
  headingLevel,
  isChapterHeading,
  isFurniture,
  parseEGWRef,
} from '../packages/core/src/egw/parse.ts';

/** A line that asks nothing this program answers. */
class NoQuestion extends Schema.TaggedError<NoQuestion>()('NoQuestion', { line: Schema.String }) {
  override get message() {
    return `no question: ${this.line.slice(0, 80)}`;
  }
}

const textOf = Schema.decodeSync(Schema.fromJsonString(Schema.String));

/** Every event htmlparser2 gives, as ergo/tagsoup gives them: no empty text, the
 *  first of two attributes of one name, attributes in the order written. */
const events = (html: string): string => {
  const out: string[] = [];
  let attributes = new Map<string, string>();
  const say = (...words: ReadonlyArray<string>) => out.push(JSON.stringify(words));
  const implied = (yes: boolean, name: string) => (yes ? `implied ${name}` : name);
  const parser = new Parser({
    onopentagname: () => {
      attributes = new Map();
    },
    onattribute: (name, value) => {
      if (!attributes.has(name)) attributes.set(name, value);
    },
    onopentag: (name, _, isImplied) => {
      say(implied(isImplied, 'open'), name, ...[...attributes].flat());
    },
    onclosetag: (name, isImplied) => say(implied(isImplied, 'close'), name),
    ontext: (text) => {
      if (text !== '') say('text', text);
    },
    oncomment: (text) => say('comment', text),
    onprocessinginstruction: (_, data) =>
      say(...(data.startsWith('!') ? ['doctype', data.slice(1)] : ['comment', data])),
  });
  parser.end(html);
  return out.join(' ');
};

const kinds = (type: string) =>
  `${headingLevel(Option.some(type))} ${isChapterHeading(Option.some(type))} ${isFurniture(Option.some(type))}`;

const given = (value: Option.Option<string>) =>
  Option.match(value, { onNone: () => 'none', onSome: (text) => JSON.stringify(text) });

/** What `show` makes of a record the schema reads, or `refused`. */
const read = <A, I>(schema: Schema.Codec<A, I>, show: (record: A) => string) => {
  const decode = Schema.decodeUnknownExit(Schema.fromJsonString(schema));
  return (text: string) =>
    Exit.match(decode(text), { onFailure: () => 'refused', onSuccess: show });
};
const fits = <A, I>(schema: Schema.Codec<A, I>) => read(schema, () => 'read');

const definition = (html: string, headword: string) =>
  JSON.stringify(sourceDefinition(headword, html));

const ANSWERS: ReadonlyMap<string, (text: string, before: string) => string> = new Map([
  [
    'nodes',
    (html: string) => {
      const nodes = parseParagraphContent(html);
      return `${JSON.stringify(nodes)}\t${JSON.stringify(nodesToText(nodes))}`;
    },
  ],
  ['definition', definition],
  ['events', events],
  [
    'reference',
    (text: string) => {
      const ref = parseEGWRef(text);
      return JSON.stringify([ref._tag, formatEGWRef(ref)]);
    },
  ],
  ['kinds', kinds],
  [
    'paragraph',
    read(Schemas.ParagraphFromHtml, (p) =>
      [given(p.para_id), given(p.refcode_short), JSON.stringify(p.nodes)].join(' '),
    ),
  ],
  [
    'contents',
    read(Schemas.TocItem, (item) =>
      [given(item.para_id), given(item.refcode_short), chapterIdFromTocItem(item)].join(' '),
    ),
  ],
  ['book', fits(Schemas.Book)],
  ['folder', fits(Schemas.Folder)],
  ['language', fits(Schemas.Language)],
  ['search', fits(Schemas.SearchResponse)],
  ['token', fits(Schemas.TokenResponse)],
]);

const answer = Effect.fnUntraced(function* (line: string) {
  const [question = '', ...texts] = line.split('\t');
  const answers = ANSWERS.get(question);
  const [text, before = '""'] = texts.toReversed();
  if (answers === undefined || text === undefined) return yield* NoQuestion.make({ line });
  return `${answers(textOf(text), textOf(before))}\n`;
});

/** The TypeScript side of the HTML readers' parity: answers each line of
 *  standard input with one line, as ergo/cmd/egw-text. */
Effect.gen(function* () {
  const stdio = yield* Stdio.Stdio;
  yield* stdio.stdin.pipe(
    Stream.decodeText,
    Stream.splitLines,
    Stream.mapArrayEffect((lines) => Effect.forEach(lines, answer)),
    Stream.chunks,
    Stream.map((answers) => answers.join('')),
    Stream.run(stdio.stdout()),
  );
}).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
