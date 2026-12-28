/**
 * The tuner on One 3, full screen, as v2's (`src/tuner/Tuner.tsx`): a gauge
 * from flat to sharp with its needle and a hint under it, the string's name
 * and the note heard, and a headstock with three pegs a side and the six
 * strings' names in circles beside them. A tap on a circle picks that
 * string; a second tap on the picked string goes back to Auto; the Auto
 * switch turns either way; each open starts in Auto; a string that held in
 * tune keeps its tick.
 *
 * It listens through the ear (`~/tuner/native`, the Swift module
 * `native/tuner/Listen.swift`) or a fed tone (`?feed=A2:-12`), which only
 * a build whose documents hold the pilot's `hymnal-tuner-feed` seam
 * honours (`feed.ts`), or the frames that seam's file writes out
 * (`script.ts`); a fed tuner notes what it did where the drive reads it. Each frame goes through the focus (`hear`); when it
 * listens, asks, pauses the player and stops is the shared session's rule
 * (`~/tuner/session`): this screen hands it the app's state, the screen's
 * focus and the player's sounding, and carries out the work it names. The
 * reading's words go to VoiceOver when they change, at most once a
 * `LABEL_EVERY`. The tuner plays nothing.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import type { Cause } from 'effect';
import { Clock, Data, Duration, Effect, Fiber, Match, Option } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import { One, useIsFocused, useParams } from 'one';
import { useDerive, useValue, Values, type Value } from 'one/values';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { usePlayer } from '~/player/context';
import { Command, type HymnPlayer, Player } from '~/player/player';
import { type Focus, hear, unfocused } from '~/tuner/focus';
import { type Listen, type ListenEnd, listen } from '~/tuner/native';
import {
  ACROSS,
  autoOf,
  LABEL_EVERY,
  noteOf,
  pickedHint,
  pickOf,
  SWING,
  TICKS,
} from '~/tuner/screen';
import {
  Event,
  FEED_RATE,
  FRAME,
  feedFrame,
  feedOf,
  hintOf,
  LEFT,
  type Latch,
  latch,
  NEEDLE_CENTS,
  nameOf,
  needleOf,
  opened,
  type Permission,
  type Phase,
  RIGHT,
  type Session,
  step,
  stringLabel,
  unlatched,
  voiced,
  Work,
  wordsOf,
} from '~/tuner/session';
import { type Reading, reading, readingOn, type StringId } from '~/tuner/tuning';

import { pick as either } from '../player/pick';
import { announce } from '../reader/announce';
import { BackHeader } from '../ui/BackHeader';
import { useDone } from '../ui/done';
import { onWeb } from '../ui/platform';
import { feedOn, note, scriptText } from './feed';
import { GROW, HEARD, POP, REST, SPRING_BACK } from './motion';
import { pickedName } from './pickedName';
import { Cue, cueAt, scriptOf } from './script';
import './tuner.css';

/** One log line, written whole (`[tuner] …`) so each reads as the drives grep it. */
const log = (line: string) => Effect.runSync(Effect.logInfo(line));

const fork = (effect: Effect.Effect<unknown>) => {
  Effect.runFork(effect);
};

/** A device with no ear: off iOS, where a link still reaches the tuner. */
class NoEar extends Data.TaggedError('NoEar')<{}> {}

/** What the screen listens to: the ear, or a fed tone. */
interface Source {
  readonly name: 'mic' | 'feed';
  readonly start: Effect.Effect<number, Cause.UnknownError | NoEar>;
  readonly stop: Effect.Effect<void>;
  readonly onFrame: (listener: (frame: Float32Array) => void) => () => void;
  readonly onEnd: (listener: (reason: ListenEnd) => void) => () => void;
  /** Told what the tuner did: a fed source writes it down for the drive, the ear nothing. */
  readonly note: (line: string) => void;
}

/** The phone around the screen: the permission, Settings and whether the app is active. */
interface Device {
  readonly readPermission: Effect.Effect<Permission, Cause.UnknownError>;
  readonly askPermission: Effect.Effect<Permission, Cause.UnknownError>;
  readonly openSettings: () => void;
  readonly active: () => boolean;
  readonly onActive: (listener: (active: boolean) => void) => () => void;
}

