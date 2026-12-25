import { Array as Arr, Option } from 'effect';

import { quotationOf } from './find.ts';
import { quotationsOf, readingOf } from './read.ts';
import type { Block, Fact, Picture, Section, Stop } from './stop.ts';

const sourceSaid = (id: string): string =>
  Option.match(quotationOf(id), {
    onNone: () => `no quotation ${id}`,
    onSome: ({ by, ref }) => `${by}, ${ref} (${id})`,
  });

const blockSaid = (block: Block): string => {
  if (block._tag === 'Line')
    return `the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  if (block._tag === 'Paragraph') return `the record ${block.record}, its paragraph`;
  if (block._tag === 'Standing') return `the record ${block.record}, what became of it`;
  if (block._tag === 'Pull') return `a quotation set large: ${sourceSaid(block.quotation)}`;
  if (block._tag === 'Verse')
    return `the verse ${block.ref}, of the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  return `sentences of ours: ${String(block.sentences.length)}`;
};

/** A block, the verses named under it, and each quotation a reader is shown for it, in the order it is numbered. */
const blockRows = (block: Block): ReadonlyArray<string> => {
  if (block._tag === 'Pull') return [`  - ${blockSaid(block)}`];
  const sources = quotationsOf(block);
  const count = Arr.match(sources, {
    onEmpty: () => [],
    onNonEmpty: ({ length }) => [
      `with ${String(length)} ${{ true: 'source', false: 'sources' }[`${length === 1}`]}`,
    ],
  });
  const verses = Option.toArray(readingOf(block))
    .filter(({ refs }) => refs.length > 0)
    .map(({ refs }) => `naming ${refs.join('; ')}`);
  return [
    `  - ${[blockSaid(block), ...verses, ...count].join(', ')}`,
    ...sources.map((id) => `    - ${sourceSaid(id)}`),
  ];
};

const headingSaid = (heading: Section['heading']): string => {
  if (heading._tag === 'Title') return `the title of the record ${heading.record}`;
  if (heading._tag === 'Chapter') return `the title of the story’s chapter ${heading.chapter}`;
  return 'words of ours';
};

const nameSaid = (name: Fact['name']): string => {
  if (name._tag === 'Reckoner') return `who reckoned ${name.record}`;
  return 'a name of ours';
};

const valueSaid = (value: Fact['value']): string => {
  if (value._tag === 'Span') return `the years of ${value.record}`;
  if (value._tag === 'References') return `verses of ${value.record}, ${value.refs.join('; ')}`;
  return 'words of ours';
};

const factSaid = ({ name, value, opens }: Fact): string =>
  [
    `${nameSaid(name)}: ${valueSaid(value)}`,
    ...Option.toArray(opens).map((record) => `opens ${record} on the chart`),
  ].join('; ');

const pictureSaid = (picture: Picture): string => {
  if (picture._tag === 'Wanted') return 'none yet';
  return `the plate ${picture.plate}`;
};

const openingSaid = (opening: Stop['opening']): string =>
  Option.match(opening, {
    onNone: () => 'its title alone',
    onSome: ({ standfirst }) =>
      `its headline, and sentences under it: ${String(standfirst.length)}`,
  });

/**
 * What a stop shows, in the order it is read, as a list the owner can read: each block by its kind,
 * every record, line and verse it points at, and every quotation a reader is shown for it, those a
 * phrase is from among them, by writer, reference and id. Words of ours are left out, and so is what no reader is shown: what a sentence rests on, and the lines told elsewhere.
 */
export const outlineOf = (stop: Stop): string =>
  [
    `- Head: the year of the story’s chapter ${stop.chapter}; ${openingSaid(stop.opening)}`,
    `- Picture: ${pictureSaid(stop.picture)}`,
    '- Facts',
    ...stop.facts.map((fact) => `  - ${factSaid(fact)}`),
    ...stop.sections.flatMap(({ id, heading, blocks }) => [
      `- Section ${id}, headed by ${headingSaid(heading)}`,
      ...blocks.flatMap(blockRows),
    ]),
    '- See also',
    ...stop.see.map((record) => `  - the record ${record}`),
  ].join('\n');
