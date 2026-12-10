import { RegistryContext, useAtomValue } from '@effect/atom-react';
import { Match, Option } from 'effect';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';
import { useEffect, useState } from 'react';

import { Player } from '../native/slatecapture/Player.swift';
import { Preview } from '../native/slatecapture/Preview.swift';
import type { Device } from '../state/devices';
import {
  camera,
  cameras,
  format,
  inbox,
  iphoneHere,
  level,
  makeSlate,
  microphone,
  microphones,
  notice,
  phase,
  type Phase,
  playing,
  type Slate as Acts,
  type Take,
  takes,
  tick,
} from '../state/slate';
import { builtRepository, kept, native } from '../state/native';
import { clock, meterFill, words } from '../state/words';

const ink = 'light-dark(#1c1c1e, #f2f2f7)';
const muted = 'light-dark(#6e6e73, #98989d)';
const ground = 'light-dark(#f5f5f7, #1c1c1e)';
const raised = 'light-dark(#ffffff, #2c2c2e)';
const accent = '#ff3b30';

const button = {
  border: 0,
  borderRadius: 8,
  padding: '6px 12px',
  fontFamily: 'inherit',
  fontSize: 13,
  color: ink,
  backgroundColor: raised,
} satisfies One.CSSProperties;

const heading = {
  margin: 0,
  fontSize: 11,
  fontWeight: 600,
  color: muted,
  textTransform: 'uppercase',
} satisfies One.CSSProperties;

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  minWidth: 0,
  flex: 1,
} satisfies One.CSSProperties;
const row = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
} satisfies One.CSSProperties;

/** A device button's look, chosen or not. */
const picked = {
  true: { fontWeight: 700, outline: `2px solid ${accent}` },
  false: { fontWeight: 400, outline: 'none' },
} satisfies Record<string, One.CSSProperties>;

