import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { Toggle } from '@manna/ui/toggle';
import { ToggleGroup } from '@manna/ui/toggle-group';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import type { Accessor } from 'solid-js';

import { drawn } from '../records/drawn.ts';
import type { ElementNote, Scripture } from '../schema.ts';
import { Awaited, busyOf } from './arriving.tsx';
import {
  bodiesOf,
  bodyAnnouncement,
  bodyOf,
  type Body,
  type OnChart,
  type Reckoning,
  type Said,
} from './bodies-browser.ts';
import { arrived } from './loader.ts';
import { PlaceMap } from './place-map.tsx';
import { entryById, HANDS, wordsFileOf, type Depth, type Entry } from './records.ts';
import { Sources } from './source.tsx';
import { sourcesAnnouncement } from './sources-browser.ts';
import { DEPTHS } from './url.ts';

const DEPTH_NAME: Record<Depth, string> = {
  line: 'In short',
  paragraph: 'More',
  argument: 'The whole case',
  source: 'The sources',
};

const VERDICT = {
  held: 'Held',
  revised: 'Revised',
  disputed: 'Disputed',
  dropped: 'Dropped',
  unrevisited: 'Not taken up again',
} as const satisfies Record<string, string>;

/** A note under the name of who says it, the one way every note of a bearing or a difference is shown. */
const Told = (props: { readonly by: string; readonly note: string }) => (
  <>
    <p class="by">{props.by}</p>
    <p class="note">{props.note}</p>
  </>
);

/** What a pioneer says of where an event stands to another: before, after, during, at the same time, or no order stated; and where the pioneers differ on it. */
const Bearings = (props: {
  readonly bearings: Body['bearings'];
  readonly differences: Body['differences'];
}) => (
  <section class="bearings" aria-label="Its place in the order">
    <h3>Its place in the order</h3>
    <ul>
      <For each={props.bearings}>
        {(bearing) => (
          <li data-relation={bearing.relation}>
            <p>
              <span class="relation">{bearing.said}</span>{' '}
              {Option.getOrElse(
                Option.map(entryById(bearing.event), (entry) => entry.title),
                () => bearing.event,
              )}
            </p>
            <Told by={bearing.writer} note={bearing.note} />
            <For each={bearing.quotes}>{(quote) => <Cite quote={quote} />}</For>
          </li>
        )}
      </For>
    </ul>
    <Show when={props.differences.length > 0}>
      <h3>Where they differ</h3>
      <ul>
        <For each={props.differences}>
          {(difference) => (
            <li>
              <p>{difference.title}</p>
              <For each={difference.says}>
                {(telling) => <Told by={telling.by} note={telling.note} />}
              </For>
            </li>
          )}
        </For>
      </ul>
    </Show>
  </section>
);

/** Each source's answer to a question, in the data's order: what it says, and at the argument depth its own words. */
const Findings = (props: { readonly findings: Body['findings']; readonly words: boolean }) => (
  <section class="findings" aria-label="What each source says">
    <h3>What each source says</h3>
    <ul>
      <For each={props.findings}>
        {(finding) => (
          <li data-verdict={finding.verdict}>
            <p>
              <span class="by">{finding.by}</span>
            </p>
            <p class="note">{finding.summary}</p>
            <Show when={props.words}>
              <For each={[...finding.for, ...finding.against, ...finding.beside]}>
                {(quote) => <Cite quote={quote} />}
              </For>
            </Show>
          </li>
        )}
      </For>
    </ul>
  </section>
);

const KIND_NAME = { event: 'Still to come', question: 'A question' } as const;

const NOTE_KIND = {
  differs: 'The chart differs.',
  changed: 'Changed in 1850.',
  later: 'A later dating.',
  unfound: 'Not settled.',
} as const satisfies Record<ElementNote['kind'], string>;

/** Where an element is drawn on each chart, and the sums the chart prints with it. */
const OnTheCharts = (props: { readonly element: Option.Option.Value<Body['element']> }) => (
  <section class="on-charts" aria-label="On the charts">
    <h3>On the charts</h3>
    <p>{props.element.symbol}</p>
    <Show when={props.element.charts.length > 0} fallback={<p>On neither chart.</p>}>
      <p class="position">{props.element.position}</p>
    </Show>
    <Show when={props.element.sums.length > 0}>
      <ul class="sums">
        <For each={props.element.sums}>
          {(sum) => (
            <li>
              <span class="sum-chart">{sum.chart}</span> <span class="sum">{sum.printed}</span>
            </li>
          )}
        </For>
      </ul>
    </Show>
  </section>
);

