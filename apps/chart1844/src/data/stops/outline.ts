import { Option } from 'effect';

import type { Block, Fact, Picture, Section, Stop } from './stop.ts';

const blockSaid = (block: Block): string => {
  if (block._tag === 'Line')
    return `the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  if (block._tag === 'Paragraph')
    return `the record ${block.record}, its paragraph, with the first ${String(block.quotations)} of its quotations`;
  if (block._tag === 'Standing') return `the record ${block.record}, what became of it`;
  if (block._tag === 'Pull') return `set large, the quotation ${block.quotation}`;
  if (block._tag === 'Verse')
    return `the verse ${block.ref}, of the story’s chapter ${block.chapter}, its line ${String(block.line)}`;
  return `sentences of ours: ${String(block.sentences.length)}`;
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
 * every record, line, quotation and verse it points at, and every number it gives. Words of ours are
 * left out, and so is what no reader is shown: what a sentence rests on, and the lines told elsewhere.
 */
export const outlineOf = (stop: Stop): string =>
  [
    `- Head: the year of the story’s chapter ${stop.chapter}; ${openingSaid(stop.opening)}`,
    `- Picture: ${pictureSaid(stop.picture)}`,
    '- Facts',
    ...stop.facts.map((fact) => `  - ${factSaid(fact)}`),
    ...stop.sections.flatMap(({ id, heading, blocks }) => [
      `- Section ${id}, headed by ${headingSaid(heading)}`,
      ...blocks.map((block) => `  - ${blockSaid(block)}`),
    ]),
    '- See also',
    ...stop.see.map((record) => `  - the record ${record}`),
  ].join('\n');
