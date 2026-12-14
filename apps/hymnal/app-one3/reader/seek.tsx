/**
 * A hymn page's held seek on One 3, as v2's (`src/reader/word-seek.ts`):
 * over the player's hold seam (`src/player/word-seek.ts`) it begins only
 * while a Begin offering the page's targets takes (the player's
 * `hold.canBegin`) and the page's viewport is measured, anchors on the
 * player's own first target, sends a Select only when the choice changes,
 * and ends once; the player letting go of the hold, for any reason, clears
 * it. A cue is told for each result: a grab as it takes, a tick for each
 * changed choice, a release. The page's follow gives it the scroll while it
 * holds (`PreviewHost`, `follow/follow.tsx`); at the end the follow scrolls
 * back to the line sung, at once under Reduce Motion.
 *
 * The keys (`SeekArea`) and a screen reader's actions (`useSeekActionProps`)
 * hold it by steps, a line or a word at a time; the web's pointer holds it
 * by a drag. The page is drawn again only as the hold's stage or choice
 * changes (`holdKey`), never for each poll of the player, which publishes
 * its hold again as it polls.
 */

import { RegistryContext, useAtomValue } from '@effect/atom-react';
import { Option, Predicate } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { plain, useCue } from '~/feel/cue';
import type { SeekTarget, SeekTargets } from '~/follow/seek-targets';
import { usePlayer } from '~/player/context';
import { bundledTargets, HoldCommand, HoldState, type HoldToken } from '~/player/word-seek';
import {
  type Anchor,
  anchorOf,
  type Choice,
  choiceAt,
  isChoice,
  LINE_CHOSEN,
  type Step,
  stepFrom,
  UNCHOSEN,
} from '~/reader/seek-rules';

import type { PreviewHost } from '../follow/follow';
import { useReducedMotion } from '../player/motion';
import { settings } from '../state/store';
import { actionLabels, holdKey, isSeekAction, type SeekAction, seekActionsOf } from './seekRules';

/** The held seek's choice as each line reads it, told only to the lines it leaves and reaches. */
export interface PreviewMarks {
  readonly markOf: (line: number) => number;
  readonly subscribe: (line: number, listener: () => void) => () => void;
  readonly set: (target: Option.Option<SeekTarget>) => void;
}

const markOfTarget = (target: SeekTarget) => {
  if (target._tag === 'Word') return target.word;
  return LINE_CHOSEN;
};

export const previewMarksOf = (): PreviewMarks => {
  let current = { line: -1, mark: UNCHOSEN };
  const listeners = new Map<number, Set<() => void>>();
  const tell = (line: number) => listeners.get(line)?.forEach((listener) => listener());
  return {
    markOf: (line) => {
      if (line !== current.line) return UNCHOSEN;
      return current.mark;
    },
    subscribe: (line, listener) => {
      const set = listeners.get(line) ?? new Set();
      set.add(listener);
      listeners.set(line, set);
      return () => {
        set.delete(listener);
        if (set.size === 0) listeners.delete(line);
      };
    },
    set: (target) => {
      const was = current;
      current = Option.match(target, {
        onNone: () => ({ line: -1, mark: UNCHOSEN }),
        onSome: (one) => ({ line: one.line, mark: markOfTarget(one) }),
      });
      if (was.line === current.line && was.mark === current.mark) return;
      tell(was.line);
      if (current.line !== was.line) tell(current.line);
    },
  };
};

const PreviewContext = createContext<PreviewMarks>(previewMarksOf());

export const PreviewProvider = PreviewContext.Provider;

/**
 * Line `index`'s held-seek treatment: `line`, whether the line is chosen
 * (an outline round it), and `word`, whether the word at ordinal `w` is
 * the chosen word (the accent, underlined). Neither moves a glyph, and
 * neither is colour alone.
 */
export const useSeekTreatment = (index: number) => {
  const marks = use(PreviewContext);
  const subscribe = useCallback(
    (listener: () => void) => marks.subscribe(index, listener),
    [marks, index],
  );
  const read = () => marks.markOf(index);
  const mark = useSyncExternalStore(subscribe, read, read);
  return { line: mark !== UNCHOSEN, word: (w: number) => mark >= 0 && mark === w };
};

