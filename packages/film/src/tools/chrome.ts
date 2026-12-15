import type { BrowserContext, CDPSession, Page } from 'playwright-core';
import {
  Boolean as Bool,
  Config,
  Deferred,
  Effect,
  type FileSystem,
  Match,
  Option,
  type Path,
  Schema,
  type Scope,
  Semaphore,
} from 'effect';
import { drawsOnGpu } from './chrome-gpu.ts';
import {
  type Held,
  type Launch,
  launchOptions,
  spawnedDuring,
  startedChrome,
} from './chrome-launch.ts';
import { leased, makeLease } from './chrome-lease.ts';
import {
  PROFILE_ROOT,
  endChrome,
  holdChrome,
  profileFolder,
  releaseChrome,
} from './chrome-profile.ts';
import { BrowserFailed, BrowserMissing } from './errors.ts';

/**
 * The flags every Chrome runs headless and quiet with: no first-run or default-browser prompt,
 * no extensions or background networking, no throttling of a page that is
 * hidden (a headless page always is), no rate limit on protocol calls, and
 * no startup window (each view is a window of its own).
 */
const HEADLESS = ['--headless', '--no-first-run', '--no-default-browser-check'];
const QUIET = [
  '--disable-extensions',
  '--disable-background-networking',
  '--disable-background-timer-throttling',
  '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding',
  '--disable-ipc-flooding-protection',
  '--no-startup-window',
];

/**
 * The two flags that keep a Chrome silent. `--mute-audio` mutes its pages;
 * `--disable-audio-output` plays what they would play to a fake device, so
 * Chrome never opens the host's output at all (muted alone, it still held
 * it, playing silence). A page's audio still runs: its `AudioContext` keeps
 * time on the fake device's clock as on a real one, decodes and processes,
 * and a microphone is heard. `--disable-component-update` keeps Chrome from
 * downloading its components (about 130 MB) into every new profile.
 */
const SILENT = ['--mute-audio', '--disable-audio-output', '--disable-component-update'];

/**
 * The flags that keep Chrome out of the host's keychain: a mock keychain and
 * a plain password store. On macOS a Chrome run with `HOME` moved (a sandboxed
 * agent's scratch home) finds no login keychain there, and without these the
 * system asks the owner for one ("A keychain cannot be found").
 */
const KEYCHAIN = ['--use-mock-keychain', '--password-store=basic'];

/** The switches the launcher owns by exact key: a caller's own profile or keychain switch is dropped. */
const OWNED_KEYS = ['user-data-dir', 'use-mock-keychain', 'password-store'];

/** The family of switches the launcher owns by key prefix: a caller's own debugging transport is dropped. */
const OWNED_FAMILY = 'remote-debugging-';

/** The ASCII whitespace Chromium trims from each argument's ends on POSIX (`TrimWhitespaceASCII`). */
const ASCII_ENDS = /^[\t\n\v\f\r ]+|[\t\n\v\f\r ]+$/g;

/**
 * The switch key Chromium reads from `flag` on POSIX (`CommandLine`'s
 * parser): its ends trimmed of ASCII whitespace, then `--` or `-`, then the
 * key up to the first `=`. A flag that is only a prefix, or no switch at all,
 * has none.
 */
const switchKey = (flag: string): Option.Option<string> => {
  const arg = flag.replace(ASCII_ENDS, '');
  return Option.flatMap(
    Option.fromUndefinedOr(['--', '-'].find((prefix) => arg.startsWith(prefix))),
    (prefix) => {
      const rest = arg.slice(prefix.length);
      const key = rest.split('=')[0] ?? '';
      return Option.liftPredicate(key, () => rest.length > 0 && key.length > 0);
    },
  );
};

/** Whether Chromium would read `flag` as a switch the launcher owns. */
const ownedByLauncher = (flag: string) =>
  Option.exists(switchKey(flag), (key) => OWNED_KEYS.includes(key) || key.startsWith(OWNED_FAMILY));

/**
 * Chrome's whole command line on `platform` for a caller's `requested`
 * flags, in `profile`: the headless and quiet lists in their order, `--disable-gpu` unless
 * the caller asks for the GPU on macOS (`drawsOnGpu`), the silent flags,
 * the keychain flags, then the caller's own in their order (Chrome takes the last of a repeated
 * switch), less any profile, debugging or keychain switch of theirs in any
 * spelling Chromium reads as the same switch (`switchKey`).
 */
