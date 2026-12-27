/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { Show } from '@solidjs/web';
import { createEffect, createMemo, For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { DocumentFile } from '../content/schema.ts';
import { DIAGRAM } from './files.ts';
import { File, Line, Link, Prose } from './parts.tsx';
import { to } from './url.ts';

/** A long document a section at a time, its contents beside it, its findings first. */
const Document = (props: {
  readonly document: DocumentFile;
  readonly section: number;
  readonly href: (section: number) => string;
}) => {
  const shown = createMemo(
    () =>
      props.document.sections.find((each) => each.n === props.section) ??
      props.document.sections[0],
  );
  const next = () => {
    const at = props.document.sections.findIndex((each) => each.n === shown()?.n);
    return props.document.sections[at + 1];
  };
  let heading: HTMLHeadingElement | undefined;
  createEffect(
    () => props.section,
    (_, before) => {
      if (before !== undefined) heading?.focus();
    },
  );
  return (
    <>
      <h1>{props.document.title}</h1>
      <div class="document">
        <nav class="contents" aria-label="Contents">
          <ul>
            <For each={props.document.sections}>
              {(section) => (
                <li>
                  <Link href={props.href(section.n)} current={section.n === shown()?.n}>
                    {section.title}
                    <Show when={section.finding}>
                      {' '}
                      <span class="tag">findings</span>
                    </Show>
                  </Link>
                </li>
              )}
            </For>
          </ul>
        </nav>
        <Show when={shown()}>
          {(section) => (
            <article>
              <h2 tabindex="-1" ref={(element) => (heading = element)}>
                {section().title}
              </h2>
              <Prose html={section().html} />
              <Show when={next()}>
                {(following) => (
                  <p>
                    <Link href={props.href(following().n)}>Next: {following().title}</Link>
                  </p>
                )}
              </Show>
              <Show when={props.document.intro.trim() !== ''}>
                <aside aria-label="About this file">
                  <Prose html={props.document.intro} />
                </aside>
              </Show>
            </article>
          )}
        </Show>
      </div>
    </>
  );
};

/** The fourteen research files, each with the first thing it found. */
export const ResearchPage = () => (
  <>
    <h1>Research</h1>
    <File name={fileName.research} kind="Research">
      {(file) => (
        <ul class="lessons">
          <For each={file.files}>
            {(each) => (
              <li>
                <Link href={to.researchFile(each.id)}>
                  <span class="n">{each.id}</span> {each.title}
                </Link>
                <span class="note">
                  <Line html={each.lead} />
                </span>
              </li>
            )}
          </For>
        </ul>
      )}
    </File>
  </>
);

/** One research file. */
export const ResearchFilePage = (props: { readonly file: string; readonly section: number }) => (
  <>
    <p class="aside">
      <Link href={to.research()}>Research</Link>
    </p>
    <File name={fileName.researchFile(props.file)} kind="Document">
      {(document) => (
        <Document
          document={document}
          section={props.section}
          href={(section) => to.researchFile(props.file, section)}
        />
      )}
    </File>
  </>
);

/** The plan's sections that have no page of their own. */
export const PlanPage = (props: { readonly section: number }) => (
  <File name={fileName.plan} kind="Document">
    {(document) => <Document document={document} section={props.section} href={to.plan} />}
  </File>
);

/** A document that goes with a book's questions, the Outline Study with its diagram. */
export const BookDocumentPage = (props: {
  readonly book: Parameters<typeof to.book>[0];
  readonly document: string;
  readonly section: number;
}) => (
  <>
    <p class="aside">
      <Link href={to.book(props.book)}>Back to the study guide</Link>
    </p>
    <Show when={props.document === 'outline'}>
      <figure class="diagram">
        <a href={DIAGRAM}>
          <img
            src={DIAGRAM}
            alt="Page 307 of the 1908 printing: Haskell's diagram of the sanctuary and Christ's work, its texts set in the places they belong to"
            loading="lazy"
          />
        </a>
        <figcaption>
          The diagram, page 307 of the 1908 printing. Open it to see it larger.
        </figcaption>
      </figure>
    </Show>
    <File name={fileName.bookDocument(props.book, props.document)} kind="Document">
      {(document) => (
        <Document
          document={document}
          section={props.section}
          href={(section) => to.document(props.book, props.document, section)}
        />
      )}
    </File>
  </>
);
