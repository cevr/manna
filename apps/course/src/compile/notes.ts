/**
 * The notes of `content/garden/notes/`, each with the types of `content/garden/types/` that are its
 * own, and every quotation in them held to the words of the verse or the paragraph it names.
 */
import { Effect, Option, Schema } from 'effect';

import { RecordBlock, recordFile, TypeRecord } from '../content/record.ts';
import { type Block, NoteForm, type Run, SlotKind, type Verse } from '../content/schema.ts';
import { blocksOf, recordOf, slugOf, typed } from './blocks.ts';
import { BOOKS } from './books.ts';
import { chaptersCited, type Library, targetOf } from './library.ts';
import { annotated } from './letters.ts';
import { joined, set, withoutMarks } from './links.ts';
import type { Content } from './site.ts';
import { decodeJsonl, type Line, linesOf, refuse, type SourceProblem } from './source.ts';

const NOTES = 'garden/notes/';
const TYPES = 'garden/types/';

/** The section a note's types are drawn in, under what it says of them. */
const TYPED = 'Type and antitype';

/** The sections a full note has, in their order. */
const SECTIONS = [
  'What it was',
  'What the name means',
  'What it stands for',
  TYPED,
  'Where it is taught',
];

type VerseOf = (id: string) => Effect.Effect<Option.Option<Verse>, SourceProblem>;

/** Words with every mark of the page taken off and every quotation mark one, for one text to be found in another. */
const plainOf = (text: string) =>
  set(withoutMarks(text))
    .replace(/\*+/g, '')
    .replace(/[“”‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/** Words quoted in a sentence, between the outer marks of the two. */
const QUOTED = /"([^"]*)"|“([^“”]*)”/g;

/** What proves the words quoted in one place: the names of the texts it cites, and their words. */
interface Proof {
  readonly name: string;
  readonly text: string;
}

/** Refuses quoted words that none of `proofs` holds as they stand. */
const provedBy = (at: Line, words: string, proofs: ReadonlyArray<Proof>) => {
  if (proofs.length === 0) return refuse(at, `a quotation stands with no reference: ${words}`);
  if (proofs.some(({ text }) => plainOf(text).includes(plainOf(words)))) return Effect.void;
  const names = proofs.map(({ name }) => name).join(', ');
  return refuse(at, `these words are not at ${names}: ${words}`);
};

const proofOf = ({ ref, verses }: Verse): Proof => ({
  name: ref,
  text: verses.map(({ text }) => text).join(' '),
});

/** The paragraph of the old books that a printed reference names, whole. */
const paragraphOf = Effect.fn('notes.paragraph')(function* (
  content: Content,
  library: Library,
  at: Line,
  ref: string,
) {
  const own = ref.slice(ref.lastIndexOf(', ') + 1).trim();
  const [found] = chaptersCited(library, own)
    .map(({ book, n }) => recordFile.chapter(book, n))
    .flatMap((file) => linesOf(file, content.get(file) ?? ''))
    .filter(({ text }) => text.includes(`"ref":"${own}"`));
  if (!found) return yield* refuse(at, `${own} is no paragraph of the books that are here`);
  const [read] = yield* decodeJsonl(found.file, found.text, RecordBlock);
  const runs = [read?.record].flatMap((record) => (record?._tag === 'Words' && record.runs) || []);
  return { name: own, text: runs.map(({ text }) => text).join('') };
});