/** A hold this page began: its token, where it took, by which way, and how it is ending. */
interface Own {
  readonly token: HoldToken;
  readonly targets: SeekTargets;
  readonly anchor: Anchor;
  readonly via: 'pointer' | 'steps';
  ending: Option.Option<'Release' | 'Cancel'>;
}

const freeHold = Atom.make<HoldState>(HoldState.Free());
const refused = Atom.make(false);

/** The page's held seek: what it offers, what it shows, and the moves a gesture or a control makes. */
export interface WordSeek {
  readonly available: () => boolean;
  readonly subscribe: (listener: () => void) => () => void;
  readonly via: Option.Option<'pointer' | 'steps'>;
  readonly target: Option.Option<SeekTarget>;
  readonly targets: Option.Option<SeekTargets>;
  readonly begin: (via: 'pointer' | 'steps') => boolean;
  readonly drag: (dx: number, dy: number) => void;
  readonly step: (step: Step) => void;
  readonly canStep: (step: Step) => boolean;
  readonly release: () => void;
  readonly cancel: () => void;
  readonly marks: PreviewMarks;
}

/** Whether the hold is not this page's to keep: let go, or landing. */
const unheld = (held: HoldState): held is Extract<HoldState, { _tag: 'Free' | 'Landing' }> =>
  Predicate.isTagged(held, 'Free') || Predicate.isTagged(held, 'Landing');

/** A target as a choice. */
const choiceOf = (target: SeekTarget): Choice => {
  if (target._tag === 'Word') return { line: target.line, word: Option.some(target.word) };
  return { line: target.line, word: Option.none() };
};

/** Hymn `number`'s held seek on its page, its scroll held through `host`, offered only while the page is the one `shown`. */
export const useWordSeek = ({
  number,
  host,
  shown,
}: {
  readonly number: number;
  readonly host: PreviewHost;
  readonly shown: boolean;
}): WordSeek => {
  const player = usePlayer();
  const registry = use(RegistryContext);
  const tell = useCue();
  const reduced = useReducedMotion();
  const choice = useAtomValue(settings.stanzas(number));
  const targets = useMemo(() => bundledTargets(number, choice), [number, choice]);
  const hold = Option.match(player, { onNone: () => freeHold, onSome: (it) => it.hold.state });
  useAtomValue(hold, holdKey);
  const offer = useMemo(
    () =>
      Option.getOrElse(
        Option.flatMap(player, (it) => Option.map(targets, it.hold.canBegin)),
        () => refused,
      ),
    [player, targets],
  );
  const marks = useMemo(previewMarksOf, []);
  const own = useRef(Option.none<Own>());
  const [via, setVia] = useState(Option.none<'pointer' | 'steps'>());
  const now = useRef({ host, reduced, targets, offer, shown });
  now.current = { host, reduced, targets, offer, shown };

  const available = () =>
    Option.isNone(own.current) &&
    now.current.shown &&
    now.current.host.ready() &&
    registry.get(now.current.offer);
  const subscribe = useCallback(
    (listener: () => void) => {
      const stops = [now.current.host.subscribe(listener), registry.subscribe(offer, listener)];
      return () => stops.forEach((stop) => stop());
    },
    [registry, offer],
  );

  const ownTarget = (mine: Own): Option.Option<SeekTarget> => {
    const held = registry.get(hold);
    if (held._tag === 'Free' || held.token !== mine.token) return Option.none();
    return Option.some(held.target);
  };

  const clear = () => {
    marks.set(Option.none());
    setVia(Option.none());
  };

  const begin = (how: 'pointer' | 'steps'): boolean => {
    if (Option.isNone(player) || Option.isNone(now.current.targets)) return false;
    const it = player.value;
    if (!available()) return false;
    const offered = now.current.targets.value;
    registry.set(it.hold.send, HoldCommand.Begin({ targets: offered }));
    const taken = registry.get(it.hold.state);
    if (unheld(taken)) return false;
    const anchor = anchorOf(offered, taken.target);
    if (Option.isNone(anchor)) {
      registry.set(it.hold.send, HoldCommand.Cancel({ token: taken.token }));
      return false;
    }
    own.current = Option.some({
      token: taken.token,
      targets: offered,
      anchor: anchor.value,
      via: how,
      ending: Option.none(),
    });
    now.current.host.begin();
    now.current.host.center(taken.target.line);
    marks.set(Option.some(taken.target));
    setVia(Option.some(how));
    tell(plain('seek-grab'));
    return true;
  };

  const choose = (mine: Own, next: Option.Option<Choice>) => {
    if (Option.isNone(player) || Option.isNone(next) || Option.isSome(mine.ending)) return;
    const was = ownTarget(mine);
    if (Option.isNone(was) || isChoice(was.value, next.value)) return;
    registry.set(
      player.value.hold.send,
      HoldCommand.Select({ token: mine.token, line: next.value.line, word: next.value.word }),
    );
    const after = ownTarget(mine);
    if (Option.isNone(after) || isChoice(was.value, choiceOf(after.value))) return;
    marks.set(after);
    now.current.host.center(after.value.line);
    tell(plain('seek-tick'));
  };

  const drag = (dx: number, dy: number) =>
    Option.map(own.current, (mine) => {
      if (mine.via !== 'pointer') return;
      choose(mine, choiceAt(mine.targets, mine.anchor, dx, dy));
    });

  const stepOf = (mine: Own, kind: Step) =>
    Option.flatMap(ownTarget(mine), (target) => stepFrom(mine.targets, target, kind));

  const step = (kind: Step) =>
    Option.map(own.current, (mine) => {
      if (mine.via !== 'steps') return;
      choose(mine, stepOf(mine, kind));
    });

  const canStep = (kind: Step) =>
    Option.exists(
      own.current,
      (mine) =>
        mine.via === 'steps' && Option.isNone(mine.ending) && Option.isSome(stepOf(mine, kind)),
    );

  const finish = (ending: 'Release' | 'Cancel') =>
    Option.map(own.current, (mine) => {
      if (Option.isNone(player) || Option.isSome(mine.ending)) return;
      mine.ending = Option.some(ending);
      clear();
      now.current.host.finish();
      if (ending === 'Release') {
        tell(plain('seek-release'));
        registry.set(player.value.hold.send, HoldCommand.Release({ token: mine.token }));
      } else registry.set(player.value.hold.send, HoldCommand.Cancel({ token: mine.token }));
    });

  useEffect(
    () =>
      Option.match(player, {
        onNone: () => () => {},
        onSome: (it) => {
          const told = (held: HoldState) =>
            Option.map(own.current, (mine) => {
              if (held._tag !== 'Free' && held.token === mine.token) return;
              own.current = Option.none();
              const restore = Option.isSome(mine.ending);
              if (!restore) {
                clear();
                now.current.host.finish();
              }
              now.current.host.end(restore, !now.current.reduced);
            });
          told(registry.get(it.hold.state));
          return registry.subscribe(it.hold.state, told);
        },
      }),
    [player, registry],
  );

  return {
    available,
    subscribe,
    via,
    target: Option.flatMap(own.current, ownTarget),
    targets,
    begin,
    drag,
    step,
    canStep,
    release: () => finish('Release'),
    cancel: () => finish('Cancel'),
    marks,
  };
};

