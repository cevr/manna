import { Show } from '@solidjs/web';
import { For } from 'solid-js';

import type { Block } from '../content/schema.ts';
import { Roomed, Row, Runs } from './row.tsx';
import './types.css';

type Types = Extract<Block, { readonly _tag: 'Types' }>;

const Side = (props: {
  readonly words: Types['rows'][number]['type'];
  readonly verses: Types['rows'][number]['typeVerses'];
}) => (
  <>
    <p>
      <Runs runs={props.words} />
    </p>
    <p class="t-v">
      <Runs runs={props.verses} />
    </p>
  </>
);

/** Types beside their antitypes, each row with its verses and, under it, who says that one points to the other. */
export const TypesTable = (props: { readonly table: Types }) => (
  <Row>
    <div class="types">
      <table>
        <thead>
          <tr>
            <th scope="col">{props.table.head.type}</th>
            <th scope="col">{props.table.head.antitype}</th>
          </tr>
        </thead>
        <For each={props.table.rows}>
          {(row) => (
            <Roomed>
              {(boxes) => (
                <tbody>
                  <tr>
                    <th scope="row">
                      <Side words={row.type} verses={row.typeVerses} />
                    </th>
                    <td>
                      <Side words={row.antitype} verses={row.antitypeVerses} />
                    </td>
                  </tr>
                  <tr class="t-said">
                    <td colspan={2}>
                      {row.said}
                      <Show when={row.sources.length > 0}>
                        , <Runs runs={row.sources} />
                      </Show>
                    </td>
                  </tr>
                  <tr class="room">
                    <td colspan={2}>{boxes}</td>
                  </tr>
                </tbody>
              )}
            </Roomed>
          )}
        </For>
      </table>
    </div>
  </Row>
);
