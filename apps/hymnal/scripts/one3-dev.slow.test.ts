/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport -- the check starts One 3's own dev server and reads it over loopback HTTP, and lists the app's route files and the server's bundle from disk. */

import { Effect, Schedule } from 'effect';
import { expect, it } from 'effect-bun-test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const app = join(import.meta.dir, '../app-one3');

const pinned: string = JSON.parse(readFileSync(join(import.meta.dir, '../package.json'), 'utf8'))
  .dependencies.react;

/** The address of each page `app-one3/routes` declares, a hymn's number filled in. */
const pages = [...new Bun.Glob('**/*.tsx').scanSync({ cwd: join(app, 'routes') })]
  .filter((file) => !/(^|\/)[_+]/.test(file))
  .map(
    (file) =>
      `/${file
        .replace(/(\+\w+)?\.tsx$/, '')
        .replace(/(^|\/)index$/, '')
        .replace('[number]', '1')}`,
  )
  .toSorted();

/** The server bundles under the app's `.one`, one folder for each dev server run. */
const serverBundles = () => [
  ...new Bun.Glob('dev-ssr-*/*.mjs').scanSync({ cwd: join(app, '.one'), absolute: true }),
];

/** The version of every copy of React and React DOM bundled in `code`. */
const reactsIn = (code: string) => [
  ...new Set([...code.matchAll(/exports\.version = "([^"]+)"/g)].map(([, version]) => version)),
];

const devServer = Effect.acquireRelease(
  Effect.sync(() =>
    Bun.spawn(['sh', '-c', 'exec "$HOME/.local/bin/one" dev --port 0'], {
      cwd: app,
      stdout: 'pipe',
      stderr: 'ignore',
    }),
  ),
  (server) =>
    Effect.promise(() => {
      server.kill();
      return server.exited;
    }),
);

const get = (url: string) =>
  Effect.gen(function* () {
    const response = yield* Effect.promise(() => fetch(url));
    return { status: response.status, body: yield* Effect.promise(() => response.text()) };
  });

it.scopedLive(
  'the One 3 dev server answers every page the app declares, with one React',
  () =>
    Effect.gen(function* () {
      const before = new Set(serverBundles());
      const server = yield* devServer;
      const first = yield* Effect.promise(() => server.stdout.getReader().read());
      const origin = new TextDecoder().decode(first.value).trim().replace(/\/$/, '');
      yield* get(origin).pipe(
        Effect.repeat({ while: ({ status }) => status === 503, schedule: Schedule.spaced(100) }),
      );

      const answers = yield* Effect.forEach(pages, (page) =>
        Effect.map(get(origin + page), ({ status, body }) => ({ page, status, body })),
      );
      expect(answers.map(({ page, status }) => `${page} ${status}`)).toEqual(
        pages.map((page) => `${page} 200`),
      );
      expect(answers.find(({ page }) => page === '/')?.body).toContain('href="/hymns/1"');

      const bundle = serverBundles().filter((file) => !before.has(file));
      expect(reactsIn(bundle.map((file) => readFileSync(file, 'utf8')).join('\n'))).toEqual([
        pinned,
      ]);
      expect(reactsIn((yield* get(`${origin}/__one/client.js`)).body)).toEqual([pinned]);
    }),
  30_000,
);
