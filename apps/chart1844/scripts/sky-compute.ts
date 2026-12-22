import type {
  Eclipse,
  Lunation,
  LoneMoon,
  MonthDay,
  MoonYear,
  Phase,
  Place,
} from '../src/data/sky/schema.ts';
import { civilOf, eraYear, type Civil } from '../src/data/sky/calendar.ts';
import {
  dayOf,
  deltaT,
  deltaTError,
  eveningDay,
  firstCrescent,
  fullMoonAfter,
  instantOf,
  julianDay,
  lunarEclipse,
  marchEquinox,
  newMoonAfter,
  solarEclipse,
} from './sky-almanac.ts';

const place = (name: string, latitude: number, longitude: number): Place => ({
  name,
  latitude,
  longitude,
});

const BABYLON = place('Babylon', 32.54, 44.42);
const JERUSALEM = place('Jerusalem', 31.78, 35.23);
const SUSA = place('Susa', 32.19, 48.26);
const ELEPHANTINE = place('Elephantine', 24.09, 32.89);

type Wanted = readonly [kind: Eclipse['kind'], civil: Civil, place: Place];
const on = (
  kind: Eclipse['kind'],
  year: number,
  month: number,
  day: number,
  from: Place,
): Wanted => [kind, { year, month, day }, from];

/** The eclipses the data records, by the astronomer's year and the date at the place that saw them. */
export const wantedEclipses: ReadonlyArray<Wanted> = [
  on('lunar', -720, 3, 19, BABYLON),
  on('lunar', -719, 3, 8, BABYLON),
  on('lunar', -719, 9, 1, BABYLON),
  on('lunar', -620, 4, 22, BABYLON),
  on('lunar', -522, 7, 16, BABYLON),
  on('lunar', -501, 11, 19, BABYLON),
  on('lunar', -490, 4, 25, BABYLON),
  on('solar', -463, 5, 11, SUSA),
  on('solar', -462, 4, 30, SUSA),
  on('lunar', -382, 12, 23, BABYLON),
  on('lunar', -381, 6, 18, BABYLON),
  on('lunar', -381, 12, 12, BABYLON),
  on('lunar', -330, 9, 20, place('Arbela', 36.19, 44.01)),
  on('lunar', -173, 5, 1, place('Alexandria', 31.2, 29.92)),
  on('lunar', -167, 6, 21, place('Pydna', 40.37, 22.57)),
  on('solar', -30, 8, 20, place('Actium', 38.93, 20.73)),
  on('lunar', -4, 3, 23, JERUSALEM),
  on('lunar', -4, 9, 15, JERUSALEM),
  on('lunar', -3, 3, 13, JERUSALEM),
  on('lunar', 0, 1, 10, JERUSALEM),
  on('lunar', 14, 9, 27, place('Pannonia (Emona)', 46.05, 14.51)),
  on('solar', 29, 11, 24, JERUSALEM),
  on('lunar', 31, 4, 25, JERUSALEM),
  on('solar', 31, 5, 10, JERUSALEM),
  on('solar', 32, 4, 28, JERUSALEM),
  on('solar', 33, 3, 19, JERUSALEM),
  on('lunar', 33, 4, 3, JERUSALEM),
  on('solar', 33, 9, 12, JERUSALEM),
  on('lunar', 69, 10, 18, place('Cremona', 45.13, 10.02)),
  on('solar', 1780, 5, 4, place('Boston', 42.36, -71.06)),
];

const two = (value: number) => String(value).padStart(2, '0');
const idOf = (kind: string, civil: Civil) => {
  const { year, era } = eraYear(civil.year);
  return `${kind}-${year}${era.toLowerCase()}-${two(civil.month)}-${two(civil.day)}`;
};

/** An eclipse as computed, before the catalogue is laid beside it. */
export const computeEclipse = ([kind, civil, from]: Wanted) => {
  const found = { lunar: lunarEclipse, solar: solarEclipse }[kind](civil, from);
  return {
    moment: found.greatest,
    row: {
      id: idOf(kind, civil),
      kind,
      greatest: instantOf(found.greatest),
      type: found.type,
      ...found.duration,
      covered: found.covered,
      sight: found.sight,
      deltaT: Math.round(deltaT(found.greatest)),
      deltaTError: deltaTError(found.greatest),
    },
  };
};

/** The catalogue's instant of a phase near a computed one, as a Julian day. */
export type PhaseBeside = (phase: 'new' | 'full', moment: number) => number;

