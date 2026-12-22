import { Option } from 'effect';

import { questions, story, toCome } from '../data/index.ts';
import {
  shortName,
  type Drawn,
  type DrawnEvent,
  type DrawnGroup,
  type DrawnRecord,
  type DrawnRow,
} from './drawn-types.ts';
import {
  besideName,
  isDiffering,
  notesOf,
  procession,
  questionsAt,
  type Row,
  type Step,
} from './procession.ts';
import { detailOf, pastTheRule, tour } from './tour.ts';
import { entries, type Entry } from './whole.ts';

const whoseOf = (entry: Entry) => {
  if (entry.kind === 'period') return shortName(entry.who);
  return entry.mark;
};

const recordOf = (entry: Entry): DrawnRecord => ({
  id: entry.id,
  kind: entry.kind,
  title: entry.title,
  hand: entry.hand,
  family: entry.family,
  familyLabel: entry.familyLabel,
  mark: entry.mark,
  whose: whoseOf(entry),
  from: entry.from,
  to: entry.to,
  ...Option.match(entry.span, { onNone: () => ({}), onSome: (span) => ({ span }) }),
  ...Option.match(Option.fromUndefinedOr(entry.scriptures[0]), {
    onNone: () => ({}),
    onSome: ({ ref }) => ({ scripture: ref }),
  }),
  ...Option.match(entry.element, {
    onNone: () => ({}),
    onSome: ({ group, charts, periods, placements }) => ({
      element: { group, charts, periods, placements },
    }),
  }),
});

const titleOf = (id: string) => toCome.find((event) => event.id === id)?.title ?? id;

const eventOf = (id: string): ReadonlyArray<DrawnEvent> =>
  toCome
    .filter((event) => event.id === id)
    .map((event) => ({
      id,
      title: event.title,
      taught: [...new Set(event.quotes.map((quote) => shortName(quote.by)))].join(', '),
      asked: questionsAt(id).flatMap((asked) =>
        questions
          .filter((question) => question.id === asked)
          .map((question) => ({ id: question.id, question: question.question })),
      ),
    }));

const groupOf = (step: Step): DrawnGroup => ({
  name: [step]
    .filter((chains) => chains.length > 1)
    .map(besideName)
    .join(''),
  chains: step.map((chain) => chain.flatMap(eventOf)),
});

/** What stands above a row: the bearing that says two events in it have no order between them, where no other bearing gives them one, else how its lanes stand to each other. */
const aboveOf = (row: Row): ReadonlyArray<string> =>
  Option.match(
    Option.fromUndefinedOr(
      toCome
        .filter((event) => row.ids.includes(event.id))
        .flatMap((event) => event.bearings.map((bearing) => ({ ...bearing, from: event.id })))
        .find(
          (bearing) =>
            bearing.relation === 'order not stated' &&
            row.ids.includes(bearing.event) &&
            !isDiffering(bearing.from, bearing.event),
        ),
    ),
    {
      onNone: () => [row].filter((each) => each.unordered).map((each) => besideName(each.lanes)),
      onSome: (bearing) => [
        titleOf(bearing.from),
        ' and ',
        titleOf(bearing.event),
        ': ',
        bearing.relation,
        ' · ',
        shortName(bearing.by),
      ],
    },
  );

const rowOf = (row: Row): DrawnRow => ({
  unordered: row.unordered,
  above: aboveOf(row),
  lanes: row.steps.map((lane) => lane.map(groupOf)),
  below: notesOf(row),
});

/**
 * All the opening script carries of the data. The build runs this module and writes its value in
 * its place (`vite.config.ts`), so nothing it reads, and no word a record holds beyond this, is in
 * the script. A record's words are its body (`bodies.ts`), fetched when it is opened.
 */
export const drawn: Drawn = {
  records: entries.map(recordOf),
  story: story.map((chapter) => ({
    ...chapter,
    lines: chapter.lines.map((line) => ({
      kind: line.kind,
      text: line.text,
      proved: line.quotes.length + line.scriptures.length > 0,
    })),
  })),
  steps: tour.map((step) => ({
    id: step.id,
    heading: step.heading,
    record: step.record,
    from: step.from,
    to: step.to,
    highlight: step.highlight,
    end: step.end,
    ...Option.match(detailOf(step), { onNone: () => ({}), onSome: (detail) => ({ detail }) }),
  })),
  phases: procession.map((phase) => ({ name: phase.name, rows: phase.rows.map(rowOf) })),
  pastTheRule,
};
