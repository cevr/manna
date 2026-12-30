import { Effect } from 'effect';

import type { SiteFile } from '../content/schema.ts';
import { CHAPTERS, content, textOf } from './fixtures.ts';
import { compileGarden } from './garden.ts';

/** The garden the committed content compiles to, over the chapters the unit tests read. */
export const site = Effect.runSync(compileGarden(content, CHAPTERS));
const files = [...site.files.values()];

export const ofTag = <K extends SiteFile['_tag']>(tag: K) =>
  files.filter((file): file is Extract<SiteFile, { readonly _tag: K }> => file._tag === tag);
export const lessons = ofTag('ReadLesson');
export const chapters = ofTag('ReadChapter');

/** What the site compiles to with one record's words changed: what it refuses with, or its files. */
export const compiledWith = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileGarden(new Map([...content, [file, change(textOf(file))]]), CHAPTERS).pipe(
      Effect.match({
        onFailure: (problem) => ({ refusal: problem.message, files: [], years: [] }),
        onSuccess: (garden) => ({
          refusal: '',
          files: [...garden.files.values()],
          years: [garden.front.years],
        }),
      }),
    ),
  );
/** What the garden is refused with, one record’s words changed; empty where it is not. */
export const refusalOf = (file: string, change: (text: string) => string) =>
  compiledWith(file, change).refusal;
