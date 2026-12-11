import { describe, expect, it } from 'bun:test';

import { clock, floorBytes, meterFill, roomToRecord, words } from './words';

describe("the window's words", () => {
  it('refuses a take under 2 GiB free, and says so with the free space', () => {
    expect(roomToRecord(floorBytes)).toBe(true);
    expect(roomToRecord(floorBytes - 1)).toBe(false);
    expect(words.diskFull(1.2 * 1024 ** 3)).toContain('1.2 GB free');
  });

  it('names the System Settings path for each refused permission', () => {
    expect(words.denied(['Camera'])).toContain('System Settings ▸ Privacy & Security ▸ Camera');
    expect(words.denied(['Camera', 'Microphone'])).toContain('Camera and ▸ Microphone');
  });

  it('says how to connect the iPhone in one line', () => {
    expect(words.iphoneMissing).toContain('same Apple ID');
    expect(words.iphoneMissing).toContain('Wi-Fi and Bluetooth');
    expect(words.iphoneMissing).toContain('lock the phone');
  });

  it('shows a length as m:ss and a level as a fill from 0 to 1', () => {
    expect(clock(0)).toBe('0:00');
    expect(clock(61.9)).toBe('1:01');
    expect(meterFill(-90)).toBe(0);
    expect(meterFill(-30)).toBe(0.5);
    expect(meterFill(3)).toBe(1);
  });
});
