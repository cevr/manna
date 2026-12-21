import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Data, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { FetchHttpClient, HttpClient } from 'effect/http';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { eclipseIn, eclipsePage, phaseIn, phasePage } from './sky-catalogue.ts';
import {
  computeEclipse,
  computeMoons,
  computeYears,
  phaseYears,
  wantedEclipses,
  yearAt,
} from './sky-compute.ts';

/** Why the sky could not be written. */
class SkyError extends Data.TaggedError('SkyError')<{ readonly message: string }> {}

/** A solar eclipse is greatest at a place at another time than on the globe, so only the lunar are set apart. */
const APART = { lunar: (apart: number) => ({ apart }), solar: () => ({}) };

const Rows = Schema.fromJsonString(Schema.Json);

/**
 * Writes `src/data/sky/computed.ts`: every eclipse, year of moons and single moon of `sky-compute.ts`, each beside
 * the row of NASA's catalogue fetched for it. Run: `bun scripts/sky-generate.ts`.
 */
const generate = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const client = (yield* HttpClient.HttpClient).pipe(HttpClient.filterStatusOk);
  const pages = [
    ...new Set([
      ...wantedEclipses.map(([kind, civil]) => eclipsePage(kind, civil.year)),
      ...phaseYears.map(phasePage),
    ]),
  ];
  const fetched = new Map(
    yield* Effect.forEach(pages, (page) =>
      Effect.gen(function* () {
        const response = yield* client.get(page);
        return [page, yield* response.text] as const;
      }),
    ),
  );
  const eclipses = yield* Effect.forEach(wantedEclipses, (wanted) => {
    const [kind, civil] = wanted;
    const { moment, row } = computeEclipse(wanted);
    const page = eclipsePage(kind, civil.year);
    return Option.match(eclipseIn(fetched.get(page) ?? '', page, kind, moment), {
      onNone: () => Effect.fail(new SkyError({ message: `${page} has no ${row.id}` })),
      onSome: ({ moment: listed, row: catalogue }) =>
        Effect.succeed({
          ...row,
          catalogue,
          ...APART[kind](Math.round(Math.abs(moment - listed) * 1440)),
        }),
    });
  });
  const beside = (phase: 'new' | 'full', moment: number) => {
    const year = yearAt(moment);
    return Option.getOrThrowWith(
      phaseIn(fetched.get(phasePage(year)) ?? '', phase, year, moment),
      () => new SkyError({ message: `no ${phase} moon near ${moment} in ${phasePage(year)}` }),
    );
  };
  const years = yield* Effect.sync(() => computeYears(beside));
  const moons = yield* Effect.sync(() => computeMoons(beside));
  const root = path.join(path.dirname(yield* path.fromFileUrl(new URL(import.meta.url))), '..');
  const file = path.join(root, 'src/data/sky/computed.ts');
  const list = (name: string, type: string, says: string, rows: Schema.Json) =>
    Effect.map(
      Schema.encodeEffect(Rows)(rows),
      (json) => `/** ${says} */\nexport const ${name}: ReadonlyArray<${type}> = ${json};\n`,
    );
  yield* fs.writeFileString(
    file,
    [
      "import type { Eclipse, LoneMoon, MoonYear } from './schema.ts';\n",
      yield* list(
        'eclipses',
        'Eclipse',
        'The eclipses the ancient sources and the pioneers appeal to, computed and by the catalogue. Written by `scripts/sky-generate.ts`.',
        eclipses,
      ),
      yield* list(
        'years',
        'MoonYear',
        'The spring moons of each year, and the seventh moons of 457 B.C. and 1844, as Jerusalem saw them. Written by `scripts/sky-generate.ts`.',
        years,
      ),
      yield* list(
        'moons',
        'LoneMoon',
        'The single moons a record appeals to. Written by `scripts/sky-generate.ts`.',
        moons,
      ),
    ].join('\n'),
  );
  yield* spawner.string(
    ChildProcess.make('bunx', ['oxfmt', file], { cwd: root, forceKillAfter: '5 seconds' }),
  );
  yield* Console.log(
    `wrote ${eclipses.length} eclipses, ${years.length} years and ${moons.length} moons`,
  );
});

generate.pipe(Effect.provide([BunServices.layer, FetchHttpClient.layer]), BunRuntime.runMain);