const reaches = (depth: Depth, at: Depth) => DEPTHS.indexOf(depth) >= DEPTHS.indexOf(at);

/** Whether a reckoning is the one being read, as `aria-current` says it. */
const currentOf = (on: boolean): 'true' | 'false' =>
  (['false', 'true'] as const)[Number(on)] ?? 'false';

/**
 * Each reckoner's count of one period side by side: who, from when, to when, and the sum; the
 * one being read is marked, and a press reads another.
 */
const Reckonings = (props: {
  readonly rows: ReadonlyArray<Reckoning>;
  readonly at: string;
  readonly open: (id: string) => void;
}) => (
  <section class="reckonings" aria-label="How each reckoner counted it">
    <h3>How each counted it</h3>
    <ul>
      <For each={props.rows}>
        {(row) => (
          <li>
            <button
              type="button"
              class="reckon"
              data-hand={row.hand}
              aria-current={currentOf(row.id === props.at)}
              onClick={() => props.open(row.id)}
            >
              <span class="reckon-who">
                {row.who}
                <Show when={row.printed !== ''}>
                  <span class="reckon-printed">, {row.printed}</span>
                </Show>
              </span>
              <span class="reckon-years">
                {row.from} to {row.to}
              </span>
              <Show when={row.sum !== ''}>
                <span class="reckon-sum">{row.sum}</span>
              </Show>
            </button>
          </li>
        )}
      </For>
    </ul>
    <Show when={new Set(props.rows.map((row) => `${row.from}|${row.to}`)).size > 1}>
      <p class="reckon-note">
        Where their years differ, the line on the chart carries a tick at each other start or end.
      </p>
    </Show>
  </section>
);

/** The chart elements that stand for a period, each with the sums the charts print for it; a press reads one. */
const OnChartsOf = (props: {
  readonly elements: ReadonlyArray<OnChart>;
  readonly open: (id: string) => void;
}) => (
  <section class="period-charts" aria-label="What the charts print for it">
    <h3>What the charts print for it</h3>
    <ul>
      <For each={props.elements}>
        {(each) => (
          <li>
            <button
              type="button"
              class="reckon"
              data-hand={each.hand}
              onClick={() => props.open(each.id)}
            >
              <span class="reckon-who">{each.title}</span>
              <span class="reckon-years">{each.mark}</span>
              <For each={each.sums}>
                {(sum) => (
                  <span class="reckon-sum">
                    {sum.chart}: {sum.printed}
                  </span>
                )}
              </For>
            </button>
          </li>
        )}
      </For>
    </ul>
  </section>
);

