/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport -- the check starts One 3's own dev server and reads it over loopback HTTP, and lists the app's route files and the server's bundle from disk. */

import { chromium, type Locator, type Page } from '@playwright/test';
import { Effect, Schedule } from 'effect';
import { expect, it } from 'effect-bun-test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { chordHref } from '../app-one3/chords/href';

const app = join(import.meta.dir, '../app-one3');

const pinned: string = JSON.parse(readFileSync(join(import.meta.dir, '../package.json'), 'utf8'))
  .dependencies.react;

/** The route files `app-one3/routes` declares a page in: each but the layouts. */
const routes = [...new Bun.Glob('**/*.tsx').scanSync({ cwd: join(app, 'routes') })]
  .filter((file) => !/(^|\/)_/.test(file))
  .toSorted();

/** A step of the browser's, failing with the first line of what it said. */
const step = <A>(doing: () => Promise<A>) =>
  Effect.tryPromise({ try: doing, catch: (error) => `${String(error).split('\n')[0]}` });

/** Does `press` until `answer` shows: a press on a page the browser has not taken over yet is lost. */
const answers = (press: () => Promise<unknown>, answer: Locator) =>
  step(press).pipe(
    Effect.ignore,
    Effect.andThen(step(() => answer.waitFor({ timeout: 1_000 }))),
    Effect.retry({ times: 5 }),
    Effect.mapError(() => `no press shows ${String(answer)}`),
  );

const pressed = (control: Locator) => () => control.click({ timeout: 1_000 });

const follows = (link: string, answer: (page: Page) => Locator) => (page: Page) =>
  answers(pressed(page.getByRole('link', { name: link })), answer(page));

const chooses = (option: string) => (page: Page) =>
  answers(
    pressed(page.getByRole('radio', { name: option, checked: false })),
    page.getByRole('radio', { name: option, checked: true }),
  );

const home = (page: Page) => page.getByRole('link', { name: /^2, / });

/** The page one route file draws: an address it answers, words of its own, and a press only its running code answers, the document staying. */
interface Drawn {
  readonly address: string;
  readonly status: number;
  readonly words: string;
  readonly live: (page: Page) => Effect.Effect<void, string>;
}

const drawn = {
  'index.tsx': {
    address: '/',
    status: 200,
    words: 'All Creatures of Our God and King',
    live: follows('1, Praise to the Lord', (page) => page.getByLabel('About this hymn')),
  },
  'hymns/[number].tsx': {
    address: '/hymns/1',
    status: 200,
    words: 'Adoration and Praise',
    live: (page) =>
      answers(
        pressed(page.getByLabel('About this hymn')),
        page.getByText('More like this', { exact: true }),
      ),
  },
  'recent.tsx': {
    address: '/recent',
    status: 200,
    words: 'The hymns you open show here.',
    live: follows('‹ Hymns', home),
  },
  'settings.tsx': { address: '/settings', status: 200, words: 'Appearance', live: chooses('Dark') },
  'tuner.tsx': {
    address: '/tuner',
    status: 200,
    words: 'Auto',
    live: (page) =>
      answers(
        pressed(page.getByTestId(/^tuner-string-/).first()),
        page.getByRole('switch', { name: 'Auto', checked: false }),
      ),
  },
  'player+spa.tsx': {
    address: '/player',
    status: 200,
    words: 'No hymn is playing.',
    live: chooses('Serif'),
  },
  'about+spa.tsx': {
    address: '/about?hymn=1',
    status: 200,
    words: 'Sing Praise to God',
    live: follows('29, Sing Praise to God', (page) => page.getByLabel('About this hymn')),
  },
  'chord+spa.tsx': {
    address: chordHref([{ root: 0, quality: '' }], { tonic: 'Db', minor: false }),
    status: 200,
    words: 'Db',
    live: follows('‹ Hymns', home),
  },
  '+not-found.tsx': {
    address: '/no-such-page',
    status: 404,
    words: '404 Not Found',
    live: (page) =>
      answers(
        () =>
          page.evaluate(
            "history.replaceState({}, '', '/recent'); dispatchEvent(new PopStateEvent('popstate'))",
          ),
        page.getByText('The hymns you open show here.'),
      ),
  },
} satisfies Readonly<Record<string, Drawn>>;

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

const chrome = Effect.acquireRelease(
  Effect.promise(() => chromium.launch()),
  (browser) => Effect.promise(() => browser.close()),
);

const get = (url: string) =>
  Effect.gen(function* () {
    const response = yield* Effect.promise(() => fetch(url));
    return { status: response.status, body: yield* Effect.promise(() => response.text()) };
  });

/** The module a request of the dev server's asks for by its `id`, else the path it names. */
const moduleOf = (url: string) => {
  const { pathname, searchParams } = new URL(url);
  return (searchParams.get('id') ?? pathname).replace(app, '');
};

/** What is wrong with `route`'s page, opened on its own and pressed. */
const faultsOf = (
  page: Page,
  origin: string,
  [route, { address, status, words, live }]: [string, Drawn],
) =>
  Effect.gen(function* () {
    const faults = new Set<string>();
    const fault = (said: string) => void faults.add(`${route}: ${said}`);
    page.on('pageerror', (error) => fault(`page error ${error.message.split('\n')[0]}`));
    page.on('requestfailed', (request) => fault(`request failed ${moduleOf(request.url())}`));
    page.on('response', (response) => {
      if (response.url() !== origin + address && response.status() >= 400)
        fault(`${response.status()} ${moduleOf(response.url())}`);
    });
    yield* Effect.gen(function* () {
      const answer = yield* step(() => page.goto(origin + address));
      if (answer?.status() !== status) fault(`${answer?.status()} ${address}`);
      yield* step(() => page.getByText(words).first().waitFor({ timeout: 8_000 }));
      yield* step(() => page.evaluate('globalThis.opened = true'));
      yield* live(page);
      if (!(yield* step(() => page.evaluate('globalThis.opened === true'))))
        return yield* Effect.fail('a press loaded a new document');
    }).pipe(Effect.catch((said) => Effect.sync(() => fault(said))));
    return [...faults];
  });

it.scopedLive(
  'the One 3 dev server answers every page the app declares, each live in the browser, with one React',
  () =>
    Effect.gen(function* () {
      expect(Object.keys(drawn).toSorted()).toEqual(routes);

      const before = new Set(serverBundles());
      const [server, browser] = yield* Effect.all([devServer, chrome]);
      const first = yield* Effect.promise(() => server.stdout.getReader().read());
      const origin = new TextDecoder().decode(first.value).trim().replace(/\/$/, '');
      yield* get(origin).pipe(
        Effect.repeat({ while: ({ status }) => status === 503, schedule: Schedule.spaced(100) }),
      );

      const faults = yield* Effect.forEach(
        Object.entries(drawn),
        (each) =>
          Effect.flatMap(
            Effect.promise(() => browser.newPage()),
            (page) => faultsOf(page, origin, each),
          ),
        { concurrency: routes.length },
      );
      expect(faults.flat()).toEqual([]);

      expect((yield* get(origin)).body).toContain('href="/hymns/1"');
      const bundle = serverBundles().filter((file) => !before.has(file));
      expect(reactsIn(bundle.map((file) => readFileSync(file, 'utf8')).join('\n'))).toEqual([
        pinned,
      ]);
      expect(reactsIn((yield* get(`${origin}/__one/client.js`)).body)).toEqual([pinned]);
    }),
  30_000,
);
