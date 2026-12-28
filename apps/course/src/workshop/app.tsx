/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomValue } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { Match, Switch } from '@solidjs/web';
import { createEffect, createMemo, For } from 'solid-js';

import type { Home } from '../content/schema.ts';
import { DecisionsPage, QuestionPage } from './decisions.tsx';
import { BookDocumentPage, PlanPage, ResearchFilePage, ResearchPage } from './documents.tsx';
import { BookPage, GuidesPage, SheetPage } from './guides.tsx';
import { HomePage } from './home.tsx';
import { LessonPage, LessonsPage } from './lessons.tsx';
import { Link } from './parts.tsx';
import { type Route, routeOf, to } from './url.ts';
import { VisualsPage } from './visuals.tsx';

interface Section {
  readonly text: string;
  readonly href: string;
  readonly holds: ReadonlyArray<Route['_tag']>;
}

const NAV: ReadonlyArray<Section> = [
  { text: 'Home', href: to.home(), holds: ['Home', 'Plan'] },
  { text: 'Lessons', href: to.lessons(), holds: ['Lessons', 'Lesson'] },
  { text: 'Study guides', href: to.guides(), holds: ['Guides', 'Book', 'Sheet', 'Document'] },
  { text: 'Decisions', href: to.decisions(), holds: ['Decisions', 'Question'] },
  { text: 'Research', href: to.research(), holds: ['Research', 'ResearchFile'] },
  { text: 'Visuals', href: to.visuals(), holds: ['Visuals'] },
];

const isAt = <K extends Route['_tag']>(
  route: Route,
  tag: K,
): route is Extract<Route, { readonly _tag: K }> => route._tag === tag;

const titleOf = (route: Route) => {
  if (route._tag === 'Lesson') return `Lesson ${String(route.lesson)}`;
  if (route._tag === 'Question') return `Decision ${String(route.decision)}`;
  if (route._tag === 'Sheet') return `${route.book.toUpperCase()} chapter ${String(route.chapter)}`;
  if (route._tag === 'Plan') return 'The plan';
  return NAV.find((each) => each.holds.includes(route._tag))?.text ?? 'Not found';
};

const pathOf = (href: string) => href.replace(/[?#].*$/, '');

/** The workshop's pages under one head, the address choosing between them. */
export const App = (props: { readonly home: Home }) => {
  const entry = useAtomValue(() => UrlAtom.entry);
  const href = useAtomValue(() => UrlAtom.href);
  const route = createMemo(() => routeOf(props.home, href()));
  const at = <K extends Route['_tag']>(tag: K) => {
    const now = route();
    return isAt(now, tag) ? now : undefined;
  };
  let main: HTMLElement | undefined;
  createEffect(
    () => pathOf(href()),
    (_, before) => {
      document.title = `${titleOf(route())} · Workshop`;
      if (before === undefined || entry().navigation === 'traverse') return;
      window.scrollTo(0, 0);
      main?.focus({ preventScroll: true });
    },
  );
  const last = () => props.home.parts.at(-1)?.last ?? 0;
  return (
    <>
      <a class="skip" href="#main">
        Skip to the page
      </a>
      <header class="masthead">
        <p>
          <a href="/">Prophecy and History</a> · Workshop
        </p>
        <nav aria-label="The course">
          <For each={NAV}>
            {(each) => (
              <Link href={each.href} current={each.holds.includes(route()._tag)}>
                {each.text}
              </Link>
            )}
          </For>
        </nav>
      </header>
      <main id="main" tabindex="-1" ref={(element) => (main = element)}>
        <Switch
          fallback={
            <>
              <h1>There is no such page</h1>
              <p>
                <Link href={to.home()}>Go to the course's first page</Link>
              </p>
            </>
          }
        >
          <Match when={at('Home')}>
            <HomePage home={props.home} />
          </Match>
          <Match when={at('Plan')}>{(now) => <PlanPage section={now().section} />}</Match>
          <Match when={at('Lessons')}>
            {(now) => <LessonsPage home={props.home} stage={now().stage} />}
          </Match>
          <Match when={at('Lesson')}>
            {(now) => (
              <LessonPage
                home={props.home}
                lesson={now().lesson}
                part={now().part}
                last={last()}
                form={now().form}
                teacher={now().teacher}
              />
            )}
          </Match>
          <Match when={at('Guides')}>
            <GuidesPage />
          </Match>
          <Match when={at('Book')}>{(now) => <BookPage book={now().book} />}</Match>
          <Match when={at('Sheet')}>
            {(now) => (
              <SheetPage
                home={props.home}
                book={now().book}
                chapter={now().chapter}
                teacher={now().teacher}
              />
            )}
          </Match>
          <Match when={at('Document')}>
            {(now) => (
              <BookDocumentPage
                book={now().book}
                document={now().document}
                section={now().section}
              />
            )}
          </Match>
          <Match when={at('Decisions')}>{(now) => <DecisionsPage show={now().show} />}</Match>
          <Match when={at('Question')}>
            {(now) => <QuestionPage decision={now().decision} last={props.home.decisions} />}
          </Match>
          <Match when={at('Research')}>
            <ResearchPage />
          </Match>
          <Match when={at('ResearchFile')}>
            {(now) => <ResearchFilePage file={now().file} section={now().section} />}
          </Match>
          <Match when={at('Visuals')}>
            {(now) => <VisualsPage home={props.home} kind={now().kind} part={now().part} />}
          </Match>
        </Switch>
      </main>
    </>
  );
};
