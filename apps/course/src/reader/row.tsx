/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { type JSX, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createContext, createSignal, createUniqueId, For, onSettled, useContext } from 'solid-js';

import type { Opens, Run, Target } from '../content/schema.ts';
import { isPlain } from '../parts/link.tsx';
import { Link } from './go.ts';
import { hrefOf } from './url.ts';

/** What the links of one line do: open what they lead to beside the line, and close it again. */
interface Opener {
  readonly idOf: (target: Target) => string | undefined;
  readonly toggle: (target: Target, from: HTMLElement) => void;
}

const Line = createContext<Opener>({ idOf: () => undefined, toggle: () => undefined });

const Said = (props: { readonly run: Run; readonly target: Target }) => {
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

/** One run of a text as it is set, its words lit when they answer the question that is open. */
const Piece = (props: { readonly run: Run; readonly lit: string }) => (
  <Show
    when={props.run.page === undefined}
    fallback={
      <>
        <span class="pg" role="note" aria-label={`Page ${String(props.run.page)} begins`}>
          {props.run.page}
        </span>{' '}
      </>
    }
  >
    <span class={{ lit: props.lit !== '' && props.run.answers?.includes(props.lit) === true }}>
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
            when={target().kind === 'lesson'}
            fallback={<Said run={props.run} target={target()} />}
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
  </Show>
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
  readonly target: Target;
  readonly from: HTMLElement;
}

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
  const verse = () =>
    props.link.target.kind === 'verse' ? props.opens.verses[props.link.target.id] : undefined;
  const note = () =>
    props.link.target.kind === 'note' ? props.opens.notes[props.link.target.id] : undefined;
  return (
    <div
      class="opened"
      id={props.link.id}
      tabindex="-1"
      role="group"
      aria-label={verse()?.ref ?? note()?.title}
      ref={(element) => (box = element)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') props.close();
      }}
    >
      <Show when={verse()}>
        {(open) => (
          <>
            <p class="o-t">{open().ref}</p>
            <p class="o-v">
              <For each={open().verses}>
                {(each) => (
                  <>
                    <Show when={open().verses.length > 1}>
                      <sup class="vn">{each.n}</sup>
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
              <Link href={Option.getOrElse(hrefOf(props.link.target), () => '')}>
                Open this note
              </Link>
            </p>
          </>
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
  const isOf = (target: Target) => (link: OpenedLink) =>
    link.target.kind === target.kind && link.target.id === target.id;
  const close = (link: OpenedLink) => {
    setOpened((all) => all.filter((each) => each !== link));
    link.from.focus();
  };
  const opener: Opener = {
    idOf: (target) => opened().find(isOf(target))?.id,
    toggle: (target, from) => {
      const open = opened().find(isOf(target));
      if (open !== undefined) return close(open);
      setOpened((all) => [{ id: `${prefix}-${target.id}`, target, from }, ...all]);
    },
  };
  return (
    <div class={props.under === true ? 'under-row' : 'row'}>
      <Line value={opener}>{props.children}</Line>
      <div class={props.under === true ? 'nearout' : 'margin'} aria-live="polite">
        <For each={opened()}>
          {(link) => <Opened link={link} opens={props.opens} close={() => close(link)} />}
        </For>
        {props.beside}
      </div>
    </div>
  );
};
