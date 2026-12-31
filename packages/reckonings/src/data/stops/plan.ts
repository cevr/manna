import { STOP_IDS, type StopId } from './ids.ts';

/** A chapter of the story a stop tells, or a run of its lines where two stops share it (`to` is the line after the last). */
export interface Told {
  readonly chapter: string;
  readonly lines?: { readonly from: number; readonly to: number };
}

/** What a stop has to tell: its chapters of the story and its events to come, whether or not it is written yet. */
export interface Plan {
  readonly chapters: ReadonlyArray<Told>;
  readonly events: ReadonlyArray<string>;
}

const tells = (...chapters: ReadonlyArray<string>): Plan => ({
  chapters: chapters.map((chapter) => ({ chapter })),
  events: [],
});
const expects = (...events: ReadonlyArray<string>): Plan => ({ chapters: [], events });

const PLANS: Readonly<Record<StopId, Plan>> = {
  'before-the-earth': tells('war-in-heaven', 'time-to-show'),
  'six-thousand-years': tells('creation'),
  'the-promise': tells('fall-and-promise'),
  'the-seven-times': tells('seven-times'),
  'the-great-jubilee': tells('great-jubilee'),
  'the-kingdoms': tells('kingdoms', 'beasts'),
  '2300-days': tells('decree-457'),
  rome: tells('rome'),
  'the-messiah': tells('messiah'),
  'churches-and-seals': tells('church-ages'),
  'the-daily-taken-away': tells('daily-508'),
  'the-1260-years': tells('papacy-538'),
  'the-trumpets': tells('trumpets-1299', 'trumpet-1449'),
  'time-of-the-end': tells('time-of-the-end'),
  'william-miller': {
    chapters: [{ chapter: 'first-angel', lines: { from: 0, to: 3 } }],
    events: [],
  },
  'october-22-1844': {
    chapters: [
      { chapter: 'first-angel', lines: { from: 3, to: 4 } },
      { chapter: 'seventh-month-1844' },
    ],
    events: [],
  },
  'time-no-longer': {
    chapters: [{ chapter: 'time-no-longer' }],
    events: ['investigative-judgment'],
  },
  'the-sealing': expects('image-to-the-beast', 'sunday-law', 'sealing'),
  'when-mercy-ends': expects(
    'satan-personates-christ',
    'shaking',
    'loud-cry',
    'king-of-the-north',
    'close-of-probation',
    'michael-stands-up',
    'time-of-trouble',
    'seven-last-plagues',
    'death-decree',
    'jacobs-trouble',
    'sixth-plague',
    'voice-of-god',
  ),
  'earth-made-new': expects(
    'special-resurrection',
    'second-advent',
    'first-resurrection',
    'earth-desolate',
    'satan-bound',
    'millennial-judgment',
    'second-resurrection',
    'holy-city-descends',
    'last-assault',
    'great-white-throne',
    'fire-destroys-wicked',
    'earth-made-new',
  ),
};

/** What the stop `id` has to tell. */
export const planOf = (id: StopId): Plan => PLANS[id];

/** What every stop has to tell, in the tour's order. */
export const plans: ReadonlyArray<Plan> = STOP_IDS.map(planOf);
