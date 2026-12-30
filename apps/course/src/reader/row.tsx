/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { type JSX, Match, Show, Switch } from '@solidjs/web';
import { Option } from 'effect';
import {
  createContext,
  createSignal,
  createUniqueId,
  For,
  onSettled,
  untrack,
  useContext,
} from 'solid-js';

import type { Aside, Opens, Run, Target } from '../content/schema.ts';
import { isPlain } from '../parts/link.tsx';
import { isBeside } from './beside.ts';
import { Link } from './go.ts';
import { hrefOf, to } from './url.ts';

/** What a line opens beside it: what a link leads to, a note the book prints, or the answer to a question. */
type Opening =
  | Target
  | { readonly kind: 'aside'; readonly aside: Aside; readonly letter: string }
  | { readonly kind: 'answer'; readonly runs: ReadonlyArray<Run> };

/** What the links of a text open, by what they lead to. */
export const OpensOf = createContext<Opens>({ verses: {}, notes: {} });

/** Shows what a link has just opened: sets it in its place beside the text, and brings it in sight. */
export type ShowOpened = (link: HTMLElement, box: HTMLElement) => void;
export const Showing = createContext<ShowOpened>(() => undefined);

/** A box to draw in a room, by its id. */
interface Box {
  readonly id: string;
  readonly draw: () => JSX.Element;
}

/** Where the links of a table or a drawing open, for a box has no room among their words. */
interface Room {
  readonly add: (box: Box) => void;
  readonly drop: (id: string) => void;
}
const Room = createContext<Option.Option<Room>>(Option.none());

let turns = 0;
/** The turn of what is opened now: how many things were opened before it, and it. */
export const nextTurn = () => {
  turns += 1;
  return String(turns);
};

/**
 * A link or a mark with what it opens. The box is written after the line that is pressed: on a
 * narrow screen it stands under that line, on a wide one beside it.
 */
const Openable = (props: {
  readonly opening: Opening;
  readonly children: (link: {
    readonly id: string | undefined;
    readonly toggle: (link: HTMLElement) => void;
  }) => JSX.Element;
}) => {
  const own = createUniqueId();
  const room = useContext(Room);
  const [from, setFrom] = createSignal<HTMLElement | undefined>(undefined);
  /** The link has the focus again. Its line comes into the window only where the box stood in the text. */
  const close = () => {
    const link = untrack(from);
    const preventScroll = isBeside(own);
    setFrom(undefined);
    Option.map(room, ({ drop }) => drop(own));
    link?.focus({ preventScroll });
  };
  const box = (link: () => HTMLElement) => (
    <Opened id={own} from={link()} opening={props.opening} close={close} />
  );
  return (
    <>
      {props.children({
        get id() {
          return from() === undefined ? undefined : own;
        },
        toggle: (link) => {
          if (untrack(from) !== undefined) return close();
          setFrom(link);
          Option.map(room, ({ add }) => add({ id: own, draw: () => box(() => link) }));
        },
      })}
      <Show when={Option.isNone(room) ? from() : undefined}>{(link) => box(link)}</Show>
    </>
  );
};

/** A link that opens what it leads to beside its line. */
const Beside = (props: { readonly run: Run; readonly target: Target }) => (
  <Openable opening={props.target}>
    {(link) => (
      <span class={{ nb: props.run.after !== undefined, fn: props.run.footnote === true }}>
        {props.run.before}
        <Show
          when={props.target.kind === 'note'}
          fallback={
            <button
              type="button"
              class="ref"
              aria-expanded={link.id === undefined ? 'false' : 'true'}
              aria-controls={link.id}
              onClick={(event) => link.toggle(event.currentTarget)}
            >
              <Stressed run={props.run} />
            </button>
          }
        >
          <a
            class="note"
            href={Option.getOrUndefined(hrefOf(props.target))}
            aria-expanded={link.id === undefined ? 'false' : 'true'}
            aria-controls={link.id}
            onClick={(event) => {
              if (!isPlain(event)) return;
              event.preventDefault();
              link.toggle(event.currentTarget);
            }}
          >
            <Stressed run={props.run} />
          </a>
        </Show>
        {props.run.after}
      </span>
    )}
  </Openable>
);

