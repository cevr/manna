/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomValue, useRegistry } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { type JSX, Match, Switch } from '@solidjs/web';
import { Option } from 'effect';
import { createContext, createEffect, createMemo, For, onCleanup, useContext } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Front } from '../content/schema.ts';
import { File } from '../parts/file.tsx';
import { isPlain } from '../parts/link.tsx';
import { BookPage } from './book.tsx';
import { ChapterPage } from './chapter.tsx';
import { FrontPage } from './front.tsx';
import { go, Link } from './go.ts';
import { LessonPage } from './lesson.tsx';
import { NotePage } from './note.tsx';
import { keepStand, Landing, landingOf, type Stand, standOn } from './stand.ts';
import { type Route, routeOf, type Section, to, WORKSHOP } from './url.ts';

const NAME = 'Prophecy and History';

const NAV: ReadonlyArray<{ readonly text: string; readonly at: Section }> = [
  { text: 'The path', at: 'path' },
  { text: 'Books', at: 'books' },
  { text: 'Index', at: 'index' },
];

const isAt = <K extends Route['_tag']>(
  route: Route,
  tag: K,
): route is Extract<Route, { readonly _tag: K }> => route._tag === tag;

const pathOf = (href: string) => href.replace(/[?#].*$/, '');

/** The title each page of the reader's says, once it is on the screen. */
const titled = (heading: string | undefined) => {
  if (heading === undefined || heading === '') return NAME;
  return `${heading} · ${NAME}`;
};

const jump = (at: Section) => document.getElementById(at)?.scrollIntoView({ block: 'start' });

/**
 * What a page folds away: a part of the path, a passage of a book, a note or verse beside its line.
 * What an opened box folds away itself comes after the rest, so opening one moves no other's place.
 */
const foldsOf = (page: HTMLElement) =>
  [...page.querySelectorAll<HTMLElement>('details, [aria-expanded]')].toSorted(
    (a, b) => Number(a.closest('.opened') !== null) - Number(b.closest('.opened') !== null),
  );

const isOpen = (fold: HTMLElement) => {
  if (fold instanceof HTMLDetailsElement) return fold.open;
  return fold.getAttribute('aria-expanded') === 'true';
};

const open = (fold: HTMLElement) => {
  if (isOpen(fold)) return;
  if (fold instanceof HTMLDetailsElement) fold.open = true;
  else fold.click();
};

const standOf = (page: HTMLElement): Stand => ({
  top: window.scrollY,
  open: foldsOf(page).flatMap((fold, at) => [at].filter(() => isOpen(fold))),
});

/**
 * Opens what was open on a page, then stands where the reader stood on it. It answers what is still
 * to do: a part that is not on the screen yet is still to open, and one that is opened is not
 * opened twice, for a second click would close it.
 */
const standAgain = (page: HTMLElement, stand: Stand): Stand => {
  const folds = foldsOf(page);
  const scroll = () => window.scrollTo({ top: stand.top, behavior: 'instant' });
  const here = stand.open.filter((at) => at < folds.length);
  for (const at of here) for (const fold of folds.slice(at, at + 1)) open(fold);
  scroll();
  if (here.length > 0) requestAnimationFrame(scroll);
  return { top: stand.top, open: stand.open.filter((at) => at >= folds.length) };
};

/**
 * What takes the reader from a page. They must be heard before the address moves, so the app
 * listens before it first reads the address: a window calls its listeners in the order they came.
 */
const LEAVINGS = ['click', 'popstate', 'pagehide'];

/** What moves a page by the reader's own hand: from then on, it is not put back where it was. */
const MOVES = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

/** Listens on the window for each of `events`; what it answers stops it. */
const heard = (events: ReadonlyArray<string>, hear: (event: Event) => void) => {
  const how = { capture: true, passive: true };
  for (const each of events) window.addEventListener(each, hear, how);
  return () => {
    for (const each of events) window.removeEventListener(each, hear, how);
  };
};

/** Told by each page when it is on the screen, which may be some time after its address is. */
const Arrival = createContext<() => void>(() => undefined);

/** A page of the reader's, its title the browser's too. */
const Titled = (props: { readonly title: string; readonly children: JSX.Element }) => {
  const arrived = useContext(Arrival);
  createEffect(
    () => props.title,
    (title) => {
      document.title = titled(title);
      arrived();
    },
  );
  return props.children;
};

/** The reader's pages under one quiet head, the address choosing between them. */
export const App = (props: { readonly front: Front }) => {
  const registry = useRegistry();
  let main: HTMLElement | undefined;
  let landing: Landing = Landing.Stay();
  const leave = (event: Event) => {
    if (main === undefined || !event.isTrusted) return;
    keepStand(registry.get(UrlAtom.entry).key, standOf(main));
  };
  const land = () => {
    if (main === undefined || landing._tag !== 'Again') return;
    landing = Landing.Again({ stand: standAgain(main, landing.stand) });
  };
  const letGo = () => (landing = Landing.Stay());
  onCleanup(heard(LEAVINGS, leave));
  onCleanup(heard(MOVES, letGo));
  const entry = useAtomValue(() => UrlAtom.entry);
  const href = useAtomValue(() => UrlAtom.href);
  const route = createMemo(() => routeOf(props.front, href()));
  const at = <K extends Route['_tag']>(tag: K) => {
    const now = route();
    return isAt(now, tag) ? now : undefined;
  };
  createEffect(
    () => entry(),
    ({ href: here, key, navigation }, before) => {
      const now = route();
      landing = landingOf({
        navigation,
        isNewPage: before === undefined || pathOf(before.href) !== pathOf(here),
        section: Option.liftPredicate(now._tag === 'Front' ? now.at : '', (at) => at !== ''),
        left: standOn(key),
      });
      Landing.$match(landing, {
        Stay: () => undefined,
        Again: () => {
          land();
          void document.fonts.ready.then(land);
        },
        At: ({ section }) => jump(section),
        Top: () => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          main?.focus({ preventScroll: true });
        },
      });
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
            {(each) => (
              <a
                href={to.front(each.at)}
                onClick={(event) => {
                  if (!isPlain(event) || !go(registry, to.front(each.at))) return;
                  event.preventDefault();
                  jump(each.at);
                }}
              >
                {each.text}
              </a>
            )}
          </For>
        </nav>
      </header>
      <Arrival value={land}>
        <main id="main" tabindex="-1" ref={(element) => (main = element)}>
          <Switch
            fallback={
              <Titled title="No such page">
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
              <Titled title="">
                <FrontPage front={props.front} />
              </Titled>
            </Match>
            <Match when={at('Lesson')}>
              {(now) => (
                <File name={fileName.readLesson(now().lesson)} kind="ReadLesson">
                  {(lesson) => (
                    <Titled title={lesson.title}>
                      <LessonPage lesson={lesson} />
                    </Titled>
                  )}
                </File>
              )}
            </Match>
            <Match when={at('Book')}>
              {(now) => (
                <File name={fileName.book(now().book)} kind="Book">
                  {(book) => (
                    <Titled title={book.title}>
                      <BookPage book={book} />
                    </Titled>
                  )}
                </File>
              )}
            </Match>
            <Match when={at('Chapter')}>
              {(now) => (
                <File name={fileName.readChapter(now().book, now().chapter)} kind="ReadChapter">
                  {(chapter) => (
                    <Titled title={chapter.title}>
                      <ChapterPage chapter={chapter} />
                    </Titled>
                  )}
                </File>
              )}
            </Match>
            <Match when={at('Note')}>
              {(now) => (
                <File name={fileName.note(now().note)} kind="Note">
                  {(note) => (
                    <Titled title={note.title}>
                      <NotePage note={note} />
                    </Titled>
                  )}
                </File>
              )}
            </Match>
          </Switch>
        </main>
      </Arrival>
      <footer class="foot">
        <p>
          <a href={WORKSHOP}>Workshop</a>
        </p>
      </footer>
    </>
  );
};
