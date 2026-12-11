/** The bytes a take needs free on the inbox's disk before it starts: 2 GiB. */
export const floorBytes = 2 * 1024 ** 3;

/** Whether a take may start with `free` bytes free. */
export const roomToRecord = (free: number): boolean => free >= floorBytes;

const gigabytes = (bytes: number) => `${(bytes / 1024 ** 3).toFixed(1)} GB`;

export const words = {
  noCamera: 'No camera found. Connect your iPhone as a Continuity Camera, or plug in a camera.',
  iphoneMissing:
    'iPhone not connected. Use the same Apple ID on the iPhone and the Mac, turn on Wi-Fi and Bluetooth on both, then lock the phone and set it near the Mac.',
  noMicrophone: 'No microphone found. Connect one, or bring the iPhone near to use its microphone.',
  denied: (what: ReadonlyArray<'Camera' | 'Microphone'>) =>
    `Slate may not use the ${what.map((w) => w.toLowerCase()).join(' or the ')}. Allow it in System Settings ▸ Privacy & Security ▸ ${what.join(' and ▸ ')}, then quit and reopen Slate.`,
  diskFull: (free: number) =>
    `The disk is nearly full: ${gigabytes(free)} free. Slate starts a take only with ${gigabytes(floorBytes)} free.`,
  trashed: (count: number) => `Cut-off takes that could not be read went to the Trash: ${count}.`,
  failed: (why: string) => `The take was not saved: ${why}.`,
} as const;

/** A take's length as the strip and the record button show it: `m:ss`. */
export const clock = (seconds: number): string => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

/** The meter's fill from 0 to 1 for a level in dBFS: -60 dB and below is empty. */
export const meterFill = (dbfs: number): number => Math.min(1, Math.max(0, (dbfs + 60) / 60));
