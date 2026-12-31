import { Effect } from 'effect';

import { CHAPTERS, contentWith } from './fixtures.ts';
import { compileGarden } from './garden.ts';

/** What the site compiles to with one record's words changed: what it refuses with, or its files. */
export const compiledWith = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileGarden(contentWith(file, change), CHAPTERS).pipe(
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