const phaseOf = (beside: PhaseBeside, phase: 'new' | 'full', moment: number): Phase => {
  const listed = beside(phase, moment);
  return {
    computed: instantOf(moment),
    catalogue: instantOf(listed),
    apart: Math.round(Math.abs(moment - listed) * 1440),
  };
};

const monthDay = (evening: number, number: number): MonthDay => ({
  number,
  begins: dayOf(evening + number - 1),
  day: dayOf(evening + number),
});

const lunation = (
  beside: PhaseBeside,
  newMoon: number,
  month: Lunation['month'],
  numbers: ReadonlyArray<number>,
): ReadonlyArray<Lunation> =>
  firstCrescent(newMoon, JERUSALEM).map(({ crescent, evening }) => ({
    month,
    newMoon: phaseOf(beside, 'new', newMoon),
    crescent,
    fullMoon: phaseOf(beside, 'full', fullMoonAfter(newMoon)),
    fullDay: dayOf(eveningDay(fullMoonAfter(newMoon), JERUSALEM)),
    days: numbers.map((number) => monthDay(evening, number)),
  }));

const FOLLOWING = 27;
const moonsFrom = (moment: number, count: number): ReadonlyArray<number> => {
  if (count === 0) return [];
  const next = newMoonAfter(moment);
  return [next, ...moonsFrom(next + FOLLOWING, count - 1)];
};

/** A year's spring moons, the first month being the first whose fourteenth day is on or after the day of the March equinox, and the seventh moons from the two first months where asked. */
const moonYear = (
  beside: PhaseBeside,
  year: number,
  autumn: ReadonlyArray<'equinox' | 'barley'>,
): MoonYear => {
  const equinox = marchEquinox(year);
  const equinoxDay = Math.floor(equinox + 0.5 + JERUSALEM.longitude / 360);
  const moons = moonsFrom(equinox - 60, 12);
  const first = moons.findIndex((moon) =>
    firstCrescent(moon, JERUSALEM).some(({ evening }) => evening + 14 >= equinoxDay),
  );
  const months = ['before', 'equinox', 'barley', 'after'] as const;
  return {
    ...eraYear(year),
    equinox: instantOf(equinox),
    spring: months.flatMap((month, index) =>
      moons
        .slice(first - 1 + index, first + index)
        .flatMap((moon) => lunation(beside, moon, month, [1, 14])),
    ),
    autumn: autumn.flatMap((month, index) =>
      moons
        .slice(first + 6 + index, first + 7 + index)
        .flatMap((moon) => lunation(beside, moon, month, [1, 10])),
    ),
  };
};

const YEARS = [-456, -3, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 1844];

/** The years whose seventh moons are recorded too, from either first month. */
const AUTUMNS = new Map<number, ReadonlyArray<'equinox' | 'barley'>>([
  [-456, ['equinox', 'barley']],
  [1844, ['equinox', 'barley']],
]);

/** Every year's moons the data records. */
export const computeYears = (beside: PhaseBeside): ReadonlyArray<MoonYear> =>
  YEARS.map((year) => moonYear(beside, year, AUTUMNS.get(year) ?? []));

/** The single moons the data records: the Kislev of the Elephantine papyrus, the full moon of the dark day and the new moon of the falling stars. */
export const computeMoons = (beside: PhaseBeside): ReadonlyArray<LoneMoon> => {
  const kislev = newMoonAfter(julianDay({ year: -464, month: 12, day: 5 }));
  const dark = fullMoonAfter(julianDay({ year: 1780, month: 5, day: 10 }));
  const stars = newMoonAfter(julianDay({ year: 1833, month: 11, day: 1 }));
  return [
    ...firstCrescent(kislev, ELEPHANTINE).map(({ crescent, evening }) => ({
      id: 'kislev-465bc',
      phase: 'new' as const,
      moon: phaseOf(beside, 'new', kislev),
      crescent,
      days: [monthDay(evening, 18)],
    })),
    { id: 'dark-day-1780', phase: 'full', moon: phaseOf(beside, 'full', dark), days: [] },
    { id: 'stars-1833', phase: 'new', moon: phaseOf(beside, 'new', stars), days: [] },
  ];
};

/** The astronomer's years whose phases the catalogue is asked for. */
export const phaseYears: ReadonlyArray<number> = [...YEARS, -464, 1780, 1833];

/** The astronomer's year an instant falls in. */
export const yearAt = (moment: number): number => civilOf(Math.floor(moment + 0.5)).year;
