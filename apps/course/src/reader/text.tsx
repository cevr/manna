/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { type JSX, Match, Show, Switch } from '@solidjs/web';
import { createEffect, For, onCleanup } from 'solid-js';

import type { Block, Opens, Run, Target, Tie } from '../content/schema.ts';
import { GreatImage } from './great-image.tsx';
import { Link } from './go.ts';
import { moveToShow, placed } from './margin.ts';
import { OpensOf, Roomed, Row, Runs, Showing, type ShowOpened } from './row.tsx';
import { hrefOf } from './url.ts';
import { Option } from 'effect';

const WIDE = '(min-width: 64rem)';
/** What stands beside the text: what a row keeps there, and what its links open. */
const things = (article: HTMLElement) =>
  [...article.querySelectorAll<HTMLElement>('.margin, .opened')].filter(
    (thing) =>
      thing.offsetHeight > 0 && !thing.parentElement?.closest('.margin, .opened, .under-row'),
  );

const topOf = (element: Element) => element.getClientRects()[0]?.top ?? 0;

/** The top of the line a thing stands beside: the link that opened it, or the row it is kept by. */
const lineOf = (thing: HTMLElement) =>
  topOf(document.querySelector(`[aria-controls="${thing.id}"]`) ?? thing.parentElement ?? thing);

/** The turn of what was opened last in a thing, itself or a part of it. */
const turnOf = (thing: HTMLElement) =>
  Math.max(
    0,
    ...[thing, ...thing.querySelectorAll<HTMLElement>('[data-turn]')].map(({ dataset }) =>
      Number(dataset['turn'] ?? 0),
    ),
  );

/** Where a thing was set, and the level of its line then, each from the top of the article. */
interface Stood {
  readonly top: number;
  readonly level: number;
}

/**
 * On a wide screen, sets each thing beside its line and never on top of another. Where that moves
 * the one the reader is in, though its line has not moved, the page goes with it, so it stays where
 * it was in the window.
 */
const placeMargins = (article: HTMLElement, stood: WeakMap<HTMLElement, Stood>) => {
  if (!window.matchMedia(WIDE).matches) {
    for (const thing of article.querySelectorAll<HTMLElement>('.margin, .opened')) {
      thing.style.top = '';
      stood.delete(thing);
    }
    article.style.minHeight = '';
    return;
  }
  const from = topOf(article);
  const all = things(article)
    .map((thing) => ({
      thing,
      level: lineOf(thing) - from,
      height: thing.offsetHeight,
      turn: turnOf(thing),
    }))
    .toSorted((a, b) => a.level - b.level);
  const tops = placed(all);
  let end = 0;
  let moved = 0;
  all.forEach(({ thing, height, level }, each) => {
    const top = tops[each] ?? 0;
    const within = topOf(thing.offsetParent ?? article) - from;
    thing.style.top = `${String(top - within)}px`;
    end = Math.max(end, top + height);
    const was = stood.get(thing);
    const isSameLine = was !== undefined && Math.abs(was.level - level) < 1;
    if (isSameLine && thing.contains(document.activeElement)) moved = top - was.top;
    stood.set(thing, { top, level });
  });
  article.style.minHeight = `${String(end)}px`;
  if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: 'instant' });
};

/** A page's one column of text, with the margin beside it kept in order as anything opens or closes. */
export const Article = (props: { readonly class?: string; readonly children: JSX.Element }) => {
  let article: HTMLElement | undefined;
  const stood = new WeakMap<HTMLElement, Stood>();
  const place = () => {
    if (article !== undefined) placeMargins(article, stood);
  };
  const observer = new ResizeObserver(place);
  onCleanup(() => observer.disconnect());
  const show: ShowOpened = (link, box) => {
    observer.observe(box);
    place();
    const by = moveToShow(
      { top: topOf(link) },
      box.getBoundingClientRect(),
      document.documentElement.clientHeight,
    );
    if (by > 0) window.scrollBy({ top: by });
  };
  createEffect(
    () => props.class,
    () => {
      if (article === undefined) return;
      observer.observe(document.body);
      for (const margin of article.querySelectorAll('.margin')) observer.observe(margin);
    },
  );
  return (
    <article class={`page text ${props.class ?? ''}`} ref={(element) => (article = element)}>
      <Showing value={show}>{props.children}</Showing>
    </article>
  );
};

const Gloss = (props: { readonly gloss: Extract<Block, { readonly _tag: 'Words' }>['gloss'] }) => (
  <Show when={props.gloss.length > 0}>
    <dl class="gloss">
      <For each={props.gloss}>
        {(each) => (
          <div>
            <dt>{each.term}</dt>
            <dd>{each.means}</dd>
          </div>
        )}
      </For>
    </dl>
  </Show>
);

/** A printed reference, leading to the chapter it cites where that is here. */
export const Code = (props: { readonly text: string; readonly cites?: Target | undefined }) => (
  <Show when={props.text !== ''}>
    {' '}
    <span class="code">
      <Show
        when={Option.getOrUndefined(Option.flatMap(Option.fromUndefinedOr(props.cites), hrefOf))}
        fallback={props.text}
      >
        {(href) => <Link href={href()}>{props.text}</Link>}
      </Show>
    </span>
  </Show>
);

interface StepTo {
  readonly href: string;
  readonly text: string;
}

/** The way to the page before this one or after it, nothing where there is none. */
export const Step = (props: { readonly says: string; readonly to: Option.Option<StepTo> }) => (
  <p>
    <Show when={Option.getOrUndefined(props.to)}>
      {(at) => (
        <>
          <span>{props.says}</span>
          <Link href={at().href}>{at().text}</Link>
        </>
      )}
    </Show>
  </p>
);

