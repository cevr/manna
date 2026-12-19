import type { ToComeEvent } from '../../schema.ts';
import {
  satanBound,
  millennialJudgment,
  secondResurrection,
  holyCityDescends,
  lastAssault,
  greatWhiteThrone,
  fireDestroysWicked,
  earthMadeNew,
} from './millennium.ts';
import {
  investigativeJudgment,
  sealing,
  imageToTheBeast,
  sundayLaw,
  shaking,
  loudCry,
  satanPersonatesChrist,
  kingOfTheNorth,
  closeOfProbation,
  michaelStandsUp,
} from './probation.ts';
import {
  timeOfTrouble,
  sevenLastPlagues,
  deathDecree,
  jacobsTrouble,
  sixthPlague,
  voiceOfGod,
  specialResurrection,
  secondAdvent,
  firstResurrection,
  earthDesolate,
} from './trouble.ts';

export { questions } from './questions.ts';
export { toComeWorks } from './works.ts';

/** The events the pioneers taught were still to come after 1844, in the page's reading order, from the judgment to the earth made new. */
export const toCome: ReadonlyArray<ToComeEvent> = [
  investigativeJudgment,
  sealing,
  imageToTheBeast,
  sundayLaw,
  shaking,
  loudCry,
  satanPersonatesChrist,
  kingOfTheNorth,
  closeOfProbation,
  michaelStandsUp,
  timeOfTrouble,
  sevenLastPlagues,
  deathDecree,
  jacobsTrouble,
  sixthPlague,
  voiceOfGod,
  specialResurrection,
  secondAdvent,
  firstResurrection,
  earthDesolate,
  satanBound,
  millennialJudgment,
  secondResurrection,
  holyCityDescends,
  lastAssault,
  greatWhiteThrone,
  fireDestroysWicked,
  earthMadeNew,
];