const liveDevice: Device = {
  readPermission: Effect.tryPromise(() => One.Audio.getRecordingPermissionStatus()),
  askPermission: Effect.tryPromise(() => {
    log('[tuner] asks for the microphone');
    if (feedOn()) note('asks for the microphone');
    return One.Audio.requestRecordingPermission();
  }),
  openSettings: () => fork(Effect.promise(() => One.openSettings())),
  active: () => One.AppState.current() === 'active',
  onActive: (listener) => One.AppState.subscribe((state) => listener(state === 'active')),
};

const noEnd = () => () => {};
const unnoted = () => {};

const earSource = (ear: Option.Option<Listen>): Source =>
  Option.match(ear, {
    onNone: () => ({
      name: 'mic',
      start: Effect.fail(new NoEar()),
      stop: Effect.void,
      onFrame: noEnd,
      onEnd: noEnd,
      note: unnoted,
    }),
    onSome: (live) => ({
      name: 'mic',
      start: live.start,
      stop: live.stop,
      onFrame: live.onFrame,
      onEnd: live.onEnd,
      note: unnoted,
    }),
  });

/** What `cue` gives for each frame at `FEED_RATE`, a frame each frame's length: it never starts the ear, and plays nothing. */
const feedSource = (cue: (index: number) => Cue): Source => {
  const listeners = new Set<(frame: Float32Array) => void>();
  const ends = new Set<(reason: ListenEnd) => void>();
  let running: Option.Option<Fiber.Fiber<never>> = Option.none();
  let index = 0;
  const emit = Effect.sync(() => {
    const frame = new Float32Array(FRAME);
    const now = cue(index);
    index += 1;
    if (Cue.$is('Interruption')(now)) {
      for (const listener of ends) listener('interruption');
      return;
    }
    if (Cue.$is('Tone')(now)) feedFrame(now.feed, index - 1, frame);
    for (const listener of listeners) listener(frame);
  });
  const every = Duration.millis((FRAME / FEED_RATE) * 1000);
  return {
    name: 'feed',
    start: Effect.sync(() => {
      if (Option.isNone(running))
        running = Option.some(Effect.runFork(Effect.forever(Effect.delay(emit, every))));
      return FEED_RATE;
    }),
    stop: Effect.suspend(() => {
      const was = running;
      running = Option.none();
      return Option.match(was, { onNone: () => Effect.void, onSome: Fiber.interrupt });
    }),
    onFrame: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    onEnd: (listener) => {
      ends.add(listener);
      return () => ends.delete(listener);
    },
    note,
  };
};

const soundingOf: (state: Player) => boolean = Player.$match({
  Idle: () => false,
  Loading: () => true,
  Playing: () => true,
  Buffering: () => true,
  Paused: () => false,
  Ended: () => false,
  Stopped: () => false,
  Failed: () => false,
});

/** The source a fed link opens: the frames the seam's file writes out, or the link's own tone when it writes none. */
const fedBy = (feed: string): Option.Option<Source> => {
  const script = scriptOf(scriptText());
  if (script.length > 0) return Option.some(feedSource((index) => cueAt(script, index)));
  return Option.map(feedOf(feed), (tone) => feedSource(() => Cue.Tone({ feed: tone })));
};

/** The tuner route's screen: the ear, or the feed its params name where the seam lets it; on the web under v2's `‹ Hymns` link. */
export function TunerScreen() {
  const params = useParams<{ readonly feed?: string }>();
  const source = useMemo(
    () =>
      Option.fromNullishOr(params.feed).pipe(
        Option.filter(feedOn),
        Option.flatMap(fedBy),
        Option.getOrElse(() => earSource(listen)),
      ),
    [params.feed],
  );
  return (
    <>
      {onWeb && <BackHeader href="/" title="Hymns" />}
      {Option.match(usePlayer(), {
        onNone: () => (
          <Tuner device={liveDevice} source={source} sounding={false} pause={noPause} />
        ),
        onSome: (player) => <WithPlayer player={player} device={liveDevice} source={source} />,
      })}
    </>
  );
}

const noPause = () => {};

function WithPlayer({
  player,
  device,
  source,
}: {
  readonly player: HymnPlayer;
  readonly device: Device;
  readonly source: Source;
}) {
  const sounding = useAtomValue(useMemo(() => Atom.map(player.state, soundingOf), [player]));
  const send = useAtomSet(player.send);
  const pause = useCallback(() => send(Command.Pause()), [send]);
  return <Tuner device={device} source={source} sounding={sounding} pause={pause} />;
}