/** A row of buttons, one per device; the chosen one is outlined. */
function Picker(props: {
  readonly label: string;
  readonly devices: ReadonlyArray<Device>;
  readonly chosen: Option.Option<Device>;
  readonly onChoose: (id: string) => void;
  readonly locked: boolean;
}) {
  const chosenId = Option.getOrElse(
    Option.map(props.chosen, (device) => device.id),
    () => '',
  );
  return (
    <section style={column}>
      <h2 style={heading}>{props.label}</h2>
      <div style={{ ...row, flexWrap: 'wrap' }}>
        {props.devices.length === 0 && (
          <span style={{ fontSize: 13, color: muted }}>None found</span>
        )}
        {props.devices.map((device) => {
          const chosen = device.id === chosenId;
          return (
            <button
              key={device.id}
              type="button"
              disabled={props.locked}
              aria-pressed={chosen}
              onClick={() => props.onChoose(device.id)}
              style={{ ...button, ...picked[`${chosen}`] }}
            >
              {device.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** The meter's colour: red near clipping, else green. */
const meterColor = { true: accent, false: '#34c759' } as const;

/** The microphone's level from -60 dBFS (empty) to 0 (full), red near clipping. */
function Meter() {
  const dbfs = useAtomValue(level);
  const fill = meterColor[`${dbfs > -6}`];
  return (
    <div
      role="meter"
      aria-label="Microphone level"
      aria-valuemin={-60}
      aria-valuemax={0}
      aria-valuenow={Math.round(Math.max(-60, dbfs))}
      style={{
        width: 160,
        height: 8,
        borderRadius: 4,
        backgroundColor: raised,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${Math.round(meterFill(dbfs) * 100)}%`,
          height: 8,
          backgroundColor: fill,
        }}
      />
    </div>
  );
}

function Elapsed(props: { readonly since: number }) {
  const now = useAtomValue(tick);
  return <span>{clock((now - props.since) / 1000)}</span>;
}

/** The record button's name and colour, recording or not. */
const recordFace = {
  true: { label: 'Stop recording', color: '#8e1b14' },
  false: { label: 'Record', color: accent },
} as const;

/** The record button's face in each phase. */
const recordLabel = (now: Phase) =>
  Match.value(now).pipe(
    Match.tag('Recording', ({ since }) => (
      <span>
        ■ Stop <Elapsed since={since} />
      </span>
    )),
    Match.tag('Saving', () => 'Saving…'),
    Match.orElse(() => '● Record'),
  );

function TakeRow(props: { readonly take: Take; readonly acts: Acts }) {
  const { take, acts } = props;
  return (
    <li style={{ ...row, gap: 8, padding: '6px 10px', borderRadius: 8, backgroundColor: raised }}>
      <span style={{ fontSize: 13, color: ink }}>{take.name}</span>
      <span style={{ fontSize: 13, color: muted }}>{clock(take.seconds)}</span>
      <button type="button" style={button} onClick={() => acts.play(take)}>
        Play
      </button>
      <button type="button" style={button} onClick={() => acts.reveal(take)}>
        Show in Finder
      </button>
      <button type="button" style={button} onClick={() => acts.discard(take)}>
        Move to Trash
      </button>
    </li>
  );
}

/** The picture: a take playing, else the live preview, with why there is none said over it. */
function Picture(props: { readonly acts: Acts }) {
  const now = useAtomValue(phase);
  const shown = useAtomValue(playing);
  return (
    <div
      style={{
        display: 'flex',
        flex: 1,
        minHeight: 0,
        position: 'relative',
        borderRadius: 10,
        backgroundColor: '#000',
      }}
    >
      {Option.match(shown, {
        onNone: () => <Preview rounded={true} />,
        onSome: (path) => <Player path={path} />,
      })}
      {now._tag === 'Blocked' && (
        <p
          role="status"
          style={{
            position: 'absolute',
            left: 24,
            right: 24,
            top: '40%',
            margin: 0,
            textAlign: 'center',
            fontSize: 17,
            color: '#fff',
          }}
        >
          {now.reason}
        </p>
      )}
      {Option.isSome(shown) && (
        <button
          type="button"
          style={{ ...button, position: 'absolute', top: 10, left: 10 }}
          onClick={() => props.acts.stopPlaying()}
        >
          Back to camera
        </button>
      )}
    </div>
  );
}

function Window(props: { readonly acts: Acts }) {
  const { acts } = props;
  const now = useAtomValue(phase);
  const said = useAtomValue(notice);
  const phoneHere = useAtomValue(iphoneHere);
  const shownFormat = useAtomValue(format);
  const videos = useAtomValue(cameras);
  const chosenCamera = useAtomValue(camera);
  const audios = useAtomValue(microphones);
  const chosenMicrophone = useAtomValue(microphone);
  const folder = useAtomValue(inbox);
  const strip = useAtomValue(takes);
  const recording = now._tag === 'Recording';
  const busy = recording || now._tag === 'Saving';
  const face = recordFace[`${recording}`];
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        gap: 12,
        padding: 16,
        backgroundColor: ground,
        color: ink,
        fontFamily: 'system-ui',
      }}
    >
      <Picture acts={acts} />
      {!phoneHere && (
        <p role="status" style={{ margin: 0, fontSize: 13, color: muted }}>
          {words.iphoneMissing}
        </p>
      )}
      {Option.match(said, {
        onNone: () => false,
        onSome: (text) => (
          <p role="alert" style={{ margin: 0, fontSize: 13, color: accent }}>
            {text}
          </p>
        ),
      })}
      <div style={{ ...row, gap: 16 }}>
        <button
          type="button"
          aria-label={face.label}
          disabled={!(now._tag === 'Live' || recording)}
          onClick={() => acts.press()}
          style={{
            ...button,
            minWidth: 120,
            fontSize: 15,
            fontWeight: 700,
            color: '#fff',
            backgroundColor: face.color,
          }}
        >
          {recordLabel(now)}
        </button>
        <Meter />
        <span style={{ fontSize: 12, color: muted }}>{shownFormat}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'row', gap: 16 }}>
        <Picker
          label="Camera"
          devices={videos}
          chosen={chosenCamera}
          locked={busy}
          onChoose={acts.chooseCamera}
        />
        <Picker
          label="Microphone"
          devices={audios}
          chosen={chosenMicrophone}
          locked={busy}
          onChoose={acts.chooseMicrophone}
        />
        <section style={column}>
          <h2 style={heading}>Inbox</h2>
          <div style={row}>
            <span
              style={{
                fontSize: 12,
                color: muted,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
              }}
            >
              {folder}
            </span>
            <button type="button" style={button} disabled={busy} onClick={() => acts.chooseInbox()}>
              Change…
            </button>
          </div>
        </section>
      </div>
      <ul style={{ ...row, flexWrap: 'wrap', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
        {strip.map((take) => (
          <TakeRow key={take.path} take={take} acts={acts} />
        ))}
      </ul>
    </main>
  );
}

/** The one window: the live picture, the record button, the meter, the pickers, the inbox and the strip of this session's takes. */
export function Slate() {
  const [registry] = useState(() => AtomRegistry.make());
  const [acts] = useState(() => makeSlate(registry, { native, kept, repository: builtRepository }));
  useEffect(() => acts.start(), [acts]);
  return (
    <RegistryContext.Provider value={registry}>
      <Window acts={acts} />
    </RegistryContext.Provider>
  );
}
