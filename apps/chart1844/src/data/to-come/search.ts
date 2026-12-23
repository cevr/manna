/**
 * The words the pioneers' library and Ellen White's writings are searched by for the order of the sealing and the close of
 * probation. A term is a stem, and it takes every word that begins with it: what is left out is left out by name, with why.
 */
export interface SearchTerm {
  readonly stem: string;
  /** The stem this one is another form of, where a word changes as it is bent: “plead” and “pled”. */
  readonly formOf?: string;
  readonly excluded: ReadonlyArray<{
    readonly reason: string;
    readonly words: ReadonlyArray<string>;
  }>;
}

/** The first of these is the sealing's; the rest are the telling words of the names the data has for the close of probation and the standing up of Michael. */
export const searchTerms: ReadonlyArray<SearchTerm> = [
  {
    stem: 'seal',
    excluded: [
      {
        reason: "A name, or the animal's skin.",
        words: 'seale seales sealey sealskin sealskins sealy'.split(' '),
      },
    ],
  },
  {
    stem: 'censer',
    excluded: [],
  },
  {
    stem: 'cast',
    excluded: [
      {
        reason: 'A castle, a caste, a punishment, or a name: another word.',
        words:
          'castalia castalian castalio castaneda castber castberg caste casteggio casteile castel castelar castelio castellana castellio castellion castello castelluzzo castellvi castelnau castemare castes castigate castigated castigates castigating castigation castile castiles castilian castilians castilla castille castillo castine castinus castiron castle castlebuilding castlemaine castlereigh castles castleton castleville castlle castor castro castroville'.split(
            ' ',
          ),
      },
      {
        reason: 'One rejected, or a thing thrown aside: not the act of casting.',
        words: 'castaway castaways castoffs'.split(' '),
      },
    ],
  },
  {
    stem: 'plead',
    excluded: [],
  },
  {
    stem: 'pled',
    formOf: 'plead',
    excluded: [
      {
        reason: 'A pledge: another word.',
        words: 'pledgd pledge pledge145 pledged pledges pledges200 pledging'.split(' '),
      },
      { reason: 'A misprint of another word.', words: 'plednue'.split(' ') },
    ],
  },
  {
    stem: 'probation',
    excluded: [],
  },
  {
    stem: 'ceas',
    excluded: [{ reason: 'Caesar, misspelled.', words: 'ceasar'.split(' ') }],
  },
  {
    stem: 'intercess',
    excluded: [],
  },
  {
    stem: 'interced',
    formOf: 'intercess',
    excluded: [],
  },
  {
    stem: 'unjust',
    excluded: [],
  },
  {
    stem: 'sanctuar',
    excluded: [],
  },
  {
    stem: 'leav',
    excluded: [
      {
        reason: 'Leaven: another word.',
        words:
          'leavan leaven leaven125 leaven19 leavenchrist leavened leaveneth leavening leavens'.split(
            ' ',
          ),
      },
      { reason: 'A name.', words: 'leavenworth leavett leavit leavitt leavy'.split(' ') },
    ],
  },
  {
    stem: 'finish',
    excluded: [],
  },
  {
    stem: 'throw',
    excluded: [],
  },
  {
    stem: 'threw',
    formOf: 'throw',
    excluded: [],
  },
  {
    stem: 'filth',
    excluded: [],
  },
  {
    stem: 'mediat',
    excluded: [],
  },
  {
    stem: 'priest',
    excluded: [{ reason: 'A name.', words: 'priestley'.split(' ') }],
  },
  {
    stem: 'step',
    excluded: [
      {
        reason: 'Stephen, and names made from it.',
        words:
          'steph stephan stephan601 stephanas stephani stephanie stephanius stephanos stephanus stepheh stephen stephenette stephens stephensen stephenson stephenson119dan stephensons stephentown'.split(
            ' ',
          ),
      },
      {
        reason: 'A family tie by marriage, a plain, or a place: another word.',
        words:
          'stepbrother stepdaughter stepfather stepford stepmother stepney steppe steppes stepson stepsons'.split(
            ' ',
          ),
      },
    ],
  },
  {
    stem: 'station',
    excluded: [
      {
        reason: 'Paper: another word.',
        words:
          'stationery stationery100 stationery128 stationery151 stationery157 stationery217 stationery23 stationery24 stationery240 stationery44 stationery79'.split(
            ' ',
          ),
      },
    ],
  },
  {
    stem: 'michael',
    excluded: [
      { reason: 'A man, not the archangel.', words: 'michaelangelo michaeli michaelis'.split(' ') },
    ],
  },
  {
    stem: 'robe',
    excluded: [
      {
        reason: 'Robert, and other names.',
        words:
          'roberge roberies robers roberson robert robert1766 robert1831englandbaptistpreacher robert197 robert1s roberta roberti roberts robertson robertston robespierre'.split(
            ' ',
          ),
      },
    ],
  },
  {
    stem: 'attir',
    excluded: [],
  },
];

/** What is searched for beside the stems, where no one word tells: each is found as it stands. */
export const searchPhrases: ReadonlyArray<string> = [
  'it is done',
  'door shut',
  'door is shut',
  'door was shut',
  'shut the door',
  'door is closed',
  'door closed',
  'door of mercy',
  'shut door',
  'left the',
  'most holy',
  'stand up',
  'stands up',
  'stood up',
  'standing up',
];

/** The words of a text that begin with a stem: small letters, no accents, cut where a full-text index cuts. */
export const wordsWith = (stem: string, text: string): ReadonlyArray<string> =>
  (
    text
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .match(/[\p{L}\p{N}]+/gu) ?? []
  ).filter((word) => word.startsWith(stem));

/** The words a term leaves out by name. */
export const excludedBy = (term: SearchTerm): ReadonlyArray<string> =>
  term.excluded.flatMap(({ words }) => words);

/** Whether a word, in small letters, is one the term is searched by. */
export const isSearchedBy = (term: SearchTerm, word: string): boolean =>
  word.startsWith(term.stem) && !excludedBy(term).includes(word);

const WHOLE_ENDINGS = 's ed eth est edst en er ers ing ings ly ness iness hood ary'.split(' ');
const CUT_ENDINGS = 'e es ed eth est er ers or ors ing ings ion ions ory'.split(' ');

/** The endings that make a form of a stem's own word: after a whole word, after one that ends in “e”, or after one cut short. */
const endingsOf = (stem: string, words: ReadonlyArray<string>): ReadonlyArray<string> => {
  if (!words.includes(stem)) return CUT_ENDINGS;
  if (stem.endsWith('e')) return ['s', 'd'];
  return [...WHOLE_ENDINGS, ...WHOLE_ENDINGS.map((ending) => `${stem.slice(-1)}${ending}`)];
};

/** The words left out that are forms of the stem's own word, among all the works' words that begin with it: “sealeth” of “seal”, whatever reason is given. */
export const ownFormsLeftOut = (
  term: SearchTerm,
  words: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const own = new Set(['', ...endingsOf(term.stem, words)]);
  return excludedBy(term).filter((word) =>
    own.has(word.replace(/\d.*$/, '').slice(term.stem.length)),
  );
};