/** Holds every quotation in a note's lines to the verses its paragraph links to and the paragraph it cites. */
const heldQuotes = Effect.fn('notes.quotes')(function* (
  lines: ReadonlyArray<Line>,
  verse: VerseOf,
  paragraph: (at: Line, ref: string) => Effect.Effect<Proof, SourceProblem>,
) {
  for (const [order, at] of lines.entries()) {
    const { text } = at;
    if (/^(?:\^ |## )/.test(text) || /^> \(/.test(text)) continue;
    const own = yield* Effect.forEach(
      text.matchAll(/\[\[verse:([\w-]+)\|([^\]]+)\]\]/g),
      ([, id = '', words = '']) =>
        Effect.gen(function* () {
          const opened = Option.toArray(yield* verse(id));
          const [other] = opened.filter(({ ref }) => ref !== set(words));
          if (other) return yield* refuse(at, `this names ${other.ref} as "${words}"`);
          return opened.map(proofOf);
        }),
    );
    if (text.startsWith('> ')) {
      const ref = /^> \((.+)\)$/.exec(lines[order + 1]?.text ?? '')?.[1] ?? '';
      const proof = Option.map(yield* verse(slugOf(ref)), proofOf);
      yield* provedBy(at, text.slice(2).replace(/^"|"$/g, ''), Option.toArray(proof));
      continue;
    }
    const cited = yield* Effect.forEach(text.match(/(?<=\{)[^}]+(?=\}$)/g) ?? [], (ref) =>
      paragraph(at, ref),
    );
    if (/["“”]/.test(text.replace(QUOTED, '')))
      return yield* refuse(at, 'a quotation is not closed');
    yield* Effect.forEach(text.matchAll(QUOTED), ([, straight, curled = '']) =>
      provedBy(at, straight ?? curled, [...own.flat(), ...cited]),
    );
  }
});

const between = (runs: ReadonlyArray<Run>): ReadonlyArray<Run> =>
  joined(runs.flatMap((run, at) => [...[{ text: '; ' }].filter(() => at > 0), run]));

/** The rows of a note's table of types, each with its verses, its sources and the sentence that says it proved. */
const rowsOf = Effect.fn('notes.types')(function* (
  file: string,
  text: string,
  library: Library,
  verse: VerseOf,
  paragraph: (at: Line, ref: string) => Effect.Effect<Proof, SourceProblem>,
) {
  return yield* Effect.forEach(
    yield* decodeJsonl(file, text, TypeRecord),
    ({ at: { line }, record }) =>
      Effect.gen(function* () {
        const at = { file, line, text: '' };
        /** The verses of a cell as links, any words it quotes held to them. */
        const cellOf = Effect.fn('notes.cell')(function* (
          words: string,
          refs: ReadonlyArray<string>,
        ) {
          if (refs.length === 0)
            return yield* refuse(at, 'a type and its antitype each need a verse');
          const opened = yield* Effect.forEach(refs, (ref) =>
            Effect.gen(function* () {
              const id = slugOf(ref);
              const found = yield* Option.match(yield* verse(id), {
                onNone: () => refuse(at, `there is no verse "${ref}" here`),
                onSome: (kept) => Effect.succeed(kept),
              });
              return { id, found };
            }),
          );
          yield* Effect.forEach(words.matchAll(QUOTED), ([, straight, curled = '']) =>
            provedBy(
              at,
              straight ?? curled,
              opened.map(({ found }) => proofOf(found)),
            ),
          );
          return between(
            opened.map(
              ({ id, found }) => ({ text: found.ref, link: { kind: 'verse', id } }) as const,
            ),
          );
        });
        const { said, sources, quote } = record;
        const proofs = yield* Effect.forEach(sources, (ref) => paragraph(at, ref));
        const isTheirs = BOOKS.some(
          ({ author, code }) =>
            author === said && sources.some((ref) => ref.startsWith(`${code} `)),
        );
        if (said !== 'the Bible' && !isTheirs)
          return yield* refuse(at, `no source of this row is by ${said}`);
        if (quote) yield* provedBy(at, quote, proofs);
        return {
          type: typed(record.type),
          antitype: typed(record.antitype),
          typeVerses: yield* cellOf(record.type, record.typeVerses),
          antitypeVerses: yield* cellOf(record.antitype, record.antitypeVerses),
          said,
          sources: between(
            sources.flatMap((ref) =>
              chaptersCited(library, ref).map((cited) => ({ text: ref, link: targetOf(cited) })),
            ),
          ),
        };
      }),
  );
});

/** A note's picture as the place it is wanted, with what should stand there. */
const slotted = (file: string) => (block: Block) => {
  if (block._tag !== 'Picture') return Effect.succeed(block);
  const at = { file, line: 1 };
  if (block.address !== 'slot') return refuse(at, `there is no picture "${block.address}"`);
  const [kind = '', ...brief] = block.caption.split(': ');
  if (!Schema.is(SlotKind)(kind)) return refuse(at, `"${kind}" is no kind of picture`);
  return Effect.succeed<Block>({ _tag: 'Slot', kind, brief: brief.join(': ') });
};

const headingsOf = (blocks: ReadonlyArray<Block>) =>
  blocks.flatMap((block) => (block._tag === 'Heading' && block.text) || []);

/** Every note, its text as blocks and its neighbours apart, with `citing` to tie a paragraph to the chapter it cites. */
export const readNotes = Effect.fn('notes.read')(function* (
  content: Content,
  library: Library,
  verse: VerseOf,
  citing: (block: Block) => Block,
) {
  const paragraph = (at: Line, ref: string) => paragraphOf(content, library, at, ref);
  const files = [...content.keys()].filter((file) => file.startsWith(NOTES)).toSorted();
  const idOf = (file: string) => file.slice(NOTES.length, -'.md'.length);
  const [alone] = [...content.keys()].filter(
    (file) =>
      file.startsWith(TYPES) && !files.some((note) => `${TYPES}${idOf(note)}.jsonl` === file),
  );
  if (alone)
    return yield* refuse({ file: alone, line: 1 }, 'there is no note these types belong to');
  return yield* Effect.forEach(files, (file) =>
    Effect.gen(function* () {
      const id = idOf(file);
      const record = yield* recordOf(file, content.get(file) ?? '');
      const form = yield* record.field('form');
      if (!Schema.is(NoteForm)(form))
        return yield* refuse({ file, line: 1 }, `"${form}" is no form of a note`);
      yield* heldQuotes(record.body, verse, paragraph);
      const blocks = yield* Effect.forEach(
        (yield* annotated(record.body, blocksOf(record.body))).map(citing),
        slotted(file),
      );
      const at = blocks.findIndex((block) => block._tag === 'Heading' && block.id === 'neighbours');
      const cut = [at, blocks.length].find((each) => each >= 0) ?? blocks.length;
      const text = blocks.slice(0, cut);
      if (form === 'full') {
        if (headingsOf(text).join() !== SECTIONS.join())
          return yield* refuse(
            { file, line: 1 },
            `a full note has the sections ${SECTIONS.join(', ')}, in that order`,
          );
        if (!text.some((block) => block._tag === 'Slot'))
          return yield* refuse({ file, line: 1 }, 'a full note names a place for a picture');
      }
      const typesFile = `${TYPES}${id}.jsonl`;
      const rows = yield* rowsOf(
        typesFile,
        content.get(typesFile) ?? '',
        library,
        verse,
        paragraph,
      );
      const from = text.findIndex((block) => block._tag === 'Heading' && block.text === TYPED);
      if (from < 0 !== (rows.length === 0))
        return yield* refuse(
          { file, line: 1 },
          `a note has the section "${TYPED}" where ${typesFile} has its rows, and only there`,
        );
      const next = text.findIndex((block, order) => order > from && block._tag === 'Heading');
      const end = [next, text.length].find((each) => each >= 0) ?? text.length;
      const [type = 'Type', antitype = 'Antitype'] = Option.match(record.maybe('types'), {
        onNone: () => [],
        onSome: (said) => said.split(' | '),
      });
      const table: Block = { _tag: 'Types', head: { type, antitype }, rows };
      const verses = Option.match(record.maybe('verses'), {
        onNone: () => [],
        onSome: (said) => said.split(', '),
      });
      if (verses.length === 0 && form === 'short')
        return yield* refuse({ file, line: 1 }, 'the record does not say its verses');
      return {
        id,
        title: yield* record.field('title'),
        kind: yield* record.field('kind'),
        verses,
        text: text.toSpliced(end, 0, ...[table].filter(() => rows.length > 0)),
        neighbours: blocks.slice(cut + 1),
      };
    }),
  );
});
