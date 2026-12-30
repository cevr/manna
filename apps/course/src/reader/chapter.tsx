/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import { Show } from '@solidjs/web';
import { Effect, Option } from 'effect';
import { Machine } from 'effect-machine';
import * as ActorAtom from 'effect-machine/atom';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createSignal, For, untrack } from 'solid-js';

import type { Ask, Block, ChapterRef, ReadChapter } from '../content/schema.ts';
import { AskEvent, askMachine, AskState } from './ask-machine.ts';
import { keyOf, type Mark, type Marks, marksAtom, tallyOf } from './marks.ts';
import { Link } from './go.ts';
import { Name, nextTurn } from './row.tsx';
import { Article, Piece, Step, Ties } from './text.tsx';
import { to } from './url.ts';

const MARKED: Readonly<Record<Mark, string>> = { right: ', right', again: ', to look at again' };

/** Told to a card of questions, to show the answer of the question it names, or to hide it if it is shown. */
export const TURN_CARD = 'turncard';

/**
 * The questions that stand beside one block, one at a time. While it shows an answer, the card says
 * whose, and its turn among what is opened: it says so as it is pressed, before it is drawn again.
 * `light` is told whose answer is shown, or none.
 */
const Asks = (props: {
  readonly asks: ReadonlyArray<Ask>;
  readonly marks: Marks;
  readonly mark: (id: string, mark: Mark) => void;
  readonly light: (id: string) => void;
}) => {
  const asks = untrack(() => props.asks);
  const start = untrack(() =>
    Math.max(
      0,
      asks.findIndex((ask) => props.marks[ask.id] === undefined),
    ),
  );
  const spawned = Atom.make(
    Machine.scoped(
      Machine.spawn(askMachine(start, asks.length - 1)).pipe(Effect.tap((actor) => actor.start)),
    ),
  );
  const machine = Atom.writable(
    (get): AskState => {
      const actor = get(spawned);
      if (!AsyncResult.isSuccess(actor)) return AskState.Asking({ at: start });
      return get(ActorAtom.make(actor.value));
    },
    (ctx, event: AskEvent) => {
      const actor = ctx.get(spawned);
      if (AsyncResult.isSuccess(actor)) ctx.set(ActorAtom.make(actor.value), event);
    },
  );
  const state = useAtomValue(() => machine);
  const send = useAtomSet(() => machine);
  let card: HTMLElement | undefined;
  let hasActed = false;
  /** Sends what a button says; the button that takes its place then has the focus it had. */
  const act = (event: AskEvent) => {
    hasActed = true;
    send(event);
  };
  const at = () => state().at;
  const ask = createMemo(() => asks[at()]);
  const isShown = () => state()._tag === 'Shown';
  createEffect(
    () => state(),
    () => {
      if (!hasActed) return;
      hasActed = false;
      card?.querySelector<HTMLElement>('.main')?.focus({ preventScroll: true });
    },
  );
  createEffect(
    () => (isShown() ? (ask()?.id ?? '') : ''),
    (id) => {
      props.light(id);
    },
  );
  const show = (asked: number) => {
    card?.setAttribute('data-shown', String(asked));
    card?.setAttribute('data-turn', nextTurn());
    return AskEvent.Show({ at: asked });
  };
  const hide = (then: AskEvent) => {
    card?.removeAttribute('data-shown');
    card?.removeAttribute('data-turn');
    return then;
  };
  createEffect(
    () => Object.keys(props.marks).length === 0,
    (isClear, before) => {
      if (!isClear || before !== false) return;
      send(hide(AskEvent.Cleared));
    },
  );
  const turned = (event: Event) => {
    if (!(event instanceof CustomEvent)) return;
    const asked = Number(event.detail);
    if (card?.dataset['shown'] === String(asked)) send(hide(AskEvent.Hide));
    else send(show(asked));
  };
  const said = (mark: Mark) => {
    const now = ask();
    if (now !== undefined) props.mark(now.id, mark);
    act(hide(AskEvent.Marked));
  };
  return (
    <Show when={ask()}>
      {(now) => (
        <div
          class="ask"
          data-asks={asks.length}
          ref={(element) => {
            card = element;
            element.addEventListener(TURN_CARD, turned);
          }}
        >
          <p class="a-n">
            Question {at() + 1} of {asks.length}
            {props.marks[now().id] === undefined ? '' : MARKED[props.marks[now().id] ?? 'again']}
          </p>
          <Show when={now().lead !== ''}>
            <p class="a-lead">{now().lead}</p>
          </Show>
          <p class="a-q">{now().question}</p>
          <Show
            when={isShown()}
            fallback={
              <div class="bar">
                <button type="button" class="main" onClick={() => act(show(at()))}>
                  Show the answer
                </button>
                <Show when={at() > 0}>
                  <button type="button" class="quiet" onClick={() => act(AskEvent.Back)}>
                    Back
                  </button>
                </Show>
                <Show when={at() < asks.length - 1}>
                  <button type="button" class="quiet" onClick={() => act(AskEvent.Next)}>
                    Next
                  </button>
                </Show>
              </div>
            }
          >
            <p class="a-a">{now().words.join(' … ')}</p>
            <p class="a-m">Did you have it?</p>
            <div class="bar">
              <button type="button" class="main" onClick={() => said('right')}>
                Yes
              </button>
              <button type="button" class="main" onClick={() => said('again')}>
                Not yet
              </button>
            </div>
          </Show>
        </div>
      )}
    </Show>
  );
};

