/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import { Match, Show, Switch } from '@solidjs/web';
import { Effect } from 'effect';
import { Machine } from 'effect-machine';
import * as ActorAtom from 'effect-machine/atom';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import { createEffect, createMemo, createUniqueId, For, untrack } from 'solid-js';

import type { Block, Opens, Passage, ReadChapter } from '../content/schema.ts';
import { Link } from './go.ts';
import { idsOf, keptMarks, type Mark, type Marks, nextOf, tallyOf } from './marks.ts';
import { Name, nextTurn } from './row.tsx';
import { StudyEvent, studyMachine, StudyState } from './study-machine.ts';
import { Article, Piece } from './text.tsx';
import { to } from './url.ts';

/**
 * Told to a passage, to stand as it was left: `c2` covered at its question 2, `u2` uncovered there.
 * Told how it stands already, it is open to read again.
 */
export const TURN_PASSAGE = 'turnpassage';

/** Where the head of the page ends, under which what is brought in sight has to stand. */
const HEAD = 88;

/** Brings what answers the question in sight between the head and the card that asks it. */
const bringAnswer = (passage: HTMLElement, card: HTMLElement) => {
  const answer = passage.querySelector('.lit') ?? passage;
  const { top, bottom } = answer.getBoundingClientRect();
  if (top >= HEAD && bottom <= card.getBoundingClientRect().top) return;
  window.scrollBy({ top: top - HEAD, behavior: 'instant' });
};

/**
 * One passage of the study with its questions, asked one at a time while its words are covered. The
 * control that takes the place of the one pressed has the focus and stands where that one stood. The
 * passage says how it stands as it is pressed, before it is drawn again.
 */
