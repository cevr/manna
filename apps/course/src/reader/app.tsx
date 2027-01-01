/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomValue, useRegistry } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { type JSX, Match, Show, Switch } from '@solidjs/web';
import { Effect, Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import {
  createContext,
  createEffect,
  createMemo,
  flush,
  For,
  onCleanup,
  useContext,
} from 'solid-js';

import type { StopId } from '@manna/reckonings/stop-ids';
import { ChartPage } from '../chart/chart.tsx';
import { Fetched, fetched } from '../parts/fetched.tsx';
import { fileName } from '../content/names.ts';
import type { Front, SiteFile, TourFile } from '../content/schema.ts';
import { File } from '../parts/file.tsx';
import { fileAtom } from '../parts/files.ts';
import { isPlain } from '../parts/link.tsx';
import { hasStop, StopOpening } from '../stops/stop-opening.tsx';
import { seatAgain, seatsOf } from './beside.ts';
import { FaceChoice } from './face.tsx';
import { go, Link } from './go.ts';
import { NO_SEATS } from './margin.ts';
import {
  Goal,
  keepStand,
  type Landing,
  landingOf,
  leftOf,
  type Screen,
  standOn,
  stepOf,
} from './stand.ts';
import {
  CHART,
  movedTo,
  pageOf,
  partOf,
  type Route,
  routeOf,
  type Section,
  to,
  WORKSHOP,
} from './url.ts';

/** The front page's view. Each view comes in a file of the build apart (`VIEWS` in `vite.config.ts`), so a page downloads none that it does not draw. */
const front = fetched(Effect.tryPromise(() => import('./front.tsx')));

/** The views of every page that is read: a lesson, a book, its chapters and their study, a note, the list of the tour. */
const loadReading = () =>
  Effect.all(
    [
      Effect.tryPromise(() => import('./lesson.tsx')),
      Effect.tryPromise(() => import('./book.tsx')),
      Effect.tryPromise(() => import('./chapter.tsx')),
      Effect.tryPromise(() => import('./study.tsx')),
      Effect.tryPromise(() => import('./note.tsx')),
      Effect.tryPromise(() => import('./tour.tsx')),
    ],
    { concurrency: 'unbounded' },
  ).pipe(
    Effect.map(([{ LessonPage }, { BookPage }, { ChapterPage }, study, { NotePage }, tour]) => ({
      LessonPage,
      BookPage,
      ChapterPage,
      StudyPage: study.StudyPage,
      TURN_PASSAGE: study.TURN_PASSAGE,
      NotePage,
      TourPage: tour.TourPage,
      UnwrittenPage: tour.UnwrittenPage,
    })),
  );
const reading = fetched(loadReading());

type Views = Effect.Success<ReturnType<typeof loadReading>>;

/** A page that is read: its view and its file asked for side by side, and drawn once both are here. */
const Read = <K extends SiteFile['_tag']>(props: {
  readonly name: string;
  readonly kind: K;
  readonly children: (views: Views, file: Extract<SiteFile, { readonly _tag: K }>) => JSX.Element;
}) => {
  useAtomValue(() => fileAtom(props.name));
  return (
    <Fetched code={reading}>
      {(views) => (
        <File name={props.name} kind={props.kind}>
          {(file) => props.children(views, file)}
        </File>
      )}
    </Fetched>
  );
};

/** What says a reader is about to follow a link: his pointer on it or down on it, or the focus. */
const INTENTS = ['pointerover', 'pointerdown', 'focusin'];

/** The stop a route opens, once it is written: any other has a page that says so. */
const stopOf = (route: Route): Option.Option<StopId> => {
  if (route._tag !== 'Stop' || !hasStop(route.stop)) return Option.none();
  return Option.some(route.stop);
};

/** Whether the page at a route is drawn by the views of the pages that are read. */
const isRead = (route: Route) =>
  !['Front', 'Chart', 'Nowhere'].includes(route._tag) && Option.isNone(stopOf(route));

const titleIn = (tour: TourFile, stop: StopId) =>
  tour.stops.find(({ id }) => id === stop)?.title ?? '';

const NAME = 'Prophecy and History';

/** The head's own entries: a section of the front page each, and the tour and the chart, which are pages. */
const NAV: ReadonlyArray<{ readonly text: string; readonly at: Section | 'Tour' | 'Chart' }> = [
  { text: 'The path', at: 'path' },
  { text: 'The tour', at: 'Tour' },
  { text: 'The chart', at: 'Chart' },
  { text: 'Books', at: 'books' },
  { text: 'Index', at: 'index' },
];

/** Puts an old address of the chart right before anything reads it, and leaves none of it to go Back to. */
const putRight = () =>
  Option.map(movedTo(window.location.href), (href) =>
    window.history.replaceState(window.history.state, '', href),
  );

const isAt = <K extends Route['_tag']>(
  route: Route,
  tag: K,
): route is Extract<Route, { readonly _tag: K }> => route._tag === tag;

/** The title each page of the reader's says, once it is on the screen. */
const titled = (heading: string | undefined) => {
  if (heading === undefined || heading === '') return NAME;
  return `${heading} · ${NAME}`;
};

const jump = (at: string) => document.getElementById(at)?.scrollIntoView({ block: 'start' });

/** Brings a page just opened to the part its address names: at once, and with the focus, in a text to be read on from there. */
const arrive = (at: string) => {
  const part = document.getElementById(at);
  if (part?.closest('.text') == null) return jump(at);
  part.tabIndex = -1;
  part.scrollIntoView({ block: 'start', behavior: 'instant' });
  part.focus({ preventScroll: true });
};

/** What a page folds away: a part of the path, a passage of a book, a note or verse beside its line, a passage of the study covered or uncovered. */
interface FoldAt {
  readonly at: string;
  readonly isOpen: boolean;
  /** When it was opened, against the others that open beside their lines. */
  readonly turn: number;
  /** Opens it if it is closed, and closes it if it is open. */
  readonly press: () => void;
}

const isOpen = (fold: HTMLElement) => {
  if (fold instanceof HTMLDetailsElement) return fold.open;
  return fold.getAttribute('aria-expanded') === 'true';
};

const press = (fold: HTMLElement) => {
  if (fold instanceof HTMLDetailsElement) fold.open = !fold.open;
  else fold.click();
};

const turnOf = (thing: HTMLElement | null) => Number(thing?.dataset['turn'] ?? 0);

/** Has a passage of the study stand as `now` says. */
type Turn = (passage: HTMLElement, now: string) => void;

/** The ways a passage of the study may stand, covered or uncovered at each of its questions, one at a time: each by the passage's place and then its own. */
const standsOf = (passage: HTMLElement, n: number, turn: Turn): ReadonlyArray<FoldAt> =>
  Array.from({ length: Number(passage.dataset['asks'] ?? 0) }, (_, asked) => asked).flatMap(
    (asked) =>
      ['c', 'u'].map((how) => {
        const now = `${how}${String(asked)}`;
        return {
          at: `q${String(n)}/${now}`,
          isOpen: passage.dataset['now'] === now,
          turn: turnOf(passage),
          press: () => turn(passage, now),
        };
      }),
  );

/** Everything `page` folds away, each by its place: see `Stand`. What the chart opens, its address says. */
const foldsOf = (page: HTMLElement, turn: Turn): ReadonlyArray<FoldAt> => {
  const all = [...page.querySelectorAll<HTMLElement>('details, [aria-expanded]')].filter(
    (fold) => fold.closest('.chart1844') === null,
  );
  const passages = [...page.querySelectorAll<HTMLElement>('.passage')];
  const inside = (box: Element | null, before: string): ReadonlyArray<FoldAt> =>
    all
      .filter((fold) => fold.closest('.opened') === box)
      .flatMap((fold, n) => {
        const at = `${before}${String(n)}`;
        const own = document.getElementById(fold.getAttribute('aria-controls') ?? '');
        const here = { at, isOpen: isOpen(fold), turn: turnOf(own), press: () => press(fold) };
        return [here, ...(own === null ? [] : inside(own, `${at}/`))];
      });
  return [
    ...inside(null, ''),
    ...passages.flatMap((passage, n) => standsOf(passage, n, turn)),
  ].toSorted((a, b) => a.turn - b.turn);
};

/**
 * What takes the reader from a page. They must be heard before the address moves, so the app
 * listens before it first reads the address: a window calls its listeners in the order they came.
 */
const LEAVINGS = ['click', 'popstate', 'pagehide'];

/** What moves a page by the reader's own hand: from then on, it is not put back where it was. */
const MOVES = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'click'];

