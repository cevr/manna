#!/usr/bin/env bun
/* oxlint-disable effect/noGlobals, effect/noTernary, effect/noNullish, effect/noTryCatch, effect/noUnknownParameters, effect/noRuntimeTypeof, effect/noUnsafeDictionaryType -- a driver of the CLI's own functions, held against the port: nothing stands between a line and the function. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Option, Schema, Stdio, Stream } from 'effect';
import matterOf from 'gray-matter';

import {
  extractTitleFromMarkdown,
  prepareMarkdownForAppleNotes,
  styleTeachingLines,
  wrapWithAppleNotesStyle,
} from '../packages/cli/src/lib/apple-notes-utils.ts';
import {
  parseFrontmatter,
  removeFrontmatterFields,
  updateFrontmatter,
} from '../packages/cli/src/lib/frontmatter.ts';
import {
  citationsIn,
  quotationAppearsIn,
  quotedWordCount,
} from '../packages/cli/src/lib/quote-check.ts';
import { splitMarkdownIntoSections } from '../packages/cli/src/lib/split-markdown.ts';

/** A line that asks nothing this program answers. */
class NoQuestion extends Schema.TaggedError<NoQuestion>()('NoQuestion', { line: Schema.String }) {
  override get message() {
    return `no question: ${this.line.slice(0, 80)}`;
  }
}

const textOf = Schema.decodeSync(Schema.fromJsonString(Schema.String));
const splitOf = Schema.decodeUnknownOption(Schema.Record(Schema.String, Schema.String));

/** gray-matter gives a text that it could not read back as one with no data when
 *  it is asked for it again: no command asks twice. */
const orRefused = (read: () => string): string => {
  Reflect.get(matterOf, 'clearCache')();
  try {
    return read();
  } catch {
    return 'refused';
  }
};

/** JavaScript's text of a value, but for a date: that names this Mac's time zone. */
const worded = (value: unknown): string => {
  if (value instanceof Date) return value.toISOString();
  return Array.isArray(value)
    ? value.map((each) => (each === null ? '' : worded(each))).join(',')
    : String(value);
};

const field = (value: unknown): string => {
  if (value === null || value === undefined) return 'absent';
  return typeof value === 'string' ? `text ${value}` : `other ${worded(value)}`;
};

const matter = (text: string) =>
  orRefused(() => {
    const { frontmatter, content } = parseFrontmatter<Record<string, unknown>>(text);
    const { apple_note_id: id, topic, apple_note_split: split } = frontmatter;
    const pairs = Option.getOrElse(splitOf(split), () => ({}));
    return (
      JSON.stringify([content, field(id), field(topic)]) +
      JSON.stringify(Object.entries(pairs).flat())
    );
  });

const updated = (text: string) => {
  const id = 'x-coredata://A/ICNote/p1';
  const map = { b: id, 10: 'yes', 9: '' };
  return JSON.stringify([
    orRefused(() => updateFrontmatter(text, { apple_note_id: id })),
    orRefused(() => updateFrontmatter(text, { apple_note_split: map })),
    orRefused(() => removeFrontmatterFields(text, ['apple_note_id'])),
  ]);
};

/** `promoteHeading` of commands/export.ts, which that command keeps to itself. */
const promoted = (markdown: string, title: string) =>
  `# ${title}\n\n${markdown.replace(/^##\s+.*(\r?\n)?/, '').trim()}`.trim();

const sections = (text: string) => {
  const { folderTitle, blocks } = splitMarkdownIntoSections(text);
  return JSON.stringify([
    folderTitle,
    ...blocks.flatMap((block) => [
      block.slug,
      block.title,
      block.markdown,
      promoted(block.markdown, block.title),
    ]),
  ]);
};

const note = (text: string) =>
  JSON.stringify([
    Option.getOrElse(extractTitleFromMarkdown(text), () => 'no title'),
    wrapWithAppleNotesStyle(
      styleTeachingLines(Bun.markdown.html(prepareMarkdownForAppleNotes(text, true))),
    ).trim(),
  ]);

const drawn = (text: string) =>
  JSON.stringify([Bun.markdown.ansi(text), Bun.markdown.ansi(text, { light: true })]);

const citations = (text: string) =>
  citationsIn(text)
    .map((cited) => {
      const words = String(quotedWordCount(cited.quote));
      return JSON.stringify(
        cited._tag === 'scripture'
          ? [String(cited.line), cited.reference, cited.quote, words]
          : [String(cited.line), cited.kind, cited.quote, words, ...cited.refcodes],
      );
    })
    .join(' ');

const ANSWERS = new Map<string, (text: string, more: string) => string>([
  ['matter', matter],
  ['updated', updated],
  ['sections', sections],
  ['note', note],
  ['drawn', drawn],
  ['citations', citations],
  ['appears', (source, quote) => String(quotationAppearsIn(source, quote))],
  ['sorted', (text) => JSON.stringify(text.split('\n').toSorted((a, b) => a.localeCompare(b)))],
]);

const answer = Effect.fnUntraced(function* (line: string) {
  const [question = '', text = '""', more = '""'] = line.split('\t');
  const answers = ANSWERS.get(question);
  if (answers === undefined) return yield* NoQuestion.make({ line });
  return `${answers(textOf(text), textOf(more))}\n`;
});

/** The TypeScript side of the notes' parity: answers each line of standard
 *  input with one line, as ergo/cmd/notes-text. */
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
