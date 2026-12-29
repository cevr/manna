import { For } from 'solid-js';

import type { Years } from '../content/schema.ts';
import { Link } from './go.ts';
import { to } from './url.ts';

/** The periods the course dates, each a bar as long as its years, opening the lesson that teaches it. */
export const YearsDrawn = (props: { readonly years: Years }) => {
  const along = (years: number) => `${String((years / props.years.span) * 100)}%`;
  return (
    <div class="years">
      <p class="track axis" aria-hidden="true">
        <For each={props.years.ticks}>
          {(tick) => <span style={{ left: along(tick.at) }}>{tick.year}</span>}
        </For>
      </p>
      <For each={props.years.groups}>
        {(group) => (
          <>
            <h3 class="label">{group.title}</h3>
            <ul>
              <For each={group.periods}>
                {(period) => (
                  <li>
                    <Link href={to.lesson(period.lesson)}>
                      <span class="y-n">{period.name}</span>{' '}
                      <span class="y-d">
                        {period.dates}, {period.length} years
                      </span>
                      <span class="track" aria-hidden="true">
                        <For each={props.years.ticks}>
                          {(tick) => <i style={{ left: along(tick.at) }} />}
                        </For>
                        <b style={{ left: along(period.start), width: along(period.length) }} />
                      </span>
                    </Link>
                  </li>
                )}
              </For>
            </ul>
          </>
        )}
      </For>
    </div>
  );
};