export const chromeFlags = (
  platform: string,
  requested: ReadonlyArray<string>,
  profile: string,
): ReadonlyArray<string> => [
  `--user-data-dir=${profile}`,
  '--remote-debugging-pipe',
  ...HEADLESS,
  ...Bool.match(drawsOnGpu(platform, requested), {
    onTrue: () => [],
    onFalse: () => ['--disable-gpu'],
  }),
  ...QUIET,
  ...SILENT,
  ...KEYCHAIN,
  ...requested.filter((flag) => !ownedByLauncher(flag)),
];

/** A view's viewport, and where the page's `console.*` calls go (dropped when not given). */
interface ViewOptions {
  readonly width: number;
  readonly height: number;
  readonly console?: (type: string, ...args: ReadonlyArray<unknown>) => void;
}

/**
 * A tab of this process's Chrome, in a window of its own, driven over its
 * own protocol session. Its events are the page's protocol events by
 * method name (`Runtime.exceptionThrown`, `Fetch.requestPaused`, …), each a
 * `MessageEvent` whose `data` is the event's params.
 */
export interface View extends EventTarget {
  /** Load `url`; resolves on the page's load event. */
  readonly navigate: (url: string) => Promise<void>;
  /** Run `script` as an expression (awaited) in the page; its value as JSON, or the error it threw. */
  readonly evaluate: <A = unknown>(script: string) => Promise<A>;
  /** Send `method` with `params` on the page's session: the protocol's answer. */
  readonly cdp: <A = unknown>(method: string, params?: Params) => Promise<A>;
  /** Load the page again; resolves on its load event. */
  readonly reload: () => Promise<void>;
  /** Size the page's viewport to `width` × `height` CSS pixels at one device pixel each. */
  readonly resize: (width: number, height: number) => Promise<void>;
  /** Close the tab; what was in flight on it fails. */
  readonly close: () => void;
}

/** A protocol call's params: a JSON object. */
type Params = Schema.JsonObject;

/** What hears a protocol event: its params. */
type Listener = (params: Params) => void;

/** A protocol session as this file sends on it and hears: any method or event by name. */
interface Wire {
  send(method: string, params?: Params): Promise<unknown>;
  on(event: string, listener: Listener): unknown;
  once(event: string, listener: Listener): unknown;
  off(event: string, listener: Listener): unknown;
}

/** `session` as a `Wire`. */
const wireOf = (session: CDPSession): Wire => session;

/** A Chrome that runs: Playwright's context over its profile. */
interface Running {
  readonly context: BrowserContext;
  /**
   * Whether it still runs, as far as this process has seen: its pipe open.
   * The pipe is read as closed only some time after Chrome is gone, so a
   * dead Chrome can still pass (`viewOf` then opens again).
   */
  readonly runs: () => boolean;
  /** The lease's generation it was launched in (`chromeLease`). */
  readonly generation: number;
}

/** How this process's Chrome is launched, once its first view opened. */
let launched: Option.Option<Launch> = Option.none();

/** This process's Chrome while it runs. */
let running: Option.Option<Running> = Option.none();

/** One view opens at a time, so views asked for at once wait for the one that launches Chrome. */
const opening = Semaphore.makeUnsafe(1);

/** Chrome's process and its pipes, the handles that keep this process alive while they are referenced. */
let handles: ReadonlyArray<Held> = [];

/** How many calls into Chrome are waiting on an answer. */
let waiting = 0;

/**
 * Chrome holds this process open only while a call into it waits on an
 * answer: an idle Chrome (no call out) lets a script that is done exit, and
 * Playwright's exit handler and `chrome-profile.ts`' end Chrome.
 */
const holdOpen = (change: 1 | -1) =>
  Effect.sync(() => {
    waiting += change;
    const hold = waiting > 0;
    for (const handle of handles)
      Bool.match(hold, { onTrue: () => handle.ref(), onFalse: () => handle.unref() });
  });

/** `effect`, with this process held open while it runs. */
const held = <A, E, R>(effect: Effect.Effect<A, E, R>) =>
  Effect.acquireUseRelease(
    holdOpen(1),
    () => effect,
    () => holdOpen(-1),
  );

/** The generation of this process's Chrome that holders use now (`chromeLease`): each Chrome launched in it is tagged with it. */
let generation = 0;

/**
 * This process's Chrome in use for the scope: every view holds it from
 * before it opens until after it closes (`openView`), and a caller may hold
 * it longer to keep Chrome warm between its views (`makeBrowser`). When the
 * last holder's scope closes, the Chrome of the generation it held is ended
 * (`endChrome`: its process group killed, its pipe closed with it) and
 * forgotten, so the next hold begins a generation and launches Chrome again.
 * An idle Chrome's handles are unreferenced (`holdOpen`), yet once a render
 * has drawn on it Bun still keeps the event loop open while it runs, so a
 * command that is done would never exit.
 */
