import type { Box, ChartId, ElementGroup, LineId, StoryChapter } from '../schema.ts';

/**
 * Whose hand a record is drawn in, by the year it was first printed: Miller's reckoning and
 * those who counted with him before 1844, the seventh-month reckoning printed in 1844, or a
 * hand after 1844.
 */
export type Hand = 'miller' | 'snow' | 'later';

/** The kinds a record is of. */
export type Kind = 'period' | 'witness' | 'element' | 'event' | 'question';

/** The name a reckoner goes by on the chart: a surname, or initials signed as initials. */
export const shortName = (who: string): string => {
  const name = who.split(' (')[0] ?? who;
  if (/^([A-Z]\. ?)+$/.test(name)) return name;
  return name.split(' ').at(-1) ?? name;
};

/**
 * The file of words a record's body is in: an event to come has one of its own, for its words are
 * many and grow, and any other record shares its kind's.
 */
export const wordsFileOf = ({ id, kind }: { readonly id: string; readonly kind: Kind }): string => {
  if (kind === 'event') return `event-${id}`;
  return kind;
};

/** What the page draws of a record before it is opened: its name, its place and its links, and none of its words. */
export interface DrawnRecord {
  readonly id: string;
  readonly kind: Kind;
  readonly title: string;
  readonly hand: Hand;
  readonly family: string;
  readonly familyLabel: string;
  readonly mark: string;
  /** Whose it is in a word: the reckoner of a period, the charts of an element. */
  readonly whose: string;
  readonly from: string;
  readonly to: string;
  readonly span?: { readonly start: number; readonly end: number };
  /** The refcode of the first Scripture it rests on, named as its start passes. */
  readonly scripture?: string;
  readonly element?: {
    readonly group: ElementGroup;
    readonly charts: ReadonlyArray<ChartId>;
    readonly periods: ReadonlyArray<string>;
    readonly placements: ReadonlyArray<{
      readonly chart: ChartId;
      readonly box: Box;
      readonly items: ReadonlyArray<string>;
    }>;
  };
}

/** A step of the guided path as the page lays it out: what it is called, the record it opens, where the camera looks, what it lights, and its box on the 1843 chart. */
export interface DrawnStep {
  readonly id: string;
  readonly heading: string;
  readonly record: string;
  readonly from: number;
  readonly to: number;
  readonly highlight: ReadonlyArray<string>;
  readonly end: boolean;
  readonly detail?: { readonly element: string; readonly title: string; readonly box: Box };
}

/** A chapter of the story as the page opens on it: each sentence whole, and whether it has proofs to fetch. */
export interface DrawnChapter extends Omit<StoryChapter, 'lines'> {
  readonly lines: ReadonlyArray<{
    readonly kind: StoryChapter['lines'][number]['kind'];
    readonly text: string;
    readonly proved: boolean;
  }>;
}

/** A box of the braid, in pixels from its top left. */
export interface BoxAt {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** Rows of the braid down a phone, the first and the last. */
export interface Rows {
  readonly row: number;
  readonly to: number;
}

/** An event to come as the braid draws it: its name, what is said of its order before it is opened, and the questions asked from it. */
export interface DrawnEvent {
  readonly id: string;
  readonly name: string;
  readonly lines: ReadonlyArray<LineId>;
  readonly differs: string;
  /** Whether it is a bar beside the events within it. */
  readonly holds: boolean;
  /** The rows its bar stands beside down a phone. */
  readonly runs: ReadonlyArray<Rows>;
  readonly slot: number;
  readonly passes: boolean;
  readonly note: string;
  readonly box: BoxAt;
  /** How wide its name stands at the head of its box. */
  readonly head: number;
  readonly noteBox?: BoxAt;
  readonly asked: ReadonlyArray<{ readonly id: string; readonly question: string }>;
  readonly askedBox?: BoxAt;
  /** Whether the pioneers name a place for it. */
  readonly placed: boolean;
  readonly row: number;
}

/** Events side by side, in a frame under what the bearings say of their order. */
export interface DrawnGroup {
  readonly first: string;
  readonly words: string;
  readonly frame: BoxAt;
  readonly wordsBox: BoxAt;
  readonly row: number;
  readonly to: number;
}

/** A strand: its path across, where it leaves the rule, and the row it ends at down a phone. */
export interface DrawnStrand {
  readonly line: LineId;
  readonly name: string;
  readonly path: string;
  readonly y: number;
  readonly ends: number;
}

/** A knot, where strands meet. */
export interface DrawnKnot {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly nameY: number;
  readonly row: number;
  readonly joins: ReadonlyArray<LineId>;
}

/** The events to come as a braid: no years, no scale. */
export interface DrawnBraid {
  readonly width: number;
  readonly height: number;
  readonly rows: number;
  readonly strands: ReadonlyArray<DrawnStrand>;
  /** What joins an event to a knot the pioneers place it differently against, as paths. */
  readonly threads: ReadonlyArray<string>;
  readonly knots: ReadonlyArray<DrawnKnot>;
  readonly groups: ReadonlyArray<DrawnGroup>;
  readonly events: ReadonlyArray<DrawnEvent>;
}

/** All the opening script carries of the data. */
export interface Drawn {
  readonly records: ReadonlyArray<DrawnRecord>;
  readonly story: ReadonlyArray<DrawnChapter>;
  readonly steps: ReadonlyArray<DrawnStep>;
  readonly braid: DrawnBraid;
  /** The verse written past the rule at 1844. */
  readonly pastTheRule: { readonly ref: string; readonly text: string };
}