/** The small letter a word of the text and its note in the margin share. */
export const Letter = (props: { readonly letter: string }) => (
  <sup class="mk" aria-hidden="true">
    {props.letter}
  </sup>
);

/** The mark of a note the book prints, which opens it beside the line. */
const Mark = (props: { readonly aside: Aside; readonly letter: string }) => (
  <Openable opening={{ kind: 'aside', aside: props.aside, letter: props.letter }}>
    {(link) => (
      <span>
        <button
          type="button"
          class="ref lettered"
          aria-label={`The printed note, ${props.letter}`}
          aria-expanded={link.id === undefined ? 'false' : 'true'}
          aria-controls={link.id}
          onClick={(event) => link.toggle(event.currentTarget)}
        >
          <Letter letter={props.letter} />
        </button>
      </span>
    )}
  </Openable>
);

/** The answer to a question of a lesson, opened beside it as a verse is, with the place it comes from. */
export const Answer = (props: { readonly runs: ReadonlyArray<Run> }) => (
  <Openable opening={{ kind: 'answer', runs: props.runs }}>
    {(link) => (
      <span class="nb">
        <button
          type="button"
          class="ref reveal"
          aria-expanded={link.id === undefined ? 'false' : 'true'}
          aria-controls={link.id}
          onClick={(event) => link.toggle(event.currentTarget)}
        >
          Show the answer
        </button>
      </span>
    )}
  </Openable>
);

/** The words of a run as they are printed: plain, slanted or heavy. */
const Stressed = (props: { readonly run: Run }) => (
  <Show when={props.run.stress} fallback={props.run.text}>
    <Show when={props.run.stress === 'em'} fallback={<b>{props.run.text}</b>}>
      <em>{props.run.text}</em>
    </Show>
  </Show>
);

/** One run of a text as it is set, its words lit when they answer the question that is open. */
const Piece = (props: { readonly run: Run; readonly lit: string }) => (
  <Switch fallback={<Said run={props.run} lit={props.lit} />}>
    <Match when={props.run.page !== undefined}>
      <span class="pg" role="note" aria-label={`Page ${String(props.run.page)} begins`}>
        {props.run.page}
      </span>{' '}
    </Match>
    <Match when={props.run.turn === true}>
      <br />
    </Match>
    <Match when={props.run.aside}>
      {(aside) => <Mark aside={aside()} letter={props.run.letter ?? ''} />}
    </Match>
    <Match when={props.run.letter}>{(letter) => <Letter letter={letter()} />}</Match>
  </Switch>
);

/** The words of a run, stressed or linked as they are. */
const Said = (props: { readonly run: Run; readonly lit: string }) => (
  <span
    class={{
      fn: props.run.footnote === true && props.run.link === undefined,
      lit: props.lit !== '' && props.run.answers?.includes(props.lit) === true,
    }}
  >
    <Show when={props.run.link} fallback={<Stressed run={props.run} />}>
      {(target) => (
        <Show
          when={target().kind === 'lesson' || target().kind === 'chapter'}
          fallback={<Beside run={props.run} target={target()} />}
        >
          <span class={{ nb: props.run.after !== undefined }}>
            {props.run.before}
            <Link href={Option.getOrElse(hrefOf(target()), () => '')}>
              <Stressed run={props.run} />
            </Link>
            {props.run.after}
          </span>
        </Show>
      )}
    </Show>
  </span>
);

/** A text with its links, stresses and page marks. */
export const Runs = (props: { readonly runs: ReadonlyArray<Run>; readonly lit?: string }) => (
  <For each={props.runs}>{(run) => <Piece run={run} lit={props.lit ?? ''} />}</For>
);