interface Shown {
  readonly heard: Option.Option<Pick<Reading, 'string' | 'note' | 'octave' | 'inTune'>>;
  readonly tuned: ReadonlySet<StringId>;
}

const nothing: Shown = { heard: Option.none(), tuned: new Set() };

const sameHeard = (was: Shown['heard'], now: Shown['heard']): boolean =>
  Option.match(was, {
    onNone: () => Option.isNone(now),
    onSome: (before) =>
      Option.exists(
        now,
        (after) =>
          before.string === after.string &&
          before.note === after.note &&
          before.octave === after.octave &&
          before.inTune === after.inTune,
      ),
  });

/** How many frames between two `frame ms` lines. */
const LOG_EVERY = 10;

const isListening = (session: Option.Option<Session>) =>
  Option.exists(session, (now) => now.phase._tag === 'Listening');

function Tuner({
  device,
  source,
  sounding,
  pause,
}: {
  readonly device: Device;
  readonly source: Source;
  readonly sounding: boolean;
  readonly pause: () => void;
}) {
  const done = useDone();
  const focusedScreen = useIsFocused();
  const [phase, setPhase] = useState<Phase['_tag']>('Checking');
  const [shown, setShown] = useState<Shown>(nothing);
  const [label, setLabel] = useState('Listening');
  const [hint, setHint] = useState(hintOf(Option.none(), Option.none()));
  const [target, setTarget] = useState<Option.Option<StringId>>(Option.none());
  const needle = useValue(0);
  const toward = useRef(0);
  const inTune = useValue(0);

  const session = useRef<Option.Option<Session>>(Option.none());
  const rate = useRef(0);
  const latched = useRef<Latch>(unlatched);
  const focused = useRef<Focus>(unfocused);
  const busy = useRef(false);
  const frames = useRef(0);
  const aim = useRef<Option.Option<StringId>>(Option.none());
  const last = useRef<Option.Option<StringId>>(Option.none());
  const spoken = useRef<{
    label: string;
    at: number;
    pending: Option.Option<Fiber.Fiber<void>>;
  }>({ label: 'Listening', at: 0, pending: Option.none() });
  const latest = useRef({ device, source, pause });
  latest.current = { device, source, pause };

  /** `line` in the app's log, and noted by a fed source. */
  const tellLog = useCallback((line: string) => {
    log(`[tuner] ${line}`);
    latest.current.source.note(line);
  }, []);

  const hush = useCallback(() => {
    const said = spoken.current;
    if (Option.isSome(said.pending)) fork(Fiber.interrupt(said.pending.value));
    said.pending = Option.none();
  }, []);

  const say = useCallback(
    (words: string) => {
      hush();
      const said = spoken.current;
      if (words === said.label) return;
      const speak = Effect.gen(function* () {
        const now = yield* Clock.currentTimeMillis;
        yield* Effect.sleep(Duration.millis(Math.max(0, said.at + LABEL_EVERY - now)));
        said.label = words;
        said.at = yield* Clock.currentTimeMillis;
        setLabel(words);
        if (!Option.exists(session.current, voiced)) return;
        announce(words);
        log('[tuner] announced');
        latest.current.source.note(`said ${words}`);
      });
      said.pending = Option.some(Effect.runFork(speak));
    },
    [hush],
  );

  const voice = useCallback(
    (now: Phase['_tag'], heard: Option.Option<Reading>) =>
      Option.match(wordsOf(now, heard), { onNone: hush, onSome: say }),
    [hush, say],
  );

  /** Turns the needle to `cents`; a needle already on its way there, or there, goes on as it was, as Reanimated keeps a timing to the same place running from its own start. */
  const turn = useCallback(
    (cents: number, motion: typeof HEARD | typeof REST) => {
      if (toward.current === cents) return;
      toward.current = cents;
      void needle.setSource(Values.timing(cents, motion));
    },
    [needle],
  );

  /** Back to rest in `now`: nothing heard, the needle at centre, the ticks kept. */
  const rest = useCallback(
    (now: Phase['_tag']) => {
      focused.current = unfocused;
      turn(0, REST);
      inTune.set(0);
      setShown((before) =>
        Option.match(before.heard, {
          onNone: () => before,
          onSome: () => ({ ...before, heard: Option.none() }),
        }),
      );
      setHint(hintOf(aim.current, Option.none()));
      voice(now, Option.none());
    },
    [turn, inTune, voice],
  );

  const aimAt = useCallback((next: Option.Option<StringId>) => {
    aim.current = next;
    setTarget(next);
    setHint(hintOf(next, Option.none()));
    log(`[tuner] target id=${Option.getOrElse(next, () => 'auto')}`);
  }, []);

  const pickString = useCallback((id: StringId) => aimAt(pickOf(aim.current, id)), [aimAt]);

  const toggleAuto = useCallback(() => aimAt(autoOf(aim.current, last.current)), [aimAt]);

  const dispatch = useRef<(event: Event) => void>(() => {});
  dispatch.current = (event: Event) => {
    if (Option.isNone(session.current)) return;
    const before = session.current.value;
    const next = step(before, event);
    session.current = Option.some(next.session);
    if (next.session.phase._tag !== before.phase._tag) {
      setPhase(next.session.phase._tag);
      if (next.session.phase._tag !== 'Listening') rest(next.session.phase._tag);
    }
    for (const work of next.work) carry(work);
  };
  const tell = (event: Event) => dispatch.current(event);

  const permission = (ask: Effect.Effect<Permission, Cause.UnknownError>) =>
    ask.pipe(
      Effect.orElseSucceed((): Permission => 'denied'),
      Effect.tap((state) => Effect.sync(() => tellLog(`permission state=${state}`))),
    );

  const carry = (work: Work) => {
    const { device: phone, source: from, pause: pausePlayer } = latest.current;
    Work.$match(work, {
      ReadPermission: ({ check }) =>
        fork(
          permission(phone.readPermission).pipe(
            Effect.map((state) => tell(Event.Read({ permission: state, check }))),
          ),
        ),
      AskPermission: () =>
        fork(
          permission(phone.askPermission).pipe(
            Effect.map((state) => tell(Event.Answered({ permission: state }))),
          ),
        ),
      PausePlayer: () => {
        pausePlayer();
        tellLog('paused player');
      },
      Start: ({ attempt }) =>
        fork(
          from.start.pipe(
            Effect.match({
              onFailure: () => tell(Event.Refused({ attempt })),
              onSuccess: (hz) => {
                rate.current = hz;
                focused.current = unfocused;
                tellLog(`listen source=${from.name} rate=${hz}`);
                tell(Event.Started({ attempt }));
              },
            }),
          ),
        ),
      Stop: ({ reason }) => {
        fork(from.stop);
        tellLog(`stop reason=${reason}`);
      },
    });
  };

  const read = useCallback(
    (frame: Float32Array) => {
      latest.current.source.note('read');
      const target = aim.current;
      const { focus, hz: shownHz } = hear(focused.current, frame, rate.current);
      focused.current = focus;
      const heard = Option.map(shownHz, (hz) =>
        Option.match(target, { onNone: () => reading(hz), onSome: (id) => readingOn(hz, id) }),
      );
      if (Option.isSome(heard)) last.current = Option.some(heard.value.string);
      turn(needleOf(heard), HEARD);
      inTune.set(Number(Option.exists(heard, (each) => each.inTune)));
      latched.current = latch(latched.current, heard);
      const lit = latched.current.tuned;
      setShown((was) => {
        if (lit === was.tuned && sameHeard(was.heard, heard)) return was;
        return { heard, tuned: lit };
      });
      setHint(hintOf(target, heard));
      voice('Listening', heard);
    },
    [turn, inTune, voice],
  );

  const take = useCallback(
    (frame: Float32Array) => {
      if (busy.current || !isListening(session.current)) return;
      busy.current = true;
      const work = Effect.gen(function* () {
        const arrived = yield* Clock.currentTimeNanos;
        yield* Effect.yieldNow;
        if (!isListening(session.current)) return;
        read(frame);
        const done = yield* Clock.currentTimeNanos;
        frames.current += 1;
        if (frames.current % LOG_EVERY === 0)
          log(`[tuner] frame ms=${(Number(done - arrived) / 1e6).toFixed(1)}`);
      });
      fork(work.pipe(Effect.ensuring(Effect.sync(() => (busy.current = false)))));
    },
    [read],
  );

  useEffect(() => {
    const { device: phone, source: from } = latest.current;
    const first = opened(phone.active(), sounding);
    session.current = Option.some(first.session);
    setPhase(first.session.phase._tag);
    for (const work of first.work) carry(work);
    const offFrame = from.onFrame(take);
    const offEnd = from.onEnd((reason) => tell(Event.Ended({ reason })));
    const offActive = phone.onActive((active) => tell(Event.Active({ active })));
    return () => {
      offFrame();
      offEnd();
      offActive();
      tell(Event.Closed());
      const said = spoken.current;
      if (Option.isSome(said.pending)) fork(Fiber.interrupt(said.pending.value));
      latched.current = unlatched;
    };
  }, []);

  useEffect(() => {
    tell(Event.Covered({ covered: !focusedScreen }));
  }, [focusedScreen]);

  useEffect(() => {
    tell(Event.Sounding({ sounding }));
  }, [sounding]);

  const swing = useDerive(() => ((needle.get() / NEEDLE_CENTS) * SWING * Math.PI) / 180, [needle]);
  const plain = useDerive(() => 1 - inTune.get(), [inTune]);

  const name = nameOf(phase, target, shown.heard);
  const readingLabel = Match.value(phase).pipe(
    Match.when('Listening', () => label),
    Match.orElse((now) => Option.getOrElse(wordsOf(now, Option.none()), () => label)),
  );
  const lit = Option.orElse(target, () => Option.map(shown.heard, (heard) => heard.string));
  const auto = Option.isNone(target);
  const heardInTune = Option.exists(shown.heard, (heard) => heard.inTune);

  return (
    <div data-testid="tuner-screen" className="tuner-screen">
      <div className="tuner-head">
        <button type="button" aria-label="Done" className="tuner-done" onClick={done}>
          Done
        </button>
        <button
          type="button"
          data-testid="tuner-auto"
          role="switch"
          aria-checked={auto}
          aria-label="Auto"
          className="tuner-auto"
          onClick={toggleAuto}
        >
          <span aria-hidden className="tuner-auto-text">
            Auto
          </span>
          <span aria-hidden className={either(auto, 'tuner-track tuner-track-on', 'tuner-track')}>
            <span className="tuner-knob" />
          </span>
        </button>
      </div>

      <div className="tuner-gauge-area">
        {phase === 'Denied' && (
          <div className="tuner-message">
            <span className="tuner-title">Microphone is off for Hymnal</span>
            <button
              type="button"
              aria-label="Open Settings"
              className="tuner-action"
              onClick={() => latest.current.device.openSettings()}
            >
              Open Settings
            </button>
          </div>
        )}
        {phase === 'Ended' && (
          <div className="tuner-message">
            <button
              type="button"
              aria-label="Tap to listen again"
              className="tuner-action"
              onClick={() => tell(Event.Tapped())}
            >
              Tap to listen again
            </button>
          </div>
        )}
        {phase !== 'Denied' && phase !== 'Ended' && (
          <>
            <Gauge swing={swing} plain={plain} held={inTune} />
            <div
              data-testid="tuner-hint"
              role="text"
              aria-label={hint}
              className={either(heardInTune, 'tuner-hint tuner-hint-held', 'tuner-hint')}
            >
              <span aria-hidden>{hint}</span>
            </div>
          </>
        )}
      </div>

      {Option.isSome(name) && (
        <div
          data-testid="tuner-reading"
          role="text"
          aria-label={readingLabel}
          className="tuner-reading"
        >
          <span aria-hidden className="tuner-name">
            {name.value}
          </span>
          <span aria-hidden className="tuner-note">
            {noteOf(shown.heard)}
          </span>
        </div>
      )}

      <Headstock lit={lit} picked={target} tuned={shown.tuned} onPick={pickString} />
    </div>
  );
}

