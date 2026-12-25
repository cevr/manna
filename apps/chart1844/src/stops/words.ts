import { Option, Schema } from 'effect';

import { Said } from '../records/body.ts';

/** A quotation of a stop: its words, the id its link ends in, and the section where it is first met. */
export const Quoted = Schema.Struct({ ...Said.fields, id: Schema.String, section: Schema.String });
export type Quoted = typeof Quoted.Type;

/** A run of a paragraph, and the place in the stop's quotations of the one its words are from. */
const Run = Schema.Struct({
  text: Schema.String,
  note: Schema.OptionFromOptionalKey(Schema.Int),
});

/** A paragraph: its runs, the quotations that stand behind it whole, and its verses by reference. */
const Passage = Schema.TaggedStruct('Passage', {
  runs: Schema.Array(Run),
  behind: Schema.Array(Schema.Int),
  refs: Schema.Array(Schema.String),
});
export type Passage = typeof Passage.Type;

/** A Scripture set as a verse. */
const Verse = Schema.TaggedStruct('Verse', { ref: Schema.String, text: Schema.String });
/** A quotation set large, by its place in the stop's quotations. */
const Pull = Schema.TaggedStruct('Pull', { note: Schema.Int });

const Block = Schema.Union([Passage, Verse, Pull]);
export type Block = typeof Block.Type;

const Section = Schema.Struct({
  id: Schema.String,
  heading: Schema.String,
  blocks: Schema.Array(Block),
});
export type Section = typeof Section.Type;

/** A row of the fact box, and the record its value opens on the chart. */
const Fact = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
  opens: Schema.OptionFromOptionalKey(Schema.String),
});

/** The stop before or after, as the foot of this one names it. */
const Neighbour = Schema.Struct({
  id: Schema.String,
  number: Schema.Int,
  title: Schema.String,
  line: Schema.OptionFromOptionalKey(Schema.String),
  minutes: Schema.Int,
});
export type Neighbour = typeof Neighbour.Type;

/**
 * One stop as the page reads it, every pointer resolved to the words it names. `title`,
 * `description` and `picture` are also what a page of its own would be shared with.
 */
export const StopWords = Schema.Struct({
  id: Schema.String,
  number: Schema.Int,
  of: Schema.Int,
  title: Schema.String,
  when: Schema.OptionFromOptionalKey(Schema.String),
  minutes: Schema.Int,
  description: Schema.String,
  picture: Schema.OptionFromOptionalKey(
    Schema.Struct({ plate: Schema.String, alt: Schema.String }),
  ),
  headline: Schema.String,
  standfirst: Schema.OptionFromOptionalKey(Schema.String),
  facts: Schema.Array(Fact),
  sections: Schema.Array(Section),
  quotations: Schema.Array(Quoted),
  see: Schema.Array(Schema.Struct({ id: Schema.String, title: Schema.String })),
  moved: Schema.Array(Schema.Struct({ from: Schema.String, to: Schema.String })),
  previous: Schema.OptionFromOptionalKey(Neighbour),
  next: Schema.OptionFromOptionalKey(Neighbour),
});
export type StopWords = typeof StopWords.Type;

/** The file of one stop's words. */
export const StopFile = Schema.fromJsonString(StopWords);

/** The name of the file the stop `id` comes in. */
export const stopFileOf = (id: string): string => `stop-${id}`;

/** A quotation with the number it goes by. */
export interface Numbered {
  readonly number: number;
  readonly quote: Quoted;
}

/** The quotations at the places `notes`, with their numbers. */
export const quotedAt = (stop: StopWords, notes: ReadonlyArray<number>): ReadonlyArray<Numbered> =>
  notes.flatMap((at) =>
    Option.toArray(Option.fromUndefinedOr(stop.quotations[at])).map((quote) => ({
      number: at + 1,
      quote,
    })),
  );

/** The places of the quotations a paragraph is tied to, in the order it is read. */
export const notesOf = (passage: Passage): ReadonlyArray<number> => [
  ...passage.runs.flatMap((run) => Option.toArray(run.note)),
  ...passage.behind,
];

/** A writer without what stands in brackets after his name. */
export const shortly = (by: string) => by.replace(/ \(.*$/, '');

/** The writers of some quotations, each once, with the pages quoted from him and their numbers. */
export interface Source {
  readonly by: string;
  readonly pages: ReadonlyArray<{
    readonly ref: string;
    readonly notes: ReadonlyArray<Numbered>;
  }>;
}

/** Some quotations by writer, then by page, in the order they are first met. */
export const sourcesOf = (notes: ReadonlyArray<Numbered>): ReadonlyArray<Source> => {
  const sources = new Map<string, Map<string, Numbered[]>>();
  for (const note of notes) {
    const pages = sources.get(note.quote.by) ?? new Map<string, Numbered[]>();
    pages.set(note.quote.ref, [...(pages.get(note.quote.ref) ?? []), note]);
    sources.set(note.quote.by, pages);
  }
  return [...sources].map(([by, pages]) => ({
    by,
    pages: [...pages].map(([ref, on]) => ({ ref, notes: on })),
  }));
};
