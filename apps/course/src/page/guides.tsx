/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useRegistry } from '@manna/atom-solid';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import { fileName } from '../content/names.ts';
import type { BookId, Guide, Home, Item, SheetFile } from '../content/schema.ts';
import { go } from './go.ts';
import { Turn } from './lessons.tsx';
import { File, Line, Link, Prose } from './parts.tsx';
import { to } from './url.ts';

const counted = (count: number, one: string, many: string) =>
  `${count.toLocaleString('en')} ${count === 1 ? one : many}`;

const itemsOf = (guide: Guide) => {
  if (guide.items === 0) return `${guide.planned} questions planned`;
  const exercises = guide.sheets.reduce((sum, sheet) => sum + sheet.exercises, 0);
  const questions = counted(guide.items - exercises, 'question', 'questions');
  if (exercises === 0) return questions;
  return `${questions} and ${counted(exercises, 'exercise', 'exercises')}`;
};

/** The nine books, each with where its guide stands. */
export const GuidesPage = () => (
  <>
    <h1>Study guides</h1>
    <File name={fileName.guides} kind="Guides">
      {(file) => (
        <ul class="work">
          <For each={file.guides}>
            {(guide) => (
              <li>
                <Link href={to.book(guide.id)}>{guide.title}</Link>
                <span class="state" data-state={guide.state}>
                  {guide.state}
                </span>
                <strong>
                  {counted(guide.chapters, 'chapter', 'chapters')}, {itemsOf(guide)}
                </strong>
                <span class="note">
                  {guide.author}. {guide.note}
                </span>
              </li>
            )}
          </For>
        </ul>
      )}
    </File>
  </>
);

const Weights = (props: { readonly guide: Guide }) => (
  <Show
    when={props.guide.weights.length > 0}
    fallback={<p>All {props.guide.chapters} chapters are core: they are made first.</p>}
  >
    <h2>Which chapters come first</h2>
    <dl class="block">
      <For each={props.guide.weights}>
        {(weight) => (
          <div>
            <dt>{weight.name}</dt>
            <dd>
              <strong>
                {counted(weight.count, 'chapter', 'chapters')}, about {weight.questions} questions
              </strong>
              <br />
              {weight.chapters}
            </dd>
          </div>
        )}
      </For>
    </dl>
  </Show>
);

/** One book's guide: its chapters' questions, or what is planned for it. */
export const BookPage = (props: { readonly book: BookId }) => (
  <File name={fileName.guides} kind="Guides">
    {(file) => (
      <Show when={file.guides.find((each) => each.id === props.book)} keyed>
        {(guide) => (
          <>
            <p class="aside">
              <Link href={to.guides()}>Study guides</Link>
            </p>
            <h1>{guide.title}</h1>
            <p>
              {guide.author}. {counted(guide.chapters, 'chapter', 'chapters')}, {itemsOf(guide)}.{' '}
              <span class="state" data-state={guide.state}>
                {guide.state}
              </span>
            </p>
            <Show when={guide.note !== ''}>
              <p>{guide.note}</p>
            </Show>
            <Show when={guide.documents.length > 0}>
              <h2>For the teacher</h2>
              <ul class="links">
                <For each={guide.documents}>
                  {(document) => (
                    <li>
                      <Link href={to.document(guide.id, document.id)}>{document.title}</Link>
                    </li>
                  )}
                </For>
              </ul>
            </Show>
            <Show when={guide.sheets.length > 0} fallback={<Weights guide={guide} />}>
              <h2>Questions by chapter</h2>
              <ul class="lessons">
                <For each={guide.sheets}>
                  {(sheet) => (
                    <li>
                      <Link href={to.sheet(guide.id, sheet.n)}>
                        <span class="n">{sheet.label}</span> {sheet.title}
                      </Link>
                      <span class="note">
                        {counted(sheet.questions, 'question', 'questions')}
                        <Show when={sheet.exercises > 0}>
                          , {counted(sheet.exercises, 'exercise', 'exercises')}
                        </Show>
                      </span>
                    </li>
                  )}
                </For>
              </ul>
            </Show>
          </>
        )}
      </Show>
    )}
  </File>
);

