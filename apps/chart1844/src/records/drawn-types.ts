import type { Box, ChartId, ElementGroup, StoryChapter } from '../schema.ts';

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

/** An event to come as the procession draws it: its name, who taught it, and the questions asked from it. */
export interface DrawnEvent {
  readonly id: string;
  readonly title: string;
  readonly taught: string;
  readonly asked: ReadonlyArray<{ readonly id: string; readonly question: string }>;
}

/** A step of a lane: chains of events, more than one side by side under what the sources say of their order. */
export interface DrawnGroup {
  readonly name: string;
  readonly chains: ReadonlyArray<ReadonlyArray<DrawnEvent>>;
}

/** A row of the procession, with what stands above it and below it in words. */
export interface DrawnRow {
  readonly unordered: boolean;
  readonly above: ReadonlyArray<string>;
  readonly lanes: ReadonlyArray<ReadonlyArray<DrawnGroup>>;
  readonly below: ReadonlyArray<string>;
}

/** A phase of the events to come. */
export interface DrawnPhase {
  readonly name: string;
  readonly rows: ReadonlyArray<DrawnRow>;
}

/** All the opening script carries of the data. */
export interface Drawn {
  readonly records: ReadonlyArray<DrawnRecord>;
  readonly story: ReadonlyArray<DrawnChapter>;
  readonly steps: ReadonlyArray<DrawnStep>;
  readonly phases: ReadonlyArray<DrawnPhase>;
  /** The verse written past the rule at 1844. */
  readonly pastTheRule: { readonly ref: string; readonly text: string };
}
