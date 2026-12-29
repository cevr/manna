import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { Note } from '../content/schema.ts';
import { Article, Piece, Ties } from './text.tsx';

/** A note: what it says, the verses it stands on, everything that links to it, and its neighbours. */
export const NotePage = (props: { readonly note: Note }) => (
  <Article>
    <p class="kicker">Note · {props.note.kind}</p>
    <h1>{props.note.title}</h1>
    <For each={props.note.text}>
      {(block, at) => <Piece block={block} opens={props.note.opens} lead={at() === 0} />}
    </For>
    <h2 class="label">Verses</h2>
    <For each={props.note.verses}>
      {(verse) => (
        <blockquote class="verse">
          <p>{verse.verses.map((each) => each.text).join(' ')}</p>
          <footer>{verse.ref}</footer>
        </blockquote>
      )}
    </For>
    <Ties title="Linked from" ties={props.note.linkedFrom} />
    <Show when={props.note.neighbours.length > 0}>
      <h2 class="label">Neighbours</h2>
      <For each={props.note.neighbours}>
        {(block) => <Piece block={block} opens={props.note.opens} />}
      </For>
    </Show>
  </Article>
);