/** A quotation with who said it and where. */
export const Cite = (props: { readonly quote: Said }) => (
  <figure class="cite">
    <blockquote>{props.quote.text}</blockquote>
    <figcaption>
      {props.quote.by}, <span class="ref">{props.quote.ref}</span>
      <Show when={props.quote.year}>{(year) => <span class="year"> ({String(year())})</span>}</Show>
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

/** The reader's one live region: it stands empty from the reader's opening, and its words change as the record, then at the source depth its paragraphs, are fetched, arrive or fail. */
const ReaderStatus = (props: { readonly id: string; readonly sources: boolean }) => {
  const words = useAtomValue(() => {
    if (props.sources) return sourcesAnnouncement(props.id);
    return bodyAnnouncement(props.id);
  });
  return (
    <p class="sources-status" role="status">
      {words()}
    </p>
  );
};

/** The words of a record at a depth, each depth adding to the one above it. */
const Reading = (props: { readonly body: Body; readonly depth: Depth }) => {
  const body = () => props.body;
  return (
    <>
      <p class="line">{body().line}</p>
      <Show when={reaches(props.depth, 'paragraph')}>
        <p class="paragraph">{body().paragraph}</p>
      </Show>
      <Show when={body().findings.length > 0}>
        <Findings findings={body().findings} words={reaches(props.depth, 'argument')} />
      </Show>
      <Show when={reaches(props.depth, 'argument')}>
        <section class="argument" aria-label="The argument">
          <ol>
            <For each={body().argument}>{(step) => <li>{step}</li>}</For>
          </ol>
          <Show when={Option.getOrUndefined(body().arithmetic)}>
            {(arithmetic) => (
              <div class="arith">
                <p class="shown">{arithmetic().shown}</p>
                <Cite quote={arithmetic().quote} />
              </div>
            )}
          </Show>
          <Show when={Option.getOrUndefined(body().element)}>
            {(element) => <OnTheCharts element={element()} />}
          </Show>
          <Show when={body().bearings.length > 0}>
            <Bearings bearings={body().bearings} differences={body().differences} />
          </Show>
          <Show when={body().notes.length > 0}>
            <section class="notes" aria-label="Where the charts and the sources differ">
              <h3>Where they differ</h3>
              <ul>
                <For each={body().notes}>
                  {(note) => (
                    <li data-kind={note.kind}>
                      <span class="note-kind">{NOTE_KIND[note.kind]}</span> {note.text}
                    </li>
                  )}
                </For>
              </ul>
            </section>
          </Show>
          <Show when={body().scriptures.length > 0}>
            <h3>Scripture</h3>
            <For each={body().scriptures}>{(scripture) => <Verse scripture={scripture} />}</For>
          </Show>
          <Show when={body().quotes.length > 0}>
            <h3>In their words</h3>
            <For each={body().quotes}>{(quote) => <Cite quote={quote} />}</For>
          </Show>
          <Show when={Option.getOrUndefined(body().standing)}>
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
      <Show when={reaches(props.depth, 'source')}>
        <Sources body={body()} />
      </Show>
    </>
  );
};

/** One record: its name and years at once, its words when its body has arrived, read at the depth asked. */
export const Reader = (props: {
  readonly entry: Accessor<Entry>;
  readonly depth: Accessor<Depth>;
  readonly setDepth: (depth: Depth) => void;
  readonly open: (id: string) => void;
  readonly close: () => void;
}) => {
  const entry = props.entry;
  const registry = useRegistry();
  const arrival = useAtomValue(() => bodyOf(entry().id));
  const here = () => arrived(arrival());
  const again = () => registry.refresh(bodiesOf(wordsFileOf(entry())));
  const placed = () =>
    drawn.braid.events.filter((event) => event.placed && event.id === entry().id);
  const readsSources = () => Option.isSome(here()) && reaches(props.depth(), 'source');
  const reckonings = () =>
    Option.match(here(), { onNone: () => [], onSome: (body) => body.reckonings });
  const onCharts = () =>
    Option.match(here(), { onNone: () => [], onSome: (body) => body.onCharts });
  return (
    <section class="reader" aria-labelledby="reader-title" data-hand={entry().hand}>
      <header class="reader-head">
        <span class="hand-mark" data-hand={entry().hand} aria-hidden="true" />
        <div class="reader-titles">
          <p class="reader-hand">
            {Option.getOrElse(
              Option.fromUndefinedOr(
                Object.entries(KIND_NAME).find(([kind]) => kind === entry().kind)?.[1],
              ),
              () => HANDS[entry().hand].name,
            )}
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
        <Show when={Option.getOrUndefined(here())}>
          {(body) => (
            <div>
              <dt>
                <Show when={entry().kind === 'period'} fallback="Who">
                  Counted by
                </Show>
              </dt>
              <dd>{body().who}</dd>
            </div>
          )}
        </Show>
        <Show when={Option.getOrUndefined(Option.flatMap(here(), (body) => body.printed))}>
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
            <dt>Years</dt>
            <dd>
              {entry().from}
              <Show when={entry().to !== entry().from}>{` to ${entry().to}`}</Show>
            </dd>
          </div>
        </Show>
      </dl>
      <Show when={reckonings().length > 1}>
        <Reckonings rows={reckonings()} at={entry().id} open={props.open} />
      </Show>
      <Show when={onCharts().length > 0}>
        <OnChartsOf elements={onCharts()} open={props.open} />
      </Show>
      <Show when={placed().length > 0}>
        <div class="reader-map">
          <PlaceMap events={placed()} />
        </div>
      </Show>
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
      <div class="reading" data-depth={props.depth()} data-awaits aria-busy={busyOf(arrival())}>
        <Awaited what="the record" arrival={arrival()} again={again}>
          {(body) => <Reading body={body()} depth={props.depth()} />}
        </Awaited>
      </div>
      <ReaderStatus id={entry().id} sources={readsSources()} />
    </section>
  );
};
