import { Schema } from 'effect';

import {
  ChartId,
  ElementNote,
  Finding,
  Quote,
  Relation,
  Scripture,
  Standing,
  Telling,
} from '../schema.ts';

/** A quotation as the page sets it: its words, who said them and where, and the year its work was printed. */
export const Said = Schema.Struct({ ...Quote.fields, year: Schema.optionalKey(Schema.Int) });
export type Said = typeof Said.Type;

/** A source paragraph a record cites: the work, its refcode, and the work's title, author and year. */
export const Cited = Schema.Struct({
  work: Schema.String,
  ref: Schema.String,
  name: Schema.String,
});
export type Cited = typeof Cited.Type;

const Hand = Schema.Literals(['miller', 'snow', 'later']);
const Sum = Schema.Struct({ chart: ChartId, printed: Schema.String });

/** One reckoner's count of a period, as the reader compares them. */
export const Reckoning = Schema.Struct({
  id: Schema.String,
  who: Schema.String,
  hand: Hand,
  from: Schema.String,
  to: Schema.String,
  printed: Schema.String,
  sum: Schema.String,
});
export type Reckoning = typeof Reckoning.Type;

/** A chart element that stands for a period, with the sums the charts print for it. */
export const OnChart = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  hand: Hand,
  mark: Schema.String,
  sums: Schema.Array(Sum),
});
export type OnChart = typeof OnChart.Type;

/** What a reader sees of a record only on opening it. */
export const Body = Schema.Struct({
  id: Schema.String,
  who: Schema.String,
  line: Schema.String,
  paragraph: Schema.String,
  argument: Schema.Array(Schema.String),
  quotes: Schema.Array(Said),
  scriptures: Schema.Array(Scripture),
  printed: Schema.OptionFromOptionalKey(
    Schema.Struct({
      by: Schema.String,
      work: Schema.String,
      ref: Schema.String,
      year: Schema.Int,
      note: Schema.OptionFromOptionalKey(Schema.String),
    }),
  ),
  standing: Schema.OptionFromOptionalKey(
    Schema.Struct({ ...Standing.fields, quotes: Schema.Array(Said) }),
  ),
  arithmetic: Schema.OptionFromOptionalKey(Schema.Struct({ shown: Schema.String, quote: Said })),
  element: Schema.OptionFromOptionalKey(
    Schema.Struct({
      symbol: Schema.String,
      position: Schema.String,
      charts: Schema.Array(ChartId),
      sums: Schema.Array(Sum),
    }),
  ),
  notes: Schema.Array(ElementNote),
  /** Each with its relation as the reader tells it, both where its words can be read two ways, and with who says it. */
  bearings: Schema.Array(
    Schema.Struct({
      relation: Relation,
      event: Schema.String,
      note: Schema.String,
      said: Schema.String,
      writer: Schema.String,
      quotes: Schema.Array(Said),
    }),
  ),
  /** What the pioneers place differently against it, each with the other event's title. */
  differences: Schema.Array(Schema.Struct({ title: Schema.String, says: Schema.Array(Telling) })),
  findings: Schema.Array(
    Schema.Struct({
      ...Finding.fields,
      for: Schema.Array(Said),
      against: Schema.Array(Said),
      beside: Schema.Array(Said),
    }),
  ),
  reckonings: Schema.Array(Reckoning),
  onCharts: Schema.Array(OnChart),
  cited: Schema.Array(Cited),
});
export type Body = typeof Body.Type;

/** The bodies of the records of one kind, as their file holds them. */
export const Bodies = Schema.fromJsonString(Schema.Array(Body));

/** One proof of a sentence: a quotation, or Scripture. */
export const Proof = Schema.Union([
  Schema.Struct({ kind: Schema.Literal('quote'), quote: Said }),
  Schema.Struct({ kind: Schema.Literal('scripture'), scripture: Scripture }),
]);
export type Proof = typeof Proof.Type;

/** The proofs of the story, by chapter, one list a sentence. */
export const Proofs = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Array(Schema.Array(Proof))),
);

const CalcRow = Schema.Struct({
  figure: Schema.String,
  says: Schema.String,
  at: Schema.OptionFromOptionalKey(Schema.Finite),
});

/** A sum performed on screen, row by row, then its result. */
export const Calc = Schema.Struct({ rows: Schema.Array(CalcRow), result: CalcRow });
export type Calc = typeof Calc.Type;

/** What a step of the journey shows beside the chart. */
export const Block = Schema.Union([
  Schema.Struct({ kind: Schema.Literal('text'), text: Schema.String }),
  Proof.members[0],
  Proof.members[1],
  Schema.Struct({ kind: Schema.Literal('calc'), calc: Calc }),
  Schema.Struct({ kind: Schema.Literal('ends'), ids: Schema.Array(Schema.String) }),
]);
export type Block = typeof Block.Type;

/** The words of the journey: its opening answer, each step's blocks, the verse each record starts with, and the pioneers' words after 1844. */
export const Words = Schema.Struct({
  answer: Scripture,
  steps: Schema.Record(Schema.String, Schema.Array(Block)),
  verses: Schema.Record(Schema.String, Scripture),
  epilogue: Schema.Array(Said),
});
export type Words = typeof Words.Type;

/** The journey's words as their file holds them. */
export const JourneyWords = Schema.fromJsonString(Words);

/** The printed items of the 1850 chart as their file holds them: each its id and its words as transcribed. */
export const Printed1850 = Schema.fromJsonString(
  Schema.Array(Schema.Tuple([Schema.String, Schema.String])),
);

/** The small map of the places the pioneers name for the events to come: the land as a path, and for each event with a place what is said of it and its points on the map. */
export const Places = Schema.Struct({
  width: Schema.Int,
  height: Schema.Int,
  land: Schema.String,
  events: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      notes: Schema.Array(Schema.String),
      points: Schema.Array(Schema.Struct({ name: Schema.String, x: Schema.Int, y: Schema.Int })),
    }),
  ),
});
export type Places = typeof Places.Type;

/** The small map as its file holds it. */
export const PlacesFile = Schema.fromJsonString(Places);

/** The quotations a record makes from one source paragraph, once each, in the order the record gives them. */
export const quotesFrom = <Q extends Quote>(
  record: {
    readonly quotes: ReadonlyArray<Q>;
    readonly bearings: ReadonlyArray<{ readonly quotes: ReadonlyArray<Q> }>;
    readonly findings: ReadonlyArray<{
      readonly for: ReadonlyArray<Q>;
      readonly against: ReadonlyArray<Q>;
      readonly beside: ReadonlyArray<Q>;
    }>;
  },
  cited: { readonly work: string; readonly ref: string },
): ReadonlyArray<Q> => {
  const all = [
    ...record.quotes,
    ...record.bearings.flatMap((bearing) => bearing.quotes),
    ...record.findings.flatMap((finding) => [
      ...finding.for,
      ...finding.against,
      ...finding.beside,
    ]),
  ].filter((quote) => quote.work === cited.work && quote.ref === cited.ref);
  return all.filter(
    (quote, index) => all.findIndex((other) => other.text === quote.text) === index,
  );
};