/** Listens on the window for each of `events`; what it answers stops it. */
const heard = (events: ReadonlyArray<string>, hear: (event: Event) => void) => {
  const how = { capture: true, passive: true };
  for (const each of events) window.addEventListener(each, hear, how);
  return () => {
    for (const each of events) window.removeEventListener(each, hear, how);
  };
};

/** Told by each page that it is on the screen, and by its cleanup that it is not. */
const Shown = createContext<(page: string) => () => void>(() => () => undefined);

/** The reader's page at the address `page`, its title the browser's too. */
const Titled = (props: {
  readonly page: string;
  readonly title: string;
  readonly children: JSX.Element;
}) => {
  const shown = useContext(Shown);
  createEffect(
    () => [props.page, props.title] as const,
    ([page, title]) => {
      document.title = titled(title);
      return shown(page);
    },
  );
  return props.children;
};

/** The reader's pages under one quiet head, the address choosing between them. */
export const App = (props: { readonly front: Front }) => {
  putRight();
  const registry = useRegistry();
  const turnPassage: Turn = (passage, now) =>
    void Option.map(AsyncResult.value(registry.get(reading)), ({ TURN_PASSAGE }) =>
      passage.dispatchEvent(new CustomEvent(TURN_PASSAGE, { detail: now })),
    );
  let main: HTMLElement | undefined;
  let onScreen = Option.none<string>();
  let landing: Landing = { page: '', goal: Goal.Stay() };
  const screenOf = (folds: ReadonlyArray<FoldAt>): Screen => ({
    page: onScreen,
    top: window.scrollY,
    seats: Option.getOrElse(Option.map(Option.fromUndefinedOr(main), seatsOf), () => NO_SEATS),
    folds: folds.map(({ at, isOpen: open }) => ({ at, isOpen: open })),
  });
  const leave = (event: Event) => {
    if (main === undefined || !event.isTrusted) return;
    const { key } = registry.get(UrlAtom.entry);
    Option.map(leftOf(landing, screenOf(foldsOf(main, turnPassage))), (left) =>
      keepStand(key, left),
    );
  };
  const move = (goal: Goal) =>
    Goal.$match(goal, {
      Stay: () => undefined,
      Again: ({ stand }) => {
        if (main !== undefined) seatAgain(main, stand.seats);
        window.scrollTo({ top: stand.top, behavior: 'instant' });
      },
      At: ({ section }) => arrive(section),
      Top: () => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        main?.focus({ preventScroll: true });
      },
    });
  /** Does what the landing asks of what is on the screen, and answers whether it pressed anything. */
  const land = (depth = 0): boolean => {
    if (main === undefined) return false;
    const folds = foldsOf(main, turnPassage);
    const step = stepOf(landing, screenOf(folds));
    landing = step.next;
    const pressed = step.press.flatMap((at) => folds.filter((each) => each.at === at));
    for (const each of pressed) {
      each.press();
      flush();
    }
    const { goal } = landing;
    const most = goal._tag === 'Again' ? goal.stand.open.length : 0;
    if (pressed.length > 0 && depth <= most) {
      land(depth + 1);
      return true;
    }
    move(step.move);
    return false;
  };
  /**
   * Lands on what has just been drawn. A return presses links, which cannot be done while a page is
   * being drawn, so it waits for the frame; it lands again once the margin has set what that opened.
   */
  const landDrawn = () => {
    if (landing.goal._tag !== 'Again') return void land();
    requestAnimationFrame(() => {
      if (land()) requestAnimationFrame(() => land());
    });
  };
  const shown = (page: string) => {
    const own = Option.some(page);
    onScreen = own;
    landDrawn();
    return () => {
      if (onScreen === own) onScreen = Option.none();
    };
  };
  /** Asks for the views of a page that is read as the reader is about to follow a link to it. */
  const intend = (event: Event) => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (link === null || link.origin !== window.location.origin) return;
    if (isRead(routeOf(props.front, link.href))) registry.get(reading);
  };
  const letGo = (event: Event) => {
    if (event.isTrusted) landing = { page: landing.page, goal: Goal.Stay() };
  };
  onCleanup(heard(LEAVINGS, leave));
  onCleanup(heard(INTENTS, intend));
  onCleanup(heard(MOVES, letGo));
  /** The letters of a page may come after it is drawn, and move its lines: a return lands again. */
  const landLettered = () => {
    if (landing.goal._tag === 'Again') landDrawn();
  };
  document.fonts.addEventListener('loadingdone', landLettered);
  onCleanup(() => document.fonts.removeEventListener('loadingdone', landLettered));
  const entry = useAtomValue(() => UrlAtom.entry);
  const href = useAtomValue(() => UrlAtom.href);
  const route = createMemo(() => routeOf(props.front, href()));
  const at = <K extends Route['_tag']>(tag: K) => {
    const now = route();
    return isAt(now, tag) ? now : undefined;
  };
  const writtenStop = createMemo(() => Option.getOrUndefined(stopOf(route())));
  createEffect(
    () => entry(),
    ({ href: here, key, navigation }, before) => {
      const now = routeOf(props.front, here);
      landing = landingOf({
        navigation,
        page: pageOf(now),
        before: Option.map(Option.fromUndefinedOr(before), (each) =>
          pageOf(routeOf(props.front, each.href)),
        ),
        section: partOf(now),
        left: standOn(key),
      });
      landDrawn();
    },
  );
  return (
    <>
      <a
        class="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main?.focus();
        }}
      >
        Skip to the text
      </a>
      <header class="top">
        <Link class="name" href={to.front()} current={route()._tag === 'Front'}>
          {NAME}
        </Link>
        <nav aria-label="Site">
          <For each={NAV}>
            {({ text, at: part }) =>
              part === 'Tour' || part === 'Chart' ? (
                <Link
                  href={part === 'Tour' ? to.tour() : to.chart()}
                  current={route()._tag === part}
                >
                  {text}
                </Link>
              ) : (
                <a
                  href={to.front(part)}
                  onClick={(event) => {
                    if (!isPlain(event) || !go(registry, to.front(part))) return;
                    event.preventDefault();
                    jump(part);
                  }}
                >
                  {text}
                </a>
              )
            }
          </For>
        </nav>
        <Show when={at('Chart') === undefined}>
          <FaceChoice />
        </Show>
      </header>
      <Shown value={shown}>
        <main
          id="main"
          class={at('Chart') === undefined ? undefined : 'filled'}
          tabindex="-1"
          ref={(element) => (main = element)}
        >
          <Switch
            fallback={
              <Titled page="" title="No such page">
                <div class="page">
                  <h1>There is no such page</h1>
                  <p>
                    <Link href={to.front()}>Go to the front page</Link>
                  </p>
                </div>
              </Titled>
            }
          >
            <Match when={at('Front')}>
              <Fetched code={front}>
                {({ FrontPage }) => (
                  <Titled page={to.front()} title="">
                    <FrontPage front={props.front} />
                  </Titled>
                )}
              </Fetched>
            </Match>
            <Match when={at('Chart')}>
              <ChartPage>
                {(chart) => (
                  <Titled page={CHART} title="The chart">
                    {chart}
                  </Titled>
                )}
              </ChartPage>
            </Match>
            <Match when={at('Tour')}>
              <Read name={fileName.tour} kind="Tour">
                {({ TourPage }, tour) => (
                  <Titled page={to.tour()} title="The tour">
                    <TourPage tour={tour} />
                  </Titled>
                )}
              </Read>
            </Match>
            <Match when={writtenStop()} keyed>
              {(stop) => (
                <div class="chart1844">
                  <StopOpening stop={stop} />
                </div>
              )}
            </Match>
            <Match when={at('Stop')}>
              {(now) => (
                <Read name={fileName.tour} kind="Tour">
                  {({ UnwrittenPage }, tour) => (
                    <Titled
                      page={to.stop({ stop: now().stop, to: '' })}
                      title={titleIn(tour, now().stop)}
                    >
                      <UnwrittenPage tour={tour} stop={now().stop} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
            <Match when={at('Lesson')}>
              {(now) => (
                <Read name={fileName.readLesson(now().lesson)} kind="ReadLesson">
                  {({ LessonPage }, lesson) => (
                    <Titled page={to.lesson(lesson.n)} title={lesson.title}>
                      <LessonPage lesson={lesson} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
            <Match when={at('Book')}>
              {(now) => (
                <Read name={fileName.book(now().book)} kind="Book">
                  {({ BookPage }, book) => (
                    <Titled page={to.book(book.id)} title={book.title}>
                      <BookPage book={book} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
            <Match when={at('Chapter')}>
              {(now) => (
                <Read name={fileName.readChapter(now().book, now().chapter)} kind="ReadChapter">
                  {({ ChapterPage }, chapter) => (
                    <Titled page={to.chapter(chapter.book.id, chapter.n)} title={chapter.title}>
                      <ChapterPage chapter={chapter} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
            <Match when={at('Study')}>
              {(now) => (
                <Read name={fileName.readChapter(now().book, now().chapter)} kind="ReadChapter">
                  {({ StudyPage }, chapter) => (
                    <Titled
                      page={to.study(chapter.book.id, chapter.n)}
                      title={`Study: ${chapter.title}`}
                    >
                      <StudyPage chapter={chapter} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
            <Match when={at('Note')}>
              {(now) => (
                <Read name={fileName.note(now().note)} kind="Note">
                  {({ NotePage }, note) => (
                    <Titled page={to.note(note.id)} title={note.title}>
                      <NotePage note={note} />
                    </Titled>
                  )}
                </Read>
              )}
            </Match>
          </Switch>
        </main>
      </Shown>
      <Show when={at('Chart') === undefined}>
        <footer class="foot">
          <p>
            <a href={WORKSHOP}>Workshop</a>
          </p>
        </footer>
      </Show>
    </>
  );
};
