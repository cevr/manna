import { Effect, Schema } from 'effect';
import { Event, Machine, State } from 'effect-machine';

import { chapterOf, stationIndex, storyLayout, type StoryLayout } from './story.ts';
import { opensStory, type ChartState } from './url.ts';

const View = Schema.Literals(['scroll', 'plumb', 'chart']);
const Mode = Schema.Literals(['Opening', 'Touring', 'Exploring']);

/** Where the reader is: at the opening, on a step of the tour, exploring freely, or turning the axis between views. */
export const ViewState = State({
  Opening: { view: View },
  Touring: { view: View, step: Schema.Int },
  Exploring: { view: View },
  /** The axis turning from one view to the other; it lands in `mode` at `step`. */
  Turning: { from: View, to: View, mode: Mode, step: Schema.Int },
});
export type ViewState = typeof ViewState.Type;

export const ViewEvent = Event({
  Begin: {},
  Next: {},
  Back: {},
  Goto: { step: Schema.Int },
  Explore: {},
  /** Back to the whole span, the journey's start. */
  Whole: {},
  /** The view toggle: the axis starts to turn. */
  Toggle: {},
  /** The turn's motion is over. */
  Turned: {},
  /** A link or the back button names a view: shown at once. */
  Show: { view: View },
});
export type ViewEvent = typeof ViewEvent.Type;

type View = typeof View.Type;

const other = (view: View): View => {
  if (view === 'scroll') return 'plumb';
  return 'scroll';
};

/** Whether a view is drawn on the time axis, and so turns: the chart's own sheet does not. */
const onTheAxis = (view: View) => view !== 'chart';

/** The tour's length, the view it opens in, and the step a link opens on (0 for the opening). */
export interface ViewOptions {
  readonly steps: number;
  readonly view: View;
  readonly step?: number;
  /** The axis view a tour asked from the chart is followed on. */
  readonly axis?: View;
}

/**
 * The page's view machine: free exploring, where every arrival without a step lands and nothing
 * moves until the reader asks; the opening; the tour's steps 1..`steps`; and the turn between views.
 */
export const viewMachine = (options: ViewOptions) => {
  const last = Math.max(1, options.steps);
  const clampStep = (step: number) => Math.min(last, Math.max(1, step));
  const first = options.step ?? 0;
  const toured = (view: View): View => {
    if (onTheAxis(view)) return view;
    return options.axis ?? 'scroll';
  };
  const opening = (): ViewState => {
    if (first > 0) return ViewState.Touring({ view: toured(options.view), step: clampStep(first) });
    return ViewState.Exploring({ view: options.view });
  };
  const initial = opening();
  const land = (mode: typeof Mode.Type, view: View, step: number): ViewState => {
    if (mode === 'Touring' && onTheAxis(view)) return ViewState.Touring({ view, step });
    if (mode === 'Touring') return ViewState.Exploring({ view });
    if (mode === 'Exploring') return ViewState.Exploring({ view });
    return ViewState.Opening({ view });
  };
  const turn = (view: View, mode: typeof Mode.Type, step: number): ViewState => {
    if (!onTheAxis(view)) return land(mode, view, step);
    return ViewState.Turning({ from: view, to: other(view), mode, step });
  };
  return Machine.make({ state: ViewState, event: ViewEvent, initial })
    .on(ViewState.Opening, ViewEvent.Begin, ({ state }) =>
      ViewState.Touring({ view: toured(state.view), step: 1 }),
    )
    .on(ViewState.Opening, ViewEvent.Explore, ({ state }) =>
      ViewState.Exploring({ view: state.view }),
    )
    .on(ViewState.Opening, ViewEvent.Goto, ({ state, event }) =>
      ViewState.Touring({ view: toured(state.view), step: clampStep(event.step) }),
    )
    .on(ViewState.Opening, ViewEvent.Toggle, ({ state }) => turn(state.view, 'Opening', 0))
    .on(ViewState.Opening, ViewEvent.Show, ({ event }) => ViewState.Opening({ view: event.view }))
    .on(ViewState.Touring, ViewEvent.Next, ({ state }) =>
      ViewState.Touring({ view: state.view, step: clampStep(state.step + 1) }),
    )
    .on(ViewState.Touring, ViewEvent.Back, ({ state }): ViewState => {
      if (state.step <= 1) return ViewState.Opening({ view: state.view });
      return ViewState.Touring({ view: state.view, step: state.step - 1 });
    })
    .on(ViewState.Touring, ViewEvent.Goto, ({ state, event }) =>
      ViewState.Touring({ view: toured(state.view), step: clampStep(event.step) }),
    )
    .on(ViewState.Touring, ViewEvent.Explore, ({ state }) =>
      ViewState.Exploring({ view: state.view }),
    )
    .on(ViewState.Touring, ViewEvent.Whole, ({ state }) => ViewState.Opening({ view: state.view }))
    .on(ViewState.Exploring, ViewEvent.Whole, ({ state }) =>
      ViewState.Opening({ view: toured(state.view) }),
    )
    .on(ViewState.Touring, ViewEvent.Toggle, ({ state }) => turn(state.view, 'Touring', state.step))
    .on(ViewState.Touring, ViewEvent.Show, ({ state, event }) =>
      land('Touring', event.view, state.step),
    )
    .on(ViewState.Exploring, ViewEvent.Begin, ({ state }) =>
      ViewState.Touring({ view: toured(state.view), step: 1 }),
    )
    .on(ViewState.Exploring, ViewEvent.Goto, ({ state, event }) =>
      ViewState.Touring({ view: toured(state.view), step: clampStep(event.step) }),
    )
    .on(ViewState.Exploring, ViewEvent.Toggle, ({ state }) => turn(state.view, 'Exploring', 0))
    .on(ViewState.Exploring, ViewEvent.Show, ({ event }) =>
      ViewState.Exploring({ view: event.view }),
    )
    .on(ViewState.Turning, ViewEvent.Toggle, ({ state }) =>
      ViewState.Turning({ ...state, from: state.to, to: state.from }),
    )
    .on(ViewState.Turning, ViewEvent.Turned, ({ state }) => land(state.mode, state.to, state.step))
    .on(ViewState.Turning, ViewEvent.Show, ({ state, event }) =>
      land(state.mode, event.view, state.step),
    );
};

/** The view a state shows, or the one it lands in while turning. */
export const viewOf = (state: ViewState): View => {
  if (state._tag === 'Turning') return state.to;
  return state.view;
};

/** The page's view actor, started. */
export const spawnView = (options: ViewOptions) =>
  Machine.spawn(viewMachine(options)).pipe(Effect.tap((actor) => actor.start));

export type ViewActor = Effect.Success<ReturnType<typeof spawnView>>;

/** Where the page arrives from a link: the story at a station, laid out for the screen, or the chart with its view machine. */
export type Arrival =
  | {
      readonly _tag: 'Story';
      readonly station: number;
      readonly chapter: string;
      readonly layout: StoryLayout;
    }
  | { readonly _tag: 'Chart' };

/** The page's arrival: the story unless a link asks for a view, a record or a step of the tour. */
export const arrival = (state: ChartState, width: number, height: number): Arrival => {
  if (opensStory(state))
    return {
      _tag: 'Story',
      station: stationIndex(state.chapter),
      chapter: chapterOf(state.chapter).id,
      layout: storyLayout(width, height),
    };
  return { _tag: 'Chart' };
};
