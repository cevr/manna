import type { Period, Witness, Work } from '../schema.ts';
import { jubilee1844, jubileeMiller } from './jubilee.ts';
import { fifthTrumpet, sixthTrumpet } from './trumpets.ts';
import { hoseaTwoDays, romeSixSixSix } from './rome.ts';
import { sevenTimesEdson, sevenTimesMiller, sevenTimesSnow } from './seven-times.ts';
import { sixThousandMiller, sixThousandSnow } from './six-thousand.ts';
import {
  thirteenThirtyFiveMiller,
  thirteenThirtyFiveSnow,
  twelveNinetyMiller,
  twelveNinetySnow,
  twelveSixty,
} from './daniel-twelve.ts';
import {
  seventyWeeksMiller,
  seventyWeeksSnow,
  sixtyNineWeeksSnow,
  twentyThreeHundredMiller,
  twentyThreeHundredSnow,
} from './twenty-three-hundred.ts';
import { afterTime, chart1843, chart1850, snowMoves } from './witnesses.ts';
import { chartWorks } from './charts/works.ts';
import { works as periodWorks } from './works.ts';
import { toComeWorks } from './to-come/index.ts';
import { livesWorks } from './lives/works.ts';
import { historyWorks } from './history/works.ts';
import { skyWorks } from './sky/works.ts';

export { chartElements } from './charts/index.ts';
export { questions, toCome } from './to-come/index.ts';
export { story } from './story/index.ts';

/**
 * Every work the data quotes: the periods' and witnesses', the chart elements', the events to come's, then those
 * only the lives, the Bible's events and the landmarks quote.
 */
export const works: ReadonlyArray<Work> = [
  ...periodWorks,
  ...chartWorks,
  ...toComeWorks,
  ...livesWorks,
  ...historyWorks,
  ...skyWorks,
];

/** Every prophetic period Miller and Snow reckoned to 1843 and 1844, and the later revisions of them. */
export const periods: ReadonlyArray<Period> = [
  sixThousandMiller,
  sixThousandSnow,
  twentyThreeHundredMiller,
  twentyThreeHundredSnow,
  seventyWeeksMiller,
  seventyWeeksSnow,
  sixtyNineWeeksSnow,
  sevenTimesMiller,
  sevenTimesSnow,
  sevenTimesEdson,
  jubileeMiller,
  jubilee1844,
  twelveSixty,
  twelveNinetyMiller,
  thirteenThirtyFiveMiller,
  twelveNinetySnow,
  thirteenThirtyFiveSnow,
  romeSixSixSix,
  hoseaTwoDays,
  fifthTrumpet,
  sixthTrumpet,
];

/** The turns, charts and testimonies around the periods. */
export const witnesses: ReadonlyArray<Witness> = [snowMoves, chart1843, chart1850, afterTime];
