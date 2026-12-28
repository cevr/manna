import { For, Show } from '@solidjs/web';

import type { Block } from '../content/schema.ts';
import { Runs } from './row.tsx';

type Drawing = Extract<Block, { readonly _tag: 'GreatImage' }>;

/** The image of Daniel 2, drawn, each metal named beside it with the verses that name its kingdom. */
export const GreatImage = (props: { readonly drawing: Drawing }) => (
  <figure class="image">
    <svg
      class="statue"
      viewBox="138 24 324 932"
      role="img"
      aria-label="A statue of a man. Its head is gold, its breast and arms silver, its belly and thighs brass, its legs iron, and its feet iron and clay."
    >
      <g stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path
          class="m iron"
          d="M238 680 L290 680 Q296 740 286 800 L282 900 L240 900 L236 800 Q224 740 238 680 Z"
        />
        <path
          class="m iron"
          d="M362 680 L310 680 Q304 740 314 800 L318 900 L360 900 L364 800 Q376 740 362 680 Z"
        />
        <path
          fill="none"
          d="M244 706 Q264 722 284 706 M356 706 Q336 722 316 706 M261 740 V880 M339 740 V880"
        />
        <path class="m iron" d="M240 900 L282 900 L288 948 L196 948 Q198 928 240 900 Z" />
        <path class="m iron" d="M360 900 L318 900 L312 948 L404 948 Q402 928 360 900 Z" />
        <path
          class="m feet"
          d="M222 912 L244 920 L238 948 L196 948 Q200 928 222 912 Z M288 948 L262 948 L266 922 L285 916 Z M378 912 L356 920 L362 948 L404 948 Q400 928 378 912 Z M312 948 L338 948 L334 922 L315 916 Z"
        />
        <path
          class="m brass"
          d="M232 396 L368 396 Q372 440 370 470 L394 684 Q300 704 206 684 L230 470 Q228 440 232 396 Z"
        />
        <path
          fill="none"
          d="M230 468 Q300 484 370 468 M228 492 Q300 508 372 492 M300 502 V696 M264 500 L250 692 M336 500 L350 692 M300 410 V452"
        />
        <path
          class="m silver"
          d="M200 236 Q158 244 150 300 Q140 350 146 400 L150 490 Q146 520 160 532 Q180 534 184 508 L190 400 Q204 350 210 310 Z"
        />
        <path
          class="m silver"
          d="M400 236 Q442 244 450 300 Q460 350 454 400 L450 490 Q454 520 440 532 Q420 534 416 508 L410 400 Q396 350 390 310 Z"
        />
        <path
          fill="none"
          d="M147 408 Q168 418 189 408 M453 408 Q432 418 411 408 M148 480 H184 M452 480 H416"
        />
        <path
          class="m silver"
          d="M200 236 Q250 214 272 204 L328 204 Q350 214 400 236 Q398 300 380 340 L368 396 Q300 412 232 396 L220 340 Q202 300 200 236 Z"
        />
        <path
          fill="none"
          d="M300 262 V392 M222 312 Q262 340 300 316 Q338 340 378 312 M262 214 Q300 250 338 214"
        />
        <path class="m gold" d="M252 96 Q244 150 250 204 L350 204 Q356 150 348 96 Z" />
        <path
          class="m gold"
          d="M262 96 L338 96 Q342 140 334 160 L330 214 Q300 238 270 214 L266 160 Q258 140 262 96 Z"
        />
        <path class="m gold" d="M256 40 Q300 28 344 40 L350 98 Q300 86 250 98 Z" />
        <path
          fill="none"
          d="M252 78 Q300 66 348 78 M272 114 Q282 108 292 114 M308 114 Q318 108 328 114 M276 122 H290 M310 122 H324 M300 116 L296 144 H304 M266 154 Q284 162 300 152 Q316 162 334 154 M290 166 H310 M284 176 V214 M300 178 V222 M316 176 V214"
        />
      </g>
    </svg>
    <ol class="labels">
      <For each={props.drawing.labels}>
        {(label) => (
          <li class={`l-${label.part}`} style={{ '--y': `${String(label.at)}%` }}>
            <span class="l-part">{label.text}</span>
            <Show when={label.name !== ''}>
              <b>{label.name}</b>
              <span class="l-ref">
                <Runs runs={label.refs} />
              </span>
            </Show>
          </li>
        )}
      </For>
    </ol>
    <figcaption>{props.drawing.caption}</figcaption>
  </figure>
);
