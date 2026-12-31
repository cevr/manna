import {
  deltat,
  eclipse,
  moonphase,
  moonposition,
  nutation,
  sidereal,
  solar,
  solstice,
} from 'astronomia';

import { civilOf, dayNumber, eraYear, weekdayOf, type Civil } from '../src/data/sky/calendar.ts';
import type { Crescent, Day, Instant, Place, Sight } from '../src/data/sky/schema.ts';

const EARTH_KM = 6378.14;
const SUN_KM = 696000;
const AU_KM = 149597870.7;
const MOON_RATIO = 0.27245;
const TURN = 2 * Math.PI;
const MINUTE = 1 / 1440;
const HORIZON = -0.833;

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const degrees = (angle: number) => (angle * 180) / Math.PI;
const century = (ephemeris: number) => (ephemeris - 2451545) / 36525;

/** The decimal astronomer's year of a Julian day. */
const yearOf = (moment: number) => 2000 + (moment - 2451545) / 365.25;

/** Delta-T, the seconds Dynamical Time runs ahead of Universal Time, by the polynomials of Espenak and Meeus. */
export const deltaT = (moment: number): number => deltat.deltaT(yearOf(moment));

/** The standard error of Delta-T in seconds: Morrison and Stephenson's 0.8 t² before 1200, and no more than a minute after 1700. */
export const deltaTError = (moment: number): number => {
  const year = yearOf(moment);
  if (year > 1700) return 5;
  return Math.round(0.8 * ((year - 1820) / 100) ** 2);
};

const universal = (ephemeris: number) => ephemeris - deltaT(ephemeris) / 86400;
const dynamical = (moment: number) => moment + deltaT(moment) / 86400;

/** The Julian day of a civil date and an hour of Universal Time. */
export const julianDay = (civil: Civil, hour = 0): number => dayNumber(civil) - 0.5 + hour / 24;

/** The day of the page a Julian day number is, with its day of the week. */
export const dayOf = (number: number): Day => {
  const { year, month, day } = civilOf(number);
  return { ...eraYear(year), month, day, weekday: weekdayOf(number) };
};

/** An instant to the minute, as a date and a clock time, shifted by some hours from Universal Time. */
export const instantOf = (moment: number, shift = 0): Instant => {
  const minutes = Math.round((moment + 0.5) * 1440 + shift * 60);
  const inDay = minutes % 1440;
  const two = (value: number) => String(value).padStart(2, '0');
  return {
    ...dayOf(Math.floor(minutes / 1440)),
    time: `${two(Math.floor(inDay / 60))}:${two(inDay % 60)}`,
  };
};

const phaseAfter = (phase: (year: number) => number) => (moment: number) => {
  const found = [-1, 0, 1, 2]
    .map((step) => universal(phase(yearOf(moment + step * 29.53))))
    .filter((each) => each > moment)
    .toSorted((a, b) => a - b);
  return found[0] ?? Number.NaN;
};

/** The first new moon after an instant. */
export const newMoonAfter = phaseAfter(moonphase.newMoon);

/** The first full moon after an instant. */
export const fullMoonAfter = phaseAfter(moonphase.full);

/** The March equinox of an astronomer's year. */
export const marchEquinox = (year: number): number => universal(solstice.march(year));

type Vector = readonly [number, number, number];
const minus = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const size = (a: Vector) => Math.sqrt(dot(a, a));
const between = (a: Vector, b: Vector) => Math.acos(dot(a, b) / (size(a) * size(b)));
const unit = (longitude: number, latitude: number, length: number): Vector => [
  length * Math.cos(latitude) * Math.cos(longitude),
  length * Math.cos(latitude) * Math.sin(longitude),
  length * Math.sin(latitude),
];

