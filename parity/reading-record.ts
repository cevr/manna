#!/usr/bin/env bun
/* oxlint-disable no-restricted-imports, effect/noGlobals, effect/noTernary -- it asks the readers of @manna/core themselves, which no command prints the answers of alone. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Option, Path } from 'effect';
import { Command } from 'effect/cli';

import { bibleOf, noBible } from '../packages/core/src/bible/quoted.ts';
import { readerFor } from '../packages/core/src/egw/commentary-links.ts';
import { readCitations, readTable } from '../packages/core/src/local-book/citations.ts';
import { cited, linked, TEXTS, VERSES } from './egw-citations.ts';
import { seedFlag } from './flags.ts';
import { picker } from './html.ts';
import { generator } from './suite.ts';

const PLACES = [
  [1, 1, 1],
  [27, 8, 14],
  [43, 3, 16],
  [44, 17, 30],
  [45, 6, 23],
  [2, 20, 8],
] as const;

const BIBLE = bibleOf(
  VERSES.map((text, at) => {
    const [book, chapter, verse] = PLACES[at] ?? PLACES[0];
    return { book, chapter, verse, text };
  }),
);

type Reading = ReturnType<typeof readCitations>;

const answer = ({ citations, unread, unlinked, nodes, place }: Reading) => ({
  citations: citations.map(({ converted, book, verses, chapters }) => ({
    converted,
    book,
    verses: verses.map(({ chapter, verse }) => [chapter, verse]),
    chapters,
  })),
  unread,
  unlinked: unlinked.map(({ printed, candidate }) => [
    printed,
    Option.getOrElse(candidate, () => '-'),
  ]),
  nodes: JSON.stringify(nodes),
  place: Option.match(place, { onNone: () => [], onSome: ({ book, chapter }) => [book, chapter] }),
});

/** Records what the readers of citations and of links make of texts, for the
 *  port's tests of the same: ergo/egw/{citations,links}/testdata/readings.jsonl. */
const record = Effect.fn('record')(function* (seed: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const pick = picker(g);
  const texts = [...TEXTS.cited, ...Array.from({ length: 600 }, () => cited(g))];
  const citations = texts.flatMap((written, index) => {
    const table = index % 5 === 4;
    const text = table ? written.replaceAll('. ', pick('\t', '\n', ' ')) : written;
    const held = index % 7 !== 6;
    const bible = held ? BIBLE : noBible;
    const at = pick<readonly number[]>([], [27, 8], [45, 3]);
    const [book, chapter] = at;
    const placed = pick<readonly string[]>([], [], ['verse 4', 'verse 23', 'chap. 7']);
    const from = Option.all({
      book: Option.fromUndefinedOr(book),
      chapter: Option.fromUndefinedOr(chapter),
    });
    const overrides = placed.map((printed) => ({ printed, place: { book: 66, chapter: 14 } }));
    const read = table ? readTable(text, bible) : readCitations(text, from, overrides, bible);
    return text.isWellFormed() ? [{ text, table, held, at, placed, ...answer(read) }] : [];
  });
  const links = Array.from({ length: 700 }, () => {
    const code = pick('GC', 'GC', '4BC');
    const held = pick(true, true, false);
    const reader = readerFor(
      code,
      Option.liftPredicate(BIBLE, () => held),
    );
    const paragraphs = Array.from({ length: pick(1, 2, 5) }, () => ({
      ...linked(g),
      type: pick('p', 'p', 'p', 'h3'),
      bold: pick(false, true),
      opens: pick(false, true),
    }));
    const read = paragraphs.map(({ title, printed, before, after, type, bold, opens }) => {
      const link = {
        _tag: 'ScriptureRef',
        title,
        dataLink: '',
        children: [{ _tag: 'Text', text: printed }],
      } as const;
      const first = bold
        ? ({ _tag: 'Unknown', tag: 'strong', className: '', children: [link] } as const)
        : link;
      const text = { _tag: 'Text', text: opens ? ' ' : before } as const;
      const nodes = [text, first, { _tag: 'Text', text: after } as const, link];
      return reader
        .read([{ element_type: type, nodes }])
        .map((verses) =>
          verses.map(({ bibleBook, bibleChapter, bibleVerse }) => [
            bibleBook,
            bibleChapter,
            Option.getOrElse(bibleVerse, () => -1),
          ]),
        );
    });
    return { code, held, paragraphs, read: read.flat(), waiting: reader.waiting() };
  });
  for (const [name, lines] of Object.entries({ citations, links })) {
    const file = path.join(import.meta.dir, `../ergo/egw/${name}/testdata/readings.jsonl`);
    yield* fs.makeDirectory(path.dirname(file), { recursive: true });
    yield* fs.writeFileString(file, lines.map((line) => JSON.stringify(line) + '\n').join(''));
    yield* Console.log(`recorded ${lines.length} readings into ${file}`);
  }
});

Command.make('reading-record', { seed: seedFlag }, ({ seed }) => record(seed)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
