/**
 * A button's checked state as v2's `aria-checked` gives it: on the web the
 * attribute alone, as react-native-web writes it. The iPhone's is
 * `checkable.ios.ts`.
 */
export const checkable = (checked?: boolean) => ({ 'aria-checked': checked });
