/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomValue, useRegistry } from '@manna/atom-solid';
import * as UrlAtom from '@manna/url-state/atom';
import { type JSX, Match, Switch } from '@solidjs/web';
import { createEffect, createMemo, For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Front } from '../content/schema.ts';
import { File } from '../parts/file.tsx';
import { isPlain } from '../parts/link.tsx';
import { ChapterPage } from './chapter.tsx';
import { FrontPage } from './front.tsx';
import { go, Link } from './go.ts';
import { LessonPage } from './lesson.tsx';
import { NotePage } from './note.tsx';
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

/** A page of the reader's, its title the browser's too. */
const Titled = (props: { readonly title: string; readonly children: JSX.Element }) => {
  createEffect(
    () => props.title,
    (title) => {
      document.title = titled(title);
    },
  );
  return props.children;
};

/** The reader's pages under one quiet head, the address choosing between them. */
export const App = (props: { readonly front: Front }) => {
  const registry = useRegistry();
  const entry = useAtomValue(() => UrlAtom.entry);
  const href = useAtomValue(() => UrlAtom.href);
  const route = createMemo(() => routeOf(props.front, href()));
  const at = <K extends Route['_tag']>(tag: K) => {
    const now = route();
    return isAt(now, tag) ? now : undefined;
  };
  let main: HTMLElement | undefined;
  createEffect(
    () => pathOf(href()),
    (_, before) => {
      const now = route();
      const section = now._tag === 'Front' ? now.at : '';
      if (before === undefined && section !== '') return void jump(section);
      if (before === undefined || entry().navigation === 'traverse') return;
      if (section !== '') return void jump(section);
      window.scrollTo({ top: 0, behavior: 'instant' });
      main?.focus({ preventScroll: true });
    },
  );
  return (
    <>
      <a class="skip" href="#main">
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
      <footer class="foot">
        <p>
          <a href={WORKSHOP}>Workshop</a>
        </p>
      </footer>
    </>
  );
};
