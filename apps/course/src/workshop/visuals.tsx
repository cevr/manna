/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Home, Visual } from '../content/schema.ts';
import { File } from '../parts/file.tsx';
import { Filters, KIND_WORDS, Line, Link } from './parts.tsx';
import { KINDS, to } from './url.ts';

/** Every visual the lessons call for, by kind and by the part whose lessons use it. */
export const VisualsPage = (props: {
  readonly home: Home;
  readonly kind: (typeof KINDS)[number];
  readonly part: number;
}) => {
  const isShown = (visual: Visual) => {
    const part = props.home.parts.find((each) => each.n === props.part);
    return (
      (props.kind === 'all' || visual.kind === props.kind) &&
      (part === undefined || visual.lessons.some(({ n }) => part.first <= n && n <= part.last))
    );
  };
  return (
    <>
      <h1>Visuals</h1>
      <Filters
        label="Kind"
        choices={KINDS.map((kind) => ({
          text: kind === 'all' ? 'All kinds' : KIND_WORDS[kind],
          href: to.visuals(kind, props.part),
          on: props.kind === kind,
        }))}
      />
      <Filters
        label="Part"
        choices={[0, ...props.home.parts.map((part) => part.n)].map((part) => ({
          text: part === 0 ? 'All parts' : String(part),
          href: to.visuals(props.kind, part),
          on: props.part === part,
        }))}
      />
      <File name={fileName.visuals} kind="Visuals">
        {(file) => {
          const shown = () => file.visuals.filter(isShown);
          return (
            <>
              <p role="status">
                {shown().length} of {file.visuals.length} visuals
              </p>
              <Show
                when={shown().length > 0}
                fallback={<p>No visual of this kind in this part.</p>}
              >
                <ul class="visuals">
                  <For each={shown()}>
                    {(visual) => (
                      <li>
                        <span>
                          <span class="n">{visual.id}</span> <Line html={visual.what} />
                        </span>
                        <span class="state" data-kind={visual.kind}>
                          {KIND_WORDS[visual.kind]}
                        </span>
                        <span class="note">
                          <Line html={visual.source} />
                        </span>
                        <span class="note">
                          {visual.forms.join(', ')}. Lesson{' '}
                          <For each={visual.lessons}>
                            {(lesson) => (
                              <>
                                <Link href={to.lesson(lesson.n)}>{lesson.n}</Link>{' '}
                              </>
                            )}
                          </For>
                        </span>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
            </>
          );
        }}
      </File>
    </>
  );
};
