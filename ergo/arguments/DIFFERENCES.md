# Declared differences

## A value the wizard is given that its flag or argument does not take (`--wizard`)

- TypeScript: the program ends at once with the stack of an unhandled `InvalidValue`, such as a file that is not there.
- Ergo: the wizard goes on to the command, which refuses the line as it does the same line typed without the wizard.
- Guard: `parity/wizard.ts` runs one such line: the original must still end in a stack, and the port must refuse it.