export const chromeLease = makeLease(
  Effect.sync(() => {
    generation += 1;
    return generation;
  }),
  (ended) =>
    Effect.sync(() =>
      Option.map(
        Option.filter(running, (chrome) => chrome.generation === ended),
        () => {
          endChrome();
          running = Option.none();
        },
      ),
    ),
);

/** How this process's first view launches Chrome for `requested`: in a new profile folder of this process's. */
const firstLaunch = (requested: ReadonlyArray<string>) =>
  Effect.gen(function* () {
    const root = yield* Config.String('FILM_CHROME_PROFILES').pipe(
      Config.withDefault(PROFILE_ROOT),
      Effect.orDie,
    );
    const profile = yield* profileFolder(root);
    return {
      flags: requested.join(' '),
      profile,
      argv: chromeFlags(process.platform, requested, profile),
    } satisfies Launch;
  });

/** A failed launch or protocol call, as the browser's failure. */
const failed = (cause: unknown) => BrowserFailed.make({ reason: String(cause) });

/** What Playwright says when its own Chromium is not installed. */
const NOT_INSTALLED = "Executable doesn't exist";

/** A failed launch: `BrowserMissing` when Playwright's Chromium is not installed, else the browser's failure. */
const launchFailed = (cause: unknown): BrowserMissing | BrowserFailed =>
  Bool.match(String(cause).includes(NOT_INSTALLED), {
    onTrue: () => BrowserMissing.make({ executable: "Playwright's Chromium" }),
    onFalse: () => failed(cause),
  });

/**
 * The one launch of this engine's browsers: Playwright's persistent context
 * in `launch`'s profile, as `launchOptions` say. The process Playwright
 * starts it as (`spawnedDuring`), the leader of its own process group, is
 * held for `endChrome`, and it and its pipes are referenced only while a
 * call waits (`holdOpen`).
 */
const launchChrome = (launch: Launch) =>
  Effect.gen(function* () {
    const { chromium } = yield* Effect.promise(() => import('playwright-core'));
    const { value: context, spawned } = yield* spawnedDuring(
      `--user-data-dir=${launch.profile}`,
      Effect.tryPromise({
        try: () => chromium.launchPersistentContext(launch.profile, launchOptions(launch)),
        catch: launchFailed,
      }),
    );
    const chromeProcess = yield* startedChrome(
      spawned,
      Effect.ignore(Effect.tryPromise(() => context.close())),
    );
    const browser = yield* Effect.fromOption(Option.fromNullishOr(context.browser()), () =>
      failed('the launched context has no browser'),
    );
    holdChrome(chromeProcess.pid);
    handles = chromeProcess.handles;
    const gone = () => {
      releaseChrome(chromeProcess.pid);
      running = Option.filter(running, (now) => now.context !== context);
    };
    browser.once('disconnected', gone);
    const chrome: Running = { context, runs: () => browser.isConnected(), generation };
    running = Option.some(chrome);
    return chrome;
  });

/** This process's Chrome as `launch` says: the one that runs, else launched again. */
const chromeOf = (launch: Launch) =>
  Option.match(
    Option.filter(running, (chrome) => chrome.runs()),
    {
      onSome: Effect.succeed,
      onNone: () => launchChrome(launch),
    },
  );

/**
 * A view of this process's Chrome as `launch` and `options` say. A Chrome
 * that died before this process saw it (killed from outside, its pipe not
 * yet read as closed) fails the view's first call; the view is then opened
 * once more, in Chrome launched again.
 */
const viewOf = (launch: Launch, options: ViewOptions) =>
  Effect.flatMap(chromeOf(launch), (chrome) =>
    Effect.catch(viewIn(chrome, options), (error) => {
      if (chrome.runs()) return Effect.fail(error);
      return Effect.flatMap(chromeOf(launch), (again) => viewIn(again, options));
    }),
  );

/** A call on `wire`, its failure the browser's. */
const sendOn = (wire: Wire, method: string, params?: Params) =>
  Effect.tryPromise({ try: () => wire.send(method, params), catch: failed });

/** `Page.navigate`'s answer: an `errorText` when the load failed before it began. */
const Navigated = Schema.Struct({ errorText: Schema.optionalKey(Schema.String) });

/** A protocol call's answer, as its caller reads it: the protocol's object for the method it named. */
const Answer = Schema.Any;

/** `Runtime.evaluate`'s answer, as far as a view reads it. */
const Evaluated = Schema.Struct({
  result: Schema.Struct({ value: Schema.optionalKey(Schema.Any) }),
  exceptionDetails: Schema.optionalKey(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      exception: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    }),
  ),
});

