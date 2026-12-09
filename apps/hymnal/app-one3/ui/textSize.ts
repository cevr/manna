/** A text size grown with the system's text size up to `cap` times: here as set, since only iOS grows `px` sizes (`textSize.ios.ts` is iOS's). */
export const useCappedTextSize = (size: number, _cap: number): number => size;
