import { Array as Arr, Option } from 'effect';

import type { Said } from '../../records/body.ts';
import { shortName } from '../../records/drawn-types.ts';
import type { Block as Read, Neighbour, StopWords } from '../../stops/words.ts';
import type { Quote } from '../../schema.ts';
import { chapterOf, lineOf, partOf, quotationId, quotationOf, recordOf, verseOf } from './find.ts';
import { STOP_IDS } from './ids.ts';
import { stops } from './index.ts';
import { numbered, shippedOf } from './links.ts';
import { momentOf, quotationsOf, readingOf, typeset } from './read.ts';
import type { Block, Fact, Section, Stop } from './stop.ts';

/** How many words a reader gets through in a minute. */
const A_MINUTE = 220;

const none = () => '';
const chapterTitleOf = (id: string) =>
  Option.match(chapterOf(id), { onNone: none, onSome: ({ title }) => title });

const spanOf = (id: string) =>
  Option.match(
    Option.flatMap(recordOf(id), (record) => record.span),
    { onNone: none, onSome: ({ start, end }) => `${momentOf(start)} to ${momentOf(end)}` },
  );

const titleOf = (id: string) => typeset(Option.getOrElse(partOf(id, 'title'), none));

const capital = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const nameOf = ({ name }: Fact): string => {
  if (name._tag === 'Label') return name.text;
  return Option.match(recordOf(name.record), {
    onNone: none,
    onSome: ({ who }) => shortName(who),
  });
};

const valueOf = ({ value }: Fact): string => {
  if (value._tag === 'References') return value.refs.join('; ');
  if (value._tag === 'Span') return capital(spanOf(value.record));
  return value.text;
};

const headingOf = ({ heading }: Section): string => {
  if (heading._tag === 'Title') return titleOf(heading.record);
  if (heading._tag === 'Chapter') return chapterTitleOf(heading.chapter);
  return heading.text;
};

const blockOf =
  (order: ReadonlyArray<string>) =>
  (block: Block): ReadonlyArray<Read> => {
    if (block._tag === 'Pull') return [{ _tag: 'Pull', note: order.indexOf(block.quotation) }];
    if (block._tag === 'Verse')
      return Option.toArray(verseOf(block)).map(({ ref, text }) => ({ _tag: 'Verse', ref, text }));
    return Option.toArray(readingOf(block)).map(({ runs, behind, refs }) => ({
      _tag: 'Passage',
      runs: runs.map(({ text, quotation }) => ({
        text,
        note: Option.map(quotation, (id) => order.indexOf(id)),
      })),
      behind: behind.map((id) => order.indexOf(id)),
      refs,
    }));
  };

const sectionsOf = (stop: Stop) => {
  const order = numbered(stop);
  return stop.sections.map((section) => ({
    id: section.id,
    heading: headingOf(section),
    blocks: section.blocks.flatMap(blockOf(order)),
  }));
};

const minutesOf = (stop: Stop): number => {
  const words = sectionsOf(stop)
    .flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) => {
        if (block._tag === 'Passage') return block.runs.map((run) => run.text);
        if (block._tag === 'Verse') return [block.text];
        return [];
      }),
    ])
    .join(' ')
    .split(/\s+/);
  return Math.max(1, Math.round(words.length / A_MINUTE));
};

const neighbourOf = (stop: Stop): Neighbour => ({
  id: stop.id,
  number: STOP_IDS.indexOf(stop.id) + 1,
  title: stop.title.text,
  line: Option.map(stop.opening, ({ line }) => line.text),
  minutes: minutesOf(stop),
});

const beside = (stop: Stop, by: number): Option.Option<Neighbour> =>
  Option.map(
    Option.flatMap(Arr.get(STOP_IDS, STOP_IDS.indexOf(stop.id) + by), (id) =>
      Arr.findFirst(stops, (each) => each.id === id),
    ),
    neighbourOf,
  );

/** What a stop is shared with: its opening, or its chapter's first line where it has none yet. */
const descriptionOf = (stop: Stop): string =>
  Option.match(stop.opening, {
    onNone: () =>
      Option.match(lineOf({ chapter: stop.chapter, line: 0 }), {
        onNone: none,
        onSome: ({ text }) => typeset(text),
      }),
    onSome: ({ standfirst }) => standfirst.map(({ text }) => text).join(' '),
  });

/** A stop with every pointer resolved, its quotations as `said` sets them. */
export const stopWordsOf = (stop: Stop, said: (quote: Quote) => Said): StopWords => {
  const firstMet = (id: string) =>
    Option.match(
      Arr.findFirst(stop.sections, (section) =>
        section.blocks.some((block) => quotationsOf(block).includes(id)),
      ),
      { onNone: none, onSome: (section) => section.id },
    );
  return {
    id: stop.id,
    number: STOP_IDS.indexOf(stop.id) + 1,
    of: STOP_IDS.length,
    title: stop.title.text,
    when: Option.map(
      Option.flatMap(chapterOf(stop.chapter), ({ at }) => Option.fromUndefinedOr(at)),
      ({ start }) => momentOf(start),
    ),
    minutes: minutesOf(stop),
    description: descriptionOf(stop),
    picture: Option.map(
      Option.liftPredicate(stop.picture, (picture) => picture._tag === 'Plate'),
      ({ plate, alt }) => ({ plate, alt }),
    ),
    headline: Option.match(stop.opening, {
      onNone: () => stop.title.text,
      onSome: ({ headline }) => headline.text,
    }),
    standfirst: Option.map(stop.opening, () => descriptionOf(stop)),
    facts: stop.facts.map((fact) => ({
      name: nameOf(fact),
      value: valueOf(fact),
      opens: fact.opens,
    })),
    sections: sectionsOf(stop),
    quotations: numbered(stop).flatMap((id) =>
      Option.toArray(quotationOf(id)).map((quote) => ({
        ...said(quote),
        id: quotationId(quote),
        section: firstMet(id),
      })),
    ),
    see: stop.see.map((id) => ({ id, title: titleOf(id) })),
    moved: Option.match(shippedOf(stop.id), { onNone: () => [], onSome: ({ moved }) => moved }),
    previous: beside(stop, -1),
    next: beside(stop, 1),
  };
};
