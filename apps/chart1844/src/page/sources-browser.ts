import type { Option } from 'effect';

import { paragraphNamed, paragraphsOf, type Paragraph } from '../sources.ts';

const files: Record<string, string> = import.meta.glob('../../sources/corpus/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const byWork = new Map(
  Object.entries(files).map(
    ([path, text]) => [path.replace(/^.*\/|\.txt$/g, ''), paragraphsOf(text)] as const,
  ),
);

/** The committed paragraph a work's refcode names, as the page shows it at the source depth. */
export const sourceParagraph = (work: string, ref: string): Option.Option<Paragraph> =>
  paragraphNamed(byWork.get(work) ?? [], ref);

/** Where a paragraph is read on egwwritings.org. */
export const paragraphUrl = (paragraph: Paragraph) =>
  `https://egwwritings.org/read?panels=p${paragraph.id}`;
