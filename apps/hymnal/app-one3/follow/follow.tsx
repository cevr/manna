/* oxlint-disable effect/noGlobals -- the follow's host adapter: the follower's clock and timers are the platform's. */

/**
 * The follow on a One 3 hymn page, as v2's (`src/follow/follow.tsx`): the
 * page's `useFollow` runs v2's `Follower` (`src/follow/follower.ts`) over the
 * player's state while the player is on the page's hymn, and hands its lines
 * the marks through `FollowProvider`. A line reads its own mark
 * (`useLineFollow`), so a mark moving draws the two lines it leaves and
 * reaches, never the page; and gives its element to the follow, which
 * measures it against the page's words when it scrolls to it, a third of
 * the way down the viewport. The page's scroll is One's `Scroll`: its handle
 * scrolls, its viewport's layout sizes the third, its content's layout
 * re-places the shown line, and a drag the reader begins
 * (`drag-start`, user-initiated) holds the follow until `Resume follow`.
 * A held seek takes the page's scroll from the follow (`preview`), padding
 * the words so any line can stand mid-viewport.
 */

import { RegistryContext, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import type { ScrollEvent, ScrollHandle } from 'one';
import {
  createContext,
  type ReactNode,
  type RefCallback,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { book } from '~/follow/book';
import { followerOf } from '~/follow/follower';
import { introOf } from '~/follow/intro';
import { type Marks, marksOf, OFF, WHOLE } from '~/follow/marks';
import { reportOf } from '~/follow/report';
import { seekCount } from '~/follow/seeks';
import { placeAt } from '~/follow/timeline';
import { hymnAt } from '~/hymns/hymns';
import { usePlayer } from '~/player/context';
import type { Beat } from '~/player/countin';
import { type HymnPlayer, Player, trackOf } from '~/player/player';
import { cutOf, keptOf } from '~/player/stanzas';
import { centerOffset } from '~/reader/seek-rules';

import { settings } from '../state/store';
import { paintOf } from './paint';
import { lineToResume } from './resume';

export { OFF, WHOLE };
export type { Paint } from './paint';

interface Follow {
  readonly marks: Marks;
  /** Keeps line `index`'s element for measuring; the returned function lets it go. */
  readonly keep: (index: number, view: Element) => () => void;
  /**
   * The page's hymn and its first sung line's start, ms, when it has a
   * timeline; `line` is the line the follow holds there (the first line
   * the stanza choice keeps), which the count-in is drawn over.
   */
  readonly intro: Option.Option<{
    readonly number: number;
    readonly first: number;
    readonly line: number;
  }>;
}

/** A page no player follows: no line is ever marked. */
const still: Follow = { marks: marksOf(), keep: () => () => {}, intro: Option.none() };

const FollowContext = createContext<Follow>(still);

export function FollowProvider({
  value,
  children,
}: {
  readonly value: Follow;
  readonly children: ReactNode;
}) {
  return <FollowContext value={value}>{children}</FollowContext>;
}

/** Line `index`'s mark: `OFF`, `WHOLE`, or its sung syllable (`-1` during a timed rest). */
const useLineMark = (index: number): number => {
  const { marks } = use(FollowContext);
  const subscribe = useCallback(
    (listener: () => void) => marks.subscribe(index, listener),
    [marks, index],
  );
  const read = () => marks.markOf(index);
  return useSyncExternalStore(subscribe, read, read);
};

/**
 * Line `index` in the follow: its mark, whether it is the sung line, a ref
 * for its element (kept for the follow's scroll), whether it is lit whole
 * (no syllable times: the accent on a soft tint, the tint alone during a
 * count-in), and each syllable's paint by its place in the line from 0: the
 * sung line's syllables muted and its sung syllable the accent, none lit
 * during a count-in; a line not sung keeps its own colour.
 */
export const useLineFollow = (index: number) => {
  const { keep } = use(FollowContext);
  const mark = useLineMark(index);
  const counting = useCounting();
  const marked = mark !== OFF;
  const ref = useCallback<RefCallback<Element>>(
    (view) =>
      Option.match(Option.fromNullishOr(view), {
        onNone: () => {},
        onSome: (kept) => keep(index, kept),
      }),
    [keep, index],
  );
  const whole = mark === WHOLE;
  const paint = paintOf(mark, counting);
  return { mark, marked, whole, counting, ref, paint };
};

/** The player's state when no player is provided. */
const idle = Atom.make<Player>(Player.Idle());

/** The player's state, or Idle when no player is provided. */
const usePlayerState = () =>
  useAtomValue(Option.match(usePlayer(), { onNone: () => idle, onSome: (player) => player.state }));

/** The count-in when no player is provided: it never counts. */
const uncounted = Atom.make<Option.Option<Beat>>(Option.none());

const countInOf = (player: Option.Option<HymnPlayer>) =>
  Option.match(player, { onNone: () => uncounted, onSome: (it) => it.countIn });

/** Whether the player is counting in (`player.countIn`); a draw only when that turns. */
const useCounting = () => useAtomValue(countInOf(usePlayer()), Option.isSome);

/** Whether `state` holds hymn `number`, in any state but Idle. */
const holds = (state: Player, number: number) =>
  Option.exists(trackOf(state), (track) => track.number === number);

/**
 * The page's count-in: `beat`, the beat the player gives while it plays
 * this page's hymn; and `onBeat`, which hands `listen` each new beat the
 * player gives on this hymn from the subscription on, never one it gave
 * before, and returns its end.
 */
export const useCountIn = () => {
  const { intro } = use(FollowContext);
  const player = usePlayer();
  const registry = use(RegistryContext);
  const state = usePlayerState();
  const atom = countInOf(player);
  const given = useAtomValue(atom);
  const number = Option.match(intro, { onNone: () => Number.NaN, onSome: (it) => it.number });
  const beat = Option.filter(given, () => Player.$is('Playing')(state) && holds(state, number));
  const onBeat = useCallback(
    (listen: (beat: Beat) => void) =>
      Option.match(player, {
        onNone: () => () => {},
        onSome: (it) => {
          let last = Option.none<number>();
          return registry.subscribe(atom, (next) => {
            const fresh = Option.filter(
              next,
              (b) => !Option.contains(last, b.index) && holds(registry.get(it.state), number),
            );
            last = Option.map(next, (b) => b.index);
            Option.map(fresh, listen);
          });
        },
      }),
    [player, registry, atom, number],
  );
  return { beat, onBeat };
};

/** The line the count-in is drawn over: the line the follow holds at the first sung line's start. */
export const useCountLine = (): number => {
  const { intro } = use(FollowContext);
  return Option.match(intro, { onNone: () => 0, onSome: (it) => it.line });
};

/** The page's intro as the player stands (`src/follow/intro.ts`), and whether it runs on (Playing). */
export const useIntro = () => {
  const { intro } = use(FollowContext);
  const state = usePlayerState();
  return {
    intro: Option.flatMap(intro, ({ number, first }) => introOf(number, first, state)),
    running: Player.$is('Playing')(state),
  };
};

/**
 * Hymn `number`'s timeline as Play sings it: cut to the hymn's chosen
 * stanzas (`src/player/stanzas.ts`), in the sung time the player's place is
 * read in.
 */
const useSung = (number: number) => {
  const choice = useAtomValue(settings.stanzas(number));
  return useMemo(
    () =>
      Option.map(book.of(number), (timeline) =>
        Option.match(hymnAt(String(number)), {
          onNone: () => timeline,
          onSome: (text) => cutOf(timeline, keptOf(text.sections, choice)).timeline,
        }),
      ),
    [number, choice],
  );
};

/**
 * The held seek's hold on the page's scroll (`seek.ts`): whether it can
 * hold, the viewport's changes, taking the scroll, centring a line,
 * letting the scroll go, and giving it back to the follow.
 */
export interface PreviewHost {
  readonly ready: () => boolean;
  readonly subscribe: (listener: () => void) => () => void;
  readonly begin: () => void;
  readonly center: (line: number) => void;
  readonly finish: () => void;
  readonly end: (restore: boolean, animated: boolean) => void;
}

/** Element `view`'s top in the page, `page` the scroll's content: the page's article. */
const topIn = (view: Element, page: Element) =>
  view.getBoundingClientRect().top - page.getBoundingClientRect().top;

/** The page's follow: its marks for the lines, and the scroll's handlers. */
export const useFollow = (number: number) => {
  const player = usePlayer();
  const registry = use(RegistryContext);
  const scroll = useRef<Option.Option<ScrollHandle>>(Option.none());
  const scrollRef = useCallback<RefCallback<ScrollHandle>>((handle) => {
    scroll.current = Option.fromNullishOr(handle);
  }, []);
  const words = useRef<Option.Option<Element>>(Option.none());
  const wordsRef = useCallback<RefCallback<Element>>((node) => {
    words.current = Option.fromNullishOr(node);
  }, []);
  const height = useRef(0);
  const views = useRef(new Map<number, Element>());
  /** Where line `line` stands in the page's scroll, and how tall, once drawn. */
  const placeOfLine = (line: number) =>
    Option.all([Option.fromNullishOr(views.current.get(line)), words.current]).pipe(
      Option.map(([view, page]) => ({
        y: topIn(view, page),
        tall: view.getBoundingClientRect().height,
      })),
    );

  const sung = useSung(number);
  /** The page's scroll's owner, as a count: a held seek taking or giving it back, and the page going. */
  const epoch = useRef(0);
  const previewing = useRef(false);

  /** Scrolls the page so line `line` sits a third of the way down it, or at the page's top when that is nearer. */
  const bringIn = (line: number, animated: boolean) =>
    Option.map(Option.all([placeOfLine(line), scroll.current]), ([at, page]) =>
      page.scrollTo({ x: 0, y: Math.max(0, at.y - height.current / 3), animated }),
    );

  const follower = useMemo(
    () =>
      Option.map(sung, (timeline) =>
        followerOf(timeline, {
          now: () => performance.now(),
          wake: (ms, run) => {
            const timer = setTimeout(run, ms);
            return () => clearTimeout(timer);
          },
          scrollTo: (line, animated) => {
            if (previewing.current) return;
            bringIn(line, animated);
          },
          log: () => {},
        }),
      ),
    [sung, registry],
  );

  const counting = useCounting();
  const counted = useRef(false);
  useEffect(() => {
    const stateAtom = Option.match(player, { onNone: () => idle, onSome: (it) => it.state });
    const told = (state: Player) => {
      const rate = Option.match(player, { onNone: () => 1, onSome: (it) => registry.get(it.rate) });
      const report = reportOf(number, state, rate, counting);
      const starts = counting && report._tag === 'Here' && !counted.current;
      counted.current = counting && report._tag === 'Here';
      Option.map(follower, (f) => {
        f.report(report);
        if (starts) f.show();
      });
    };
    told(registry.get(stateAtom));
    return registry.subscribe(stateAtom, told);
  }, [follower, number, player, registry, counting]);
  useEffect(
    () => () => Option.match(follower, { onNone: () => {}, onSome: (f) => f.stop() }),
    [follower],
  );
  useEffect(
    () =>
      Option.match(follower, {
        onNone: () => () => {},
        onSome: (f) => {
          let heard = registry.get(seekCount);
          return registry.subscribe(seekCount, (count) => {
            if (count === heard) return;
            heard = count;
            f.seek();
          });
        },
      }),
    [follower, registry],
  );

  /** The pill's press: the follower scrolls to the sung line and follows on; while no line is sung the page goes to the one it comes to next (`lineToResume`). */
  const resume = () =>
    Option.map(Option.all([follower, sung]), ([f, timeline]) => {
      f.resume();
      if (f.marks.line() >= 0) return;
      const state = Option.match(player, {
        onNone: () => Player.Idle(),
        onSome: (it) => registry.get(it.state),
      });
      const report = reportOf(number, state, 1, counting);
      if (report._tag === 'Away') return;
      Option.map(lineToResume(timeline, report.at), (line) => bringIn(line, true));
    });

  const follow = useMemo<Follow>(
    () =>
      Option.match(follower, {
        onNone: () => still,
        onSome: ({ marks }) => ({
          marks,
          intro: Option.map(book.of(number), ({ first }) => ({
            number,
            first,
            line: Option.match(sung, {
              onNone: () => 0,
              onSome: (timeline) => Math.max(0, placeAt(timeline, first).line),
            }),
          })),
          keep: (index, view) => {
            views.current.set(index, view);
            return () => {
              if (views.current.get(index) === view) views.current.delete(index);
            };
          },
        }),
      }),
    [follower, number, sung],
  );

  const subscribeHeld = useCallback(
    (listener: () => void) =>
      Option.match(follower, {
        onNone: () => () => {},
        onSome: (f) => f.held.subscribe(listener),
      }),
    [follower],
  );
  const readHeld = () =>
    Option.match(follower, { onNone: () => false, onSome: (f) => f.held.get() });
  const held = useSyncExternalStore(subscribeHeld, readHeld, readHeld);

  /** The points of the scroll's foot under the bar. */
  const covered = useRef(0);
  /** The held padding over and under the words: drawn, and wanted. */
  const [pad, setPad] = useState(0);
  const [laid, setLaid] = useState(0);
  const drawnPad = useRef(0);
  const wantedPad = useRef(0);
  const offset = useRef(0);
  /** The line the held seek sets mid-viewport. */
  const centred = useRef(Option.none<number>());
  const viewport = () => Math.max(0, height.current - covered.current);
  const sized = useRef(new Set<() => void>());
  const resized = () => sized.current.forEach((listener) => listener());
  const subscribeSized = useCallback((listener: () => void) => {
    sized.current.add(listener);
    return () => void sized.current.delete(listener);
  }, []);
  const scrollTo = (y: number) =>
    Option.map(scroll.current, (page) => {
      offset.current = y;
      page.scrollTo({ x: 0, y, animated: false });
    });
  const measureCentre = (line: number) =>
    Option.map(placeOfLine(line), (at) =>
      Option.map(
        centerOffset(at.y - drawnPad.current, at.tall, viewport(), wantedPad.current),
        scrollTo,
      ),
    );
  /** A held seek's end asked for while its padding was still drawn: run once the page has laid out without it. */
  const ending = useRef(Option.none<() => void>());
  useLayoutEffect(() => {
    const before = drawnPad.current;
    drawnPad.current = pad;
    if (Option.isSome(centred.current)) measureCentre(centred.current.value);
    else if (pad < before) scrollTo(Math.max(0, offset.current - (before - pad)));
    if (pad > 0) return;
    const next = ending.current;
    ending.current = Option.none();
    Option.map(next, (run) => requestAnimationFrame(() => run()));
  }, [pad]);
  useEffect(
    () => () => {
      epoch.current += 1;
    },
    [],
  );
  const refit = () => {
    if (Option.isNone(centred.current)) return;
    const wanted = viewport() / 2;
    if (wanted === wantedPad.current) return void measureCentre(centred.current.value);
    wantedPad.current = wanted;
    setPad(wanted);
  };
  const preview: PreviewHost = {
    ready: () => Option.isSome(follower) && viewport() > 0,
    subscribe: subscribeSized,
    begin: () => {
      epoch.current += 1;
      previewing.current = true;
      Option.map(follower, (f) => f.beginPreview());
      wantedPad.current = viewport() / 2;
      setPad(wantedPad.current);
    },
    center: (line) => {
      centred.current = Option.some(line);
      measureCentre(line);
    },
    finish: () => {
      epoch.current += 1;
      previewing.current = false;
      centred.current = Option.none();
      wantedPad.current = 0;
      setPad(0);
    },
    end: (restore, animated) => {
      const run = () => void Option.map(follower, (f) => f.endPreview(restore, animated));
      if (drawnPad.current === 0) return run();
      ending.current = Option.some(run);
    },
  };

  return {
    preview,
    /** The held padding over and under the words, while a held seek holds the page. */
    pad,
    /** The points the bar covers at the scroll's foot. */
    cover: (points: number) => {
      if (points === covered.current) return;
      covered.current = points;
      resized();
      refit();
    },
    follow,
    /** The page's scroll's handle. */
    scroll: scrollRef,
    /** The page's article, the scroll's content, which lines are measured against. */
    page: wordsRef,
    /** Whether a hand scroll holds the follow: the page shows `Resume follow`. */
    held,
    resume,
    /** The scroll's events: a drag the reader begins holds the follow; every move keeps the offset. */
    onScroll: (event: ScrollEvent) => {
      offset.current = event.offset.y;
      if (event.phase === 'drag-start' && event.userInitiated)
        Option.map(follower, (f) => f.drag());
    },
    /** A hand scroll on the web, where a wheel or a touch moving on the page starts the hand pause. */
    hand: () => Option.map(follower, (f) => f.drag()),
    onViewportLayout: (size: { readonly height: number }) => {
      height.current = size.height;
      resized();
      setLaid(size.height);
    },
    /** The scroll's laid-out height: a change moves the words under a held seek, so it revokes one. */
    laid,
    onContentLayout: () => Option.map(follower, (f) => f.relayout()),
  };
};

/** The page's padding over its head, outside a held seek's. */
export const PAGE_TOP = 8;
/** The page's padding under its last words, outside a held seek's. */
export const PAGE_FOOT = 48;