/** A title or a name set outside the text, its links leading straight to their pages. */
export const Name = (props: { readonly runs: ReadonlyArray<Run> }) => (
  <For each={props.runs}>
    {(run) => (
      <Show
        when={Option.getOrUndefined(Option.flatMap(Option.fromUndefinedOr(run.link), hrefOf))}
        fallback={run.text}
      >
        {(href) => (
          <>
            {run.before}
            <Link href={href()}>{run.text}</Link>
            {run.after}
          </>
        )}
      </Show>
    )}
  </For>
);

/** The most verses that stand open whole; more of them scroll in their place. */
const MANY = 8;

const Opened = (props: {
  readonly id: string;
  readonly from: HTMLElement;
  readonly opening: Opening;
  readonly close: () => void;
}) => {
  const opens = useContext(OpensOf);
  const show = useContext(Showing);
  let box: HTMLElement | undefined;
  onSettled(() => {
    if (box === undefined) return;
    box.focus({ preventScroll: true });
    show(props.from, box);
  });
  const opening = untrack(() => props.opening);
  const turn = nextTurn();
  const verse = () => (opening.kind === 'verse' ? opens.verses[opening.id] : undefined);
  const noteId = opening.kind === 'note' ? opening.id : '';
  const note = () => opens.notes[noteId];
  const printed = () => (opening.kind === 'aside' ? opening : undefined);
  const answer = () => (opening.kind === 'answer' ? opening : undefined);
  const name = () => {
    if (answer() !== undefined) return 'The answer';
    return verse()?.ref ?? note()?.title ?? 'The printed note';
  };
  return (
    <div
      class="opened"
      data-turn={turn}
      id={props.id}
      tabindex="-1"
      role="group"
      aria-label={name()}
      ref={(element) => (box = element)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        props.close();
      }}
    >
      <Show when={verse()}>
        {(open) => (
          <>
            <p class="o-t">{open().ref}</p>
            <p
              class={['o-v', 'o-v long'][Number(open().verses.length > MANY)]}
              tabindex={open().verses.length > MANY ? 0 : undefined}
            >
              <For each={open().verses}>
                {(each) => (
                  <>
                    <Show when={open().verses.length > 1}>
                      <sup class="vn">
                        {each.chapter === undefined
                          ? each.n
                          : `${String(each.chapter)}:${String(each.n)}`}
                      </sup>
                    </Show>
                    {each.text}{' '}
                  </>
                )}
              </For>
            </p>
          </>
        )}
      </Show>
      <Show when={note()}>
        {(open) => (
          <>
            <p class="o-t">{open().title}</p>
            <p>{open().text}</p>
            <p>
              <Link href={to.note(noteId)}>Open this note</Link>
            </p>
          </>
        )}
      </Show>
      <Show when={printed()}>
        {(open) => (
          <p>
            <Room value={Option.none()}>
              <Letter letter={open().letter} />
              <Runs runs={open().aside.runs} />
            </Room>
          </p>
        )}
      </Show>
      <Show when={answer()}>
        {(open) => (
          <p>
            <Room value={Option.none()}>
              <Runs runs={open().runs} />
            </Room>
          </p>
        )}
      </Show>
      <button type="button" class="close" onClick={() => props.close()}>
        Close
      </button>
    </div>
  );
};

/** A line of the page, and what stands beside it at every time. */
export const Row = (props: { readonly children: JSX.Element; readonly beside?: JSX.Element }) => (
  <div class="row">
    {props.children}
    <div class="margin" aria-live="polite">
      {props.beside}
    </div>
  </div>
);

/**
 * A row of a table or a drawing: `children` is given the boxes its links open, to set under it. The
 * newest stands first, next to the row, so any that were left open do not push it out of sight.
 */
export const Roomed = (props: { readonly children: (boxes: JSX.Element) => JSX.Element }) => {
  const [boxes, setBoxes] = createSignal<ReadonlyArray<Box>>([]);
  const room: Room = {
    add: (box) => setBoxes((all) => [box, ...all]),
    drop: (id) => setBoxes((all) => all.filter((box) => box.id !== id)),
  };
  return (
    <Room value={Option.some(room)}>
      {props.children(<For each={boxes()}>{(box) => box.draw()}</For>)}
    </Room>
  );
};