/** The lines of a poem, as the book turns them. */
const linesOf = (runs: ReadonlyArray<Run>) => {
  const lines: Array<Array<Run>> = [[]];
  for (const run of runs) {
    if (run.turn === true) lines.push([]);
    else lines.at(-1)?.push(run);
  }
  return lines;
};

const isBlock = <K extends Block['_tag']>(
  block: Block,
  tag: K,
): block is Extract<Block, { readonly _tag: K }> => block._tag === tag;

/** One block of a text. `beside` stands in its margin, and `lit` names the answer whose words are lit. */
export const Piece = (props: {
  readonly block: Block;
  readonly opens: Opens;
  readonly lead?: boolean;
  readonly lit?: string;
  readonly beside?: JSX.Element;
}) => {
  const as = <K extends Block['_tag']>(tag: K) => {
    const { block } = props;
    return isBlock(block, tag) ? block : undefined;
  };
  return (
    <OpensOf value={props.opens}>
      <Switch>
        <Match when={as('Heading')}>{(block) => <h2 id={block().id}>{block().text}</h2>}</Match>
        <Match when={as('Words')}>
          {(block) => (
            <Row
              beside={
                <>
                  <Gloss gloss={block().gloss} />
                  {props.beside}
                </>
              }
            >
              <p
                id={block().id === '' ? undefined : block().id}
                class={{ lead: props.lead === true, poem: block().poem === true }}
              >
                <Show
                  when={block().poem === true}
                  fallback={<Runs runs={block().runs} lit={props.lit} />}
                >
                  <For each={linesOf(block().runs)}>
                    {(line) => (
                      <span class="line">
                        <Runs runs={line} lit={props.lit} />
                      </span>
                    )}
                  </For>
                </Show>
                <Code text={block().ref} cites={block().cites} />
              </p>
            </Row>
          )}
        </Match>
        <Match when={as('Quote')}>
          {(block) => (
            <Row beside={<Gloss gloss={block().gloss} />}>
              <blockquote class="verse">
                <p>
                  <Runs runs={block().runs} />
                </p>
                <footer>{block().ref}</footer>
              </blockquote>
            </Row>
          )}
        </Match>
        <Match when={as('Table')}>
          {(block) => (
            <Row beside={props.beside}>
              <div class="tablewrap" id={block().id === '' ? undefined : block().id}>
                <table>
                  <Show when={block().head.length > 0}>
                    <thead>
                      <tr>
                        <For each={block().head}>{(cell) => <th scope="col">{cell}</th>}</For>
                      </tr>
                    </thead>
                  </Show>
                  <tbody>
                    <For each={block().rows}>
                      {(row) => (
                        <Roomed>
                          {(boxes) => (
                            <>
                              <tr>
                                <For each={row}>
                                  {(cell, at) => (
                                    <Show
                                      when={at() === 0 && block().ref === ''}
                                      fallback={
                                        <td>
                                          <Runs runs={cell} lit={props.lit} />
                                        </td>
                                      }
                                    >
                                      <th scope="row">
                                        <Runs runs={cell} />
                                      </th>
                                    </Show>
                                  )}
                                </For>
                              </tr>
                              <tr class="room">
                                <td colspan={row.length}>{boxes}</td>
                              </tr>
                            </>
                          )}
                        </Roomed>
                      )}
                    </For>
                  </tbody>
                </table>
                <Code text={block().ref} />
              </div>
            </Row>
          )}
        </Match>
        <Match when={as('Numbered')}>
          {(block) => (
            <ol class="look">
              <For each={block().items}>
                {(item) => (
                  <li>
                    <Runs runs={item} />
                  </li>
                )}
              </For>
            </ol>
          )}
        </Match>
        <Match when={as('Named')}>
          {(block) => (
            <div class="under-row">
              <dl class="near">
                <For each={block().rows}>
                  {(row) => (
                    <div>
                      <dt>{row.name}</dt>
                      <dd>
                        <Runs runs={row.runs} />
                      </dd>
                    </div>
                  )}
                </For>
              </dl>
            </div>
          )}
        </Match>
        <Match when={as('SayBack')}>
          {(block) => (
            <aside class="say">
              <h2>Say it back</h2>
              <p>
                <Runs runs={block().runs} />
              </p>
            </aside>
          )}
        </Match>
        <Match when={as('Picture')}>
          {(block) => (
            <figure>
              <img src={block().address} alt="" />
              <figcaption>{block().caption}</figcaption>
            </figure>
          )}
        </Match>
        <Match when={as('GreatImage')}>
          {(block) => (
            <Row>
              <Roomed>
                {(boxes) => (
                  <>
                    <GreatImage drawing={block()} />
                    <div>{boxes}</div>
                  </>
                )}
              </Roomed>
            </Row>
          )}
        </Match>
      </Switch>
    </OpensOf>
  );
};

/** The pages tied to this one, each with the words that tie them, under `title`. */
export const Ties = (props: { readonly title: string; readonly ties: ReadonlyArray<Tie> }) => (
  <Show when={props.ties.length > 0}>
    <section class="end">
      <h2>{props.title}</h2>
      <ul class="links">
        <For each={props.ties}>
          {(tie) => {
            const href = Option.flatMap(Option.fromUndefinedOr(tie.to), hrefOf);
            return (
              <li>
                {Option.match(href, {
                  onNone: () => <b>{tie.title}</b>,
                  onSome: (at) => (
                    <Link href={at}>
                      <b>{tie.title}</b>
                    </Link>
                  ),
                })}
                <span>{tie.why}</span>
              </li>
            );
          }}
        </For>
      </ul>
    </section>
  </Show>
);