const Answers = (props: { readonly item: Item }) => (
  <div class="answer">
    <Show when={props.item.ref !== ''}>
      <p class="ref">{props.item.ref}</p>
    </Show>
    <Show when={props.item.note !== ''}>
      <p>{props.item.note}</p>
    </Show>
    <For each={props.item.answers}>
      {(answer) => (
        <div>
          <Show when={props.item.answers.length > 1}>
            <p class="asked">{answer.question}</p>
          </Show>
          <For each={answer.words}>{(words) => <p class="words">{words}</p>}</For>
          <p class="ref">{answer.ref}</p>
        </div>
      )}
    </For>
  </div>
);

const Items = (props: { readonly items: ReadonlyArray<Item>; readonly teacher: boolean }) => (
  <ol class="sheet">
    <For each={props.items}>
      {(item, at) => (
        <>
          <Show when={item.section !== '' && item.section !== props.items[at() - 1]?.section}>
            <li class="under">
              <h2>{item.section}</h2>
            </li>
          </Show>
          <li value={item.n}>
            <Line html={item.text} />
            <Show when={props.teacher}>
              <Answers item={item} />
            </Show>
          </li>
        </>
      )}
    </For>
  </ol>
);

const Sheet = (props: { readonly sheet: SheetFile; readonly teacher: boolean }) => {
  const registry = useRegistry();
  return (
    <>
      <h1>
        {props.sheet.label}. {props.sheet.title}
      </h1>
      <ToggleGroup
        class="switch"
        aria-label="Which sheet"
        value={[props.teacher ? 'teacher' : 'pupil']}
        onValueChange={([value]) => {
          if (value !== undefined)
            go(registry, to.sheet(props.sheet.book, props.sheet.n, value === 'teacher'));
        }}
      >
        <Toggle value="pupil" class="chip">
          Pupil's sheet
        </Toggle>
        <Toggle value="teacher" class="chip">
          Teacher's key
        </Toggle>
      </ToggleGroup>
      <Show when={props.teacher && props.sheet.book !== 'cis'}>
        <p class="aside">
          Haskell printed no answers.
          {props.sheet.book === 'sdp'
            ? ' Each reference is the paragraph of the book the question asks about.'
            : ' Each reference is where the question itself is printed.'}
        </p>
      </Show>
      <Items items={props.sheet.questions} teacher={props.teacher} />
      <Show when={props.sheet.exercises.length > 0}>
        <h2>Exercises on type and antitype</h2>
        <Items items={props.sheet.exercises} teacher={props.teacher} />
      </Show>
      <Show when={props.teacher && props.sheet.teacher !== ''}>
        <h2>Notes for the teacher</h2>
        <Prose html={props.sheet.teacher} />
      </Show>
    </>
  );
};

/** One chapter's questions: the pupil's sheet, or with the switch on, the teacher's key. */
export const SheetPage = (props: {
  readonly home: Home;
  readonly book: BookId;
  readonly chapter: number;
  readonly teacher: boolean;
}) => {
  const chapters = () => props.home.sheets.find((each) => each.book === props.book)?.chapters ?? 0;
  return (
    <>
      <Turn
        label="Chapters"
        back={
          props.chapter > 1 ? to.sheet(props.book, props.chapter - 1, props.teacher) : undefined
        }
        up={{ text: 'All chapters', href: to.book(props.book) }}
        on={
          props.chapter < chapters()
            ? to.sheet(props.book, props.chapter + 1, props.teacher)
            : undefined
        }
      />
      <File name={fileName.sheet(props.book, props.chapter)} kind="Sheet">
        {(sheet) => <Sheet sheet={sheet} teacher={props.teacher} />}
      </File>
    </>
  );
};