const Studied = (props: {
  readonly passage: Passage;
  readonly text: ReadonlyArray<Block>;
  readonly opens: Opens;
  readonly marks: Marks;
  readonly mark: (id: string, mark: Mark) => void;
}) => {
  const { asks } = untrack(() => props.passage);
  const ids = asks.map(({ id }) => id);
  const last = asks.length - 1;
  const asking = createUniqueId();
  const spawned = Atom.make(
    Machine.scoped(Machine.spawn(studyMachine(last)).pipe(Effect.tap((actor) => actor.start))),
  );
  const machine = Atom.writable(
    (get): StudyState => {
      const actor = get(spawned);
      if (!AsyncResult.isSuccess(actor)) return StudyState.Open;
      return get(ActorAtom.make(actor.value));
    },
    (ctx, event: StudyEvent) => {
      const actor = ctx.get(spawned);
      if (AsyncResult.isSuccess(actor)) ctx.set(ActorAtom.make(actor.value), event);
    },
  );
  const state = useAtomValue(() => machine);
  const send = useAtomSet(() => machine);
  let passage: HTMLElement | undefined;
  let card: HTMLElement | undefined;
  /** Where the card stood when a control of it was pressed, until the next is drawn. */
  let pressed: number | undefined;
  /** Says how the passage will stand, `` for open, with its turn among what is opened. */
  const say = (now: string) => {
    if (passage === undefined) return;
    if (now === '') {
      delete passage.dataset['now'];
      delete passage.dataset['turn'];
      return;
    }
    passage.dataset['now'] = now;
    passage.dataset['turn'] = nextTurn();
  };
  const act = (event: StudyEvent, now: string) => {
    pressed = card?.getBoundingClientRect().top;
    say(now);
    send(event);
  };
  const at = () => {
    const now = state();
    return now._tag === 'Open' ? undefined : now.at;
  };
  const ask = createMemo(() => asks[at() ?? -1]);
  const isAt = (tag: StudyState['_tag']) => state()._tag === tag;
  createEffect(
    () => state(),
    (now) => {
      if (pressed === undefined || passage === undefined || card === undefined) return;
      const moved = card.getBoundingClientRect().top - pressed;
      pressed = undefined;
      window.scrollBy({ top: moved, behavior: 'instant' });
      if (now._tag === 'Uncovered') bringAnswer(passage, card);
      card.querySelector<HTMLElement>('.main')?.focus({ preventScroll: true });
    },
  );
  createEffect(
    () => Object.keys(props.marks).length === 0,
    (isClear, before) => {
      if (!isClear || before !== false) return;
      say('');
      send(StudyEvent.Stop);
    },
  );
  const turned = (event: Event) => {
    if (!(event instanceof CustomEvent)) return;
    const to = String(event.detail);
    if (passage?.dataset['now'] === to) {
      say('');
      send(StudyEvent.Stop);
      return;
    }
    say(to);
    const question = { at: Number(to.slice(1)) };
    send(to.startsWith('u') ? StudyEvent.Show(question) : StudyEvent.Cover(question));
  };
  const cover = () => {
    const next = nextOf(ids, props.marks);
    act(StudyEvent.Cover({ at: next }), `c${String(next)}`);
  };
  const said = (mark: Mark) => {
    const now = at() ?? 0;
    act(StudyEvent.Marked, now >= last ? '' : `c${String(now + 1)}`);
    props.mark(ids[now] ?? '', mark);
  };
  const found = () => tallyOf(ids, props.marks);
  return (
    <div
      role="group"
      class={{ passage: true, covered: isAt('Covered'), uncovered: isAt('Uncovered') }}
      aria-label={`Passage with ${String(asks.length)} ${asks.length === 1 ? 'question' : 'questions'}`}
      data-asks={asks.length}
      ref={(element) => {
        passage = element;
        element.addEventListener(TURN_PASSAGE, turned);
      }}
    >
      <div class="words">
        <For each={props.text}>
          {(block) => (
            <Piece
              block={block}
              opens={props.opens}
              lit={isAt('Uncovered') ? (ask()?.id ?? '') : ''}
            />
          )}
        </For>
      </div>
      <div class="card" ref={(element) => (card = element)}>
        <Show
          when={ask()}
          fallback={
            <div class="bar">
              <button type="button" class="main" onClick={cover}>
                Cover it and answer
              </button>
              <span class="fine">
                <Show
                  when={found().left < asks.length}
                  fallback={`${String(asks.length)} ${asks.length === 1 ? 'question' : 'questions'}`}
                >
                  {found().found} of {asks.length} found
                </Show>
              </span>
            </div>
          }
        >
          {(now) => (
            <>
              <div id={asking}>
                <p class="fine">
                  <Switch>
                    <Match when={isAt('Covered')}>The passage is covered. </Match>
                    <Match when={isAt('Uncovered')}>The passage is uncovered. </Match>
                  </Switch>
                  Question {(at() ?? 0) + 1} of {asks.length}
                </p>
                <Show when={now().lead !== ''}>
                  <p class="fine">{now().lead}</p>
                </Show>
                <p class="a-q">{now().question}</p>
                <Show when={isAt('Uncovered')}>
                  <Show when={now().reply !== ''}>
                    <p class="a-r">{now().reply}</p>
                  </Show>
                  <Show when={now().verses.length > 0}>
                    <p class="fine">In the Bible: {now().verses.join('; ')}</p>
                  </Show>
                  <p class="fine">
                    <Show
                      when={now().words.length > 0}
                      fallback="The answer is in the passage. Did you have it?"
                    >
                      The answer is marked in the passage
                      <span class="heard">: {now().words.join(' … ')}</span>. Did you have it?
                    </Show>
                  </p>
                </Show>
              </div>
              <div class="bar">
                <Show
                  when={isAt('Uncovered')}
                  fallback={
                    <button
                      type="button"
                      class="main"
                      aria-describedby={asking}
                      onClick={() => act(StudyEvent.Uncover, `u${String(at() ?? 0)}`)}
                    >
                      Uncover
                    </button>
                  }
                >
                  <button
                    type="button"
                    class="main"
                    aria-describedby={asking}
                    onClick={() => said('right')}
                  >
                    Yes
                  </button>
                  <button type="button" class="main" onClick={() => said('again')}>
                    Not yet
                  </button>
                </Show>
                <button type="button" class="quiet" onClick={() => act(StudyEvent.Stop, '')}>
                  Stop and read
                </button>
              </div>
            </>
          )}
        </Show>
      </div>
    </div>
  );
};

