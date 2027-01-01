/** The screen too narrow for a wide drawing, which is given the tall form: a phone, held upright. */
export const NARROW_SCREEN = '(max-width: 30rem)';

/** The size a drawing was made at, which its address ends with, so that its page keeps its room before it has loaded. */
export const sizeIn = (address: string) => {
  const [, width, height] = /-(\d+)x(\d+)\.svg$/.exec(address) ?? [];
  return { width, height };
};
