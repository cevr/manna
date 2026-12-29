import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { Block, Note } from '../content/schema.ts';
import { OpensOf } from './row.tsx';
import { Article, Piece, Ties } from './text.tsx';
import { TypesTable } from './types.tsx';

const typesIn = (block: Block) => [block].flatMap((each) => (each._tag === 'Types' && each) || []);

/** A note: what it says, the verses it stands on, everything that links to it, and its neighbours. */
export const NotePage = (props: { readonly note: Note }) => (
  <Article>
    <p class="kicker">Note · {props.note.kind}</p>
    <h1>{props.note.title}</h1>
    <For each={props.note.text}>
      {(block, at) => (
        <Show
          when={typesIn(block)[0]}
          fallback={<Piece block={block} opens={props.note.opens} lead={at() === 0} />}
        >
          {(table) => (
            <OpensOf value={props.note.opens}>
              <TypesTable table={table()} />
            </OpensOf>
          )}
        </Show>
      )}
    </For>
    <Show when={props.note.verses.length > 0}>
      <h2 class="label">Verses</h2>
      <For each={props.note.verses}>
        {(verse) => (
          <blockquote class="verse">
            <p>{verse.verses.map((each) => each.text).join(' ')}</p>
            <footer>{verse.ref}</footer>
          </blockquote>
        )}
      </For>
    </Show>
    <Ties title="Linked from" ties={props.note.linkedFrom} />
    <Show when={props.note.neighbours.length > 0}>
      <h2 class="label">Neighbours</h2>
      <For each={props.note.neighbours}>
        {(block) => <Piece block={block} opens={props.note.opens} />}
      </For>
    </Show>
  </Article>
);
