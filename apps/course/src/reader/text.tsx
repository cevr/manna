/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: an attribute takes undefined for none, `Show` narrows by it, and a render branch in an attribute reads plainest as a ternary. */
import { type JSX, Match, Show, Switch } from '@solidjs/web';
import { createEffect, For, onCleanup } from 'solid-js';

import { LOOK_BACK_ID } from '../content/names.ts';
import type { Block, Opens, Run, Target, Tie } from '../content/schema.ts';
import { GreatImage } from './great-image.tsx';
import { Link } from './go.ts';
import { placeMargin, topOf } from './beside.ts';
import { moveToShow } from './margin.ts';
import { Answer, Letter, OpensOf, Roomed, Row, Runs, Showing, type ShowOpened } from './row.tsx';
import { NARROW_SCREEN, sizeIn } from '../content/screen.ts';
import { hrefOf } from './url.ts';
import { Option } from 'effect';

/** A page's one column of text, with the margin beside it kept in order as anything opens or closes. */
export const Article = (props: { readonly class?: string; readonly children: JSX.Element }) => {
  let article: HTMLElement | undefined;
  const place = () => {
    if (article !== undefined) placeMargin(article);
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
            <dt>
              <Letter letter={each.letter} />
              {each.term}
            </dt>
            <dd>{each.means}</dd>
          </div>
        )}
      </For>
    </dl>
  </Show>
);

/** A printed reference, leading to the chapter it cites where that is here. */
const Code = (props: { readonly text: string; readonly cites?: Target | undefined }) => (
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

/** One block of a text. `lit` names the answer whose words are lit. */
export const Piece = (props: {
  readonly block: Block;
  readonly opens: Opens;
  readonly lead?: boolean;
  readonly lit?: string;
}) => {
  const as = <K extends Block['_tag']>(tag: K) => {
    const { block } = props;
    return isBlock(block, tag) ? block : undefined;
  };
  return (
    <OpensOf value={props.opens}>
      <Switch>
        <Match when={as('Heading')}>
          {(block) => (
            <h2 id={block().id} class={{ label: block().id === LOOK_BACK_ID }}>
              {block().text}
            </h2>
          )}
        </Match>
        <Match when={as('Words')}>
          {(block) => (
            <Row beside={<Gloss gloss={block().gloss} />}>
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
            <Row>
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
        <Match when={as('LookBack')}>
          {(block) => (
            <ol class="look">
              <For each={block().items}>
                {(item) => (
                  <li>
                    <Runs runs={item.asks} /> <Answer runs={item.answer} />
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
              <h2 class="label">Say it back</h2>
              <p>
                <Runs runs={block().runs} />
              </p>
            </aside>
          )}
        </Match>
        <Match when={as('Picture')}>
          {(block) => (
            <figure>
              <picture>
                <Show when={block().narrow}>
                  {(narrow) => (
                    <source media={NARROW_SCREEN} srcset={narrow()} {...sizeIn(narrow())} />
                  )}
                </Show>
                <img src={block().address} alt="" {...sizeIn(block().address)} />
              </picture>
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
      <h2 class="label">{props.title}</h2>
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
