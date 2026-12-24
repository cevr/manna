/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport -- the check starts One 3's own dev server and reads it over loopback HTTP, and lists the app's route files and the server's bundle from disk. */

import { type Browser, chromium, type Locator, type Page } from '@playwright/test';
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

/** The page one route file draws: an address it answers, words of its own, whether it has a `Done`, and a press only its running code answers, the document staying. */
interface Drawn {
  readonly done?: true;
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
    done: true,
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
    done: true,
    address: '/about?hymn=1',
    status: 200,
    words: 'Sing Praise to God',
    live: follows('29, Sing Praise to God', (page) => page.getByLabel('About this hymn')),
  },
  'chord+spa.tsx': {
    done: true,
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

/** The console's lines a page may not write: errors, React's warnings among them, and warnings. */
const complaints = new Set(['error', 'warning']);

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

/** Opens `route`'s page in a tab of its own, does `visit` in it, and tells what went wrong: what `visit` failed with, a page error, a request that failed, a complaint in the console. The page's own `status` is no fault, nor is the browser's word of it. */
const faultsOf = (
  browser: Browser,
  origin: string,
  [route, { address }]: [string, Drawn],
  visit: (page: Page) => Effect.Effect<unknown, string>,
) =>
  Effect.gen(function* () {
    const page = yield* Effect.promise(() => browser.newPage());
    const faults = new Set<string>();
    const fault = (said: string) => void faults.add(`${route}: ${said}`);
    page.on('console', (said) => {
      if (complaints.has(said.type()) && said.location().url !== origin + address)
        fault(`console ${said.type()} ${said.text().split('\n')[0]}`);
    });
    page.on('pageerror', (error) => fault(`page error ${error.message.split('\n')[0]}`));
    page.on('requestfailed', (request) => fault(`request failed ${moduleOf(request.url())}`));
    page.on('response', (response) => {
      if (response.url() !== origin + address && response.status() >= 400)
        fault(`${response.status()} ${moduleOf(response.url())}`);
    });
    yield* visit(page).pipe(Effect.catch((said) => Effect.sync(() => fault(said))));
    return [...faults];
  });

/** Opens a page by its address and waits for its words. */
const opened = (page: Page, origin: string, { address, status, words }: Drawn) =>
  Effect.gen(function* () {
    const answer = yield* step(() => page.goto(origin + address));
    if (answer?.status() !== status) return yield* Effect.fail(`${answer?.status()} ${address}`);
    yield* step(() => page.getByText(words).first().waitFor({ timeout: 8_000 }));
  });

const doneOn = (page: Page) => page.getByRole('button', { name: 'Done', exact: true });

/** The page opened on its own and pressed. */
const pressedAlone = (origin: string, drawn: Drawn) => (page: Page) =>
  Effect.gen(function* () {
    yield* opened(page, origin, drawn);
    const dones = yield* step(() => doneOn(page).count());
    if (dones > 0 !== (drawn.done ?? false)) return yield* Effect.fail(`${dones} Done buttons`);
    yield* step(() => page.evaluate('globalThis.opened = true'));
    yield* drawn.live(page);
    if (!(yield* step(() => page.evaluate('globalThis.opened === true'))))
      return yield* Effect.fail('a press loaded a new document');
  });

const landedHome = (page: Page, origin: string) =>
  Effect.gen(function* () {
    if (page.url() !== `${origin}/`) return yield* Effect.fail(`Done went to ${page.url()}`);
  });

/** The page opened by its address, nothing under it: `Done` puts home in its place. */
const doneAlone = (origin: string, drawn: Drawn) => (page: Page) =>
  Effect.gen(function* () {
    yield* opened(page, origin, drawn);
    yield* answers(pressed(doneOn(page)), home(page));
    yield* landedHome(page, origin);
  });

/** One's own router as the running page holds it, read from React's tree: home links to no page that has a `Done`. Nothing until the browser has taken the page over. */
const router = `(() => {
  const link = document.querySelector('a');
  const key = Object.keys(link).find((name) => name.startsWith('__reactFiber'));
  for (let at = link[key]; at; at = at.return)
    if (at.memoizedProps?.value?.navigation?.push) return at.memoizedProps.value.navigation;
})()`;

/** A hymn far enough down home's list that only a scroll shows it. */
const farDown = (page: Page) => page.getByRole('link', { name: /^60, / });

/** Where a row stands once it stands still. */
const placeOf = (row: Locator) =>
  step(() => row.hover({ timeout: 8_000 })).pipe(
    Effect.andThen(step(() => row.boundingBox())),
    Effect.map((box) => box?.y),
  );

const drawnHome: Drawn = drawn['index.tsx'];

/** The page opened over home scrolled down its list: `Done` goes back to home, the list where it was, the page still ahead in the history; loaded again there, `Done` puts home in its place. */
const doneOverHome = (origin: string, drawn: Drawn) => (page: Page) =>
  Effect.gen(function* () {
    const shows = step(() => doneOn(page).waitFor({ timeout: 8_000 }));
    yield* opened(page, origin, drawnHome);
    yield* step(() => page.waitForFunction(`${router} !== undefined`));
    yield* step(() => home(page).hover());
    yield* step(() => page.mouse.wheel(0, 2_400));
    const before = yield* placeOf(farDown(page));
    yield* step(() => page.evaluate(`${router}.push('${drawn.address}')`));
    yield* shows;
    yield* answers(pressed(doneOn(page)), farDown(page));
    yield* landedHome(page, origin);
    const after = yield* placeOf(farDown(page));
    if (after !== before)
      return yield* Effect.fail(`home's list came back at ${after}, not ${before}`);
    yield* step(() => page.goForward());
    yield* shows;
    yield* step(() => page.reload());
    yield* shows;
    yield* answers(pressed(doneOn(page)), home(page));
    yield* landedHome(page, origin);
  });

it.scopedLive(
  'the One 3 dev server answers every page the app declares, each live and silent in the browser, each Done leading home, with one React',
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

      const pages = Object.entries<Drawn>(drawn);
      const faults = yield* Effect.forEach(
        [
          ...pages.map((each) => [each, pressedAlone] as const),
          ...pages
            .filter(([, { done }]) => done)
            .flatMap((each) => [[each, doneAlone] as const, [each, doneOverHome] as const]),
        ],
        ([each, visit]) => faultsOf(browser, origin, each, visit(origin, each[1])),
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