/** The gauge's radius, from the needle's pivot to the scale's ticks, in points. */
const RADIUS = 130;

function Gauge({
  swing,
  plain,
  held,
}: {
  readonly swing: Value<number>;
  readonly plain: Value<number>;
  readonly held: Value<number>;
}) {
  return (
    <div
      aria-hidden
      className="tuner-gauge"
      style={{ width: 2 * RADIUS + 20, height: RADIUS + 16 }}
    >
      {TICKS.map((cents) => (
        <div
          key={cents}
          className="tuner-spoke"
          style={{ height: RADIUS, transform: `rotate(${(cents / NEEDLE_CENTS) * SWING}deg)` }}
        >
          <div className={tickClass(cents)} />
        </div>
      ))}
      <span aria-hidden className="tuner-side tuner-flat">
        ♭
      </span>
      <span aria-hidden className="tuner-side tuner-sharp">
        ♯
      </span>
      <div
        data-testid="tuner-needle"
        className="tuner-needle tuner-thin"
        style={{ height: RADIUS - 14 }}
        motion={{ rotate: swing, opacity: plain }}
      />
      <div
        className="tuner-needle tuner-wide"
        style={{ height: RADIUS - 14, opacity: 0 }}
        motion={{ rotate: swing, opacity: held }}
      />
      <div className="tuner-hub" />
    </div>
  );
}

