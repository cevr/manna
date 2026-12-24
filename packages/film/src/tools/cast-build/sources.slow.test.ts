import * as BunFileSystem from '@effect/platform-bun/BunFileSystem';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Layer, Path } from 'effect';
import { FetchHttpClient, HttpClient } from 'effect/http';
import { ContentStore } from '../content-store.ts';
import { memoryLocks, text } from '../host/testing.ts';
import { castRoot } from './built.ts';
import { type Input, type Stage, buildGraph } from './graph.ts';
import { FILMS, RENDER_PAGE, serve } from '../../../../../apps/animations/server.ts';
import { UndeclaredImport } from './imports.ts';
import { cutterSources, filmCastSources, pageSources, stageSources } from './sources.ts';

/** The files among inputs, by path. */
const pathsOf = (inputs: ReadonlyArray<Input>) =>
  inputs.flatMap((i) => {
    if (i._tag === 'File') return [i.path];
    return [];
  });

const local = Layer.mergeAll(BunFileSystem.layer, Path.layer);

// oxlint-disable-next-line effect/noAsyncFunction -- built once as the file loads, so no case's time limit holds its cost
const SOURCES = await Effect.runPromise(stageSources.pipe(Effect.provide(local)));

// oxlint-disable-next-line effect/noAsyncFunction -- built once as the file loads, so no case's time limit holds its cost
const PAGE = await Effect.runPromise(pageSources(RENDER_PAGE).pipe(Effect.provide(local)));

/** A stage kind's source files, as `stageSources` makes them its inputs. */
const sourceFiles = (kind: keyof typeof SOURCES) => Effect.succeed(pathsOf(SOURCES[kind]));
const ends = (files: ReadonlyArray<string>) => files.map((f) => f.split('/src/').at(-1));
const UNMATTE = new URL('../../core/unmatte.ts', import.meta.url).pathname;
/** A file of the render page's, by its path from the framework's `src`. */
const player = (file: string) => new URL(`../../player/${file}`, import.meta.url).pathname;