/** The sun, the moon and the place at an instant, in kilometres from the earth's middle, on the true equator of the date. */
const sky = (moment: number, place: Place) => {
  const ephemeris = dynamical(moment);
  const [longitudeShift = 0, obliquityShift = 0] = nutation.nutation(ephemeris);
  const tilt = nutation.meanObliquity(ephemeris) + obliquityShift;
  const equatorial = ([x, y, z]: Vector): Vector => [
    x,
    y * Math.cos(tilt) - z * Math.sin(tilt),
    y * Math.sin(tilt) + z * Math.cos(tilt),
  ];
  const moon = moonposition.position(ephemeris);
  const at = century(ephemeris);
  const turned = (sidereal.apparent(moment) / 86400) * TURN + radians(place.longitude);
  return {
    moon: equatorial(unit(moon.lon + longitudeShift, moon.lat, moon.range)),
    sun: equatorial(unit(solar.apparentLongitude(at), 0, solar.radius(at) * AU_KM)),
    place: unit(turned, radians(place.latitude), EARTH_KM),
  };
};

const altitude = (body: Vector, place: Vector) => degrees(Math.PI / 2 - between(body, place));

const heights = (moment: number, place: Place) => {
  const now = sky(moment, place);
  return {
    sun: altitude(minus(now.sun, now.place), now.place),
    moon: altitude(minus(now.moon, now.place), now.place),
  };
};

const setting = (from: number, below: (moment: number) => boolean) => {
  const step = Array.from({ length: 144 }, (_, index) => from + index * 10 * MINUTE).find(below);
  if (!step) return [];
  const narrow = (low: number, high: number, left: number): number => {
    if (left === 0) return high;
    const middle = (low + high) / 2;
    if (below(middle)) return narrow(low, middle, left - 1);
    return narrow(middle, high, left - 1);
  };
  return [narrow(step - 10 * MINUTE, step, 12)];
};

/** The Julian day number of the day an instant falls on at a place as the Jews count days: from sunset it is the next day's. */
export const eveningDay = (moment: number, place: Place): number => {
  const day = Math.floor(moment + 0.5 + place.longitude / 360);
  const noon = day - place.longitude / 360;
  const after = setting(noon, (at) => heights(at, place).sun < HORIZON).some(
    (sunset) => moment >= sunset,
  );
  return day + Number(after);
};

/**
 * Yallop's q of the moon at the best time of an evening (NAO Technical Note 69: sunset and four ninths of the moon's
 * lag): the crescent is seen by the bare eye above -0.014. None when the moon sets before the sun.
 */
export const crescentTest = (number: number, place: Place) => {
  const noon = number - place.longitude / 360;
  return setting(noon, (moment) => heights(moment, place).sun < HORIZON).flatMap((sunset) => {
    if (heights(sunset, place).moon < HORIZON) return [];
    return setting(sunset, (moment) => heights(moment, place).moon < HORIZON).map((moonset) => {
      const best = sunset + (4 / 9) * (moonset - sunset);
      const now = sky(best, place);
      const parallax = Math.asin(EARTH_KM / size(now.moon));
      const height = altitude(now.moon, now.place);
      const radius = degrees(MOON_RATIO * parallax) * 60;
      const width =
        radius *
        (1 + Math.sin(radians(height)) * Math.sin(parallax)) *
        (1 - Math.cos(between(now.moon, now.sun)));
      const arc = height - altitude(now.sun, now.place);
      const least = 11.8371 - 6.3226 * width + 0.7319 * width ** 2 - 0.1018 * width ** 3;
      return { q: (arc - least) / 10, best };
    });
  });
};

const NAKED = -0.014;
const EASY = 0.216;
const AIDED = -0.16;

