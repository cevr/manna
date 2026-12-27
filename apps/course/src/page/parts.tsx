/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomSet, useAtomValue, useRegistry } from '@manna/atom-solid';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { type JSX, Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { LessonRef, SiteFile, VisualKind } from '../content/schema.ts';
import { fileAtom } from './files.ts';
import { go } from './go.ts';
import { to } from './url.ts';

/** Whether a click asks for this page to move, and not for a new tab, a window or a download. */
const isPlain = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** A link within the course: a real address, followed without the page loading again. */
export const Link = (props: {
  readonly href: string;
  readonly class?: string;
  readonly current?: boolean;
  readonly children: JSX.Element;
}) => {
  const registry = useRegistry();
  return (
    <a
      href={props.href}
      class={props.class}
      aria-current={props.current === true ? 'page' : undefined}
      onClick={(event) => {
        if (isPlain(event) && go(registry, props.href)) event.preventDefault();
      }}
    >
      {props.children}
    </a>
  );
};

/** A line the build rendered from the course's own Markdown. */
export const Line = (props: { readonly html: string }) => <span innerHTML={props.html} />;

/** Paragraphs the build rendered from the course's own Markdown. */
export const Prose = (props: { readonly html: string }) => (
  <div class="prose" innerHTML={props.html} />
);

/** A served file, given to `children` once it is here, with the wait and the failure told in its place. */
export const File = <K extends SiteFile['_tag']>(props: {
  readonly name: string;
  readonly kind: K;
  readonly children: (file: Extract<SiteFile, { readonly _tag: K }>) => JSX.Element;
}) => {
  const state = useAtomValue(() => fileAtom(props.name));
  const send = useAtomSet(() => fileAtom(props.name));
  const isKind = (file: SiteFile): file is Extract<SiteFile, { readonly _tag: K }> =>
    file._tag === props.kind;
  const ready = () => {
    const now = state();
    return now._tag === 'Ready' && isKind(now.file) ? now.file : undefined;
  };
  return (
    <Show
      when={ready()}
      keyed
      fallback={
        <Show when={state()._tag === 'Failed'} fallback={<p role="status">Loading…</p>}>
          <div role="alert" class="failed">
            <p>This part did not load. Check the connection, then try again.</p>
            <button type="button" onClick={() => send('again')}>
              Try again
            </button>
          </div>
        </Show>
      }
    >
      {(file) => props.children(file)}
    </Show>
  );
};

/** Links to lessons by number and title. */
export const LessonLinks = (props: { readonly lessons: ReadonlyArray<LessonRef> }) => (
  <ul class="links">
    <For each={props.lessons}>
      {(lesson) => (
        <li>
          <Link href={to.lesson(lesson.n)}>
            {lesson.n}. {lesson.title}
          </Link>
        </li>
      )}
    </For>
  </ul>
);

/** Filters of one list, each a link, so a filtered list has an address. */
export const Filters = (props: {
  readonly label: string;
  readonly choices: ReadonlyArray<{
    readonly text: string;
    readonly href: string;
    readonly on: boolean;
  }>;
}) => (
  <nav class="filters" aria-label={props.label}>
    <For each={props.choices}>
      {(choice) => (
        <Link href={choice.href} current={choice.on} class="chip">
          {choice.text}
        </Link>
      )}
    </For>
  </nav>
);

/** The choice between what the pupil is given and the teacher's key, each at its own address. */
export const TeacherSwitch = (props: {
  readonly teacher: boolean;
  readonly href: (teacher: boolean) => string;
}) => {
  const registry = useRegistry();
  return (
    <ToggleGroup
      class="switch"
      aria-label="Which sheet"
      value={[props.teacher ? 'teacher' : 'pupil']}
      onValueChange={([value]) => {
        if (value !== undefined) go(registry, props.href(value === 'teacher'));
      }}
    >
      <Toggle value="pupil" class="chip">
        Pupil's sheet
      </Toggle>
      <Toggle value="teacher" class="chip">
        Teacher's key
      </Toggle>
    </ToggleGroup>
  );
};

/** The words for each kind of visual. */
export const KIND_WORDS: Readonly<Record<VisualKind, string>> = {
  have: 'We have it',
  found: 'Found',
  map: 'Map, found',
  draw: 'To draw',
  paint: 'To paint',
};