/** A console call's argument as the protocol hands it over. */
const Remote = Schema.Struct({
  type: Schema.String,
  value: Schema.optionalKey(Schema.Json),
  description: Schema.optionalKey(Schema.String),
});

/** `Runtime.consoleAPICalled`'s params, as far as a view reads them. */
const Logged = Schema.Struct({ type: Schema.String, args: Schema.Array(Schema.Json) });

/**
 * A console argument as the page's caller sees it: a string, number, boolean
 * or undefined as itself, a bigint or symbol as its description, any other
 * value (an object, a function) as the protocol's object for it.
 */
const consoleArg = (arg: Schema.Json): unknown =>
  Option.match(Schema.decodeUnknownOption(Remote)(arg), {
    onNone: () => arg,
    onSome: (remote) =>
      Match.value(remote.type).pipe(
        Match.when('string', () => remote.value),
        Match.when('number', () => remote.value),
        Match.when('boolean', () => remote.value),
        Match.when('undefined', () => remote.value),
        Match.when('bigint', () => remote.description),
        Match.when('symbol', () => remote.description),
        Match.orElse(() => arg),
      ),
  });

/** The error a script threw, as its message: the thrown error's first line past its name, else the protocol's text. */
const thrownMessage = (details: NonNullable<(typeof Evaluated.Type)['exceptionDetails']>) => {
  const stack = Option.getOrElse(
    Option.orElse(
      Option.flatMap(Option.fromUndefinedOr(details.exception), (e) =>
        Option.orElse(Option.fromUndefinedOr(e.description), () =>
          Option.map(Option.fromUndefinedOr(e.value), String),
        ),
      ),
      () => Option.fromUndefinedOr(details.text),
    ),
    () => 'JavaScript exception',
  );
  const first = stack.split('\n')[0] ?? stack;
  const colon = first.indexOf(': ');
  return Bool.match(colon < 0, { onTrue: () => first, onFalse: () => first.slice(colon + 2) });
};

/** A tab of `chrome` sized as `options` say, its own protocol session up with `Page` and `Runtime` enabled. */
const viewIn = (chrome: Running, options: ViewOptions) =>
  Effect.gen(function* () {
    const page = yield* Effect.tryPromise({ try: () => chrome.context.newPage(), catch: failed });
    const session = yield* Effect.tryPromise({
      try: () => chrome.context.newCDPSession(page),
      catch: failed,
    });
    yield* sendOn(wireOf(session), 'Page.enable');
    yield* sendOn(wireOf(session), 'Runtime.enable');
    yield* sendOn(wireOf(session), 'Emulation.setDeviceMetricsOverride', {
      width: options.width,
      height: options.height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    return tabOf(chrome, page, wireOf(session), options);
  });

/** The view over `session`, the protocol session of `page` in `chrome`. */
const tabOf = (chrome: Running, page: Page, session: Wire, options: ViewOptions): View => {
  const events = new EventTarget();
  const closed = Deferred.makeUnsafe<never, BrowserFailed>();
  const shut = () => close('the tab closed');
  const died = () => close("this process's Chrome closed");
  const close = (reason: string) => {
    page.off('close', shut);
    chrome.context.off('close', died);
    Deferred.doneUnsafe(closed, Effect.fail(BrowserFailed.make({ reason })));
  };
  page.once('close', shut);
  chrome.context.once('close', died);
  const heard = new Set<string>();
  const hear = (type: string) => {
    if (heard.has(type)) return;
    heard.add(type);
    session.on(type, (data) => events.dispatchEvent(new MessageEvent(type, { data })));
  };
  Option.map(Option.fromUndefinedOr(options.console), (log) =>
    session.on('Runtime.consoleAPICalled', (data) =>
      Option.map(Schema.decodeUnknownOption(Logged)(data), (called) =>
        log(called.type, ...called.args.map(consoleArg)),
      ),
    ),
  );
  const run = <A>(effect: Effect.Effect<A, BrowserFailed>) =>
    Effect.runPromise(held(Effect.raceFirst(effect, Deferred.await(closed))));
  const send = (method: string, params?: Params) => sendOn(session, method, params);
  const load = (start: Effect.Effect<unknown, BrowserFailed>) =>
    Effect.gen(function* () {
      const loaded = yield* Deferred.make<void>();
      const fired = () => Deferred.doneUnsafe(loaded, Effect.void);
      session.once('Page.loadEventFired', fired);
      const answer = yield* start.pipe(
        Effect.flatMap(Schema.decodeUnknownEffect(Navigated)),
        Effect.mapError(failed),
        Effect.tapError(() => Effect.sync(() => session.off('Page.loadEventFired', fired))),
      );
      const refused = Option.fromUndefinedOr(answer.errorText);
      if (Option.isSome(refused)) {
        session.off('Page.loadEventFired', fired);
        return yield* failed(refused.value);
      }
      yield* Deferred.await(loaded);
    });
  const evaluate = (script: string) =>
    send('Runtime.evaluate', {
      expression: `(async()=>{return await (${script})})()`,
      returnByValue: true,
      awaitPromise: true,
    }).pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(Evaluated)),
      Effect.mapError(failed),
      Effect.flatMap((answer) =>
        Option.match(Option.fromUndefinedOr(answer.exceptionDetails), {
          onNone: () => Effect.succeed(answer.result.value),
          onSome: (details) => Effect.fail(failed(thrownMessage(details))),
        }),
      ),
    );
  return {
    addEventListener: (...listen: Parameters<EventTarget['addEventListener']>) => {
      hear(listen[0]);
      events.addEventListener(...listen);
    },
    removeEventListener: (...unlisten: Parameters<EventTarget['removeEventListener']>) =>
      events.removeEventListener(...unlisten),
    dispatchEvent: (event: Event) => events.dispatchEvent(event),
    navigate: (url: string) => run(load(send('Page.navigate', { url }))),
    reload: () => run(load(send('Page.reload'))),
    evaluate: <A>(script: string): Promise<A> => run(evaluate(script)),
    cdp: <A>(method: string, params?: Params): Promise<A> =>
      run(
        send(method, params).pipe(
          Effect.flatMap(Schema.decodeUnknownEffect(Answer)),
          Effect.mapError(failed),
        ),
      ),
    resize: (width: number, height: number) =>
      run(
        Effect.asVoid(
          send('Emulation.setDeviceMetricsOverride', {
            width,
            height,
            deviceScaleFactor: 1,
            mobile: false,
          }),
        ),
      ),
    close: () => {
      close('the view closed');
      Effect.runFork(Effect.ignore(Effect.tryPromise(() => page.close())));
    },
  };
};