/** A tick's class: the in-tune window's edges in the accent, each 50 cents major, the centre tallest. */
const tickClass = (cents: number) =>
  Match.value(cents).pipe(
    Match.when(0, () => 'tuner-tick tuner-tick-centre'),
    Match.when(
      (c) => Math.abs(c) === 5,
      () => 'tuner-tick tuner-tick-window',
    ),
    Match.when(
      (c) => c % 50 === 0,
      () => 'tuner-tick tuner-tick-major',
    ),
    Match.orElse(() => 'tuner-tick'),
  );

function Headstock({
  lit,
  picked,
  tuned,
  onPick,
}: {
  readonly lit: Option.Option<StringId>;
  readonly picked: Option.Option<StringId>;
  readonly tuned: ReadonlySet<StringId>;
  readonly onPick: (id: StringId) => void;
}) {
  const isLit = (id: StringId) => Option.contains(lit, id);
  const lineClass = (id: StringId) => either(isLit(id), 'tuner-line tuner-line-lit', 'tuner-line');
  const side = (ids: ReadonlyArray<StringId>, flip: boolean) => (
    <div className="tuner-column">
      {ids.map((id) => (
        <div key={id} className={either(flip, 'tuner-row tuner-row-flip', 'tuner-row')}>
          <StringCircle
            id={id}
            lit={isLit(id)}
            picked={Option.contains(picked, id)}
            tuned={tuned.has(id)}
            onPick={onPick}
          />
          <div aria-hidden className="tuner-post" />
          <div aria-hidden className="tuner-peg" />
        </div>
      ))}
    </div>
  );
  return (
    <div className="tuner-headstock">
      <div className="tuner-stock">
        {side(LEFT, false)}
        <div aria-hidden className="tuner-face">
          <div className="tuner-strings">
            {ACROSS.map((id) => (
              <div key={id} className={lineClass(id)} />
            ))}
          </div>
          <div className="tuner-nut" />
        </div>
        {side(RIGHT, true)}
      </div>
      <div aria-hidden className="tuner-neck">
        {ACROSS.map((id) => (
          <div key={id} className={lineClass(id)} />
        ))}
      </div>
    </div>
  );
}

