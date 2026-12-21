import { describe, expect, test } from 'bun:test';

import { approach, between, type Frame } from './camera.ts';

const STEP = 1 / 60;

/** The frames a glide takes to rest, and the largest jump its last frame made onto the target, in pixels. */
const glide = (from: Frame, to: Frame, strip: number) => {
  let frame = from;
  let frames = 0;
  let jump = 0;
  while (frame !== to && frames < 600) {
    const eased = between(frame, to, 1 - Math.exp(-STEP * 5.5));
    frame = approach(frame, to, STEP, strip);
    if (frame === to) jump = (Math.abs(eased.u0 - to.u0) * strip) / to.span;
    frames += 1;
  }
  return { frames, jump };
};

describe('the camera comes to rest', () => {
  test('from the whole span to a station and back, within two seconds at sixty frames', () => {
    const whole = { u0: 0, span: 1, c: 0 };
    const station = { u0: 0.62, span: 0.08, c: 40 };
    expect(glide(whole, station, 1440).frames).toBeLessThan(120);
    expect(glide(station, whole, 1440).frames).toBeLessThan(120);
  });

  test('its last step onto the target is under half a pixel, however deep the zoom', () => {
    for (const span of [1, 0.08, 0.004, 1e-4])
      expect(glide({ u0: 0, span: 1, c: 0 }, { u0: 0.5, span, c: 0 }, 1440).jump).toBeLessThan(0.5);
  });
});