describe('stage sources', () => {
  it.effect('every stage kind runs files of this repo, none of node_modules, each on disk', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      for (const kind of ['parts', 'cut', 'fit', 'renders', 'eval', 'chain'] as const) {
        const files = yield* sourceFiles(kind);
        expect({ kind, some: files.length > 0 }).toEqual({ kind, some: true });
        const outside = files.filter((f) => f.includes('/node_modules/'));
        expect({ kind, outside }).toEqual({ kind, outside: [] });
        const missing = [];
        for (const file of files) if (!(yield* fs.exists(file))) missing.push(file);
        expect({ kind, missing }).toEqual({ kind, missing: [] });
      }
    }).pipe(Effect.provide(local)),
  );

  it.effect('renders run the sampler, the puppet and its unmatte; the clip eval its chain', () =>
    Effect.gen(function* () {
      expect(ends(yield* sourceFiles('renders'))).toEqual(
        expect.arrayContaining([
          'core/pose-sample.ts',
          'core/puppet.ts',
          'core/unmatte.ts',
          'tools/cast-build/renders.ts',
        ]),
      );
      expect(ends(yield* sourceFiles('chain'))).toEqual(
        expect.arrayContaining([
          'tools/cast-build/chain.ts',
          'tools/cast-build/chain-fit.ts',
          'core/pose-fit.ts',
        ]),
      );
      expect(ends(yield* sourceFiles('fit'))).toEqual(
        expect.arrayContaining(['tools/cast-render.ts', 'core/fit-rows.ts', 'core/unmatte.ts']),
      );
    }).pipe(Effect.provide(local)),
  );

  it.effect('a change to core/unmatte.ts stales a warm renders stage, no version bumped', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const cache = yield* fs.makeTempDirectoryScoped({ prefix: 'cast-sources-' });
      const sources = SOURCES;
      const stages: ReadonlyArray<Stage<never>> = [
        {
          id: 'renders:front@m',
          inputs: sources.renders,
          version: '1',
          run: () => Effect.succeed(text('shard')),
        },
      ];
      const options = { root: castRoot, cache, plan: false, touch: [], spend: new Set<never>() };
      const warm = yield* buildGraph(stages, options);
      expect(warm.stages.map((s) => s.state)).toEqual(['ran']);
      const again = yield* buildGraph(stages, { ...options, plan: true });
      expect(again.stages.map((s) => s.state)).toEqual(['cached']);
      const touched = yield* buildGraph(stages, { ...options, plan: true, touch: [UNMATTE] });
      expect(touched.stages.map((s) => s.state)).toEqual(['stale']);
    }).pipe(
      Effect.scoped,
      Effect.provide(ContentStore.layer.pipe(Layer.provideMerge([local, memoryLocks]))),
    ),
  );

  it.effect('the fit’s page is the one the app’s preview server answers at `/`', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const server = yield* Effect.acquireRelease(
        Effect.sync(() =>
          serve(0, FILMS, { dir: '/nonexistent/footage', out: '/nonexistent/footage' }),
        ),
        (running) => Effect.promise(() => running.stop(true)),
      );
      const served = yield* HttpClient.get(server.url).pipe(
        Effect.flatMap((response) => response.text),
        Effect.orDie,
      );
      const bare = (html: string) =>
        html
          .replace(/<script\b[^>]*>\s*<\/script>|<link\b[^>]*>/g, '')
          .replace(/\s+/g, ' ')
          .trim();
      expect(bare(served)).toBe(bare(yield* fs.readFileString(RENDER_PAGE)));
      expect(served).toMatch(/<script\b[^>]*\bsrc="\/chunk-/);
      expect(ends(pathsOf(PAGE))).toEqual(
        expect.arrayContaining([
          'main.ts',
          'player/cast.ts',
          'player/render.ts',
          'player/still.ts',
          'player/dom.ts',
        ]),
      );
    }).pipe(Effect.scoped, Effect.provide([local, FetchHttpClient.layer])),
  );

  it.effect('a change to the page or the film’s cast module stales a warm fit stage', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const cache = yield* fs.makeTempDirectoryScoped({ prefix: 'cast-sources-' });
      const sources = SOURCES;
      const film = new URL('../../../../../apps/animations/src/films/in-its-order', import.meta.url)
        .pathname;
      const stages: ReadonlyArray<Stage<never>> = [
        {
          id: 'fit:front@m',
          inputs: [...sources.fit, ...PAGE, ...(yield* filmCastSources(film))],
          version: '1',
          run: () => Effect.succeed(text('rows')),
        },
      ];
      const options = { root: castRoot, cache, plan: false, touch: [], spend: new Set<never>() };
      expect((yield* buildGraph(stages, options)).stages.map((s) => s.state)).toEqual(['ran']);
      const stateAfter = (touch: ReadonlyArray<string>) =>
        Effect.map(buildGraph(stages, { ...options, plan: true, touch }), (r) =>
          r.stages.map((s) => s.state),
        );
      expect(yield* stateAfter([])).toEqual(['cached']);
      expect(pathsOf(stages.flatMap((s) => s.inputs))).toEqual(
        expect.arrayContaining([
          ...['cast.ts', 'render.ts', 'still.ts', 'dom.ts'].map(player),
          RENDER_PAGE,
        ]),
      );
      for (const file of [RENDER_PAGE, player('cast.ts'), `${film}/rigs/cast.ts`])
        expect({ file, states: yield* stateAfter([file]) }).toEqual({ file, states: ['stale'] });
    }).pipe(
      Effect.scoped,
      Effect.provide(ContentStore.layer.pipe(Layer.provideMerge([local, memoryLocks]))),
    ),
  );

  it.effect(
    'own cutters run the tools barrel and its film-module loader; their own variable import fails',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const cutout = new URL(
          '../../../../../apps/animations/src/library/cast/filler-bases/cutout/',
          import.meta.url,
        ).pathname;
        const files = pathsOf(
          yield* cutterSources([`${cutout}sheets-cut.ts`, `${cutout}parts-cut.ts`]),
        );
        expect(ends(files.filter((f) => /film-repo\.ts$|png\.ts$|poses\.png$/.test(f)))).toEqual([
          'library/cast/filler-bases/cast-sheet/kept/poses.png',
          'tools/film-repo.ts',
          'tools/png.ts',
        ]);
        const dir = yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'cutter-' }));
        const cutter = `${dir}/cut.ts`;
        yield* fs.writeFileString(
          cutter,
          'export const load = (n: string) => import(`./x/${n}.ts`);',
        );
        expect(yield* Effect.flip(cutterSources([cutter]))).toEqual(
          UndeclaredImport.make({ file: cutter, argument: '`./x/${n}.ts`' }),
        );
      }).pipe(Effect.scoped, Effect.provide(local)),
  );
});
