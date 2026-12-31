/** A command of the bench. Its programs run in a scratch HOME of the stores of
 *  stores.ts, and its answer holds `says`. */
export interface Command {
  readonly name: string;
  /** The program under ergo/cmd. */
  readonly program: 'manna' | 'vector-scan';
  readonly args: ReadonlyArray<string>;
  readonly says: string;
  /** Not ported yet: manna reads the line and becomes the TypeScript binary beside
   *  it. The bench puts none there, so manna ends with 1 where it would become
   *  that program, and the row is the port's own part. */
  readonly handedOn?: true;
}

export const commands: ReadonlyArray<Command> = [
  { name: 'verse', program: 'manna', args: ['verse', 'john 3:16'], says: 'John 3:16' },
  {
    name: 'concordance',
    program: 'manna',
    args: ['concordance', 'H157', '--json'],
    says: '"H157"',
  },
  { name: 'egw-lookup', program: 'manna', args: ['egw', 'lookup', 'PP 351'], says: 'PP 351.5' },
  {
    name: 'egw-commentary',
    program: 'manna',
    args: ['egw', 'commentary', 'john 3:16', '--json'],
    says: 'BC 3',
  },
  {
    name: 'egw-search',
    program: 'manna',
    args: ['egw', 'search', 'sanctuary cleansed', '--limit', '10'],
    says: 'the TypeScript manna is missing',
    handedOn: true,
  },
  { name: 'vector-scan', program: 'vector-scan', args: [], says: String(961_253) },
];
