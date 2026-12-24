/* oxlint-disable effect/noGlobals, effect/noNodeBuiltinImport -- the check starts One 3's own dev server and reads it over loopback HTTP, and lists the app's route files and the server's bundle from disk. */

import { type Browser, chromium, type Locator, type Page, type Request } from '@playwright/test';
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

/** What the browser's console says of a request answered 404. */
const saysNotFound =
  'Failed to load resource: the server responded with a status of 404 (Not Found)';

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
    Bun.spawn(['sh', '-c', 'exec sh ../scripts/one3-bin.sh dev --port 0'], {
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

/** The requests each tab waits on, and when the last of them began or ended. */
const asking = new WeakMap<Page, { readonly open: Set<Request>; last: number }>();

const watchRequests = (page: Page) => {
  const asked = { open: new Set<Request>(), last: performance.now() };
  asking.set(page, asked);
  const ended = (request: Request) => {
    asked.open.delete(request);
    asked.last = performance.now();
  };
  page.on('request', (request) => {
    asked.open.add(request);
    asked.last = performance.now();
  });
  page.on('requestfinished', ended);
  page.on('requestfailed', ended);
};

/** Waits until the tab has waited on no request for 300 ms, so that leaving its page cuts none short: Playwright's `networkidle` settles once a document, before what a later page of it asks for. */
const quiet = (page: Page) =>
  Effect.sync(() => {
    const asked = asking.get(page);
    return asked?.open.size === 0 && performance.now() - asked.last > 300;
  }).pipe(
    Effect.repeat({ until: (still) => still, schedule: Schedule.spaced(50) }),
    Effect.timeout(8_000),
    Effect.mapError(() => `requests of ${page.url()} do not end`),
  );

/** Opens `route`'s page in a tab of its own, does `visit` in it, and tells what went wrong: what `visit` failed with, a page error, a request that failed, a complaint in the console. A page declared a 404 may answer its own document with one, and the browser say so. */
const faultsOf = (
  browser: Browser,
  origin: string,
  [route, { address, status }]: [string, Drawn],
  visit: (page: Page) => Effect.Effect<unknown, string>,
) =>
  Effect.gen(function* () {
    const page = yield* Effect.promise(() => browser.newPage());
    page.setDefaultTimeout(8_000);
    watchRequests(page);
    const faults = new Set<string>();
    const fault = (said: string) => void faults.add(`${route}: ${said}`);
    const own = (url: string) => status === 404 && url === origin + address;
    page.on('console', (said) => {
      const declared =
        own(said.location().url) && said.type() === 'error' && said.text() === saysNotFound;
      if (complaints.has(said.type()) && !declared)
        fault(`console ${said.type()} ${said.text().split('\n')[0]}`);
    });
    page.on('pageerror', (error) => fault(`page error ${error.message.split('\n')[0]}`));
    page.on('requestfailed', (request) => fault(`request failed ${moduleOf(request.url())}`));
    page.on('response', (response) => {
      const declared =
        own(response.url()) &&
        response.status() === status &&
        response.request().resourceType() === 'document';
      if (response.status() >= 400 && !declared)
        fault(`${response.status()} ${moduleOf(response.url())}`);
    });
    yield* visit(page).pipe(
      Effect.andThen(quiet(page)),
      Effect.catch((said) => Effect.sync(() => fault(said))),
    );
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

/** A page of another site, for the app's page to be opened over. */
const elsewhere = 'data:text/html,elsewhere';

/** Fails when the browser's own Back shows the page `Done` left. */
const neverBack = (page: Page, { address }: Drawn) =>
  Effect.gen(function* () {
    yield* quiet(page);
    yield* step(() => page.goBack());
    if (page.url().endsWith(address)) return yield* Effect.fail(`Back after Done shows ${address}`);
  });

/** The page opened by its address over another site's, nothing of the app under it: `Done` puts home in its place, at once or after the browser's Back and Forward. */
const doneAlone = (origin: string, drawn: Drawn) => (page: Page) =>
  Effect.gen(function* () {
    yield* step(() => page.goto(elsewhere));
    yield* opened(page, origin, drawn);
    yield* answers(pressed(doneOn(page)), home(page));
    yield* landedHome(page, origin);
    yield* neverBack(page, drawn);
    yield* step(() => page.goto(elsewhere));
    yield* opened(page, origin, drawn);
    yield* quiet(page);
    yield* step(() => page.goBack());
    yield* step(() => page.goForward());
    yield* quiet(page);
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

/** Opens `address` from the app's page shown, as its own links do. */
const pushes = (page: Page, { address }: Drawn) =>
  step(() => page.waitForFunction(`${router} !== undefined`)).pipe(
    Effect.andThen(step(() => page.evaluate(`${router}.push('${address}')`))),
    Effect.andThen(step(() => doneOn(page).waitFor({ timeout: 8_000 }))),
  );

/** The page opened over home scrolled down its list: `Done` goes back to home, the list where it was. */
const doneOverHome = (origin: string, drawn: Drawn) => (page: Page) =>
  Effect.gen(function* () {
    yield* opened(page, origin, drawnHome);
    yield* step(() => page.waitForFunction(`${router} !== undefined`));
    yield* step(() => home(page).hover());
    yield* step(() => page.mouse.wheel(0, 2_400));
    const before = yield* placeOf(farDown(page));
    yield* pushes(page, drawn);
    yield* answers(pressed(doneOn(page)), farDown(page));
    yield* landedHome(page, origin);
    const after = yield* placeOf(farDown(page));
    if (after !== before)
      return yield* Effect.fail(`home's list came back at ${after}, not ${before}`);
  });

const hymn = '/hymns/60';

const drawnHymn: Drawn = { ...drawn['hymns/[number].tsx'], address: hymn, words: '‹ Hymns' };

/** Waits for the hymn to be the page shown, whole. */
const showsHymn = (page: Page, origin: string, when: string) =>
  Effect.gen(function* () {
    yield* step(() => page.getByLabel('About this hymn').waitFor({ timeout: 8_000 })).pipe(
      Effect.mapError(() => `Done ${when} went to ${page.url()}`),
    );
    if (page.url() !== origin + hymn)
      return yield* Effect.fail(`Done ${when} went to ${page.url()}`);
    yield* quiet(page);
  });

/** Opens home, a hymn over it and the page over the hymn. */
const overHymn = (page: Page, origin: string, drawn: Drawn) =>
  opened(page, origin, drawnHome).pipe(
    Effect.andThen(step(() => page.waitForFunction(`${router} !== undefined`))),
    Effect.andThen(step(() => page.evaluate(`${router}.push('${hymn}')`))),
    Effect.andThen(showsHymn(page, origin, 'aside, the push')),
    Effect.andThen(pushes(page, drawn)),
    Effect.andThen(quiet(page)),
  );

const reloads = (page: Page) => step(() => page.reload()).pipe(Effect.andThen(quiet(page)));

/** Presses `Done` until the browser leaves the page, which must be to the hymn. */
const doneToHymn = (page: Page, origin: string, when: string) =>
  quiet(page).pipe(
    Effect.andThen(answers(pressed(doneOn(page)), page.getByLabel('About this hymn'))),
    Effect.mapError(() => `Done ${when} went to ${page.url()}`),
    Effect.andThen(showsHymn(page, origin, when)),
  );

/** The ways to a page over a hymn that is over home, from each of which `Done` goes back to the hymn and no further: pressed twice, the browser's Forward still shows the page. */
const overAHymn = [
  (origin: string, drawn: Drawn) => (page: Page) =>
    overHymn(page, origin, drawn).pipe(
      Effect.andThen(step(() => doneOn(page).dblclick())),
      Effect.andThen(showsHymn(page, origin, 'pressed twice')),
      Effect.andThen(step(() => page.goForward())),
      Effect.andThen(step(() => doneOn(page).waitFor({ timeout: 8_000 }))),
      Effect.mapError(() => `Done pressed twice went past the hymn: Forward shows ${page.url()}`),
      Effect.andThen(doneToHymn(page, origin, 'after Forward')),
    ),
  (origin: string, drawn: Drawn) => (page: Page) =>
    overHymn(page, origin, drawn).pipe(
      Effect.andThen(reloads(page)),
      Effect.andThen(doneToHymn(page, origin, 'after a reload')),
    ),
  (origin: string, drawn: Drawn) => (page: Page) =>
    overHymn(page, origin, drawn).pipe(
      Effect.andThen(reloads(page)),
      Effect.andThen(step(() => page.goBack())),
      Effect.andThen(showsHymn(page, origin, 'aside, Back')),
      Effect.andThen(step(() => page.goForward())),
      Effect.andThen(doneToHymn(page, origin, 'after a reload, Back and Forward')),
    ),
  (origin: string, drawn: Drawn) => (page: Page) =>
    opened(page, origin, drawnHymn).pipe(
      Effect.andThen(quiet(page)),
      Effect.andThen(opened(page, origin, drawn)),
      Effect.andThen(doneToHymn(page, origin, 'opened by address over the hymn')),
    ),
  (origin: string, drawn: Drawn) => (page: Page) =>
    step(() =>
      page.addInitScript("Object.defineProperty(window, 'navigation', { value: undefined })"),
    ).pipe(
      Effect.andThen(overHymn(page, origin, drawn)),
      Effect.andThen(reloads(page)),
      Effect.andThen(
        doneToHymn(page, origin, "after a reload in a browser with no list of the site's entries"),
      ),
    ),
];

/** What `typecheck:one3` says against the app, and nothing when it passes. */
const typeErrors = Effect.gen(function* () {
  const checking = Bun.spawn(['sh', '-c', 'exec bun run --silent typecheck:one3 2>&1'], {
    cwd: join(import.meta.dir, '..'),
    stdout: 'pipe',
  });
  const said = yield* Effect.promise(() => new Response(checking.stdout).text());
  const code = yield* Effect.promise(() => checking.exited);
  if (code === 0) return [];
  return [`typecheck:one3 exits ${code}`, ...said.trim().split('\n')];
});

it.scopedLive(
  'the One 3 dev server answers every page the app declares, each live and silent in the browser, each Done leading back or home, with one React',
  () =>
    Effect.gen(function* () {
      expect(Object.keys(drawn).toSorted()).toEqual(routes);
      expect(yield* typeErrors).toEqual([]);

      const before = new Set(serverBundles());
      const [server, browser] = yield* Effect.all([devServer, chrome]);
      const first = yield* Effect.promise(() => server.stdout.getReader().read());
      const origin = new TextDecoder().decode(first.value).trim().replace(/\/$/, '');
      const started = yield* get(origin).pipe(
        Effect.repeat({ while: ({ status }) => status === 503, schedule: Schedule.spaced(100) }),
      );
      expect({ 'the dev server starts answering': started.status }).toEqual({
        'the dev server starts answering': 200,
      });

      const pages = Object.entries<Drawn>(drawn);
      const faults = yield* Effect.forEach(
        [
          ...pages.map((each) => [each, pressedAlone] as const),
          ...pages
            .filter(([, { done }]) => done)
            .flatMap((each) =>
              [doneAlone, doneOverHome, ...overAHymn].map((visit) => [each, visit] as const),
            ),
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
