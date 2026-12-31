import { Effect } from 'effect';

import type { SiteFile } from '../content/schema.ts';
import { CHAPTERS, content } from './fixtures.ts';
import { compileGarden } from './garden.ts';

/** The garden the committed content compiles to, over the chapters the unit tests read. */
export const site = Effect.runSync(compileGarden(content, CHAPTERS));
const files = [...site.files.values()];

export const ofTag = <K extends SiteFile['_tag']>(tag: K) =>
  files.filter((file): file is Extract<SiteFile, { readonly _tag: K }> => file._tag === tag);
export const lessons = ofTag('ReadLesson');
export const chapters = ofTag('ReadChapter');
