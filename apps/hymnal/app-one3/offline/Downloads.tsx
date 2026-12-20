/**
 * Settings → Downloads, as v2's (`src/offline/Downloads.tsx`): the
 * `Downloads` heading (level 2); the printed-key recordings saved as a
 * progressbar whose value is its text, that text hidden from assistive
 * technology; the size line, and while saving the line of the saves under
 * way, each named by the spoken form of its text; a failure told as an
 * alert; the estimate and the platform's note; `Download all recordings`
 * and, while saving, `Cancel download`, each with the `choose` cue; and
 * `Delete downloads`, which asks first, its `Confirm delete downloads`
 * deleting and closing the question and `Keep downloads` closing it.
 * Progress redraws only this leaf.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { useState } from 'react';
import bundled from 'virtual:hymnal-timing';

import { plain, useCue } from '~/feel/cue';
import { empty } from '~/offline/cache';
import { Action } from '~/offline/commands';
import { estimateMegabytes } from '~/offline/estimate';
import {
  activeLabel,
  activeText,
  busyOf,
  CANCEL,
  CONFIRM,
  CONFIRM_QUESTION,
  DELETE,
  DOWNLOAD_ALL,
  estimateText,
  failureOf,
  INDEXING,
  IOS_NOTE,
  KEEP,
  PAUSED,
  PROGRESS_LABEL,
  progressText,
  RECORDINGS,
  sizeLabel,
  sizeText,
  WEB_NOTE,
} from '~/offline/words';

import { pick } from '../player/pick';
import { Heading } from '../settings/Choices';
import { PressArea } from '../ui/Press';
import { onWeb } from '../ui/platform';
import { progress, send } from './live';
import './downloads.css';

let estimated = Option.none<number>();
const estimateTotal = () =>
  Option.getOrElse(estimated, () => {
    const value = estimateMegabytes(bundled);
    estimated = Option.some(value);
    return value;
  });

function Row({
  label,
  tone,
  onPress,
}: {
  readonly label: string;
  readonly tone: 'accent' | 'alert';
  readonly onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="settings-row settings-divided"
      onClick={onPress}
    >
      <span className={`settings-label downloads-${tone}`}>{label}</span>
      <PressArea />
    </button>
  );
}

export function Downloads() {
  const state = AsyncResult.getOrElse(useAtomValue(progress), () => empty);
  const result = useAtomValue(send);
  const ask = useAtomSet(send);
  const cue = useCue();
  const busy = busyOf(state);
  const [confirming, confirm] = useState(false);
  const failure = failureOf(state);
  const action = (event: Action) => {
    cue(plain('choose'));
    ask(event);
  };
  return (
    <>
      <Heading top={16}>Downloads</Heading>
      <div className="settings-group">
        <div className="downloads-summary">
          <div
            data-testid="downloads-progress"
            role="progressbar"
            aria-label={PROGRESS_LABEL}
            aria-valuemin={0}
            aria-valuemax={RECORDINGS}
            aria-valuenow={state.printed}
            aria-valuetext={progressText(state)}
          >
            <span aria-hidden className="downloads-label">
              {progressText(state)}
            </span>
          </div>
          <span
            data-testid="downloads-size"
            aria-label={sizeLabel(state)}
            className="downloads-detail"
          >
            {sizeText(state)}
          </span>
          {busy && (
            <span
              data-testid="downloads-active"
              aria-label={activeLabel(state)}
              className="downloads-detail"
            >
              {activeText(state)}
            </span>
          )}
          {state.indexing && <span className="downloads-detail">{INDEXING}</span>}
          {state.paused && <span className="downloads-detail">{PAUSED}</span>}
          {(state.failed > 0 || state.storage || AsyncResult.isFailure(result)) && (
            <span role="alert" className="downloads-detail">
              {failure}
            </span>
          )}
          <span className="downloads-detail">{estimateText(estimateTotal())}</span>
          <span className="downloads-detail">{pick(onWeb, WEB_NOTE, IOS_NOTE)}</span>
        </div>
        <Row label={DOWNLOAD_ALL} tone="accent" onPress={() => action(Action.All())} />
        {busy && <Row label={CANCEL} tone="accent" onPress={() => action(Action.Cancel())} />}
        <Row label={DELETE} tone="alert" onPress={() => confirm(true)} />
        {confirming && (
          <div className="downloads-summary downloads-question">
            <span className="downloads-detail">{CONFIRM_QUESTION}</span>
            <Row
              label={CONFIRM}
              tone="alert"
              onPress={() => {
                confirm(false);
                action(Action.Delete());
              }}
            />
            <Row label={KEEP} tone="accent" onPress={() => confirm(false)} />
          </div>
        )}
      </div>
    </>
  );
}