/** A stretch of a chapter: a passage with its questions, or a block none is asked on. */
type Stretch = { readonly text: ReadonlyArray<Block>; readonly passage?: Passage };

/** A chapter's text cut into its passages and the blocks between them. */
const stretchesOf = ({ text, passages }: ReadChapter): ReadonlyArray<Stretch> => {
  const isIn = (block: Block, passage: Passage) =>
    'id' in block && block._tag !== 'Heading' && passage.blocks.includes(block.id);
  return text.flatMap((block): ReadonlyArray<Stretch> => {
    const passage = passages.find((each) => isIn(block, each));
    if (passage === undefined) return [{ text: [block] }];
    const own = text.filter((each) => isIn(each, passage));
    return [{ text: own, passage }].filter(() => own[0] === block);
  });
};

/** The study of a chapter: its text passage by passage, each to be covered and answered from memory, and the reader's tally. */
export const StudyPage = (props: { readonly chapter: ReadChapter }) => {
  const chapter = untrack(() => props.chapter);
  const ids = idsOf(chapter);
  const kept = keptMarks(chapter);
  const marks = useAtomValue(() => kept);
  const setMarks = useAtomSet(() => kept);
  const tally = createMemo(() => tallyOf(ids, marks()));
  const home = to.chapter(chapter.book.id, chapter.n);
  return (
    <Article class="study">
      <p class="kicker">
        <Link href={to.book(chapter.book.id)}>{chapter.book.title}</Link>, by {chapter.book.author}{' '}
        · <Link href={home}>Chapter {chapter.printed}</Link> · Study
      </p>
      <h1>
        <Name runs={chapter.heading} />
      </h1>
      <Show when={ids.length > 0} fallback={<p>We have no study for this chapter yet.</p>}>
        <p class="lead">
          Read a passage. Cover it, and answer aloud or in your head. Then uncover it and see if you
          were right.
        </p>
        <div class="tally">
          <p role="status">
            <Show when={tally().left < ids.length} fallback={`${String(ids.length)} questions`}>
              {tally().found} found, {tally().notYet} not yet, {tally().left} to go
            </Show>
          </p>
          <div class="meter" aria-hidden="true">
            <i class="m-found" style={{ 'flex-grow': tally().found }} />
            <i class="m-yet" style={{ 'flex-grow': tally().notYet }} />
            <i style={{ 'flex-grow': tally().left }} />
          </div>
        </div>
        <For each={stretchesOf(chapter)}>
          {(stretch) => (
            <Show
              when={stretch.passage}
              fallback={
                <For each={stretch.text}>
                  {(block) => <Piece block={block} opens={chapter.opens} />}
                </For>
              }
            >
              {(passage) => (
                <Studied
                  passage={passage()}
                  text={stretch.text}
                  opens={chapter.opens}
                  marks={marks()}
                  mark={(id, mark) => setMarks({ ...marks(), [id]: mark })}
                />
              )}
            </Show>
          )}
        </For>
        <section class="end">
          <h2 class="label">Your tally</h2>
          <p>
            So far you have found {tally().found} of {ids.length} answers.
          </p>
          <p class="fine">Your tally is kept only in this browser. We do not send it anywhere.</p>
          <p>
            <button type="button" class="quiet" onClick={() => setMarks({})}>
              Clear my tally
            </button>
          </p>
        </section>
      </Show>
      <p class="back">
        <Link class="on" href={home}>
          Back to the chapter
        </Link>
      </p>
    </Article>
  );
};