/** One block of the chapter with its questions beside it, the shown answer's words lit in it. */
const AskedPiece = (props: {
  readonly block: Block;
  readonly chapter: ReadChapter;
  readonly marks: Marks;
  readonly mark: (id: string, mark: Mark) => void;
}) => {
  const [lit, setLit] = createSignal('');
  const asks = createMemo(() => {
    const { block, chapter } = props;
    if (!('id' in block) || block.id === '') return [];
    return chapter.asks.filter((ask) => ask.block === block.id);
  });
  return (
    <Piece
      block={props.block}
      opens={props.chapter.opens}
      lit={lit()}
      beside={
        <Show when={asks().length > 0}>
          <Asks asks={asks()} marks={props.marks} mark={props.mark} light={setLit} />
        </Show>
      }
    />
  );
};

/** A chapter of an old book, its questions beside the lines that answer them if it has any, and how the reader stands. */
export const ChapterPage = (props: { readonly chapter: ReadChapter }) => {
  const chapter = untrack(() => props.chapter);
  const ids = chapter.asks.map((ask) => ask.id);
  const kept = marksAtom(keyOf(chapter.book.id, chapter.n), ids);
  const marks = useAtomValue(() => kept);
  const setMarks = useAtomSet(() => kept);
  const tally = createMemo(() => tallyOf(ids, marks()));
  const done = () => tally().right + tally().again;
  const isAsked = ids.length > 0;
  const step = (says: string, at: Option.Option<ChapterRef>) => (
    <Step
      says={says}
      to={Option.map(at, ({ n, printed, title }) => ({
        href: to.chapter(chapter.book.id, n),
        text: `${String(printed)}. ${title}`,
      }))}
    />
  );
  return (
    <Article class={['', 'study'][Number(isAsked)]}>
      <p class="kicker">
        <Link href={to.book(chapter.book.id)}>{chapter.book.title}</Link>, by {chapter.book.author}
        <Show when={chapter.section !== ''}> · {chapter.section}</Show> · Chapter {chapter.printed}
      </p>
      <h1>
        <Name runs={chapter.heading} />
      </h1>
      <Show when={chapter.supplied}>
        <p class="fine">
          The heading of this chapter is missing from our copy. We took its title from the book’s
          own list of questions.
        </p>
      </Show>
      <Show when={isAsked}>
        <p class="lead">
          Read the page. Each question is beside the lines where you will find its answer. Think of
          your answer, then look.
        </p>
        <div class="tally" role="status" aria-live="polite">
          <Show when={done() > 0} fallback={`${String(ids.length)} questions in this chapter`}>
            {tally().right} right, {tally().again} to look at again, {tally().left} still to answer
          </Show>
        </div>
      </Show>
      <For each={chapter.text}>
        {(block) => (
          <AskedPiece
            block={block}
            chapter={chapter}
            marks={marks()}
            mark={(id, mark) => setMarks({ ...marks(), [id]: mark })}
          />
        )}
      </For>
      <Show when={isAsked}>
        <section class="end">
          <h2 class="label">Your marks</h2>
          <p>
            <Show when={done() > 0} fallback="You have not marked an answer yet.">
              You have answered {done()} of {ids.length}. You got {tally().right} right.
            </Show>
          </p>
          <p>
            <button type="button" class="quiet" onClick={() => setMarks({})}>
              Clear my marks
            </button>
          </p>
          <p class="fine">
            Your marks are kept only in this browser. We do not send them anywhere.
          </p>
        </section>
      </Show>
      <Ties title="Linked from" ties={chapter.linkedFrom} />
      <nav class="step" aria-label="Chapters">
        {step('Before this', chapter.before)}
        {step('After this', chapter.after)}
      </nav>
    </Article>
  );
};
