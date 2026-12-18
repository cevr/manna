import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import type { Accessor } from 'solid-js';

import type { Quote, Scripture } from '../schema.ts';
import { HANDS, workOf, type Depth, type Entry } from './records.ts';
import { paragraphUrl, sourceParagraph } from './sources-browser.ts';
import { DEPTHS } from './url.ts';

const DEPTH_NAME: Record<Depth, string> = {
  line: 'Line',
  paragraph: 'Paragraph',
  argument: 'Argument',
  source: 'Sources',
};

const VERDICT = {
  held: 'Held',
  revised: 'Revised',
  disputed: 'Disputed',
  dropped: 'Dropped',
  unrevisited: 'Not taken up again',
} as const satisfies Record<string, string>;

const deeper = (depth: Depth): Option.Option<Depth> =>
  Option.fromUndefinedOr(DEPTHS[DEPTHS.indexOf(depth) + 1]);

const reaches = (depth: Depth, at: Depth) => DEPTHS.indexOf(depth) >= DEPTHS.indexOf(at);

/** A quotation with who said it and where. */
export const Cite = (props: { readonly quote: Quote }) => (
  <figure class="cite">
    <blockquote>{props.quote.text}</blockquote>
    <figcaption>
      {props.quote.by}, <span class="ref">{props.quote.ref}</span>
      <Show when={Option.getOrUndefined(workOf(props.quote.work))?.year}>
        {(year) => <span class="year"> ({String(year())})</span>}
      </Show>
    </figcaption>
  </figure>
);

/** A verse quoted from the KJV. */
export const Verse = (props: { readonly scripture: Scripture }) => (
  <figure class="verse">
    <blockquote>{props.scripture.text}</blockquote>
    <figcaption>{props.scripture.ref}</figcaption>
  </figure>
);

/** One record read at its depth, each depth adding to the one above it. */
export const Reader = (props: {
  readonly entry: Accessor<Entry>;
  readonly depth: Accessor<Depth>;
  readonly setDepth: (depth: Depth) => void;
  readonly close: () => void;
}) => {
  const entry = props.entry;
  return (
    <section class="reader" aria-labelledby="reader-title" data-hand={entry().hand}>
      <header class="reader-head">
        <span class="hand-mark" data-hand={entry().hand} aria-hidden="true" />
        <div class="reader-titles">
          <p class="reader-hand">
            {HANDS[entry().hand].name}
            <Show when={entry().draft}>
              <span class="draft-stamp">draft placeholder</span>
            </Show>
          </p>
          <h2 id="reader-title">{entry().title}</h2>
        </div>
        <button
          type="button"
          class="close"
          aria-label="Close the reading"
          onClick={() => props.close()}
        >
          ×
        </button>
      </header>
      <dl class="provenance">
        <div>
          <dt>
            <Show when={entry().kind === 'period'} fallback="Who">
              Reckoned by
            </Show>
          </dt>
          <dd>{entry().who}</dd>
        </div>
        <Show when={Option.getOrUndefined(entry().printed)}>
          {(printed) => (
            <div>
              <dt>First printed</dt>
              <dd>
                {printed().by}, <span class="ref">{printed().ref}</span>, {String(printed().year)}
                <Show when={Option.getOrUndefined(printed().note)}>
                  {(note) => <span class="note"> {note()}</span>}
                </Show>
              </dd>
            </div>
          )}
        </Show>
        <Show when={entry().from !== ''}>
          <div>
            <dt>Span</dt>
            <dd>
              {entry().from}
              <Show when={entry().to !== entry().from}>{` to ${entry().to}`}</Show>
            </dd>
          </div>
        </Show>
      </dl>
      <ToggleGroup<Depth>
        class="depths"
        aria-label="How deep to read"
        value={[props.depth()]}
        onValueChange={(values) => {
          for (const next of values.slice(0, 1)) props.setDepth(next);
        }}
      >
        <For each={DEPTHS}>
          {(depth) => (
            <Toggle<Depth> class="depth" value={depth} data-depth={depth}>
              {DEPTH_NAME[depth]}
            </Toggle>
          )}
        </For>
      </ToggleGroup>
      <div class="reading" data-depth={props.depth()}>
        <p class="line">{entry().line}</p>
        <Show when={reaches(props.depth(), 'paragraph')}>
          <p class="paragraph">{entry().paragraph}</p>
        </Show>
        <Show when={reaches(props.depth(), 'argument')}>
          <section class="argument" aria-label="The argument">
            <ol>
              <For each={entry().argument}>{(step) => <li>{step}</li>}</For>
            </ol>
            <Show when={Option.getOrUndefined(entry().arithmetic)}>
              {(arithmetic) => (
                <div class="arith">
                  <p class="shown">{arithmetic().shown}</p>
                  <Cite quote={arithmetic().quote} />
                </div>
              )}
            </Show>
            <Show when={entry().scriptures.length > 0}>
              <h3>Scripture</h3>
              <For each={entry().scriptures}>{(scripture) => <Verse scripture={scripture} />}</For>
            </Show>
            <Show when={entry().quotes.length > 0}>
              <h3>In their words</h3>
              <For each={entry().quotes}>{(quote) => <Cite quote={quote} />}</For>
            </Show>
            <Show when={Option.getOrUndefined(entry().standing)}>
              {(standing) => (
                <section class="standing" data-verdict={standing().verdict}>
                  <h3>
                    What became of it: <span class="verdict">{VERDICT[standing().verdict]}</span>
                  </h3>
                  <p>{standing().summary}</p>
                  <For each={standing().quotes}>{(quote) => <Cite quote={quote} />}</For>
                </section>
              )}
            </Show>
          </section>
        </Show>
        <Show when={reaches(props.depth(), 'source')}>
          <section class="sources" aria-label="The source paragraphs">
            <For each={entry().cited}>
              {(cited) => (
                <Show when={Option.getOrUndefined(sourceParagraph(cited.work, cited.ref))}>
                  {(paragraph) => (
                    <article class="source">
                      <header>
                        <span class="ref">{cited.ref}</span>
                        <span class="work">
                          {Option.match(workOf(cited.work), {
                            onNone: () => cited.work,
                            onSome: (work) =>
                              `${work.title}, ${work.author}${Option.match(Option.fromUndefinedOr(work.year), { onNone: () => '', onSome: (year) => `, ${String(year)}` })}`,
                          })}
                        </span>
                      </header>
                      <p>{paragraph().text}</p>
                      <a href={paragraphUrl(paragraph())} target="_blank" rel="noreferrer">
                        Read it on egwwritings.org
                      </a>
                    </article>
                  )}
                </Show>
              )}
            </For>
          </section>
        </Show>
        <Show when={Option.getOrUndefined(deeper(props.depth()))}>
          {(next) => (
            <button type="button" class="deeper" onClick={() => props.setDepth(next())}>
              Read deeper: {DEPTH_NAME[next()].toLowerCase()}
            </button>
          )}
        </Show>
      </div>
    </section>
  );
};
