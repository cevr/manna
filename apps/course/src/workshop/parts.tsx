/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useRegistry } from '@manna/atom-solid';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For } from 'solid-js';

import type { LessonRef, VisualKind } from '../content/schema.ts';
import { linkOf } from '../parts/link.tsx';
import { go } from './go.ts';
import { to } from './url.ts';

/** A link within the workshop: a real address, followed without the page loading again. */
export const Link = linkOf(go);

/** A line the build rendered from the course's own Markdown. */
export const Line = (props: { readonly html: string }) => <span innerHTML={props.html} />;

/** Paragraphs the build rendered from the course's own Markdown. */
export const Prose = (props: { readonly html: string }) => (
  <div class="prose" innerHTML={props.html} />
);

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
