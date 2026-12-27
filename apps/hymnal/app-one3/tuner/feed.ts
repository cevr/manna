/** Whether a `?feed=` link may feed the tuner a tone: never off iOS, where the tuner has no ear and is never offered. */
export const feedOn = (): boolean => false;

/** What to feed in place of the link's tone: nothing off iOS. */
export const scriptText = (): string => '';

/** Where a fed tuner says what it did: nowhere off iOS, where none is fed. */
export const note = (_line: string): void => {};