/** The first evening a place could see the crescent after a new moon, how sure it is, and the Julian day number of that evening's date; none where no evening of the first four shows it. */
export const firstCrescent = (
  newMoon: number,
  place: Place,
): ReadonlyArray<{ readonly crescent: Crescent; readonly evening: number }> => {
  const start = Math.floor(newMoon + 0.5 + place.longitude / 360);
  const evenings = [0, 1, 2, 3].flatMap((after) =>
    crescentTest(start + after, place)
      .filter((test) => test.best > newMoon)
      .map((test) => ({ ...test, evening: start + after })),
  );
  const index = evenings.findIndex((test) => test.q > NAKED);
  const first = evenings[index];
  if (!first) return [];
  const earlier = (evenings[index - 1]?.q ?? -1) > AIDED;
  const later = first.q <= EASY;
  const doubts: ReadonlyArray<readonly [Crescent['doubt'][number], boolean]> = [
    ['earlier', earlier],
    ['later', later],
  ];
  const crescent: Crescent = {
    evening: dayOf(first.evening),
    hours: Math.round((first.best - newMoon) * 24),
    q: Number(first.q.toFixed(2)),
    doubt: doubts.filter(([, doubted]) => doubted).map(([doubt]) => doubt),
  };
  return [{ evening: first.evening, crescent }];
};

const solarType = (inside: boolean, larger: boolean): 'partial' | 'total' | 'annular' => {
  if (!inside) return 'partial';
  if (larger) return 'total';
  return 'annular';
};

const seenOf = (up: ReadonlyArray<boolean>): Sight['seen'] => {
  if (!up.some(Boolean)) return 'none';
  if (up.every(Boolean)) return 'whole';
  return 'part';
};

const lunarTypes = new Map<number, 'total' | 'partial' | 'penumbral'>([
  [eclipse.TYPE.Total, 'total'],
  [eclipse.TYPE.Umbral, 'partial'],
  [eclipse.TYPE.Penumbral, 'penumbral'],
]);

/** The lunar eclipse at a date's full moon: its greatest instant, kind, minutes in the umbra, magnitude (the part of the moon's breadth in the shadow, in hundredths), and what a place saw. */
export const lunarEclipse = (civil: Civil, place: Place) => {
  const full = fullMoonAfter(julianDay(civil) - 3);
  const found = eclipse.lunar(yearOf(full));
  const greatest = universal(found.jdeMax ?? Number.NaN);
  const half = found.sdPartial ?? 0;
  const at = (step: number) => heights(greatest + step * half, place).moon;
  return {
    greatest,
    type: lunarTypes.get(found.type) ?? 'penumbral',
    duration: { minutes: Math.round(half * 2 * 1440) },
    covered: Math.round((found.magnitude ?? 0) * 100),
    sight: {
      place: place.name,
      local: instantOf(greatest, place.longitude / 15),
      altitude: Math.round(at(0)),
      seen: seenOf([-1, -0.5, 0, 0.5, 1].map((step) => at(step) > HORIZON)),
    } satisfies Sight,
  };
};

/** The solar eclipse at a date's new moon as a place saw it: its greatest instant there, magnitude (the part of the sun's breadth covered, in hundredths) and the sun's height. */
export const solarEclipse = (civil: Civil, place: Place) => {
  const change = newMoonAfter(julianDay(civil) - 3);
  const shown = Array.from({ length: 481 }, (_, index) => {
    const moment = change + (index - 240) * MINUTE;
    const now = sky(moment, place);
    const moon = minus(now.moon, now.place);
    const sun = minus(now.sun, now.place);
    const sunRadius = Math.asin(SUN_KM / size(sun));
    const moonRadius = Math.asin((MOON_RATIO * EARTH_KM) / size(moon));
    return {
      moment,
      covered: (sunRadius + moonRadius - between(sun, moon)) / (2 * sunRadius),
      larger: moonRadius > sunRadius,
      inside: between(sun, moon) < Math.abs(moonRadius - sunRadius),
      altitude: altitude(sun, now.place),
    };
  });
  const during = shown.filter((each) => each.covered > 0);
  const greatest = shown.reduce((most, each) => {
    if (each.covered > most.covered) return each;
    return most;
  });
  const covered = Math.max(0, Math.round(greatest.covered * 100));
  return {
    greatest: greatest.moment,
    duration: {},
    type: solarType(greatest.inside, greatest.larger),
    covered,
    sight: {
      place: place.name,
      local: instantOf(greatest.moment, place.longitude / 15),
      altitude: Math.round(greatest.altitude),
      seen: seenOf(during.map((each) => covered > 0 && each.altitude > HORIZON)),
    } satisfies Sight,
  };
};
