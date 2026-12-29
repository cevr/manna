/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { type JSX, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createMemo, For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { Home, Lesson, WrittenFile } from '../content/schema.ts';
import { File } from '../parts/file.tsx';
import { Filters, KIND_WORDS, LessonLinks, Line, Link, Prose, TeacherSwitch } from './parts.tsx';
import { type FORMS, to } from './url.ts';

type FormName = (typeof FORMS)[number];

/** Every lesson under its part, or those of one stage of the ladder. */
export const LessonsPage = (props: { readonly home: Home; readonly stage: number }) => {
  const stage = createMemo(() => props.home.ladder.find((each) => each.at === props.stage));
  const isShown = (n: number) => {
    const only = stage();
    return only === undefined || (only.first <= n && n <= only.last);
  };
  return (
    <>
      <h1>Lessons</h1>
      <Filters
        label="Stage of the ladder"
        choices={[
          { text: 'All', href: to.lessons(), on: stage() === undefined },
          ...props.home.ladder.map((each) => ({
            text: String(each.at),
            href: to.lessons(each.at),
            on: stage() === each,
          })),
        ]}
      />
      <Show when={stage()} keyed>
        {(only) => (
          <div class="stage">
            <p>
              <strong>At {only.at} he knows:</strong> <Line html={only.knows} />
            </p>
            <p>
              <strong>He can:</strong> <Line html={only.can} />
            </p>
            <Show when={only.last === 0}>
              <p>
                No lesson comes before this. <Link href={to.lesson(1)}>Begin with lesson 1</Link>.
              </p>
            </Show>
          </div>
        )}
      </Show>
      <p>
        {props.home.written.length} of {props.home.parts.at(-1)?.last} lessons{' '}
        {props.home.written.length === 1 ? 'is' : 'are'} written:{' '}
        <For each={props.home.written}>
          {(n) => (
            <>
              <Link href={to.lesson(n)}>lesson {n}</Link>{' '}
            </>
          )}
        </For>
      </p>
      <File name={fileName.lessons} kind="Lessons">
        {(file) => (
          <For each={file.parts}>
            {(part) => (
              <Show when={part.lessons.some((lesson) => isShown(lesson.n))}>
                <section aria-labelledby={`part-${String(part.n)}`}>
                  <h2 id={`part-${String(part.n)}`}>
                    Part {part.n}. {part.title}
                  </h2>
                  <p class="aside">
                    <Line html={part.intro} />
                  </p>
                  <ul class="lessons">
                    <For each={part.lessons.filter((lesson) => isShown(lesson.n))}>
                      {(lesson) => (
                        <li>
                          <Link href={to.lesson(lesson.n)}>
                            <span class="n">{lesson.n}</span> {lesson.title}
                            <Show when={props.home.written.includes(lesson.n)}>
                              {' '}
                              <span class="tag written">written</span>
                            </Show>
                          </Link>
                          <span class="note">
                            <Line html={lesson.can} />
                          </span>
                        </li>
                      )}
                    </For>
                  </ul>
                </section>
              </Show>
            )}
          </For>
        )}
      </File>
    </>
  );
};

const Row = (props: { readonly term: string; readonly children: JSX.Element }) => (
  <div>
    <dt>{props.term}</dt>
    <dd>{props.children}</dd>
  </div>
);

const TAUGHT: ReadonlyArray<{ readonly form: FormName; readonly text: string }> = [
  { form: 'chapter', text: 'Chapter' },
  { form: 'guide', text: 'Study guide' },
  { form: 'outline', text: 'Outline study' },
  { form: 'sources', text: 'Sources' },
];

/** A written lesson a form at a time, its slides apart from the forms it is taught from. */
const Written = (props: {
  readonly lesson: number;
  readonly form: FormName;
  readonly teacher: boolean;
}) => {
  const shown = (file: WrittenFile) => {
    if (props.form === 'guide' && props.teacher) return file.key;
    return file[props.form];
  };
  return (
    <section class="written-lesson" aria-label="The lesson">
      <Filters
        label="The lesson's forms"
        choices={TAUGHT.map(({ form, text }) => ({
          text,
          href: to.lesson(props.lesson, form),
          on: props.form === form,
        }))}
      />
      <div class="extra">
        <p class="note">
          These are extra, for other occasions. You can teach the lesson without them.
        </p>
        <Filters
          label="Supplementary"
          choices={[
            {
              text: 'Slides',
              href: to.lesson(props.lesson, 'slides'),
              on: props.form === 'slides',
            },
          ]}
        />
      </div>
      <Show when={props.form === 'guide'}>
        <TeacherSwitch
          teacher={props.teacher}
          href={(teacher) => to.lesson(props.lesson, 'guide', teacher)}
        />
      </Show>
      <File name={fileName.written(props.lesson)} kind="Written">
        {(file) => (
          <div data-form={props.form}>
            <Show when={props.form !== 'chapter'}>
              <h2 class="form-title">{shown(file).title}</h2>
            </Show>
            <Prose html={shown(file).html} />
          </div>
        )}
      </File>
    </section>
  );
};

const LessonBody = (props: {
  readonly lesson: Lesson;
  readonly part: string;
  readonly children: JSX.Element;
}) => (
  <article>
    <p class="aside">{props.part}</p>
    <h1>
      {props.lesson.n}. {props.lesson.title}
    </h1>
    <p class="can">
      After it the learner can <Line html={props.lesson.can} />
    </p>
    {props.children}
    <dl class="block">
      <Row term="Needs first">
        <Show when={props.lesson.needs.length > 0} fallback="Nothing">
          <LessonLinks lessons={props.lesson.needs} />
        </Show>
      </Row>
      <Row term="Unlocks">
        <Show when={props.lesson.unlocks.length > 0} fallback="No later lesson rests on it">
          <LessonLinks lessons={props.lesson.unlocks} />
        </Show>
      </Row>
      <Row term="Scripture">
        <Line html={props.lesson.scripture} />
      </Row>
      <Row term="Sources">
        <ul class="sources">
          <For each={props.lesson.sources}>
            {(source) => (
              <li>
                <Show when={source.book !== ''} fallback={source.code}>
                  <cite>{source.book}</cite> ({source.code})
                </Show>{' '}
                {source.ref}
              </li>
            )}
          </For>
        </ul>
      </Row>
      <Row term="History">
        <Line html={props.lesson.history} />
      </Row>
      <Row term="Types">
        <Line html={props.lesson.types} />
      </Row>
      <Row term="Visuals">
        <ul class="visuals">
          <For each={props.lesson.visuals}>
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
              </li>
            )}
          </For>
        </ul>
      </Row>
      <Row term="Questions from">
        <ul class="links">
          <For each={props.lesson.questions}>
            {(question) => (
              <li>
                <For each={question}>
                  {(piece) => (
                    <Show when={Option.getOrUndefined(piece.sheet)} keyed fallback={piece.text}>
                      {(sheet) => (
                        <Link href={to.sheet(sheet.book, sheet.chapter)}>{piece.text}</Link>
                      )}
                    </Show>
                  )}
                </For>
              </li>
            )}
          </For>
        </ul>
      </Row>
      <Row term="Handbook study">
        <Line html={props.lesson.handbook} />
      </Row>
      <Show when={Option.getOrUndefined(props.lesson.care)} keyed>
        {(care) => (
          <div class="care">
            <dt>Take care</dt>
            <dd>
              <Line html={care} />
            </dd>
          </div>
        )}
      </Show>
    </dl>
  </article>
);

