import { Array as Arr, Option, Schema } from 'effect';

import { story, toCome } from '../data/index.ts';
import { stopWordsOf } from '../data/stops/cut.ts';
import { stops } from '../data/stops/index.ts';
import type { Quote, Scripture } from '../schema.ts';
import { StopFile, stopFileOf } from '../stops/words.ts';
import {
  Bodies,
  JourneyWords,
  PlacesFile,
  Printed1850,
  Proofs,
  type Block,
  type Body,
  type OnChart,
  type Places,
  type Proof,
  type Said,
} from './body.ts';
import { wordsFileOf } from './drawn-types.ts';
import { LAND, MAP, onMap } from './land.ts';
import { differencesOf, relationSaid, writerSaid } from './procession.ts';
import { answer, epilogue, tour, type Block as TourBlock } from './tour.ts';
import { elementsOf, entries, reckoningsOf, workOf, type Entry } from './whole.ts';

const saidOf = (quote: Quote): Said => ({
  ...quote,
  ...Option.match(
    Option.flatMap(workOf(quote.work), (work) => Option.fromUndefinedOr(work.year)),
    { onNone: () => ({}), onSome: (year) => ({ year }) },
  ),
});

/** A work's title, author and year, or its id where the data holds no such work. */
const nameOf = (id: string) =>
  Option.match(workOf(id), {
    onNone: () => id,
    onSome: (work) =>
      [work.title, work.author, ...Option.toArray(Option.fromUndefinedOr(work.year))].join(', '),
  });

const sumsOf = (entry: Entry) =>
  Option.match(entry.element, {
    onNone: () => [],
    onSome: (element) => element.sums.map(({ chart, printed }) => ({ chart, printed })),
  });

const onChartOf = (entry: Entry): OnChart => ({
  id: entry.id,
  title: entry.title,
  hand: entry.hand,
  mark: entry.mark,
  sums: sumsOf(entry),
});

/** What a reader sees of a record only on opening it, cut from the record whole. */
export const bodyOf = (entry: Entry): Body => ({
  id: entry.id,
  who: entry.who,
  line: entry.line,
  paragraph: entry.paragraph,
  argument: entry.argument,
  quotes: entry.quotes.map(saidOf),
  scriptures: entry.scriptures,
  printed: entry.printed,
  standing: Option.map(entry.standing, (standing) => ({
    ...standing,
    quotes: standing.quotes.map(saidOf),
  })),
  arithmetic: Option.map(entry.arithmetic, ({ shown, quote }) => ({ shown, quote: saidOf(quote) })),
  element: Option.map(entry.element, ({ symbol, position, charts }) => ({
    symbol,
    position,
    charts,
    sums: sumsOf(entry),
  })),
  notes: entry.notes,
  bearings: entry.bearings.map((bearing) => ({
    relation: bearing.relation,
    event: bearing.event,
    note: bearing.note,
    said: relationSaid(bearing),
    writer: writerSaid(bearing),
    quotes: bearing.quotes.map(saidOf),
  })),
  differences: differencesOf(entry.id),
  findings: entry.findings.map((finding) => ({
    ...finding,
    for: finding.for.map(saidOf),
    against: finding.against.map(saidOf),
    beside: finding.beside.map(saidOf),
  })),
  reckonings: reckoningsOf(entry),
  onCharts: elementsOf(entry).map(onChartOf),
  cited: entry.cited.map(({ work, ref }) => ({ work, ref, name: nameOf(work) })),
});

const quoted = (quote: Quote): Proof => ({ kind: 'quote', quote: saidOf(quote) });
const scripture = (verse: Scripture): Proof => ({ kind: 'scripture', scripture: verse });

/** The proofs of each chapter of the story, one list a sentence: its quotations, then its Scriptures. */
export const proofs: Readonly<Record<string, ReadonlyArray<ReadonlyArray<Proof>>>> =
  Object.fromEntries(
    story.map((chapter) => [
      chapter.id,
      chapter.lines.map((line) => [...line.quotes.map(quoted), ...line.scriptures.map(scripture)]),
    ]),
  );

const blockOf = (block: TourBlock): Block => {
  if (block.kind === 'quote') return { kind: 'quote', quote: saidOf(block.quote) };
  return block;
};

const words = {
  answer,
  steps: Object.fromEntries(tour.map((step) => [step.id, step.blocks.map(blockOf)])),
  verses: Object.fromEntries(
    entries
      .filter((entry) => Option.isSome(entry.span))
      .flatMap((entry) =>
        Option.toArray(Arr.head(entry.scriptures)).map((verse) => [entry.id, verse] as const),
      ),
  ),
  epilogue: epilogue.map(saidOf),
};

const placesMap: Places = {
  width: MAP.width,
  height: MAP.height,
  land: LAND,
  events: toCome.flatMap(({ id, places }) =>
    Option.toArray(Option.fromUndefinedOr(places)).map((named) => ({
      id,
      says: named.map(({ by, note }) => ({ by, note })),
      points: named.flatMap((place) =>
        Option.toArray(Option.fromUndefinedOr(place.at)).map((at) => ({
          name: at.name,
          ...onMap(at),
        })),
      ),
    })),
  ),
};

/** The printed items of the 1850 chart's transcription and nothing else of the file, so the page carries no note of where the scan was read. */
const printedOf = (transcription: string) =>
  [...transcription.matchAll(/^- (c50-[a-z0-9-]+) \| (.+)$/gm)].map(
    ([, item = '', printed = '']) => [item, printed] as const,
  );

/**
 * Every file of words the page fetches, by its name: the bodies of the records
 * (`wordsFileOf`), each stop of the tour (`stopFileOf`), the proofs of the story, the words of the journey, the
 * small map of the events to come, and what the 1850 chart prints, from its `transcription`. The build writes each as a file of its own.
 */
export const filesOf = (transcription: string): ReadonlyMap<string, string> =>
  new Map([
    ...Object.entries(Arr.groupBy(entries, wordsFileOf)).map(
      ([name, each]) => [name, Schema.encodeSync(Bodies)(each.map(bodyOf))] as const,
    ),
    ...stops.map(
      (stop) =>
        [stopFileOf(stop.id), Schema.encodeSync(StopFile)(stopWordsOf(stop, saidOf))] as const,
    ),
    ['story', Schema.encodeSync(Proofs)(proofs)] as const,
    ['journey', Schema.encodeSync(JourneyWords)(words)] as const,
    ['places', Schema.encodeSync(PlacesFile)(placesMap)] as const,
    ['1850', Schema.encodeSync(Printed1850)(printedOf(transcription))] as const,
  ]);
