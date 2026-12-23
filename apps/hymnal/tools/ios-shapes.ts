/* oxlint-disable effect/noGlobals, effect/noRuntimeTypeof, effect/noTernary, effect/noUnknownParameters, effect/noThrowStatement, effect/noNewError -- the shapes of what a step hands the simulator tools: it reads where the pilot's folders lie, and holds at run time what a step's types may have been cast around. */

const temporary = (Bun.env['TMPDIR'] ?? '/tmp').replace(/\/+$/, '');

/** The folder of the pilot's pictures and films. */
export const shots = Bun.env['IOS_PILOT_SHOTS']?.replace(/\/+$/, '') ?? `${temporary}/ios-pilot`;

/** The folders a step keeps files in: the pilot's pictures, its own scratch, and the app's data on a simulator. */
const folders = [
  `${shots}/`,
  `${temporary}/one3-hy-`,
  `${Bun.env['HOME'] ?? ''}/Library/Developer/CoreSimulator/Devices/`,
];

const refused = (what: string, value: unknown) =>
  new Error(`not ${what}: ${typeof value === 'string' ? value.slice(0, 200) : typeof value}`);

/** `value` when it matches `form` whole, called `name`; throws otherwise. */
export const matching = (name: string, form: RegExp, value: string) => {
  if (typeof value !== 'string' || !form.test(value)) throw refused(name, value);
  return value;
};

/** A simulator's id. */
export const simulator = (udid: string) => matching("a simulator's id", /^[0-9A-F-]{36}$/, udid);

/** `value` when it is one of `words`; throws otherwise. */
export const oneOf = <A extends string>(words: ReadonlyArray<A>, value: A) => {
  if (!words.includes(value)) throw refused(`one of ${words.join(', ')}`, value);
  return value;
};

/** A number as a tool reads it; throws on one that is not finite. */
export const numeral = (value: number) => {
  if (!Number.isFinite(value)) throw refused('a number', String(value));
  return String(value);
};

/** A file in one of the steps' folders, its path written out whole; throws on any other. */
export const fileIn = (path: string) => {
  const plain = typeof path === 'string' && !path.split('/').includes('..') && !path.includes('\0');
  const whole = plain ? path.replace(/\/{2,}/g, '/') : '';
  if (!folders.some((folder) => whole.startsWith(folder)))
    throw refused("a file in the steps' folders", path);
  return whole;
};
