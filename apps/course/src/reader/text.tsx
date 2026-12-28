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

/** The thing the reader has in hand, and how far under its line it stands. */
interface InHand {
  readonly thing: HTMLElement;
  readonly under: number;
}

/**
 * On a wide screen, sets each thing level with its line and never on top of another, the one in
 * hand staying where it is. It answers what is in hand: what has the focus, or what had it last.
 */
const placeMargins = (article: HTMLElement, last: InHand | undefined): InHand | undefined => {
  if (!window.matchMedia(WIDE).matches) {
    for (const thing of article.querySelectorAll<HTMLElement>('.margin, .opened'))
      thing.style.top = '';
    article.style.minHeight = '';
    return undefined;
  }
  const from = topOf(article);
  const all = things(article)
    .map((thing) => ({ thing, level: lineOf(thing) - from, height: thing.offsetHeight }))
    .toSorted((a, b) => a.level - b.level);
  const focused = all.find(({ thing }) => thing.contains(document.activeElement));
  const inHand =
    focused === undefined || focused.thing === last?.thing
      ? last
      : { thing: focused.thing, under: topOf(focused.thing) - from - focused.level };
  const at = all.findIndex(({ thing }) => thing === inHand?.thing);
  const held = at < 0 ? undefined : { at, top: (all[at]?.level ?? 0) + (inHand?.under ?? 0) };
  const tops = placed(all, Option.fromUndefinedOr(held));
  let end = 0;
  all.forEach(({ thing, height }, each) => {
    const top = tops[each] ?? 0;
    const within = topOf(thing.offsetParent ?? article) - from;
    thing.style.top = `${String(top - within)}px`;
    end = Math.max(end, top + height);
  });
  article.style.minHeight = `${String(end)}px`;
  return at < 0 ? undefined : inHand;
};

/** A page's one column of text, with the margin beside it kept in order as anything opens or closes. */
export const Article = (props: { readonly class?: string; readonly children: JSX.Element }) => {
  let article: HTMLElement | undefined;
  let inHand: InHand | undefined;
  const place = () => {
    if (article !== undefined) inHand = placeMargins(article, inHand);
  };
  const observer = new ResizeObserver(place);
  onCleanup(() => observer.disconnect());
  const show: ShowOpened = (link, box) => {
    observer.observe(box);
    const isNested = box.parentElement?.closest('.margin, .opened, .under-row');
    if (!isNested) inHand = { thing: box, under: 0 };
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
