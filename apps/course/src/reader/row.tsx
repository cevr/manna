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
import { Link } from './go.ts';
import { hrefOf, to } from './url.ts';

/** What a line opens beside it: what a link leads to, or a note the book prints. */
type Opening = Target | { readonly kind: 'aside'; readonly id: string; readonly aside: Aside };

/** What the links and marks of one line do: open what they stand for beside the line, and close it again. */
interface Opener {
  readonly idOf: (opening: Opening) => string | undefined;
  readonly toggle: (opening: Opening, from: HTMLElement) => void;
}

const Line = createContext<Opener>({ idOf: () => undefined, toggle: () => undefined });

/** A link that opens what it leads to beside its line. */
const Beside = (props: { readonly run: Run; readonly target: Target }) => {
  const line = useContext(Line);
  const id = () => line.idOf(props.target);
  const link = () => (
    <Show
      when={props.target.kind === 'note'}
      fallback={
        <button
          type="button"
          class="ref"
          aria-expanded={id() === undefined ? 'false' : 'true'}
          aria-controls={id()}
          onClick={(event) => line.toggle(props.target, event.currentTarget)}
        >
          {props.run.text}
        </button>
      }
    >
      <a
        class="note"
        href={Option.getOrUndefined(hrefOf(props.target))}
        aria-expanded={id() === undefined ? 'false' : 'true'}
        aria-controls={id()}
        onClick={(event) => {
          if (!isPlain(event)) return;
          event.preventDefault();
          line.toggle(props.target, event.currentTarget);
        }}
      >
        {props.run.text}
      </a>
    </Show>
  );
  return (
    <span class={{ nb: props.run.after !== undefined, fn: props.run.footnote === true }}>
      {props.run.before}
      {link()}
      {props.run.after}
    </span>
  );
};

/** The mark of a note the book prints, which opens it beside the line. */
const Mark = (props: { readonly aside: Aside }) => {
  const line = useContext(Line);
  const own = createUniqueId();
  const opening = (): Opening => ({ kind: 'aside', id: own, aside: props.aside });
  const id = () => line.idOf(opening());
  return (
    <span class="fn">
      <button
        type="button"
        class="ref"
        aria-label={`The printed note, ${props.aside.mark}`}
        aria-expanded={id() === undefined ? 'false' : 'true'}
        aria-controls={id()}
        onClick={(event) => line.toggle(opening(), event.currentTarget)}
      >
        {props.aside.mark.toLowerCase()}
      </button>
    </span>
  );
};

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
    <Match when={props.run.aside}>{(aside) => <Mark aside={aside()} />}</Match>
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
    <Show
      when={props.run.link}
      fallback={
        <Show when={props.run.stress} fallback={props.run.text}>
          <Show when={props.run.stress === 'em'} fallback={<b>{props.run.text}</b>}>
            <em>{props.run.text}</em>
          </Show>
        </Show>
      }
    >
      {(target) => (
        <Show
          when={target().kind === 'lesson' || target().kind === 'chapter'}
          fallback={<Beside run={props.run} target={target()} />}
        >
          <span class={{ nb: props.run.after !== undefined }}>
            {props.run.before}
            <Link href={Option.getOrElse(hrefOf(target()), () => '')}>{props.run.text}</Link>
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

interface OpenedLink {
  readonly id: string;
  readonly opening: Opening;
  readonly from: HTMLElement;
}

/** The most verses that stand open whole; more of them scroll in their place. */
const MANY = 8;

const Opened = (props: {
  readonly link: OpenedLink;
  readonly opens: Opens;
  readonly close: () => void;
}) => {
  let box: HTMLElement | undefined;
  onSettled(() => {
    box?.focus({ preventScroll: true });
    box?.scrollIntoView({ block: 'nearest' });
  });
  const opening = untrack(() => props.link.opening);
  const verse = () => (opening.kind === 'verse' ? props.opens.verses[opening.id] : undefined);
  const note = () => (opening.kind === 'note' ? props.opens.notes[opening.id] : undefined);
  const aside = () => (opening.kind === 'aside' ? opening.aside : undefined);
  return (
    <div
      class="opened"
      id={props.link.id}
      tabindex="-1"
      role="group"
      aria-label={verse()?.ref ?? note()?.title ?? 'The printed note'}
      ref={(element) => (box = element)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') props.close();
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
              <Link href={to.note(opening.id)}>Open this note</Link>
            </p>
          </>
        )}
      </Show>
      <Show when={aside()}>
        {(open) => (
          <p>
            <Runs runs={open().runs} />
          </p>
        )}
      </Show>
      <button type="button" class="close" onClick={() => props.close()}>
        Close
      </button>
    </div>
  );
};

/** A line of the page with what stands beside it: what its links open, then `beside`. */
export const Row = (props: {
  readonly opens: Opens;
  readonly children: JSX.Element;
  readonly beside?: JSX.Element;
  /** What stands under the line at every width, in place of the margin. */
  readonly under?: boolean;
}) => {
  const prefix = createUniqueId();
  const [opened, setOpened] = createSignal<ReadonlyArray<OpenedLink>>([]);
  const isOf = (opening: Opening) => (link: OpenedLink) =>
    link.opening.kind === opening.kind && link.opening.id === opening.id;
  /** Closes what a link opened, and with it what was opened from within that. */
  const close = (link: OpenedLink) => {
    const box = document.getElementById(link.id);
    setOpened((all) => all.filter((each) => each !== link && box?.contains(each.from) !== true));
    link.from.focus();
  };
  const opener: Opener = {
    idOf: (opening) => opened().find(isOf(opening))?.id,
    toggle: (opening, from) => {
      const open = opened().find(isOf(opening));
      if (open !== undefined) return close(open);
      setOpened((all) => [{ id: `${prefix}-${opening.id}`, opening, from }, ...all]);
    },
  };
  return (
    <div class={props.under === true ? 'under-row' : 'row'}>
      <Line value={opener}>
        {props.children}
        <div class={props.under === true ? 'nearout' : 'margin'} aria-live="polite">
          <For each={opened()}>
            {(link) => <Opened link={link} opens={props.opens} close={() => close(link)} />}
          </For>
          {props.beside}
        </div>
      </Line>
    </div>
  );
};