/** One lesson: what is written of it, and its whole block of the plan. */
export const LessonPage = (props: {
  readonly home: Home;
  readonly lesson: number;
  readonly part: number;
  readonly last: number;
  readonly form: FormName;
  readonly teacher: boolean;
}) => (
  <>
    <Turn
      label="Lessons"
      back={props.lesson > 1 ? to.lesson(props.lesson - 1) : undefined}
      up={{ text: 'All lessons', href: to.lessons() }}
      on={props.lesson < props.last ? to.lesson(props.lesson + 1) : undefined}
    />
    <File name={fileName.part(props.part)} kind="Part">
      {(file) => (
        <Show when={file.lessons.find((each) => each.n === props.lesson)} keyed>
          {(lesson) => (
            <LessonBody lesson={lesson} part={`Part ${String(file.n)}. ${file.title}`}>
              <Show when={props.home.written.includes(lesson.n)}>
                <Written lesson={lesson.n} form={props.form} teacher={props.teacher} />
                <h2>The plan for this lesson</h2>
              </Show>
            </LessonBody>
          )}
        </Show>
      )}
    </File>
  </>
);

/** The way to the page before, the list, and the page after. */
export const Turn = (props: {
  readonly label: string;
  readonly back: string | undefined;
  readonly up: { readonly text: string; readonly href: string };
  readonly on: string | undefined;
}) => (
  <nav class="turn" aria-label={props.label}>
    <Show when={props.back} keyed fallback={<span />}>
      {(href) => <Link href={href}>← Previous</Link>}
    </Show>
    <Link href={props.up.href}>{props.up.text}</Link>
    <Show when={props.on} keyed fallback={<span />}>
      {(href) => <Link href={href}>Next →</Link>}
    </Show>
  </nav>
);