/**
 * A view (a tab of this process's Chrome) as `options` say, closed with the scope.
 * The first view launches Chrome with `requested` (`chromeFlags`: muted); a
 * later one asking for other flags fails, since the running Chrome cannot
 * take them. When this process's Chrome died, the next view launches it
 * again: the same command line and profile. The view holds
 * `chromeLease` from before it opens until after it closes, so no other
 * scope's end stops Chrome under it.
 */
export const openView = (
  requested: ReadonlyArray<string>,
  options: ViewOptions,
): Effect.Effect<
  View,
  BrowserMissing | BrowserFailed,
  Scope.Scope | FileSystem.FileSystem | Path.Path
> => {
  const flags = requested.join(' ');
  return leased(chromeLease, () =>
    Effect.acquireRelease(
      opening.withPermits(1)(
        Effect.suspend(() =>
          Option.match(launched, {
            onNone: () =>
              Effect.tap(firstLaunch(requested), (launch) =>
                Effect.sync(() => {
                  launched = Option.some(launch);
                }),
              ),
            onSome: (launch) => {
              if (launch.flags !== flags)
                return Effect.fail(
                  BrowserFailed.make({
                    reason: `this process's Chrome runs with "${launch.flags}", not "${flags}": one Chrome per process`,
                  }),
                );
              return Effect.succeed(launch);
            },
          }).pipe(
            Effect.flatMap((launch: Launch) => viewOf(launch, options)),
            held,
          ),
        ),
      ),
      (view) => Effect.sync(() => view.close()),
    ),
  );
};

/** `Runtime.exceptionThrown`'s parameters, as far as a page's error is read. */
const Thrown = Schema.Struct({
  exceptionDetails: Schema.Struct({
    text: Schema.String,
    exception: Schema.optionalKey(
      Schema.Struct({ description: Schema.optionalKey(Schema.String) }),
    ),
  }),
});

/**
 * What a page threw, from a view's `Runtime.exceptionThrown` event (with
 * `Runtime` enabled): the error as the page's console says it (`Error: boom`
 * and its stack), else the protocol's text.
 */
export const thrownBy = (event: Event): Option.Option<string> =>
  Option.map(Schema.decodeUnknownOption(Thrown)(Reflect.get(event, 'data')), (thrown) =>
    Option.getOrElse(
      Option.flatMap(Option.fromUndefinedOr(thrown.exceptionDetails.exception), (e) =>
        Option.fromUndefinedOr(e.description),
      ),
      () => thrown.exceptionDetails.text,
    ),
  );