/** The page's held seek's offer as a part draws it. */
export const useSeekAvailable = (seek: WordSeek): boolean =>
  useSyncExternalStore(seek.subscribe, seek.available, seek.available);

/** Does `action` on the page's held seek: the same Begin, Select, Release or Cancel a finger's hold makes. */
const runSeekAction = (seek: WordSeek, action: SeekAction) => {
  if (action === 'seek') return void seek.begin('steps');
  if (action === 'release') return seek.release();
  if (action === 'cancel') return seek.cancel();
  return seek.step(action);
};

/** A screen reader's actions on the sung words: each by its name and label, and a run by name. */
export interface SeekActions {
  readonly actions: ReadonlyArray<{ readonly name: SeekAction; readonly label: string }>;
  readonly run: (name: string) => void;
}

/**
 * The page's seek as a screen reader's actions, the same object until the
 * actions offered change: an action performed runs on the seek as it is
 * then, and only if it was offered.
 */
export const useSeekActions = (seek: WordSeek): SeekActions => {
  const available = useSeekAvailable(seek);
  const key = seekActionsOf({ available, via: seek.via, canStep: seek.canStep }).join(' ');
  const now = useRef(seek);
  now.current = seek;
  return useMemo(() => {
    const names = key.split(' ').filter(isSeekAction);
    return {
      actions: names.map((name) => ({ name, label: actionLabels[name] })),
      run: (name) => {
        if (isSeekAction(name) && names.includes(name)) runSeekAction(now.current, name);
      },
    };
  }, [key]);
};