/** One string's circle: its letter, filled while lit, a tick once tuned; it pops when picked (`motion.ts`). */
function StringCircle({
  id,
  lit,
  picked,
  tuned,
  onPick,
}: {
  readonly id: StringId;
  readonly lit: boolean;
  readonly picked: boolean;
  readonly tuned: boolean;
  readonly onPick: (id: StringId) => void;
}) {
  const scale = useValue(1);
  useEffect(() => {
    if (!picked) return;
    void scale.setSource(Values.timing(POP, GROW)).then((grown) => {
      if (grown) void scale.setSource(Values.spring(1, SPRING_BACK));
    });
  }, [picked, scale]);
  return (
    <button
      type="button"
      data-testid={`tuner-string-${id}`}
      aria-label={pickedName(stringLabel(id, tuned), picked)}
      aria-selected={picked}
      aria-description={Option.getOrUndefined(pickedHint(picked))}
      className="tuner-string"
      onClick={() => onPick(id)}
    >
      <span
        motion={{ scale }}
        className={either(lit, 'tuner-circle tuner-circle-lit', 'tuner-circle')}
      >
        <span aria-hidden className="tuner-letter">
          {id.slice(0, 1)}
        </span>
        {tuned && (
          <span aria-hidden className="tuner-tick-badge">
            ✓
          </span>
        )}
      </span>
    </button>
  );
}
