/**
 * The capture devices a picker lists, and which one it starts on: the device
 * remembered from the last launch while it is still connected, else the
 * iPhone (Continuity Camera, or its microphone) when one is there, else the
 * first. The choice is always a device of the list.
 */

import { Option } from 'effect';

/** What a device is: the iPhone, the Mac's own, another plugged in, or the test sample. */
export type Kind = 'iphone' | 'builtin' | 'external' | 'sample';

export interface Device {
  readonly id: string;
  readonly name: string;
  readonly kind: Kind;
}

/** The device to start on from `devices`, given the id remembered from the last launch. */
export const pick = (
  devices: ReadonlyArray<Device>,
  remembered: Option.Option<string>,
): Option.Option<Device> =>
  Option.flatMap(remembered, (id) =>
    Option.fromNullishOr(devices.find((device) => device.id === id)),
  ).pipe(
    Option.orElse(() => Option.fromNullishOr(devices.find((device) => device.kind === 'iphone'))),
    Option.orElse(() => Option.fromNullishOr(devices[0])),
  );
