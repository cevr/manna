/** The corpus a command is given, by the name of its folder. */
export type Corpus = 'none' | 'unbuilt' | 'built' | 'searched' | 'found';

/** A command of the bench. Its programs run in a scratch HOME of the stores of
 *  stores.ts, and its answer holds `says`. */
export interface Command {
  readonly name: string;
  /** The program under ergo/cmd. */
  readonly program: 'manna' | 'vector-scan';
  readonly args: ReadonlyArray<string>;
  readonly says: string;
  /** It brings the vector index of a made corpus up to date, in a folder of its
   *  own: `unbuilt`, a small corpus, put back before every run, `built`, a large
   *  one whose index the shipped program made before the runs. Or it reads a HOME
   *  of its own with a model and indexes that the shipped program made: `searched`,
   *  the writings of the other commands, `found`, the books of the pioneer line. */
  readonly corpus?: Corpus;
  /** It asks the search daemon that the shipped program runs in its HOME. */
  readonly daemon?: boolean;
}

/** A query that is read by its meaning. */
const MEANT = ['egw', 'search', 'patience of the saints in judgment', '--limit', '10'];

export const commands: ReadonlyArray<Command> = [
  { name: 'start', program: 'manna', args: [], says: 'Bible study tools' },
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
    says: 'Results for "sanctuary cleansed"',
  },
  {
    name: 'egw-search-cold',
    program: 'manna',
    args: MEANT,
    says: 'vectors scanned',
    corpus: 'searched',
  },
  {
    name: 'egw-search-daemon',
    program: 'manna',
    args: MEANT,
    says: 'vectors scanned',
    corpus: 'searched',
    daemon: true,
  },
  {
    name: 'find',
    program: 'manna',
    args: ['find', 'the patience of the saints'],
    says: 'pioneer: ',
    corpus: 'found',
  },
  { name: 'hymn', program: 'manna', args: ['hymns', 'get', '300'], says: 'Hymn of' },
  { name: 'topics', program: 'manna', args: ['topics', 'status'], says: 'manifest unreachable' },
  {
    name: 'egw-vectors',
    program: 'manna',
    args: ['egw', 'vectors', '--threads', '1', '--json'],
    says: 'texts to embed',
    corpus: 'unbuilt',
  },
  {
    name: 'egw-vectors-again',
    program: 'manna',
    args: ['egw', 'vectors', '--threads', '1', '--json'],
    says: '"paragraphs"',
    corpus: 'built',
  },
  {
    name: 'egw-add',
    program: 'manna',
    args: ['egw', 'add', '../book', '--dry-run'],
    says: '600 paragraphs',
  },
  { name: 'vector-scan', program: 'vector-scan', args: [], says: String(961_253) },
];
