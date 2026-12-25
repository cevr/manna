# Declared differences

## U+001C or U+000F in the end tag of a raw element

- TypeScript: htmlparser2 slips on it.
- Ergo: reads it as any other character.
- Guard: none.

## Half a UTF-16 pair

- TypeScript: is kept.
- Ergo: is U+FFFD (`GAPS.md`).
- Guard: `parity/egw-text.ts` puts U+FFFD for a half before it compares.
