import type { Option } from 'effect';

import type { CountName } from './counts.ts';
import type { StopId } from './ids.ts';

/** A part of a record that a sentence can rest on or a stop can show. */
export type PartName = 'title' | 'line' | 'paragraph' | 'standing' | 'position';

/** The words of a record's part that bear a sentence of ours. */
export interface PartGround {
  readonly _tag: 'Part';
  readonly record: string;
  readonly part: PartName;
  readonly words: string;
}
/** A number found by counting the data (`counts.ts`), and what it comes to. */
export interface CountGround {
  readonly _tag: 'Count';
  readonly count: CountName;
  readonly is: number;
}
/** A quotation of the data, by its id (`find.ts`). */
export interface QuotationGround {
  readonly _tag: 'Quotation';
  readonly quotation: string;
}
/** A Scripture tied to a line of the story: pointed at to be shown, or as a ground. */
export interface VersePointer {
  readonly _tag: 'Verse';
  readonly chapter: string;
  readonly line: number;
  readonly ref: string;
}

/** What a sentence of ours rests on: never a word typed here, always something the data holds. */
export type Ground = PartGround | CountGround | QuotationGround | VersePointer;

/** One sentence of ours, with what it rests on. */
export interface Sentence {
  readonly _tag: 'Sentence';
  readonly text: string;
  readonly grounds: ReadonlyArray<Ground>;
}
/** Words of ours that assert nothing: a heading that names its section, or a pure pointer. */
export interface Label {
  readonly _tag: 'Label';
  readonly text: string;
}
/** Words of our own. */
export type Ours = Sentence | Label;

/** One line of the story, with its quotations and Scriptures. */
export interface LinePointer {
  readonly _tag: 'Line';
  readonly chapter: string;
  readonly line: number;
}
/** A record's paragraph, followed by the first `quotations` of its quotations. */
export interface ParagraphPointer {
  readonly _tag: 'Paragraph';
  readonly record: string;
  readonly quotations: number;
}
/** What became of a period, with the quotations that say so. */
export interface StandingPointer {
  readonly _tag: 'Standing';
  readonly record: string;
}
/** A quotation set large, by its id. */
export interface PullPointer {
  readonly _tag: 'Pull';
  readonly quotation: string;
}
/** Sentences of ours between two pointers. */
export interface Joining {
  readonly _tag: 'Joining';
  readonly sentences: ReadonlyArray<Sentence>;
}

/** A block of a stop's body: all but `Joining` point at words the data holds. */
export type Block =
  | LinePointer
  | ParagraphPointer
  | StandingPointer
  | PullPointer
  | VersePointer
  | Joining;

/** The title of a record, as it stands in the data. */
export interface TitlePointer {
  readonly _tag: 'Title';
  readonly record: string;
}
/** The title of a chapter of the story. */
export interface ChapterPointer {
  readonly _tag: 'Chapter';
  readonly chapter: string;
}

/** A section: its id is the end of its link, so one once shipped is never changed. */
export interface Section {
  readonly id: string;
  readonly heading: Ours | TitlePointer | ChapterPointer;
  readonly blocks: ReadonlyArray<Block>;
}

/** The surname of the man who reckoned a period. */
export interface ReckonerPointer {
  readonly _tag: 'Reckoner';
  readonly record: string;
}
/** The years a period runs from and to. */
export interface SpanPointer {
  readonly _tag: 'Span';
  readonly record: string;
}
/** Verses a record rests on, by reference. */
export interface ReferencesPointer {
  readonly _tag: 'References';
  readonly record: string;
  readonly refs: ReadonlyArray<string>;
}

/** A row of the fact box, and the record it opens on the chart, if one. */
export interface Fact {
  readonly name: Label | ReckonerPointer;
  readonly value: Ours | SpanPointer | ReferencesPointer;
  readonly opens: Option.Option<string>;
}

/**
 * The picture at the head of a stop, and on the card its link shows when it is shared. It is never
 * left out: until a plate is chosen it says what the plate must show, and such a stop cannot ship
 * (`wantsOf`).
 */
export type Picture =
  | { readonly _tag: 'Wanted'; readonly shows: string }
  | { readonly _tag: 'Plate'; readonly plate: string; readonly alt: string };

/** What a stop opens with, all of it ours. */
export interface Opening {
  readonly headline: Ours;
  readonly standfirst: ReadonlyArray<Sentence>;
  /** What the stop before says of this one, under Next. */
  readonly line: Sentence;
}

/** A line of the story that a stop does not set, and the record in the stop that says it. */
export interface Covered {
  readonly chapter: string;
  readonly line: number;
  readonly by: string;
}

/**
 * One stop of the tour. Its body points at the page's own records, so no quotation and no fact is
 * typed here; what is ours carries its grounds.
 */
export interface Stop {
  readonly id: StopId;
  /** What the stop is called: under Next, in the document's name and on the card its link shows. */
  readonly title: Ours;
  /** The chapter of the story whose year the stop goes by. */
  readonly chapter: string;
  readonly picture: Picture;
  readonly opening: Option.Option<Opening>;
  readonly facts: ReadonlyArray<Fact>;
  readonly sections: ReadonlyArray<Section>;
  readonly covered: ReadonlyArray<Covered>;
  /** The records named under See also. */
  readonly see: ReadonlyArray<string>;
}

export const said = (text: string, ...grounds: ReadonlyArray<Ground>): Sentence => ({
  _tag: 'Sentence',
  text,
  grounds,
});
export const label = (text: string): Label => ({ _tag: 'Label', text });
export const part = (record: string, name: PartName, words: string): PartGround => ({
  _tag: 'Part',
  record,
  part: name,
  words,
});
export const count = (name: CountName, is: number): CountGround => ({
  _tag: 'Count',
  count: name,
  is,
});
export const line = (chapter: string, at: number): LinePointer => ({
  _tag: 'Line',
  chapter,
  line: at,
});
export const verse = (chapter: string, at: number, ref: string): VersePointer => ({
  _tag: 'Verse',
  chapter,
  line: at,
  ref,
});
export const paragraph = (record: string, quotations: number): ParagraphPointer => ({
  _tag: 'Paragraph',
  record,
  quotations,
});
export const standing = (record: string): StandingPointer => ({ _tag: 'Standing', record });
export const pull = (quotation: string): PullPointer => ({ _tag: 'Pull', quotation });
export const titleOf = (record: string): TitlePointer => ({ _tag: 'Title', record });
export const chapterTitle = (chapter: string): ChapterPointer => ({ _tag: 'Chapter', chapter });
export const span = (record: string): SpanPointer => ({ _tag: 'Span', record });
export const reckoner = (record: string): ReckonerPointer => ({ _tag: 'Reckoner', record });
export const references = (record: string, ...refs: ReadonlyArray<string>): ReferencesPointer => ({
  _tag: 'References',
  record,
  refs,
});
